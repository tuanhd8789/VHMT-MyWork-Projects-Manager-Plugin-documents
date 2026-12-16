# 08. Hướng dẫn Sử dụng theo Vai trò — `vn.vhmt.devpm`

> Sổ tay thao tác hằng ngày và hằng tuần dành riêng cho từng vai trò trong dự án.

---

## 1. Boss / Giám đốc / Lãnh đạo (`admin` / `leader`)

- **Phạm vi**: Xem toàn bộ dự án, theo dõi sức khoẻ danh mục (`green / amber / red`), duyệt báo cáo ngày của mọi nhân sự, phê duyệt yêu cầu/UC/dự toán/báo cáo định kỳ.
- **Công việc chính**:
  1. **Xem Danh mục Dự án (`#/portfolio`)**: Lọc dự án có sức khoẻ `amber`/`red`, kiểm tra SPI/CPI và số bug mở.
  2. **Duyệt Báo cáo Ngày ERP (`#/daily-approval`)**: Cuối ngày hoặc đầu giờ sáng hôm sau, xem danh sách task tổng được gom tự động theo từng nhân sự -> bấm **Duyệt cả ngày** (chuyển toàn bộ task tổng sang `Xong` trên Kanban Làm việc) hoặc **Trả lại** kèm lý do.
  3. **Phê duyệt & Ký chốt**: Duyệt Baseline yêu cầu (`#/requirements`), phiên bản UC (`#/uc`), Yêu cầu thay đổi (`CR`), Dự toán (`#/estimate`), và Báo cáo định kỳ (`#/periodic`).

---

## 2. Trưởng phòng / Trưởng bộ phận (`canCreateProject` & `approver`)

- **Phạm vi**: Khởi tạo dự án mới (`project.create`) và **duyệt báo cáo ngày** cho nhân sự thuộc phòng ban mình phụ trách (và các phòng ban con không có trưởng phòng riêng).
- **Công việc hằng ngày**:
  1. Mở **`#/daily-approval`** -> kiểm tra số lượng mục chờ duyệt (badge đỏ trên tab).
  2. Bấm vào 1 nhân sự để xem chi tiết từng dòng hoạt động (mã bug, testcase, task đã làm trong ngày) hoặc bấm thẳng **Duyệt cả ngày** trên dòng tổng hợp.
  3. Kiểm tra tải nguồn lực phòng ban tại **`#/resources`** để điều phối nhân sự khi có cảnh báo quá tải.

---

## 3. Quản trị dự án (`pm`)

- **Phạm vi**: Toàn quyền điều phối dự án được gán.
- **Nhịp làm việc**:
  - **Khởi tạo**: Tạo dự án -> Gán thành viên & vai trò (`#/team`) -> Thiết lập mốc (`milestones`) -> Cấu hình quy tắc gom task tổng ERP (`#/settings`).
  - **Hằng ngày**: Xem `#/dashboard` (task quá hạn, bắt đầu trễ, cảnh báo mở) -> Điều phối Kanban `#/tasks` -> Xử lý cảnh báo `#/alerts`.
  - **Hằng tuần**: Lập/đóng Sprint (`#/sprints`), kiểm tra `#/resources`, duyệt báo cáo tuần (`#/periodic`), chụp snapshot tiến độ (`#/progress`).

---

## 4. Phân tích nghiệp vụ (`ba`)

- **Phạm vi**: Toàn bộ lớp sản phẩm (`analysis.write`) và hồ sơ (`doc.write`).
- **Nhịp làm việc**:
  1. Dựng cây phân hệ (`#/modules`) và nhập Yêu cầu (`#/requirements`) — có thể dùng **AI tách yêu cầu** từ file TOR.
  2. Truy vết YC → UC (`#/traceability`), bảo đảm 100% yêu cầu `Must` được phủ.
  3. Đặc tả chi tiết 9 tab Use Case (`#/uc`): luồng chính/phụ, tác nhân, nhóm người dùng, giao diện đa nền tảng, CSDL (`#/entities` + ma trận CRUD), quan hệ đồ thị (`#/graph`).
  4. Khởi tạo NFR (`#/nfr`), soạn **BC KTKT** (`#/ktkt`) và **23 Hồ sơ nghiệm thu** (`#/dossiers`) với sự hỗ trợ của Trợ lý AI.

