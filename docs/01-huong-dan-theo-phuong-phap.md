# 07. Hướng dẫn Sử dụng theo Phương pháp Quản lý — `vn.vhmt.devpm`

> Plugin hỗ trợ 4 phương pháp quản lý (`projects.methodology`: `scrum` | `waterfall` | `hybrid` | `kanban`). Tuỳ thuộc tính chất dự án (Startup, Đầu tư công, Gia công, Bảo trì/Phái sinh), đội dự án chọn phương pháp phù hợp để bỏ qua các bước không cần thiết hoặc tuân thủ đầy đủ quy trình nghiệm thu.

---

## 1. Scrum / Agile (Startup & Phát triển Sản phẩm Lặp)

- **Phù hợp**: Dự án `startup`, sản phẩm nội bộ, yêu cầu thay đổi linh hoạt theo từng vòng 1–2 tuần.
- **Nhóm màn hình trọng tâm**: `#/requirements` → `#/usecases` → `#/backlog` → `#/sprints` → `#/tasks` → `#/runs` → `#/bugs` → `#/releases`.

### Quy trình vận hành từng Sprint
1. **Khởi tạo & Backlog**: BA/PM tạo dự án (`methodology: 'scrum'`), tách Yêu cầu thành Use Case (`#/traceability`), dùng nút **Tách thành công việc** (`uc.toBacklog`) để đẩy task vào Backlog (`#/backlog`).
2. **Lập kế hoạch Sprint (`#/sprints`)**: PM tạo Sprint mới (tên, mục tiêu, ngày bắt đầu/kết thúc, `capacity_hours`), kéo task từ Backlog vào Sprint, kiểm tra tải nguồn lực (`#/resources`), bấm **Bắt đầu Sprint** (`sprint.start`).
3. **Thực thi hằng ngày (`#/tasks`, `#/myplan`)**: Dev chuyển task sang `Đang làm` (hệ thống tự ghi `actual_start`), tick checklist, log giờ (`task.logTime`), chuyển `Xem xét` / `Xong`.
4. **Kiểm thử trong Sprint (`#/runs`, `#/bugs`)**: Tester chạy đợt test theo bản build, log bug nếu fail, Dev tạo `bug_fix` task và sửa trong Sprint; Tester `bug.retest`.
5. **Đóng Sprint & Phát hành (`#/sprints`, `#/releases`)**: PM xem biểu đồ **Burndown** & **Velocity**, bấm **Đóng Sprint** (`sprint.close` — task chưa xong tự động chuyển về Backlog hoặc Sprint kế tiếp); DevOps **Freeze → Publish** bản phát hành.
6. **Cuối ngày 17:30**: Plugin tự động gom hoạt động thành Task Tổng gửi sang Kanban Làm việc để Trưởng phòng duyệt 1 chạm.

---

## 2. Waterfall / Đầu tư công & Dự án Nhà nước

- **Phù hợp**: Dự án `short_term` theo hợp đồng/ngân sách nhà nước, đòi hỏi chặt chẽ hồ sơ pháp lý, dự toán UCP, thẩm định ATTT cấp độ và 23 hồ sơ nghiệm thu.
- **Nhóm màn hình trọng tâm**: `#/modules` → `#/requirements` → `#/nfr` → `#/traceability` → `#/uc` → `#/entities` → `#/estimate` / `#/reverse` → `#/ktkt` → `#/security` → `#/dossiers` → `#/contracts`.

### Quy trình 6 Giai đoạn Tuần tự
1. **Khởi tạo & Tổ chức (`#/portfolio`, `#/parties`)**: Khai báo Chủ đầu tư, Nhà thầu, Tư vấn, Tổ nghiệm thu/kỹ thuật (`acceptance_boards`), Mốc hợp đồng (`contract_milestones`) và TMĐT (`total_investment`).
2. **Phân tích & Chốt Baseline (`#/requirements`, `#/nfr`, `#/uc`)**:
   - Dùng **AI tách yêu cầu** từ TOR, nạp 13 nhóm NFR chuẩn (`nfr.init`), dùng AI viết minh chứng và gửi **Xác nhận theo bên** (`nfr.confirm`).
   - Chuyển YC → UC, hoàn thiện đặc tả 9 tab (tác nhân, nhóm người dùng, sơ đồ, giao diện Desktop/Mobile/Web, ma trận CRUD), tạo phiên bản `1.0`, chốt **Baseline** (`req.baseline`).
