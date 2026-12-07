import { useSearchParams } from "react-router-dom";

function StudentList({ students }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Lấy tham số từ URL
  const keyword = searchParams.get("keyword") || "";
  const status = searchParams.get("status") || "";

  // 2. Lấy danh sách status không trùng lặp
  const statuses = [
    ...new Set(students.map((s) => s.status))
  ];

  // 3. Hàm cập nhật URL
  const updateParam = (key, value) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }

      return params;
    });
  };

  // 4. Lọc dữ liệu
  const filteredStudents = students.filter((s) => {
    const matchKeyword = s.name
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const matchStatus =
      status === "" || s.status === status;

    return matchKeyword && matchStatus;
  });

  // 5. Hiển thị giao diện
  return (
    <div>
      <input
        value={keyword}
        placeholder="Search student..."
        onChange={(e) =>
          updateParam("keyword", e.target.value)
        }
      />

      <select
        value={status}
        onChange={(e) =>
          updateParam("status", e.target.value)
        }
      >
        <option value="">All Status</option>

        {statuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      {filteredStudents.map((s) => (
        <p key={s.id}>
          {s.name} - {s.status}
        </p>
      ))}
    </div>
  );
}

export default StudentList;