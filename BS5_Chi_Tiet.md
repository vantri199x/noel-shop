# Tổng hợp chi tiết các thuộc tính, lớp (Class) và API của Bootstrap 5 trong dự án Nhà Noel

Dự án **Nhà Noel** (`noel-shop`) sử dụng **Bootstrap 5.3.3** kết hợp với **Vue 3** trên 4 trang HTML (`Home.html`, `Detail_product.html`, `Cart.html`, `Login.html`), 1 tệp thành phần dùng chung (`js/app.js`) và 1 tệp CSS tùy biến (`css/style.css`).

Dưới đây là danh sách đầy đủ và chi tiết tất cả các tài nguyên, thuộc tính dữ liệu (`data-bs-*`), JavaScript API, hệ thống lưới (Grid), thành phần (Components) và lớp tiện ích (Utilities/Helpers) của Bootstrap 5 được bài sử dụng.

---

## 1. Nhúng thư viện & Cấu hình Responsive chuẩn BS5

| Thành phần / Thuộc tính | Giá trị / Đường dẫn | Nơi sử dụng | Công dụng trong bài |
| :--- | :--- | :--- | :--- |
| `<meta name="viewport">` | `width=device-width, initial-scale=1` | Tất cả 4 file `.html` | Thiết lập khung nhìn chuẩn mobile-first để hệ thống responsive của BS5 hoạt động chính xác. |
| Bootstrap CSS (CDN) | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css` | Tất cả 4 file `.html` | Nạp toàn bộ hệ thống Reset (Reboot), Grid, Components và Utilities của BS 5.3.3. |
| Bootstrap JS Bundle (CDN) | `https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js` | Tất cả 4 file `.html` | Nạp JS của BS 5.3.3 kèm sẵn **Popper.js** để vận hành Dropdown, Collapse, Tab, Modal, Carousel và ScrollSpy. |

---

## 2. Các thuộc tính HTML đặc trưng của Bootstrap 5 (`data-bs-*`)

Bootstrap 5 dùng tiền tố `data-bs-*` (thay cho `data-*` ở BS4) để điều khiển hành vi tương tác ngay trong HTML:

| Thuộc tính | Giá trị sử dụng | Nơi sử dụng | Ý nghĩa & Chức năng |
| :--- | :--- | :--- | :--- |
| `data-bs-toggle` | `"collapse"` | `js/app.js` (nút `.navbar-toggler`) | Đóng/mở vùng menu thu gọn (`#menu`) trên màn hình nhỏ. |
| `data-bs-toggle` | `"dropdown"` | `js/app.js` (mục *Sản phẩm*) | Kích hoạt menu thả xuống hiển thị danh sách danh mục. |
| `data-bs-toggle` | `"modal"` | `js/app.js` (component `product-card`) | Mở hộp thoại xem nhanh sản phẩm (`#quickView`). |
| `data-bs-toggle` | `"tab"` | `Home.html`, `Detail_product.html`, `Login.html` | Chuyển đổi qua lại giữa các khung nội dung Tab mà không cần tải lại trang. |
| `data-bs-target` | `"#menu"` | `js/app.js` | Trỏ nút hamburger tới khối `<div class="collapse navbar-collapse" id="menu">`. |
| `data-bs-target` | `"#quickView"` | `js/app.js` | Trỏ nút *Xem chi tiết* tới Modal có `id="quickView"`. |
| `data-bs-target` | `"#hero"` | `Home.html` | Trỏ 2 nút điều hướng Trước/Sau tới Carousel `#hero`. |
| `data-bs-target` | `"#t1"`, `"#t2"`, `"#t3"` | `Home.html` | Trỏ các nút tab *Cẩm nang trang trí* (Cây thông, Ánh sáng, Bàn tiệc) tới từng `.tab-pane`. |
| `data-bs-target` | `"#d1"`, `"#d2"`, `"#d3"` | `Detail_product.html` | Trỏ các nút tab chi tiết sản phẩm (Mô tả, Thông số, Bảo quản) tới từng `.tab-pane`. |
| `data-bs-target` | `"#in"`, `"#up"` | `Login.html` | Trỏ 2 nút tab *Đăng nhập* và *Đăng ký* tới 2 biểu mẫu tương ứng. |
| `data-bs-slide` | `"prev"`, `"next"` | `Home.html` | Điều khiển Carousel `#hero` lùi về slide trước (`prev`) hoặc sang slide kế tiếp (`next`). |
| `data-bs-dismiss` | `"modal"` | `js/app.js` (component `quick-view`) | Đóng Modal `#quickView` khi nhấn nút `X` (`.btn-close`) hoặc sau khi nhấn nút *Thêm vào giỏ*. |