3. **Dự toán & Báo cáo KTKT (`#/reverse`, `#/estimate`, `#/ktkt`)**:
   - Nếu có sẵn TMĐT: chạy **Tính ngược TMĐT** (`reverse.calc`) để tìm chi phí phần mềm `G`, nỗ lực `E`, `AUCP` và phân bổ theo phân hệ, rồi bấm **Áp vào dự toán** (`reverse.apply`).
   - Hoặc tính xuôi **Dự toán UCP** (`estimate.ucp` → `estimate.create`), xuất Excel đa sheet.
   - Tạo **BC KTKT** (`ktkt.create`), gọi AI soạn các khối phân tích, duyệt từng khối và xuất `.docx`.
4. **Thi công, Kiểm thử & ATTT (`#/tasks`, `#/runs`, `#/security`)**:
   - Lập tiến độ Gantt/Timeline (`#/timeline`), chạy kiểm thử UAT/OAT (kể cả hiệu năng `run.perfImport`).
   - Đánh giá **27 tiêu chí ATTT TCVN 11930** (`#/security`), chuyển các tiêu chí chưa đạt thành task khắc phục (`security.gapToTask`).
5. **Nghiệm thu & 23 Hồ sơ (`#/dossiers`, `#/handover`, `#/contracts`)**:
   - Sinh tự động bộ **23 hồ sơ nghiệm thu** từ dữ liệu thật (`dossier.generate`), gọi AI hoàn thiện nhận xét, duyệt từng khối và đóng gói tải về `.zip` (`dossier.bundle`).
   - Ghi nhận đào tạo (`#/training`), bàn giao (`#/handover`) và đợt thanh toán (`payment.summary`).

---

## 3. Hybrid (Mốc Hợp đồng + Thực thi Sprint)

- **Phù hợp**: Dự án gia công/tích hợp có **mốc giao hàng & thanh toán cố định theo hợp đồng** nhưng đội kỹ thuật bên trong vẫn chạy **Sprint ngắn**.
- **Cách vận hành**:
  1. PM quản lý các **Mốc (`milestones`)** loại `phase / delivery / payment / acceptance` và **Baseline** trên `#/dashboard` và `#/contracts`.
  2. BA chốt yêu cầu & Use Case theo từng đợt bàn giao, gắn `milestone_id` vào Task và `release_id`.
  3. Đội Dev/Tester vẫn làm việc theo Sprint 2 tuần trên `#/sprints` và `#/tasks`; dùng **Đồ thị chức năng (`#/graph`)** và **Ma trận truy vết (`#/traceability`)** để kiểm soát tác động khi có **Yêu cầu thay đổi (`CR`)**.
  4. Theo dõi **SPI/CPI** trên `#/progress` để bảo đảm đạt mốc hợp đồng đúng hạn.

---

## 4. Kanban / Dự án Phái sinh & Bảo trì (`derivative`)

- **Phù hợp**: Dự án nâng cấp, bảo trì, hoặc triển khai cho khách hàng mới dựa trên sản phẩm lõi có sẵn (`type: 'derivative'`).
- **Cách vận hành**:
  1. **Tạo dự án phái sinh (`project.derive`)**:
     - Chọn **`reference` (Tham chiếu)** nếu chỉ muốn kế thừa tham chiếu các phân hệ/UC gốc mà không nhân bản dữ liệu.
     - Chọn **`fork` (Sao chép)** nếu cần tách nhánh độc lập toàn bộ cây phân hệ, tác nhân, Use Case, thực thể CSDL và ma trận CRUD (hệ thống tự remap ID và tiếp tục bộ đếm mã).
  2. **Vận hành luồng liên tục trên `#/tasks` (Kanban)**: Không cần tạo Sprint; công việc và Bug (`#/bugs`) chạy trực tiếp qua các cột `Ghi nhận → Cần làm → Đang làm → Xem xét → Xong`.
  3. **Kiểm soát phát hành & sự cố (`#/releases`, `#/incidents`, `#/infra`)**: Theo dõi chứng chỉ SSL sắp hết hạn, log sự cố sản xuất (`INC-01`) và phát hành bản vá nhanh.
