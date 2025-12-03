# Đặc Tả Nghiệp Vụ Phần Mềm "Đặt Chung Đê"

## 1. Tổng Quan Dự Án
**Tên ứng dụng**: Đặt Chung Đê  
**Mục đích**: Hỗ trợ nhóm bạn bè, đồng nghiệp thực hiện việc đặt mua chung (đồ ăn, uống, vật dụng...) và tự động tính toán, chia tiền, quản lý công nợ một cách minh bạch và tiện lợi.
**Nền tảng kỹ thuật**: Vue.js 3 (Vite), Pinia (State Management), Vue Router, LocalStorage (Persistence).

---

## 2. Các Phân Hệ Chức Năng (Modules)

### 2.1. Quản Lý Người Dùng & Bạn Bè (User & Friends)
*   **Đăng nhập/Đăng xuất**:
    *   Hệ thống sử dụng cơ chế đăng nhập đơn giản, lưu trữ thông tin người dùng hiện tại vào `localStorage`.
    *   Người dùng cần nhập tên để bắt đầu phiên làm việc.
*   **Quản lý bạn bè**:
    *   Người dùng có thể thêm bạn bè vào danh sách để gán đơn hàng.
    *   Có thể xóa bạn bè khỏi danh sách.
    *   Dữ liệu bạn bè được lưu trữ cục bộ.

### 2.2. Danh Mục Sản Phẩm (Product Catalog)
*   **Xem danh sách**: Hiển thị danh sách sản phẩm dạng bảng với hình ảnh, tên và giá.
*   **Thêm sản phẩm**:
    *   Cho phép thêm sản phẩm mới với Tên, Giá và Hình ảnh (upload file).
    *   Hỗ trợ xem trước hình ảnh khi upload.
*   **Sửa sản phẩm**: Cập nhật thông tin sản phẩm đã có.
*   **Thêm vào giỏ**:
    *   Cho phép chọn số lượng sản phẩm trước khi thêm.
    *   Nếu có nhiều giỏ hàng đang hoạt động, hệ thống sẽ yêu cầu chọn giỏ hàng đích.

### 2.3. Quản Lý Giỏ Hàng (Cart Management)
*   **Đa giỏ hàng**:
    *   Hỗ trợ tạo nhiều giỏ hàng khác nhau (ví dụ: "Bữa trưa", "Trà chiều").
    *   Cho phép đổi tên giỏ hàng.
    *   Chuyển đổi qua lại giữa các giỏ hàng để thao tác.
*   **Thao tác trong giỏ**:
    *   **Điều chỉnh số lượng**: Tăng/giảm số lượng món ăn trực tiếp trong giỏ. Nếu giảm về 0 sẽ tự động xóa món.
    *   **Gán người mua (Buyer Assignment)**: Mỗi món trong giỏ có thể được gán cho một người cụ thể (từ danh sách bạn bè hoặc chính mình).
    *   **Xóa món**: Loại bỏ món khỏi giỏ hàng.
*   **Thanh toán (Checkout)**:
    *   Chọn "Người trả tiền" (Payer) cho toàn bộ đơn hàng.
    *   Hệ thống tự động kiểm tra xem tất cả các món đã được gán người mua chưa.
    *   Khi thanh toán, hệ thống sẽ tạo ra các bản ghi công nợ (Debt) tương ứng giữa "Người mua" và "Người trả tiền".
    *   Trạng thái giỏ hàng chuyển từ `active` sang `paid`.

### 2.4. Bảng Tin Tài Chính (Financial Dashboard)
*   **Tổng quan số dư**:
    *   Hiển thị biểu đồ tròn (Pie Chart) thể hiện tỷ lệ thu/chi.
    *   Danh sách chi tiết số dư của từng người (Dương: Cần thu về, Âm: Cần trả đi).
*   **Lịch sử giao dịch**:
    *   Lưu trữ lịch sử các khoản nợ được tạo ra từ việc thanh toán giỏ hàng.
    *   Thông tin bao gồm: Ngày, Nội dung, Số tiền, Người nợ, Chủ nợ.

### 2.5. Cài Đặt & Tiện Ích (Settings & Utilities)
*   **Giao diện (Theme)**:
    *   Hỗ trợ chế độ Sáng (Light Mode) và Tối (Dark Mode).
    *   Nút chuyển đổi nhanh trên thanh tiêu đề (Header).
    *   Trạng thái được lưu lại cho lần truy cập sau.
*   **Đa ngôn ngữ (i18n)**:
    *   Hỗ trợ Tiếng Việt (mặc định) và Tiếng Anh.
    *   Chuyển đổi ngôn ngữ tức thì không cần tải lại trang.