*(Lưu ý hỗ trợ tiếp cận đi kèm theo chuẩn BS5: dự án kết hợp `aria-label`, `role="button"`, `role="status"` và `tabindex="-1"` trên Modal, Alert, Form và nút điều khiển).*

---

## 3. Khởi tạo bằng JavaScript API của Bootstrap 5

Trong hook `mounted()` của `Home.html`, bài gọi trực tiếp đối tượng toàn cục `bootstrap`:

1. **`new bootstrap.Carousel('#hero', { ride: 'carousel', interval: 4000 })`**
   - Khởi tạo băng chuyền `#hero`.
   - Thuộc tính cấu hình `ride: 'carousel'`: Tự động chạy chuyển slide ngay khi trang tải xong.
   - Thuộc tính cấu hình `interval: 4000`: Thời gian chờ giữa mỗi lần chuyển slide là `4000ms` (4 giây).
2. **`new bootstrap.ScrollSpy(document.body, { target: '#spy', offset: 120 })`**
   - Theo dõi vị trí cuộn của `document.body`.
   - Thuộc tính cấu hình `target: '#spy'`: Tự động gán/gỡ lớp `.active` cho các thẻ `<a class="nav-link">` bên trong `<nav id="spy">` tương ứng với mục (`#products`, `#tips`, `#contact`) đang hiển thị.
   - Thuộc tính cấu hình `offset: 120`: Bù trừ `120px` chiều cao của thanh menu cố định (`.sticky-top`) ở đầu trang khi tính vị trí cuộn.

---

## 4. Hệ thống Lưới & Bố cục (Layout, Grid & Gutters)

| Lớp (Class) | Nơi sử dụng | Vai trò bố cục |
| :--- | :--- | :--- |
| `.container` | `Home.html`, `Detail_product.html`, `Cart.html`, `Login.html`, `js/app.js` | Khung chứa căn giữa trang, tự động giới hạn chiều rộng tối đa theo từng kích thước màn hình. |
| `.row` | `Home.html`, `Detail_product.html`, `Cart.html`, `Login.html` | Hàng Flexbox bọc các cột Grid (`.col-*`). |
| `.col-6` | `Home.html`, `Detail_product.html` | Chiếm 6/12 cột → hiển thị **2 sản phẩm/hàng** trên điện thoại. |
| `.col-md-4` | `Home.html`, `Detail_product.html` | Từ breakpoint `md` (≥768px) chiếm 4/12 cột → hiển thị **3 sản phẩm/hàng**. |
| `.col-md-6` | `Detail_product.html`, `Login.html` | Từ `md` trở lên chiếm 6/12 cột (chia đôi vùng ảnh/thông tin sản phẩm; thu gọn khung đăng nhập trên tablet). |
| `.col-lg-3` | `Home.html`, `Detail_product.html` | Từ `lg` (≥992px) chiếm 3/12 cột cho thanh bên (`<aside>` bộ lọc hoặc danh mục). |
| `.col-lg-9` | `Home.html`, `Detail_product.html` | Từ `lg` trở lên chiếm 9/12 cột cho phần nội dung chính (`<main>`). |
| `.col-lg-8` | `Cart.html` | Từ `lg` trở lên chiếm 8/12 cột cho bảng danh sách sản phẩm trong giỏ. |
| `.col-lg-4` | `Cart.html` | Từ `lg` trở lên chiếm 4/12 cột cho khung biểu mẫu Thanh toán. |
| `.col-lg-5` | `Login.html` | Từ `lg` trở lên thu gọn khung Đăng nhập / Đăng ký còn 5/12 cột ở giữa màn hình. |
| `.g-3` | `Home.html`, `Detail_product.html` | Gutter (khoảng cách ngang & dọc) mức 3 (`1rem`) giữa các thẻ sản phẩm. |
| `.g-4` | `Home.html`, `Detail_product.html`, `Cart.html` | Gutter mức 4 (`1.5rem`) giữa cột chính và cột phụ (sidebar). |

