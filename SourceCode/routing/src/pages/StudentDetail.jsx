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

import { useParams } from "react-router-dom"


const StudentDetail = () => {
    const {id} = useParams();

    return (
        <div>
            <h1>Student Details {window.location.pathname}</h1>
            <p>id: {id}</p>
        </div>
    );
}

export default StudentDetail;