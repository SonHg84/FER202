# Lab 3 — Student Management System

React, React Bootstrap và React Router. Dữ liệu lấy từ `src/data/student.js`.

## Chạy dự án

```bash
npm install
npm start
```

Mở http://localhost:3000. Dự án dùng dữ liệu cục bộ, không cần chạy JSON Server.

```bash
npm test -- --watchAll=false
npm run build
```

## Chức năng theo đề

1. **Home (`/`):** tiêu đề, tổng sinh viên, số lượng theo ngành SE/BA/MC và liên kết tới danh sách.
2. **Students (`/students`):** hiển thị bằng `StudentCard`, dùng `map()` và đếm số kết quả sau khi lọc.
3. **Search:** tìm tên ngay khi nhập, không phân biệt hoa thường; xóa từ khóa vẫn giữ bộ lọc ngành.
4. **Major:** All Majors, SE, BA, MC; kết hợp đồng thời với tìm kiếm.
5. **GPA:** Default, Low to High, High to Low; sắp xếp trên bản sao để giữ nguyên thứ tự dữ liệu gốc.
6. **Pagination:** tối đa 5 sinh viên/trang, Previous/Next, các nút số trang và thông tin trang hiện tại. Thay đổi tìm kiếm/ngành/sắp xếp sẽ về trang 1.
7. **Student Detail (`/students/:id`):** ID, họ tên, ngành, GPA; xử lý ID không tồn tại và quay lại danh sách kèm điều kiện đang xem.
8. **Favorites:** thêm/xóa, đếm trên thanh điều hướng và lưu LocalStorage qua hook `useFavorites`. Nhấn Favorites để xem các sinh viên đã lưu.

Các điều kiện tìm kiếm, lọc, sắp xếp và trang được lưu bằng URL search params.
Ví dụ: `/students?major=SE&sort=desc&page=2`.

Số sinh viên mỗi trang chỉnh tại `PAGE_SIZE` trong `src/pages/Students.jsx`.
Hiện đặt 4 theo cấu hình đã chỉnh; yêu cầu của đề là tối đa 5.

Giữ nguyên bộ dữ liệu 31 sinh viên đã có, bao gồm Hoang Van Son (HE191304).
Thống kê và số trang được tính theo dữ liệu thực tế, không cố định theo số trong hình minh họa.
Avatar dùng duy nhất ảnh `src/assets/sonhg84.jpg`, bo tròn bằng CSS.

## Cấu trúc chính

```text
src/
  assets/sonhg84.jpg
  components/
    Navbar.jsx
    StudentCard.jsx
    Pagination.jsx
  data/student.js
  hooks/useFavorites.jsx
  pages/
    Home.jsx
    Students.jsx
    StudentDetail.jsx
  App.js
  App.css
  index.js
```