---

## 5. Các Thành phần Giao diện (BS5 Components)

### 5.1. Navbar, Collapse & Dropdown (`js/app.js`)
- `.navbar`: Khởi tạo thanh điều hướng chuẩn BS5.
- `.navbar-expand-lg`: Thu gọn menu thành nút bấm hamburger dưới `992px`, dàn ngang đầy đủ từ `≥992px`.
- `.navbar-dark`: Chỉnh màu chữ, icon và viền nút hamburger sang tông sáng để nổi bật trên nền xanh thông tối (`--pine`).
- `.navbar-brand`: Tên/logo thương hiệu (*🎄 Nhà Noel*).
- `.navbar-toggler`, `.navbar-toggler-icon`: Nút bấm mở menu và biểu tượng 3 gạch ngang trên thiết bị di động.
- `.collapse`, `.navbar-collapse`: Khối bao bọc danh sách menu có hiệu ứng đóng/mở.
- `.navbar-nav`, `.nav-item`, `.nav-link`: Cấu trúc danh sách mục điều hướng và liên kết trên Navbar.
- `.dropdown`, `.dropdown-toggle`, `.dropdown-menu`, `.dropdown-item`: Tạo menu thả xuống kèm mũi tên chỉ báo cho mục *Sản phẩm*.

### 5.2. Carousel – Băng chuyền Banner (`Home.html`)
- `.carousel`, `.slide`: Khung slider có hiệu ứng trượt ngang mượt mà.
- `.carousel-inner`: Vùng chứa các slide.
- `.carousel-item`, `.active`: Từng mục slide; lớp `.active` được gán động cho slide đầu tiên (`:class="{active: i === 0}"`).
- `.carousel-control-prev`, `.carousel-control-prev-icon`: Nút và icon mũi tên chuyển về slide trước.
- `.carousel-control-next`, `.carousel-control-next-icon`: Nút và icon mũi tên chuyển sang slide kế tiếp.

### 5.3. Navs, Pills & Tabs (`Home.html`, `Detail_product.html`, `Login.html`)
- `.nav`, `.nav-pills`: Tạo menu dạng nút bo tròn (`#spy` ở `Home.html`) để hiển thị trạng thái mục đang xem cùng ScrollSpy.
- `.nav`, `.nav-tabs`: Tạo thanh chuyển tab có đường viền chân (`Home.html`, `Detail_product.html`, `Login.html`).
- `.nav-fill`: Chia đều toàn bộ chiều ngang cho 2 tab *Đăng nhập* và *Đăng ký* (`Login.html`).
- `.tab-content`: Khung chứa toàn bộ các trang nội dung tab.
- `.tab-pane`, `.fade`, `.show`, `.active`: Từng khung nội dung tab kèm hiệu ứng mờ dần (`.fade`); tab đang mở dùng `.show.active`.