---

## 5. Lập trình viên (`dev`)

- **Phạm vi**: Thực thi công việc (`task.write`), sửa bug (`bug.write`), nộp báo cáo định kỳ (`report.write`).
- **Nhịp làm việc hằng ngày**:
  1. Mở **`#/myplan`** hoặc **`#/tasks`** (lọc "Việc của tôi") -> chuyển task sang **`Đang làm`** (hệ thống tự ghi `actual_start`).
  2. Hoàn thành checklist con -> log giờ thực tế (`task.logTime`) -> chuyển task sang **`Xem xét`** / **`Xong`**.
  3. Khi có Bug được giao (`#/bugs`): bấm **Tạo Fix Task** (nếu cần theo dõi trên Sprint) -> chuyển bug sang `in_progress` -> khi sửa xong chuyển `fixed` kèm mô tả nguyên nhân gốc, mã commit, bản build sửa.
  4. **Không cần gõ lại báo cáo cuối ngày**: 17:30 plugin tự động gom các task xong & bug đã sửa thành Task Tổng gửi sang Kanban Làm việc.

---

## 6. Kiểm thử viên (`tester`)

- **Phạm vi**: Quản lý testcase, chạy đợt kiểm thử (`test.write`), log & retest bug (`bug.write`).
- **Nhịp làm việc**:
  1. Tạo Testcase thủ công hoặc dùng **AI sinh testcase** từ Use Case (`#/testcases`, `#/uc`).
  2. Tạo **Đợt kiểm thử (`#/runs`)** gắn bản build & môi trường -> chấm `Pass / Fail / Blocked / Skip` cho từng case (hoặc import kết quả hiệu năng).
  3. Khi case `Fail`: tick **Tạo Bug ngay** để sinh `BUG-xxxx` kế thừa sẵn bước lỗi, kết quả mong đợi & thực tế.
  4. Khi Dev chuyển Bug sang `fixed`: mở `#/bugs` -> bấm **Retest** (`passed` -> tự động đóng `closed`; `failed` -> tự động mở lại `reopened` và tăng `reopen_count`).

---

## 7. Vận hành / Hạ tầng (`devops`) & Chuyên viên ATTT (`security`)

- **Phạm vi**: Môi trường, máy chủ, chứng chỉ, release/deploy (`deploy.write`), đánh giá ATTT (`security.write`).
- **Nhịp làm việc**:
  1. Khai báo môi trường `DEV/TEST/STAGING/PROD`, máy chủ, dịch vụ và tên miền/SSL (`#/envs`, `#/infra`) — theo dõi cảnh báo chứng chỉ sắp hết hạn.
  2. Khi chuẩn bị phát hành (`#/releases`): gom UC & Bug -> **Đóng băng (Freeze)** -> **Phát hành (Publish)** -> **Triển khai (`#/deploys`)** theo checklist. Nếu có sự cố sản xuất, ghi nhận tại `#/incidents`.
  3. Chuyên viên ATTT mở **`#/security`**: khởi tạo hồ sơ cấp độ -> đánh giá **27 tiêu chí TCVN 11930** -> với các mục `not_met`/`partial`, bấm **Tạo việc khắc phục** (`security.gapToTask`) để giao Dev/DevOps xử lý.

---

## 8. Kế toán / Tài chính (`accountant`)

- **Phạm vi**: Dự toán UCP, tính ngược TMĐT (`finance.write`), hợp đồng/thanh toán, hồ sơ nghiệm thu (`doc.write`).
- **Nhịp làm việc**:
  1. Kiểm tra định mức (`norm.list`) -> chạy **Ước lượng UCP** (`#/estimate`) hoặc **Tính ngược từ TMĐT** (`#/reverse`) -> áp thành dự toán và hiệu chỉnh cây khoản mục.
  2. Xuất file **Excel dự toán đa sheet** (`estimate.exportXlsx`) để trình duyệt.
  3. Theo dõi mốc hợp đồng, đợt tạm ứng/thanh toán (`#/contracts`) và phối hợp BA xuất bộ **23 Hồ sơ nghiệm thu** (`#/dossiers`).
