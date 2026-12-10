import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

const STORAGE_KEY = "lab3-favorite-students";

function renderApp(path = "/") {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

function expectPage(text) {
  expect(screen.getByText(text)).toBeInTheDocument();
}

beforeEach(() => localStorage.clear());

test("home shows the actual student and major totals and opens the list", () => {
  renderApp();
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Student Management System");
  for (const [label, total] of [["Total Students", "31"], ["SE", "12"], ["BA", "10"], ["MC", "9"]]) {
    const statistic = screen.getByRole("heading", { name: label }).closest(".card");
    expect(within(statistic).getByText(total)).toBeInTheDocument();
  }
  fireEvent.click(screen.getByRole("link", { name: "View Student List" }));
  expect(screen.getAllByRole("article").length).toBeGreaterThan(0);
  expect(screen.getAllByRole("article").length).toBeLessThanOrEqual(5);
  expectPage(/^Page 1 of \d+$/);
});

test("search is case-insensitive, combines with major and sort, and clearing keeps filters", () => {
  renderApp("/students?major=BA&sort=desc&page=2");
  expectPage(/^Page 2 of \d+$/);
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "nGOC aNH" } });
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("article")).toHaveTextContent("Phan Ngoc Anh");
  expect(screen.getByRole("status")).toHaveTextContent("Total: 1 Students");
  expectPage("Page 1 of 1");
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "" } });
  expect(screen.getByLabelText("Major")).toHaveValue("BA");
  expect(screen.getByLabelText("Sort by GPA")).toHaveValue("desc");
  expect(screen.getByRole("status")).toHaveTextContent("Total: 10 Students");
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Bui Phuong Thao");
  expectPage(/^Page 1 of \d+$/);
});

test("pagination limits each page to five, preserves conditions, and disables boundaries", () => {
  renderApp("/students?major=MC&sort=asc");
  expect(screen.getByText("Previous").closest("li")).toHaveClass("disabled");
  const seenNames = [];
  let page = 1;
  while (true) {
    const cards = screen.getAllByRole("article");
    expect(cards.length).toBeLessThanOrEqual(5);
    seenNames.push(...cards.map((card) => within(card).getByRole("heading").textContent));
    expectPage(new RegExp(`^Page ${page} of \\d+$`));
    if (screen.getByText("Next").closest("li").classList.contains("disabled")) break;
    expect(page).toBeLessThan(10);
    fireEvent.click(screen.getByText("Next"));
    page += 1;
  }
  expect(seenNames).toHaveLength(9);
  expect(new Set(seenNames).size).toBe(9);
  expect(screen.getByText("Next").closest("li")).toHaveClass("disabled");
  expect(screen.getByLabelText("Major")).toHaveValue("MC");
  expect(screen.getByLabelText("Sort by GPA")).toHaveValue("asc");
  fireEvent.change(screen.getByLabelText("Major"), { target: { value: "SE" } });
  expectPage("Page 1 of 3");
  fireEvent.click(screen.getByText("Next"));
  fireEvent.change(screen.getByLabelText("Sort by GPA"), { target: { value: "desc" } });
  expectPage("Page 1 of 3");
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Hoang Van Son");
});

test("GPA sorting restores original order and never mutates the source data", () => {
  renderApp("/students");
  fireEvent.change(screen.getByLabelText("Sort by GPA"), { target: { value: "asc" } });
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Trinh Minh Duc");
  fireEvent.change(screen.getByLabelText("Sort by GPA"), { target: { value: "desc" } });
  expect(screen.getAllByRole("article")[0]).toHaveTextContent("Hoang Van Son");
  fireEvent.change(screen.getByLabelText("Sort by GPA"), { target: { value: "" } });
  const cards = screen.getAllByRole("article");
  expect(cards[0]).toHaveTextContent("Hoang Van Son");
  expect(cards[1]).toHaveTextContent("Nguyen Van An");
  expect(cards[2]).toHaveTextContent("Tran Thi Binh");
});

test("details show all fields and return to the same filtered list and page", () => {
  renderApp("/students?major=SE&sort=asc&page=2");
  const selectedCard = screen.getByRole("article", { name: "Nguyen Van An" });
  fireEvent.click(within(selectedCard).getByLabelText("View details for Nguyen Van An"));
  expect(screen.getByRole("heading", { name: "Student Information" })).toBeInTheDocument();
  const information = screen.getByRole("table");
  expect(information).toHaveTextContent("HE170001");
  expect(information).toHaveTextContent("Nguyen Van An");
  expect(information).toHaveTextContent("SE (Software Engineering)");
  expect(information).toHaveTextContent("3.65");
  fireEvent.click(screen.getByRole("link", { name: "Back to Students" }));
  expectPage("Page 2 of 3");
  expect(screen.getByLabelText("Major")).toHaveValue("SE");
  expect(screen.getByLabelText("Sort by GPA")).toHaveValue("asc");
});

test("favorites update across list and details, persist, and can be removed", () => {
  const firstRender = renderApp("/students");
  fireEvent.click(screen.getByRole("button", { name: "Add Hoang Van Son to favorites" }));
  expect(screen.getByRole("link", { name: "Favorites (1)" })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual(["HE191304"]);
  firstRender.unmount();

  renderApp("/favorites");
  expect(screen.getAllByRole("article")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Remove Hoang Van Son from favorites" })).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByLabelText("View details for Hoang Van Son"));
  fireEvent.click(screen.getByRole("button", { name: "Remove from Favorites" }));
  expect(screen.getByRole("link", { name: "Favorites (0)" })).toBeInTheDocument();
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual([]);
  fireEvent.click(screen.getByRole("link", { name: "Back to Students" }));
  expect(screen.getByRole("heading", { name: "No favorite students yet" })).toBeInTheDocument();
});

test("no matches and an invalid student ID have clear empty and error states", () => {
  const firstRender = renderApp("/students?search=does-not-exist");
  expect(screen.queryAllByRole("article")).toHaveLength(0);
  expect(screen.getByRole("status")).toHaveTextContent("Total: 0 Students");
  expect(screen.getByRole("heading", { name: "No students found" })).toBeInTheDocument();
  expect(screen.getByText("Previous").closest("li")).toHaveClass("disabled");
  expect(screen.getByText("Next").closest("li")).toHaveClass("disabled");
  firstRender.unmount();

  renderApp("/students/UNKNOWN");
  expect(screen.getByRole("heading", { name: "Student not found" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("link", { name: "Back to Students" }));
  expect(screen.getAllByRole("article").length).toBeLessThanOrEqual(5);
});

test.each(["invalid-json", "{}", '["missing", "HE170001", "HE170001"]'])(
  "stored favorites recover from invalid or duplicated data: %s",
  (saved) => {
    localStorage.setItem(STORAGE_KEY, saved);
    renderApp("/favorites");
    const expectedCount = saved.includes("HE170001") ? 1 : 0;
    expect(screen.queryAllByRole("article")).toHaveLength(expectedCount);
    expect(screen.getByRole("link", { name: `Favorites (${expectedCount})` })).toBeInTheDocument();
  },
);