### 5.4. Card – Thẻ sản phẩm & Khung biểu mẫu (`js/app.js`, `Cart.html`)
- `.card`: Khung thẻ có viền và bo góc mặc định của BS5.
- `.card-img-top`: Ảnh đặt ở đỉnh thẻ sản phẩm, tự bo hai góc trên khớp với `.card`.
- `.card-body`: Vùng đệm (padding) chuẩn chứa nội dung bên trong thẻ (ở `Cart.html` kết hợp trực tiếp `<form class="card card-body">`).

### 5.5. Modal – Hộp thoại xem nhanh (`js/app.js`)
- `.modal`, `.fade`: Lớp phủ hộp thoại toàn màn hình kèm hiệu ứng trượt/mờ khi đóng mở.
- `.modal-dialog`, `.modal-dialog-centered`: Khung hộp thoại được căn giữa theo cả chiều dọc lẫn chiều ngang màn hình.
- `.modal-content`, `.modal-header`, `.modal-title`, `.modal-body`, `.modal-footer`: Cấu trúc chuẩn 3 phần (tiêu đề, thân, chân) của Modal.
- `.btn-close`: Nút đóng chữ `×` chuẩn của BS5.

### 5.6. Buttons – Nút bấm (`Home.html`, `Detail_product.html`, `Cart.html`, `Login.html`, `js/app.js`)
- `.btn`: Lớp nền tảng định dạng nút bấm.
- `.btn-warning`: Nút màu vàng nổi bật (*Mua ngay* trên banner `Home.html`).
- `.btn-danger`: Nút màu đỏ cảnh báo (*Xóa* sản phẩm trong `Cart.html`).
- `.btn-outline-secondary`: Nút viền xám (*Trang chi tiết* trong Modal `js/app.js` và nút `−` / `+` số lượng ở `Cart.html`).
- `.btn-outline-success`: Nút viền xanh lá (*Xem giỏ hàng* ở `Detail_product.html`).
- `.btn-sm`: Biến thể nút kích thước nhỏ gọn cho các thao tác trên từng dòng bảng giỏ hàng (`Cart.html`).

### 5.7. Alert, Badge, Breadcrumb, List Group & Pagination
- **Alert**:
  - `.alert`, `.alert-success`: Thông báo nền xanh lá khi thêm vào giỏ (`js/app.js`) và khi đặt hàng thành công (`Cart.html`).
  - `.alert-info`: Thông báo nền xanh dương nhạt phản hồi kết quả đăng nhập/đăng ký (`Login.html`).
- **Badge**:
  - `.badge` (đi kèm `.bg-danger` trong `js/app.js`): Nhãn nhỏ hiển thị tổng số lượng mặt hàng ngay cạnh chữ *Giỏ hàng*.
- **Breadcrumb** (`Detail_product.html`):
  - `.breadcrumb`, `.breadcrumb-item`, `.active`: Thanh điều hướng phân cấp `Trang chủ / Tên sản phẩm`.
- **List Group** (`Detail_product.html`):
  - `.list-group`, `.list-group-item`, `.list-group-item-action`: Khung danh sách danh mục bên phải có hiệu ứng hover cho các thẻ `<a>`.
- **Pagination** (`Home.html`):
  - `.pagination`, `.page-item`, `.page-link`, `.active`: Thanh phân trang danh sách sản phẩm (6 sản phẩm/trang).

---

## 6. Biểu mẫu (Forms & Input Group)

| Lớp (Class) | Nơi sử dụng | Công dụng |
| :--- | :--- | :--- |
| `.form-control` | `Home.html`, `Detail_product.html`, `Cart.html`, `Login.html`, `js/app.js` | Định dạng đồng bộ các ô `<input>` (tìm kiếm, số lượng, họ tên, SĐT, địa chỉ, email, mật khẩu) với hiệu ứng focus viền xanh của BS5. |
| `.form-select` | `Home.html` | Định dạng thẻ `<select>` lọc theo danh mục và mức giá kèm mũi tên SVG chuẩn BS5. |
| `.form-label` | `js/app.js` | Định dạng khoảng cách chuẩn cho nhãn `<label>` ô nhập số lượng trong Modal. |
| `.input-group` | `Detail_product.html` | Ghép nối nhãn chữ và ô nhập số lượng thành một khối liền mạch. |
| `.input-group-text` | `Detail_product.html` | Khối nền xám chứa chữ *"Số lượng"* gắn liền phía trước `.form-control`. |

