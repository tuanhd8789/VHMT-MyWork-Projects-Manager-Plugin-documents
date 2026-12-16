'use strict';

const HERO_PREVIEWS = {
  trace: {
    rows: [
      ['YC-001 → UC-PH01-001', 'Tiếp nhận hồ sơ · Web/Mobile', 'Đã duyệt', 'ok'],
      ['UC-PH01-001 → TC-PH01-002', 'Đính kèm file > 20MB', 'Pass 100%', 'ok'],
      ['CR-01 → v1.1', 'Bổ sung ký số hàng loạt', 'Đang đánh giá', 'warn']
    ],
    foot: 'Độ phủ Yêu cầu → Use Case: 100% · Ma trận CRUD đã ánh xạ 5 bảng'
  },
  sprint: {
    rows: [
      ['CV-0102 · Đang làm', 'API tiếp nhận hồ sơ (actual_start đã ghi)', '4h / 8h', 'pri'],
      ['CV-0103 · Cần làm', 'Màn hình tra cứu đa tiêu chí', '6h', 'warn'],
      ['BUG-0014 · Đã sửa', 'Timeout ký số bước 3 (chờ Retest)', 'v1.2.0', 'ok']
    ],
    foot: 'Sprint 3 (Capacity 80h) · Burndown đúng tiến độ · SPI 1.02'
  },
  erp: {
    rows: [
      ['Nguyễn Văn Dev · 16/12', '[HSCV] Sửa bug · 16/12 (3 mục)', 'Xem xét (ERP)', 'warn'],
      ['Hoàng Tester · 16/12', '[HSCV] Chạy test & Log bug (5 mục)', 'Xem xét (ERP)', 'warn'],
      ['Trần Thị BA · 16/12', '[HSCV] Đặc tả UC · 16/12 (2 mục)', 'Xong (Đã duyệt)', 'ok']
    ],
    foot: 'Tự động gom lúc 17:30 · Trưởng phòng bấm "Duyệt cả ngày" trong 15 giây'
  }
};

