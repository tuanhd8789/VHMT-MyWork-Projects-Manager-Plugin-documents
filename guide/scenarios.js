'use strict';

window.GUIDE_SCENARIOS = [
  // ── AXIS 1: METHODOLOGY ───────────────────────────────────────────
  {
    id: 'method-scrum',
    axis: 'method',
    title: 'Scrum / Agile (Sprint 1–2 tuần)',
    badge: 'Startup · Sản phẩm lặp',
    desc: 'Backlog → Lập Sprint theo Capacity → Thực thi Kanban → Đóng Sprint & Release.',
    steps: [
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Sprint',
        target: '[data-tour="btn-start-sprint"]',
        time: '15 giây',
        title: '1. Chốt kế hoạch & Bắt đầu Sprint',
        text: 'Sau khi kéo task từ Backlog vào Sprint đạt mức Capacity (80h), bấm "Bắt đầu Sprint" để mở vòng lặp.',
        tip: 'Mẹo: Hệ thống tự ghi nhận vận tốc (Velocity) và vẽ biểu đồ Burndown ngay khi Sprint bắt đầu.',
        actionLabel: 'Bắt đầu Sprint',
        mutate: (st) => { st.sprintActive = true; }
      },
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Công việc',
        target: '[data-tour="kanban-card-1"]',
        time: '10 giây',
        title: '2. Thực thi trên Kanban độc lập',
        text: 'Bấm vào thẻ công việc CV-0102 để chuyển sang "Đang làm" (tự ghi actual_start) và log giờ thực tế.',
        tip: 'Mẹo: Task kỹ thuật nằm riêng trong plugin, không làm rối Kanban chung của công ty.',
        actionLabel: 'Chuyển Đang làm',
        mutate: (st) => { st.taskMoved = true; }
      },
      {
        screen: 'runs',
        group: 'Kiểm thử',
        subtab: 'Đợt test',
        target: '[data-tour="btn-fail-bug"]',
        time: '20 giây',
        title: '3. Kiểm thử & Tạo Bug ngay khi Fail',
        text: 'Trong Đợt test bản build 1.2.0, bấm "Fail + Bug" ở testcase lỗi để tự động mở Bug kế thừa bước tái hiện.',
        tip: 'Mẹo: Không cần gõ lại Expected/Actual và mã Use Case.',
        actionLabel: 'Ghi nhận Fail',
        mutate: (st) => { st.bugCreated = true; }
      },
      {
        screen: 'releases',
        group: 'Triển khai',
        subtab: 'Phát hành',
        target: '[data-tour="btn-publish-rel"]',
        time: '15 giây',
        title: '4. Đóng băng & Phát hành (Release)',
        text: 'Khi bug blocker đã đóng, bấm "Phát hành" bản 1.2.0 để chốt phạm vi và cập nhật mốc bàn giao.',
        tip: 'Mẹo: Tự động ghi nhận hoạt động triển khai cho báo cáo cuối ngày 17:30.'
      }
    ]
  },
  {
    id: 'method-waterfall',
    axis: 'method',
    title: 'Waterfall / Đầu tư công',
    badge: 'Dự án Nhà nước',
    desc: 'TOR → Use Case → Tính ngược TMĐT → BC KTKT → ATTT Cấp 3 → 23 Hồ sơ.',
    steps: [
      {
        screen: 'requirements',
        group: 'Phân tích',
        subtab: 'Yêu cầu',
        target: '[data-tour="btn-ai-split"]',
        time: '1 phút',
        title: '1. AI tách Yêu cầu từ văn bản TOR',
        text: 'Bấm "AI tách yêu cầu" và dán nội dung hồ sơ mời thầu/TOR để AI bóc tách thành danh sách YC chuẩn.',
        tip: 'Mẹo: Sau khi duyệt yêu cầu, bấm "Chốt Baseline" để khoá phạm vi hợp đồng.'
      },
      {
        screen: 'reverse',
        group: 'Hồ sơ & Dự toán',
        subtab: 'Tính ngược TMĐT',
        target: '[data-tour="btn-reverse-calc"]',
        time: '30 giây',
        title: '2. Tính ngược từ Tổng mức đầu tư (TMĐT)',
        text: 'Nhập TMĐT mục tiêu (4,8 tỷ) và bấm "Tính ngược" để giải lặp tìm chi phí phần mềm G, nỗ lực E và AUCP.',
        tip: 'Mẹo: Bấm "Áp vào dự toán" để sinh ngay cây khoản mục dự toán và xuất Excel.',
        mutate: (st) => { st.reverseDone = true; }
      },
      {
        screen: 'security',
        group: 'ATTT',
        subtab: 'Hồ sơ & Kiểm tra',
        target: '[data-tour="btn-gap-task"]',
        time: '20 giây',
        title: '3. Đánh giá 27 tiêu chí ATTT TCVN 11930',
        text: 'Với tiêu chí chưa đạt (not_met), bấm "Tạo việc" để chuyển thành công việc khắc phục cho DevOps.',
        tip: 'Mẹo: Hỗ trợ xuất bảng kiểm tra theo bên liên quan (Chủ đầu tư / Nhà thầu).'
      },
      {
        screen: 'ktkt',
        group: 'Hồ sơ & Dự toán',
        subtab: 'BC KTKT & 23 Hồ sơ',
        target: '[data-tour="btn-ai-ktkt"]',
        time: '1 phút',
        title: '4. AI soạn BC KTKT & Đóng gói 23 Hồ sơ',
        text: 'Bấm "AI soạn khối" để trợ lý AI viết thuyết minh từ số liệu thật, duyệt từng khối và xuất .docx / .zip.',
        tip: 'Mẹo: Số liệu bảng biểu lấy trực tiếp từ dự toán và danh sách Use Case đã chốt.'
      }
    ]
  },
  {
    id: 'method-hybrid',
    axis: 'method',
    title: 'Hybrid (Mốc Hợp đồng + Sprint)',
    badge: 'Gia công & Tích hợp',
    desc: 'Quản lý Mốc nghiệm thu & CR bên ngoài, thực thi Sprint linh hoạt bên trong.',
    steps: [
      {
        screen: 'dashboard',
        group: 'Tổng quan',
        subtab: 'Tổng quan dự án',
        target: '[data-tour="kpi-evm"]',
        time: '15 giây',
        title: '1. Theo dõi SPI / CPI & Mốc hợp đồng',
        text: 'Kiểm tra chỉ số SPI/CPI và mốc bàn giao trên Dashboard để chắc chắn tiến độ không lệch hợp đồng.',
        tip: 'Mẹo: SPI < 0.90 sẽ chuyển sang cảnh báo vàng hoặc đỏ.'
      },
      {
        screen: 'uc',
        group: 'Phân tích',
        subtab: 'Chi tiết Use Case',
        target: '[data-tour="uc-drawer-tabs"]',
        time: '20 giây',
        title: '2. Kiểm soát thay đổi (CR) trên Use Case 9 Tab',
        text: 'Mở Drawer chi tiết Use Case để tạo phiên bản mới (v1.1) gắn Yêu cầu thay đổi (CR) và đối chiếu Diff.',
        tip: 'Mẹo: 9 tab bao phủ trọn vẹn Đặc tả, UCP, Sơ đồ, Giao diện, CRUD, Quan hệ, Phiên bản, Test, Task.',
        mutate: (st) => { st.ucDrawerOpen = true; }
      },
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Công việc',
        target: '[data-tour="kanban-card-1"]',
        time: '15 giây',
        title: '3. Thực thi Sprint gắn Mốc bàn giao',
        text: 'Dev thực thi task trong Sprint như Scrum; mỗi task đều liên kết ngược về Mốc hợp đồng tương ứng.',
        tip: 'Mẹo: PM dễ dàng lọc các task thuộc Mốc UAT sắp tới.'
      }
    ]
  },
  {
    id: 'method-kanban',
    axis: 'method',
    title: 'Kanban / Dự án Phái sinh',
    badge: 'Bảo trì & Kế thừa',
    desc: 'Tạo dự án Fork/Reference từ sản phẩm lõi và vận hành luồng Kanban liên tục.',
    steps: [
      {
        screen: 'portfolio',
        group: 'Tổng quan',
        subtab: 'Danh mục dự án',
        target: '[data-tour="btn-derive"]',
        time: '20 giây',
        title: '1. Tạo dự án Phái sinh (Fork / Reference)',
        text: 'Bấm "Tạo dự án con" trên dự án gốc để kế thừa cây phân hệ, Use Case, thực thể CSDL và ma trận CRUD.',
        tip: 'Mẹo: Chọn Fork để tách nhánh sửa độc lập; chọn Reference để chỉ tham chiếu.'
      },
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Công việc',
        target: '[data-tour="kanban-card-1"]',
        time: '15 giây',
        title: '2. Vận hành luồng Kanban liên tục',
        text: 'Không cần tạo Sprint: kéo thả trực tiếp công việc và yêu cầu bảo trì qua các cột trạng thái.',
        tip: 'Mẹo: Có thể tuỳ biến cột trạng thái riêng cho từng dự án.'
      }
    ]
  },

  // ── AXIS 2: ROLE ──────────────────────────────────────────────────
  {
    id: 'role-pm',
    axis: 'role',
    title: 'Quản trị dự án (PM)',
    badge: 'pm · Toàn quyền dự án',
    desc: 'Điều phối Dashboard EVM, Sprint, Nguồn lực và Quy tắc Task Tổng ERP.',
    steps: [
      {
        screen: 'dashboard',
        group: 'Tổng quan',
        subtab: 'Tổng quan dự án',
        target: '[data-tour="kpi-evm"]',
        time: '20 giây',
        title: '1. Kiểm tra Sức khoẻ & EVM hằng ngày',
        text: 'Theo dõi dải chỉ số SPI/CPI, số task quá hạn và cảnh báo đang mở trên đầu màn hình Tổng quan.',
        tip: 'Mẹo: Bấm "Chụp số liệu" để lưu snapshot tiến độ tức thời.'
      },
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Sprint',
        target: '[data-tour="btn-start-sprint"]',
        time: '20 giây',
        title: '2. Điều phối Sprint & Tải nguồn lực',
        text: 'Phân bổ task vào Sprint vừa với năng lực đội ngũ và kiểm soát quá tải.',
        tip: 'Mẹo: Chuyển sang tab Nguồn lực để xem biểu đồ giờ kế hoạch vs thực tế.'
      },
      {
        screen: 'approval',
        group: 'Duyệt ngày',
        subtab: 'Duyệt báo cáo ngày',
        target: '[data-tour="btn-sync-now"]',
        time: '15 giây',
        title: '3. Kiểm tra đồng bộ Task Tổng ERP',
        text: 'Nếu cần gửi báo cáo trước 17:30, bấm "Đồng bộ ngay" để gom toàn bộ hoạt động trong ngày sang ERP.',
        tip: 'Mẹo: Có thể cấu hình chế độ "live" cho các loại hoạt động khẩn.'
      }
    ]
  },
  {
    id: 'role-ba',
    axis: 'role',
    title: 'Phân tích nghiệp vụ (BA)',
    badge: 'ba · Lớp sản phẩm & Hồ sơ',
    desc: 'AI tách TOR → Ma trận truy vết → Use Case 9 tab → BC KTKT.',
    steps: [
      {
        screen: 'requirements',
        group: 'Phân tích',
        subtab: 'Yêu cầu',
        target: '[data-tour="btn-ai-split"]',
        time: '45 giây',
        title: '1. Tách Yêu cầu tự động bằng AI',
        text: 'Dán tài liệu TOR vào popup "AI tách yêu cầu" để sinh danh sách yêu cầu có mã YC-xxx và mức MoSCoW.',
        tip: 'Mẹo: Luôn kiểm tra độ phủ trên Ma trận truy vết sau khi nhập.'
      },
      {
        screen: 'uc',
        group: 'Phân tích',
        subtab: 'Chi tiết Use Case',
        target: '[data-tour="uc-drawer-tabs"]',
        time: '30 giây',
        title: '2. Hoàn thiện Đặc tả Use Case 9 Tab',
        text: 'Mở Drawer Use Case để điền luồng chính/phụ, ánh xạ bảng CSDL (CRUD), giao diện Desktop/Mobile/Web.',
        tip: 'Mẹo: Điểm UCP của dự toán được tính tự động từ bảng Use Case này.',
        mutate: (st) => { st.ucDrawerOpen = true; }
      },
      {
        screen: 'ktkt',
        group: 'Hồ sơ & Dự toán',
        subtab: 'BC KTKT & 23 Hồ sơ',
        target: '[data-tour="btn-ai-ktkt"]',
        time: '1 phút',
        title: '3. Soạn BC KTKT & Xuất 23 Hồ sơ (.docx)',
        text: 'Gọi AI soạn các khối thuyết minh và bấm Xuất Word để tải về bản thảo chuẩn định dạng.',
        tip: 'Mẹo: Hỗ trợ duyệt từng khối nội dung trước khi xuất file chính thức.'
      }
    ]
  },
  {
    id: 'role-dev',
    axis: 'role',
    title: 'Lập trình viên (Dev)',
    badge: 'dev · Thực thi & Sửa Bug',
    desc: 'Nhận việc trên Kanban, log giờ công và tạo Fix Task từ Bug.',
    steps: [
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Công việc',
        target: '[data-tour="kanban-card-1"]',
        time: '15 giây',
        title: '1. Chuyển việc sang Đang làm',
        text: 'Bấm vào thẻ CV-0102 để chuyển sang "Đang làm". Hệ thống tự ghi nhận actual_start và tính tiến độ checklist.',
        tip: 'Mẹo: Khi kéo sang Xong, plugin tự ghi nhận hoạt động để 17:30 gửi ERP.',
        mutate: (st) => { st.taskMoved = true; }
      },
      {
        screen: 'runs',
        group: 'Kiểm thử',
        subtab: 'Quản lý Bug',
        target: '[data-tour="bug-fix-btn"]',
        time: '15 giây',
        title: '2. Sửa Bug & Ghi nhận Commit',
        text: 'Mở Bug được giao, bấm "Đã sửa" và nhập mã commit + bản build để Tester tiến hành Retest.',
        tip: 'Mẹo: Có thể bấm "Tạo Fix Task" để theo dõi giờ công sửa bug trên Sprint.'
      }
    ]
  },
  {
    id: 'role-tester',
    axis: 'role',
    title: 'Kiểm thử viên (Tester)',
    badge: 'tester · Testcase, Run, Bug',
    desc: 'Chạy đợt kiểm thử, tạo Bug khi Fail và Retest đóng Bug.',
    steps: [
      {
        screen: 'runs',
        group: 'Kiểm thử',
        subtab: 'Đợt test',
        target: '[data-tour="btn-fail-bug"]',
        time: '20 giây',
        title: '1. Chấm Đợt test & Log Bug tức thì',
        text: 'Bấm "Fail + Bug" ở dòng testcase bị lỗi để mở form tạo Bug đã điền sẵn bước lỗi và kết quả mong đợi.',
        tip: 'Mẹo: Trạng thái Bug và Testcase tự động phản chiếu về Task Tổng cuối ngày.',
        mutate: (st) => { st.bugCreated = true; }
      },
      {
        screen: 'runs',
        group: 'Kiểm thử',
        subtab: 'Quản lý Bug',
        target: '[data-tour="bug-retest-btn"]',
        time: '10 giây',
        title: '2. Retest Bug đã sửa',
        text: 'Bấm "Retest Đạt" để tự động đóng Bug (closed), hoặc "Chưa đạt" để mở lại (reopened).',
        tip: 'Mẹo: Hệ thống tự động đếm số lần reopen_count để đánh giá chất lượng fix.',
        mutate: (st) => { st.bugClosed = true; }
      }
    ]
  },
  {
    id: 'role-devops',
    axis: 'role',
    title: 'DevOps & An toàn thông tin',
    badge: 'devops · security',
    desc: 'Kiểm tra ATTT 27 tiêu chí TCVN 11930, Release & Deploy.',
    steps: [
      {
        screen: 'security',
        group: 'ATTT',
        subtab: 'Hồ sơ & Kiểm tra',
        target: '[data-tour="btn-gap-task"]',
        time: '20 giây',
        title: '1. Chuyển Gap ATTT thành Task khắc phục',
        text: 'Trong bảng 27 tiêu chí ATTT cấp độ 3, bấm "Tạo việc" tại mục chưa đạt để gắn trách nhiệm xử lý.',
        tip: 'Mẹo: Máy chủ trong plugin chỉ lưu credentials_ref, tuyệt đối không lưu mật khẩu thô.'
      },
      {
        screen: 'releases',
        group: 'Triển khai',
        subtab: 'Phát hành',
        target: '[data-tour="btn-publish-rel"]',
        time: '15 giây',
        title: '2. Đóng băng & Phát hành phiên bản',
        text: 'Bấm "Phát hành" để công bố bản build chính thức và sẵn sàng chạy checklist Deploy lên PROD.',
        tip: 'Mẹo: Hệ thống tự cảnh báo khi chứng chỉ SSL/Domain sắp hết hạn.'
      }
    ]
  },
  {
    id: 'role-accountant',
    axis: 'role',
    title: 'Kế toán & Tài chính',
    badge: 'accountant · Dự toán & TMĐT',
    desc: 'Tính ngược từ TMĐT, lập dự toán UCP và xuất Excel đa sheet.',
    steps: [
      {
        screen: 'reverse',
        group: 'Hồ sơ & Dự toán',
        subtab: 'Tính ngược TMĐT',
        target: '[data-tour="btn-reverse-calc"]',
        time: '25 giây',
        title: '1. Giải bài toán Tính ngược từ TMĐT',
        text: 'Nhập Tổng mức đầu tư và bấm "Tính ngược" để tìm giá trị phần mềm G và phân bổ cho các phân hệ.',
        tip: 'Mẹo: Kết quả hội tụ chính xác tới từng đồng và có phần đọc số thành chữ.',
        mutate: (st) => { st.reverseDone = true; }
      },
      {
        screen: 'ktkt',
        group: 'Hồ sơ & Dự toán',
        subtab: 'BC KTKT & 23 Hồ sơ',
        target: '[data-tour="btn-export-xlsx"]',
        time: '10 giây',
        title: '2. Xuất Excel Dự toán & Hồ sơ Thanh toán',
        text: 'Bấm "Xuất Excel" để tải bảng tổng hợp dự toán kèm các sheet diễn giải TAW, TBF, TCF, EF.',
        tip: 'Mẹo: Dữ liệu dự toán được dùng trực tiếp trong BC KTKT.'
      }
    ]
  },
  {
    id: 'role-approver',
    axis: 'role',
    title: 'Trưởng phòng / Giám đốc',
    badge: 'Duyệt báo cáo ngày · 1 Click',
    desc: 'Kiểm soát Task Tổng cuối ngày của toàn bộ nhân sự thuộc phòng ban.',
    steps: [
      {
        screen: 'approval',
        group: 'Duyệt ngày',
        subtab: 'Duyệt báo cáo ngày',
        target: '[data-tour="btn-approve-all"]',
        time: '15 giây',
        title: '1. Duyệt cả ngày chỉ với 1 Click',
        text: 'Xem dòng tổng hợp của từng nhân sự trong phòng, bấm "Duyệt cả ngày" để chuyển toàn bộ Task Tổng trên Kanban Làm việc sang Xong.',
        tip: 'Mẹo: Nếu thiếu minh chứng, bấm "Trả lại" + nhập lý do để gửi tin nhắn chat nội bộ cho nhân sự.',
        mutate: (st) => { st.dayApproved = true; }
      }
    ]
  },

  // ── AXIS 3: FAST-TRACK ───────────────────────────────────────────
  {
    id: 'fast-dev',
    axis: 'fast',
    title: 'Dev: 2 phút/ngày (Zero EOD typing)',
    badge: 'Nhanh nhất · 3 bước',
    desc: 'Kéo task Đang làm → Xong. Không cần gõ báo cáo cuối ngày.',
    steps: [
      {
        screen: 'tasks',
        group: 'Công việc',
        subtab: 'Công việc',
        target: '[data-tour="kanban-card-1"]',
        time: '10 giây',
        title: 'Bước 1: Kéo thẻ sang Đang làm / Xong',
        text: 'Bấm vào thẻ CV-0102 để cập nhật trạng thái thực tế. Mọi mốc thời gian tự động ghi nhận.',
        tip: 'Tiết kiệm 10 phút gõ báo cáo mỗi chiều.',
        mutate: (st) => { st.taskMoved = true; }
      },
      {
        screen: 'approval',
        group: 'Duyệt ngày',
        subtab: 'Duyệt báo cáo ngày',
        target: '[data-tour="erp-row-dev"]',
        time: 'Tự động 17:30',
        title: 'Bước 2: 17:30 Tự động gom thành Task Tổng ERP',
        text: 'Plugin tự tạo Task Tổng "[HSCV] Hoàn thành task · 16/12" kèm checklist chi tiết trên Kanban Làm việc.',
        tip: 'Nếu hoàn thành thêm việc sau khi duyệt, checklist tự đánh dấu "bổ sung sau duyệt".'
      }
    ]
  },
  {
    id: 'fast-approver',
    axis: 'fast',
    title: 'Trưởng phòng: Duyệt ngày 15 giây',
    badge: '1 Click · 15 giây',
    desc: 'Mở Duyệt báo cáo ngày → Bấm Duyệt cả ngày → Xong.',
    steps: [
      {
        screen: 'approval',
        group: 'Duyệt ngày',
        subtab: 'Duyệt báo cáo ngày',
        target: '[data-tour="btn-approve-all"]',
        time: '15 giây',
        title: 'Bấm "Duyệt cả ngày" cho nhân sự',
        text: 'Toàn bộ Task Tổng của nhân sự trong ngày lập tức chuyển sang trạng thái Xong trên Kanban Làm việc.',
        tip: 'Giám đốc và Boss có thể duyệt cho toàn công ty.',
        mutate: (st) => { st.dayApproved = true; }
      }
    ]
  },
  {
    id: 'fast-tester',
    axis: 'fast',
    title: 'Tester: Log Bug & Retest 30 giây',
    badge: '30 giây · 2 bước',
    desc: 'Fail case tự tạo Bug, Retest Đạt tự đóng Bug.',
    steps: [
      {
        screen: 'runs',
        group: 'Kiểm thử',
        subtab: 'Đợt test',
        target: '[data-tour="btn-fail-bug"]',
        time: '15 giây',
        title: 'Bước 1: Chấm Fail + Tạo Bug ngay',
        text: 'Bấm "Fail + Bug" trên dòng testcase lỗi để tự sinh mã BUG-0015 đầy đủ ngữ cảnh.',
        tip: 'Không phải chuyển qua lại giữa màn hình Test Run và Bug.',
        mutate: (st) => { st.bugCreated = true; }
      },
      {
        screen: 'runs',
        group: 'Kiểm thử',
        subtab: 'Quản lý Bug',
        target: '[data-tour="bug-retest-btn"]',
        time: '15 giây',
        title: 'Bước 2: Retest Đạt → Tự động Đóng',
        text: 'Bấm "Retest Đạt" khi kiểm tra lại thành công; trạng thái Bug chuyển ngay sang Đã đóng.',
        tip: 'Checklist trên Task Tổng ERP cũng tự tick [Đã đóng].',
        mutate: (st) => { st.bugClosed = true; }
      }
    ]
  },
  {
    id: 'fast-ba',
    axis: 'fast',
    title: 'BA: AI TOR → Use Case trong 5 phút',
    badge: 'AI Hỗ trợ · 2 bước',
    desc: 'Dùng AI tách yêu cầu từ TOR rồi mở Drawer Use Case 9 tab.',
    steps: [
      {
        screen: 'requirements',
        group: 'Phân tích',
        subtab: 'Yêu cầu',
        target: '[data-tour="btn-ai-split"]',
        time: '2 phút',
        title: 'Bước 1: AI tách yêu cầu từ văn bản TOR',
        text: 'Bấm "AI tách yêu cầu" để hệ thống tự đề xuất danh sách chức năng kèm mức độ MoSCoW.',
        tip: 'Giảm 80% thời gian nhập liệu thủ công từ file Word.'
      },
      {
        screen: 'uc',
        group: 'Phân tích',
        subtab: 'Chi tiết Use Case',
        target: '[data-tour="uc-drawer-tabs"]',
        time: '3 phút',
        title: 'Bước 2: Hoàn thiện & Chốt Use Case',
        text: 'Điền nhanh đặc tả, tác nhân và ánh xạ CRUD ngay trên Drawer 9 tab.',
        tip: 'Có thể bấm "AI sinh testcase" ngay trong Use Case.',
        mutate: (st) => { st.ucDrawerOpen = true; }
      }
    ]
  },
  {
    id: 'fast-finance',
    axis: 'fast',
    title: 'Kế toán: Tính ngược TMĐT → BC KTKT',
    badge: '3 phút · 2 bước',
    desc: 'Từ TMĐT mục tiêu ra ngay Dự toán phân bổ và bản thảo BC KTKT.',
    steps: [
      {
        screen: 'reverse',
        group: 'Hồ sơ & Dự toán',
        subtab: 'Tính ngược TMĐT',
        target: '[data-tour="btn-reverse-calc"]',
        time: '1 phút',
        title: 'Bước 1: Tính ngược TMĐT',
        text: 'Nhập tổng mức đầu tư và bấm "Tính ngược" để ra ngay chi phí phần mềm G và AUCP.',
        tip: 'Bấm Áp vào dự toán để tạo bảng chi tiết.',
        mutate: (st) => { st.reverseDone = true; }
      },
      {
        screen: 'ktkt',
        group: 'Hồ sơ & Dự toán',
        subtab: 'BC KTKT & 23 Hồ sơ',
        target: '[data-tour="btn-ai-ktkt"]',
        time: '2 phút',
        title: 'Bước 2: AI soạn BC KTKT & Xuất Word',
        text: 'Bấm "AI soạn khối" để tổng hợp số liệu dự toán vào bản thảo BC KTKT và xuất .docx.',
        tip: 'Đảm bảo số liệu khớp 100% giữa dự toán và thuyết minh.'
      }
    ]
  }
];