---

## 7. Nội dung, Kiểu chữ, Hình ảnh & Bảng (Content)

- **Kiểu chữ tiêu đề giả lập (`.h4`, `.h5`, `.h6`)**:
  - `.h4` trên `<h2 class="h4">` (`Cart.html`), `.h5` trên `<h2 class="h5">` (`js/app.js`), `.h6` trên `<h3 class="h6">` (`js/app.js`): Giữ đúng thứ bậc ngữ nghĩa HTML (`h2`, `h3`) nhưng hiển thị kích thước chữ nhỏ gọn tương ứng với cấp `h4`, `h5`, `h6`.
- **Hình ảnh (`.img-fluid`)**:
  - Dùng ở `Detail_product.html` và Modal `js/app.js`: Áp dụng `max-width: 100%; height: auto` giúp ảnh sản phẩm tự co giãn theo cột chứa.
- **Bảng dữ liệu (`.table`, `.table-responsive`)**:
  - Dùng ở `Cart.html`: `.table` tạo đường kẻ và khoảng đệm chuẩn cho bảng giỏ hàng; `.table-responsive` bọc ngoài giúp bảng cuộn ngang mượt trên màn hình hẹp mà không làm vỡ bố cục.

---

## 8. Nhóm Tiện ích & Helpers (Utilities & Helpers)

### 8.1. Helpers (Hỗ trợ bố cục & Tương tác)
- `.sticky-top` (`js/app.js`): Ghim `<header>` dính cố định ở mép trên trình duyệt khi cuộn trang.
- `.ratio`, `.ratio-16x9` (`Home.html`): Duy trì khung tỷ lệ khung hình 16:9 co giãn tự động cho `<iframe>` bản đồ Google Maps.
- `.link-light` (`js/app.js`): Định dạng thẻ `<a>` màu trắng sáng trên nền tối của `<footer>`.

### 8.2. Định vị & Kích thước (Position & Sizing)
- `.position-fixed`, `.bottom-0`, `.end-0` (`js/app.js`): Cố định thông báo *"Đã thêm vào giỏ hàng"* nổi ở góc dưới cùng bên phải màn hình (toast-like alert).
- `.h-100` (`js/app.js`): Đặt `height: 100%` cho `.card` để mọi thẻ sản phẩm trên cùng một hàng luôn cao bằng nhau dù tên dài ngắn khác nhau.
- `.w-100` (`Login.html`): Kéo giãn nút *Đăng nhập* / *Đăng ký* rộng 100% chiều ngang biểu mẫu.

### 8.3. Display & Flexbox
- `.d-flex`, `.flex-column` (`js/app.js`): Biến `.card-body` thành trục dọc Flexbox để kết hợp với `.mt-auto` đẩy nút *Xem chi tiết* sát đáy thẻ.
- `.flex-lg-column` (`Home.html`): Cho phép thanh `.nav-pills` nằm ngang trên màn hình nhỏ và tự chuyển thành xếp dọc từ màn hình `lg` trở lên.
- `.justify-content-center` (`Home.html`, `Login.html`): Căn giữa thanh phân trang và căn giữa cột biểu mẫu đăng nhập.

