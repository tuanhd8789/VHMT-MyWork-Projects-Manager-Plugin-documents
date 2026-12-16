# 09. Luồng Tối giản để Làm việc Nhanh nhất (Fast-Track Workflows)

> Tổng hợp các quy trình **3–5 bước tối giản** giúp mỗi vai trò hoàn thành công việc tần suất cao trong **30 giây đến 5 phút**, không thao tác thừa và tự động đồng bộ báo cáo về ERP.

---

## Luồng 1: Dev — Quy trình 2 phút/ngày (Không cần viết báo cáo cuối ngày)
1. Mở **`#/myplan`** (hoặc `#/tasks` lọc *Việc của tôi*) → kéo task sang **`Đang làm`** *(1 giây — tự ghi `actual_start`)*.
2. Tick các mục checklist khi làm xong → bấm **Log giờ** nhập số giờ thực tế *(15 giây)*.
3. Kéo task sang **`Xong`** (hoặc đánh dấu bug **`Đã sửa`** kèm mã commit) *(5 giây)*.
4. **Kết quả tự động lúc 17:30**: Plugin tự gom thành Task Tổng trên Kanban Làm việc và gửi Trưởng phòng duyệt.

---

## Luồng 2: Tester — Log Bug & Retest trong 30 giây
1. Mở **`#/runs`** → chọn đợt test hiện tại → bấm **`Fail`** ở testcase lỗi.
2. Tick chọn **Tạo Bug ngay** → chọn mức độ (`critical`/`major`) → bấm **Lưu** *(hệ thống tự điền `expected`, bước lỗi, `build_found`, `usecase_id`)*.
3. Khi Dev sửa xong: lọc bug trạng thái `Đã sửa` trên **`#/bugs`** → bấm **Retest** → chọn `Đạt` (tự động `closed`) hoặc `Chưa đạt` (tự động `reopened`).

---

## Luồng 3: Trưởng phòng / Giám đốc — Duyệt Báo cáo Ngày trong 15 giây (1 Click)
1. Mở **`#/daily-approval`** (nhìn badge số người chờ duyệt).
2. Kiểm tra nhanh dòng tóm tắt từng nhân sự (VD: `Nguyễn Văn Dev · 16/12 · 2 task tổng · 5 mục`).
3. Bấm **Duyệt cả ngày** *(1 click — toàn bộ Task Tổng của nhân sự đó trên Kanban Làm việc lập tức chuyển sang `Xong`)*. Nếu thiếu minh chứng, bấm **Trả lại** + nhập lý do để gửi chat trực tiếp cho nhân sự.

---

## Luồng 4: BA — Từ văn bản TOR đến Bộ Testcase trong 5 phút (Nhờ AI)
1. Mở **`#/requirements`** → bấm **AI tách yêu cầu** → dán đoạn mô tả TOR → bấm **Nhập đã chọn**.
2. Mở **`#/traceability`** → chọn các yêu cầu chưa phủ → bấm **Chuyển thành UC** (hoặc **AI đề xuất UC**).
3. Mở chi tiết Use Case (**`#/uc`**) → bấm **AI sinh testcase** → lưu thẳng vào thư viện kiểm thử cho Tester.

---

## Luồng 5: Kế toán / PM — Tính ngược TMĐT ra Dự toán & BC KTKT trong 3 phút
1. Mở **`#/reverse`** → nhập **Tổng mức đầu tư (TMĐT)** (VD: `4.800.000.000` VNĐ) → bấm **Tính ngược** *(ra ngay chi phí phần mềm `G`, nỗ lực `E`, `AUCP` và phân bổ theo phân hệ)*.
2. Bấm **Áp vào dự toán** → tự động sinh bảng dự toán `top_down` hoàn chỉnh → bấm **Xuất Excel** (`.xlsx`).
3. Mở **`#/ktkt`** → bấm **Tạo bản thảo** (chọn dự toán vừa tạo) → bấm **AI soạn tất cả** → bấm **Xuất Word** (`.docx`).

---

## Luồng 6: PM — Kiểm soát Sức khoẻ Dự án đầu tuần trong 3 phút
1. Mở **`#/dashboard`** → kiểm tra 3 chỉ số: **SPI / CPI**, **Công việc quá hạn**, **Cảnh báo đỏ/cam**.
2. Mở **`#/resources`** → xem nhân sự nào vượt >100% công suất tuần để điều chuyển task.
3. Mở **`#/sprints`** → đóng Sprint cũ (tự chuyển task tồn sang Sprint mới) → bấm **Bắt đầu Sprint** mới.

---

## Luồng 7: DevOps — Đóng băng, Phát hành & Triển khai chuẩn chỉnh trong 2 phút
1. Mở **`#/releases`** → chọn bản phát hành (`1.0.0`) → bấm **Đóng băng (Freeze)** → bấm **Phát hành (Publish)** *(tự cập nhật mốc liên kết)*.
2. Chuyển sang **`#/deploys`** → bấm **Bắt đầu triển khai** chọn môi trường `PROD` → tick checklist xác nhận → bấm **Hoàn thành (Thành công)**.
