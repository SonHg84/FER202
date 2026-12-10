import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>404</h1>
      <p>Trang bạn tìm không tồn tại!</p>
      <Link to="/">Quay về trang chủ</Link>
    </div>
  );
}

export default NotFound;