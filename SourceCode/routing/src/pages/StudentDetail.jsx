/**
 * const navigate = useNavigate();

// Chuyển đến trang danh sách
navigate("/students");

// Quay lại trang trước
navigate(-1);

// Tiến đến trang tiếp theo trong lịch sử
navigate(1);

// Chuyển trang và thay thế lịch sử hiện tại
navigate("/login", { replace: true });

// Chuyển trang kèm dữ liệu state
navigate("/students", {
  state: { message: "Thêm thành công" }
});
 */

import { useParams } from "react-router-dom";

const StudentDetail = ({ student }) => {
  const { id } = useParams();

  return (
    <div>
      <span>{id}</span>
      <span>{student.name}</span>
      <Link to={`/students/${student.id}`}>View Detail</Link>
    </div>
  );
};
    
export default StudentDetail;