*   **Thông báo (Toast Notifications)**:
    *   Hiển thị thông báo góc màn hình cho các thao tác thành công hoặc lỗi (Thêm giỏ, thanh toán, lỗi đăng nhập...).

---

## 3. Cấu Trúc Dữ Liệu & File (Technical Mapping)

### 3.1. Stores (Pinia) - `src/stores/`
*   **`user.js`**: Quản lý `currentUser` và danh sách `friends`.
*   **`product.js`**: Quản lý danh sách sản phẩm (`products`), các hành động CRUD.
*   **`cart.js`**:
    *   Quản lý danh sách `carts` và `activeCartId`.
    *   Logic tính toán tổng tiền (`total`).
    *   Logic thêm/sửa/xóa item trong giỏ.
    *   Logic `checkout` và chuyển trạng thái giỏ.
*   **`debt.js`**: Quản lý danh sách công nợ (`debts`), tính toán số dư (`getBalance`).
*   **`theme.js`**: Quản lý trạng thái giao diện (`light`/`dark`).
*   **`toast.js`**: Quản lý hàng đợi thông báo hiển thị lên màn hình.

### 3.2. Views (Pages) - `src/views/`
*   **`DashboardView.vue`**: Trang chủ, hiển thị biểu đồ và bảng công nợ.
*   **`FriendsView.vue`**: Trang quản lý danh sách bạn bè.
*   **`ProductsView.vue`**: Trang danh sách sản phẩm.
*   **`CartManagerView.vue`**: Trang quản lý danh sách các giỏ hàng.
*   **`LoginView.vue`**: Trang đăng nhập.

### 3.3. Components - `src/components/`
*   **`CartView.vue`**: Component hiển thị chi tiết một giỏ hàng (dùng trong `CartManagerView`).
*   **`ProductTable.vue`**: Bảng hiển thị sản phẩm, tích hợp nút thêm vào giỏ và chỉnh số lượng.
*   **`ProductSelectionModal.vue`**: Popup chọn sản phẩm (thường dùng khi thêm nhanh từ màn hình giỏ hàng).
*   **`AddProductModal.vue`**: Popup form thêm/sửa sản phẩm.
*   **`SelectCartModal.vue`**: Popup chọn giỏ hàng đích khi thêm sản phẩm.
*   **`FriendCard.vue`**: Thẻ hiển thị thông tin bạn bè.
*   **`ui/`**: Các component cơ bản (`BaseButton`, `BaseInput`, `BaseModal`, `BaseCard`, `ToastNotification`).

### 3.4. Layout - `src/layouts/`
*   **`MainLayout.vue`**:
    *   Khung sườn chính của ứng dụng.
    *   Chứa Sidebar (Menu trái).
    *   Chứa Header (Nút chuyển Theme, Ngôn ngữ).
    *   Chứa khu vực nội dung chính (`router-view`).

### 3.5. Cấu Hình Khác
*   **`src/i18n/index.js`**: File định nghĩa từ điển ngôn ngữ (EN/VI).
*   **`src/style.css`**: CSS toàn cục, định nghĩa biến màu sắc, dark mode, và các class tiện ích.

---

## 4. Quy Trình Nghiệp Vụ Chính (User Flows)

### 4.1. Quy trình Mua Hàng & Chia Tiền
1.  **Tạo Giỏ**: Người dùng vào "Giỏ hàng" -> Tạo giỏ mới (VD: "Trà sữa chiều").
2.  **Chọn Món**:
    *   Vào "Sản phẩm", chọn món và số lượng -> Thêm vào giỏ "Trà sữa chiều".
    *   Hoặc từ màn hình Giỏ hàng, bấm "Thêm" để chọn nhanh.
3.  **Gán Người Dùng**: Trong màn hình chi tiết giỏ hàng, với mỗi món, chọn tên người đặt (VD: Alice uống Trà đào, Bob uống Cafe).
4.  **Thanh Toán**:
    *   Chọn người trả tiền (VD: Charlie trả tiền trước cho cả nhóm).
    *   Bấm "Thanh toán".
5.  **Ghi Nợ**: Hệ thống tự động tạo các khoản nợ:
    *   Alice nợ Charlie tiền Trà đào.
    *   Bob nợ Charlie tiền Cafe.
6.  **Theo Dõi**: Vào "Tổng quan" để xem ai đang nợ ai bao nhiêu.

---
*Tài liệu được cập nhật tự động dựa trên mã nguồn hiện tại.*
