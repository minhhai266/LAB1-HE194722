# Lab 1 — Student Profile Card

Bài tập React: hiển thị hồ sơ sinh viên và danh sách bạn bè bằng JSX, `map()`, `useState` và xử lý sự kiện.

## Chạy ứng dụng

```sh
cd lab1
npm install
npm start
```

Mở http://localhost:3000. Nếu đã có `node_modules`, có thể bỏ qua `npm install`.

## Cấu trúc

- `src/data/student.js`: thông tin sinh viên, avatar, sở thích, trạng thái ban đầu.
- `src/data/friends.js`: 5 người bạn và trạng thái Follow ban đầu.
- `src/components/StudentProfile.js`: hồ sơ, sở thích dùng `map()`, chuyển Online/Offline bằng `useState`.
- `src/components/FriendList.js`: quản lý state danh sách và cập nhật từng bạn theo ID.
- `src/components/FriendItem.js`: tên, tuổi, địa chỉ và nút Follow/Unfollow.
- `src/App.js`: ghép các component.
- `src/App.css`: giao diện thích ứng với màn hình nhỏ.
- `public/avatar.svg`: avatar cục bộ, không cần mạng.

Đổi thông tin mẫu trong `student.js` thành thông tin cá nhân trước khi nộp. Theo đề, tên project khi nộp là `Lab1_MaSV` (thay `MaSV` bằng mã sinh viên của bạn) và nộp bằng link GitHub.

## Kiểm tra

```sh
npm test -- --watchAll=false
npm run build
```

Trạng thái Online/Offline và Follow/Unfollow được lưu trong React state; tải lại trang sẽ trở về dữ liệu ban đầu.
