import { useState } from "react";

const Hobby = () => {
  const HOBBY_OPTIONS = [
    { id: "coding", label: "Lập trình" },
    { id: "gaming", label: "Chơi game" },
    { id: "reading", label: "Đọc sách" },
    { id: "travel", label: "Du lịch" },
  ];

  const [selectionHobbies, setSelectionHobbies] = useState("");

  const handleCheckBoxChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setSelectionHobbies((prev) => [...prev, value]);
    } else {
      setSelectionHobbies((prev) => prev.filter((item) => item !== value));
    }
  };
  console.log(selectionHobbies);
  return (
    <div >
      <h4>Chon so thich cua ban</h4>
      {HOBBY_OPTIONS.map((hobby) => (
        <label key={hobby.id} style={{ display: "block", marginBottom: "8px" }}>
          <input
            type="checkbox"
            value={hobby.id}
            checked={selectionHobbies.includes(hobby.id)}
            onChange={handleCheckBoxChange}
          ></input>

          {hobby.id}
        </label>
      ))}

      <p>Mang da chon: {JSON.stringify(selectionHobbies)}</p>
    </div>
  );
};

export default Hobby;