### 8.4. Khoảng cách (Spacing: Margin & Padding)
- **Margin**:
  - `.m-3`: Lề 4 phía `1rem` cho thông báo nổi góc màn hình (`js/app.js`).
  - `.mt-3`, `.mt-4`, `.mt-5`: Lề trên tạo nhịp thở giữa các khu vực nội dung và footer.
  - `.mt-auto`: Tự động đẩy nút bấm xuống cuối `.card-body` (`js/app.js`).
  - `.mb-2`, `.mb-3`: Lề dưới giữa các ô nhập liệu và thành phần lọc.
  - `.me-2`: Lề phải (`margin-right` trong LTR) tách ảnh nhỏ với tên sản phẩm (`Cart.html`) hoặc tách hai nút bấm (`Detail_product.html`).
  - `.ms-auto`: Đẩy khối `.navbar-nav` sang sát lề phải thanh điều hướng (`js/app.js`).
  - `.mx-2`: Lề trái & phải cho con số hiển thị số lượng giữa hai nút `−` và `+` (`Cart.html`).
- **Padding**:
  - `.p-3`, `.p-4`: Đệm 4 phía bên trong khung `.tab-content`.
  - `.py-4`: Đệm trên & dưới (`1.5rem`) cho `<section id="tips">` (`Home.html`) và `<footer>` (`js/app.js`).

### 8.5. Màu nền, Viền & Bo góc (Background, Borders & Radius)
- `.bg-white` (`Home.html`, `Detail_product.html`, `Cart.html`, `Login.html`): Nền trắng cho bảng giỏ hàng và khung nội dung tab nổi bật trên nền trang màu tuyết (`--snow: #f3f7f6`).
- `.bg-danger` (`js/app.js`): Nền đỏ cho `.badge` đếm số lượng giỏ hàng.
- `.border`, `.border-top-0` (`Home.html`, `Detail_product.html`, `Login.html`): Tạo khung viền 3 cạnh (trái, phải, dưới) và bỏ viền trên để nối liền mạch với đường kẻ chân của `.nav-tabs`.
- `.rounded` (`Detail_product.html`, `Cart.html`, `js/app.js`): Bo tròn nhẹ các góc ảnh sản phẩm.

### 8.6. Văn bản & Căn chỉnh dọc (Text & Vertical Align)
- `.text-center` (`js/app.js`): Căn giữa dòng chữ bản quyền ở `<footer>`.
- `.text-nowrap` (`Cart.html`): Ngăn cụm nút `− số lượng +` bị gãy dòng trên màn hình hẹp.
- `.fw-bold` (`Detail_product.html`): In đậm tiêu đề *"Danh mục"* trong `.list-group`.
- `.fs-3` (`Detail_product.html`), `.fs-4` (`Cart.html`): Phóng to cỡ chữ (`font-size`) cho giá sản phẩm và tổng tiền thanh toán.
- `.align-middle` (`Cart.html`): Căn giữa theo chiều dọc toàn bộ nội dung chữ, ảnh và nút bấm trong các dòng của `.table`.

---

## 9. Các tùy biến & Ghi đè lớp Bootstrap 5 trong `css/style.css`

Dự án giữ nguyên cấu trúc BS5 và chỉ ghi đè/mở rộng nhẹ trong `css/style.css` để mang màu sắc lễ hội Giáng Sinh:

1. **Ghi đè `.navbar` và `.navbar-brand`**: Đổi nền `.navbar` sang xanh lá thông (`--pine: #14452f`), màu chữ `.navbar-brand` sang vàng kim (`--gold: #e9b949`) và áp dụng font `'Baloo 2'`.
2. **Mở rộng biến thể nút `.btn-noel`**: Dùng kèm với lớp `.btn` của BS5 (`class="btn btn-noel"`), định nghĩa màu nền đỏ quả mọng (`--berry: #a4161a`), chữ trắng và trạng thái `:hover` / `:focus` (`#7f1014`).
3. **Đồng bộ Breakpoint `@media (max-width: 991px)`**: Khớp chính xác với ngưỡng dưới `lg` (`992px`) của BS5 để chuyển `.side` từ `position: sticky` về `position: static` khi cột `.col-lg-3` xếp chồng lên trên cột chính.