const GROUPS_9 = [
  {
    id: 'overview',
    name: '1. Tổng quan',
    icon: 'home',
    screens: ['Danh mục dự án', 'Tổng quan dự án'],
    summary: 'Nhìn toàn bộ sức khoẻ danh mục dự án (Xanh / Vàng / Đỏ), đường cong S tiến độ EVM (SPI/CPI) và các mốc hợp đồng.',
    points: [
      'Phân biệt rõ dự án ngắn hạn, startup và dự án phái sinh.',
      'Cảnh báo sớm công việc quá hạn, bắt đầu trễ và bug blocker ngay trên màn hình đầu tiên.',
      'Chụp snapshot tiến độ và báo cáo nhanh cho lãnh đạo chỉ với 1 chạm.'
    ],
    href: '../guide/index.html?mode=explore&group=overview&view=dashboard'
  },
  {
    id: 'analysis',
    name: '2. Phân tích',
    icon: 'layers',
    screens: ['Phân hệ', 'Yêu cầu & CR', 'YC → UC', 'Use case (9 tab)', 'Đồ thị', 'Tác nhân', 'Dữ liệu CRUD', 'Phi chức năng', 'Kiến trúc'],
    summary: 'Quản trị trọn vẹn lớp sản phẩm từ văn bản TOR đầu vào đến đặc tả Use Case 9 tab và mô hình dữ liệu.',
    points: [
      'Trợ lý AI tách yêu cầu từ TOR và gợi ý danh sách Use Case.',
      'Ma trận truy vết YC ↔ UC ↔ Testcase ↔ Bug, phát hiện ngay khoảng trống.',
      'Đồ thị quan hệ chức năng (include, extend, phụ thuộc) và ma trận CRUD theo từng bảng dữ liệu.'
    ],
    href: '../guide/index.html?axis=role&scenario=role-ba'
  },
  {
    id: 'delivery',
    name: '3. Công việc & Duyệt ngày',
    icon: 'task',
    screens: ['Công việc (Kanban)', 'Backlog', 'Sprint', 'Kế hoạch (Gantt)', 'Nguồn lực', 'Nhật ký giờ', 'Duyệt ngày ERP', 'Việc của tôi'],
    summary: 'Hệ thống quản lý công việc độc lập đầy đủ Kanban, Danh sách, Bảng, Timeline, Sprint và Duyệt báo cáo ngày.',
    points: [
      'Tự động ghi actual_start khi chuyển Đang làm, done_at khi Xong; chặn phụ thuộc vòng lặp.',
      'Biểu đồ tải nguồn lực theo tuần phát hiện nhân sự quá tải.',
      'Tự động gom hoạt động thành Task Tổng gửi sang ERP lúc 17:30 và duyệt cả ngày 1 click.'
    ],
    href: '../guide/index.html?axis=method&scenario=method-scrum'
  },
  {
    id: 'quality',
    name: '4. Kiểm thử & Bug',
    icon: 'test',
    screens: ['Bộ Testcase', 'Kịch bản UAT/OAT', 'Đợt test', 'Bugs', 'Sửa lỗi'],
    summary: 'Kiểm thử chức năng, UAT/OAT, hiệu năng và quy trình sửa lỗi khép kín với Retest tự động.',
    points: [
      'AI sinh Testcase chi tiết từng bước từ đặc tả Use Case.',
      'Chấm Fail trong Đợt test tạo ngay Bug kế thừa sẵn bước lỗi, Expected/Actual và Build.',
      'Retest Đạt tự động đóng Bug; Chưa đạt tự mở lại và tăng bộ đếm reopen_count.'
    ],
    href: '../guide/index.html?axis=fast&scenario=fast-tester'
  },
  {
    id: 'security',
    name: '5. An toàn thông tin',
    icon: 'shield',
    screens: ['Đánh giá 27 tiêu chí TCVN 11930'],
    summary: 'Lập hồ sơ cấp độ ATTT (1–5) và kiểm tra 27 tiêu chí nhóm Quản lý & Kỹ thuật theo chuẩn TCVN 11930.',
    points: [
      'Nạp sẵn bộ 27 tiêu chí chuẩn kèm căn cứ pháp lý và hướng dẫn minh chứng.',
      'Hỗ trợ xác nhận theo từng bên liên quan (Chủ đầu tư, Nhà thầu, Vận hành).',
      'Chuyển trực tiếp tiêu chí chưa đạt (gap) thành công việc khắc phục cho DevOps.'
    ],
    href: '../guide/index.html?axis=role&scenario=role-devops'
  },
  {
    id: 'ops',
    name: '6. Triển khai & Đối tác',
    icon: 'server',
    screens: ['Môi trường & Hạ tầng', 'Phát hành & Deploy', 'Bên liên quan', 'Đào tạo'],
    summary: 'Quản lý môi trường DEV/TEST/STAGING/PROD, phát hành phiên bản, sự cố, bên liên quan và đào tạo.',
    points: [
      'Quản lý máy chủ & dịch vụ an toàn (chỉ lưu tham chiếu vault, không lưu mật khẩu thô).',
      'Cảnh báo tên miền và chứng chỉ SSL sắp hết hạn trong 30 ngày.',
      'Quy trình Release Freeze → Publish (tự cập nhật mốc) → Deploy checklist.'
    ],
    href: '../guide/index.html?mode=explore&group=ops&view=releases'
  },
  {
    id: 'finance',
    name: '7. Hồ sơ & Dự toán',
    icon: 'calc',
    screens: ['Hồ sơ chứng từ', 'Dự toán UCP', 'Tính ngược TMĐT', 'BC KTKT (AI)', 'Bàn giao & Thanh toán'],
    summary: 'Ước lượng phần mềm UCP, thuật toán tính ngược từ TMĐT, soạn BC KTKT bằng AI và sinh 23 hồ sơ nghiệm thu.',
    points: [
      'Tự đếm TAW/TBF từ Actors & Use Cases, xuất Excel dự toán đa sheet kèm đọc số thành chữ.',
      'Tính ngược từ TMĐT mục tiêu hội tụ ra giá trị phần mềm G và phân bổ xuống từng phân hệ.',
      'Sinh 23 mẫu hồ sơ nghiệm thu & BC KTKT xuất Word (.docx) và đóng gói ZIP tiếng Việt.'
    ],
    href: '../guide/index.html?axis=fast&scenario=fast-finance'
  },
  {
    id: 'reports',
    name: '8. Báo cáo & Cảnh báo',
    icon: 'chart',
    screens: ['Tiến độ EVM', 'Cảnh báo tự động', 'Báo cáo định kỳ'],
    summary: 'Theo dõi đường cong S (PV/EV/AC), 7 quy tắc cảnh báo sớm và báo cáo định kỳ tuần/tháng.',
    points: [
      'Lịch chạy 07:00 hằng ngày tự chụp số liệu EVM và kiểm tra 7 ngưỡng rủi ro.',
      'Báo cáo định kỳ tự điền số liệu hoàn thành trong kỳ để nhân sự chỉ việc bổ sung vướng mắc.',
      'Nhắc việc và cảnh báo tự động qua tin nhắn nội bộ VHMT Mywork.'
    ],
    href: '../guide/index.html?mode=explore&group=reports&view=progress'
  },
  {
    id: 'config',
    name: '9. Cấu hình',
    icon: 'gear',
    screens: ['Cấu hình dự án & Quy tắc ERP'],
    summary: 'Tuỳ biến trạng thái Kanban, giờ chốt Task Tổng cuối ngày (17:30) và chế độ gửi trực tiếp (live).',
    points: [
      'Bật/tắt quy tắc gom Task Tổng theo từng loại hoạt động (Log bug, Sửa bug, Test, UC...).',
      'Tuỳ chỉnh mẫu tiêu đề Task Tổng và định mức giờ công mặc định.',
      'Quản lý trạng thái công việc riêng cho từng dự án.'
    ],
    href: '../guide/index.html?mode=explore&group=config&view=settings'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Hero mini-window tabs
  const body = document.getElementById('heroWinBody');
  function renderHeroTab(key) {
    document.querySelectorAll('.lw-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === key));
    const d = HERO_PREVIEWS[key];
    body.innerHTML = d.rows.map(([title, sub, badge, kind]) => `
      <div class="lw-row">
        <div>
          <strong style="display:block;">${title}</strong>
          <span style="font-size:12px;color:var(--mute);">${sub}</span>
        </div>
        <span class="chip ${kind}">${badge}</span>
      </div>
    `).join('') + `<div style="font-size:12.5px;color:var(--mute);padding-top:4px;">${d.foot}</div>`;
  }
  document.querySelectorAll('.lw-tab').forEach((b) => b.addEventListener('click', () => renderHeroTab(b.dataset.tab)));
  renderHeroTab('trace');

  // 9-group Explorer
  const tabsEl = document.getElementById('expTabs');
  const panelEl = document.getElementById('expPanel');
  let activeGroup = GROUPS_9[0].id;
  function renderExplorer() {
    tabsEl.innerHTML = GROUPS_9.map((g) => `
      <button class="exp-tab ${g.id === activeGroup ? 'active' : ''}" data-id="${g.id}" type="button">
        <span style="display:inline-flex;align-items:center;gap:8px;">${window.vhmtIcon(g.icon, 15)} ${g.name}</span>
        <span class="chip">${g.screens.length}</span>
      </button>
    `).join('');
    const cur = GROUPS_9.find((g) => g.id === activeGroup) || GROUPS_9[0];
    panelEl.innerHTML = `
      <div class="exp-screens">
        ${cur.screens.map((s) => `<span class="chip pri">${s}</span>`).join('')}
      </div>
      <h3>${cur.name}</h3>
      <p style="margin:0 0 10px;color:var(--fg2);font-size:14.5px;">${cur.summary}</p>
      <ul class="exp-list">
        ${cur.points.map((p) => `<li>${p}</li>`).join('')}
      </ul>
      <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
        <a class="btn btn-pri" href="${cur.href}">Mở mô phỏng phân hệ này</a>
        <a class="btn" href="../docs/phuong-phap.html">Xem sơ đồ quy trình</a>
      </div>
    `;
    tabsEl.querySelectorAll('.exp-tab').forEach((b) => {
      b.addEventListener('click', () => { activeGroup = b.dataset.id; renderExplorer(); });
    });
  }
  renderExplorer();
});
