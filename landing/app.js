'use strict';

const SUBSYSTEMS = [
  {
    id: 'projects',
    name: '1. Dự án & Phái sinh',
    screens: ['#/portfolio', '#/dashboard', '#/team'],
    cmds: 16,
    summary: 'Quản lý danh mục dự án ngắn hạn, startup, phái sinh (reference / fork) và tạo dự án từ mẫu.',
    features: [
      'Theo dõi sức khoẻ (green / amber / red), SPI/CPI, mốc hợp đồng và baseline.',
      'Tạo dự án phái sinh: chế độ Tham chiếu hoặc Fork sao chép toàn bộ cấu trúc & remap ID.',
      'Phân quyền 9 vai trò dự án từ danh bạ HRM của VHMT Mywork.'
    ]
  },
  {
    id: 'analysis',
    name: '2. Phân tích, YC & Use Case',
    screens: ['#/modules', '#/requirements', '#/traceability', '#/usecases', '#/uc'],
    cmds: 25,
    summary: 'Quản lý lớp sản phẩm đầy đủ: cây phân hệ, yêu cầu, CR, ma trận truy vết và đặc tả Use Case 9 tab.',
    features: [
      'AI tách yêu cầu từ văn bản TOR và AI đề xuất danh sách Use Case.',
      'Ma trận truy vết YC ↔ UC ↔ Testcase ↔ Bug, phát hiện ngay yêu cầu chưa phủ.',
      'Đặc tả Use Case 9 tab: tác nhân, giao diện Desktop/Mobile/Web/API, ma trận CRUD, phiên bản & diff.'
    ]
  },
  {
    id: 'graph',
    name: '3. Đồ thị & CSDL (CRUD / ERD)',
    screens: ['#/graph', '#/entities', '#/arch', '#/diagrams'],
    cmds: 8,
    summary: 'Trực quan hoá quan hệ Use Case, thực thể CSDL, kiến trúc tầng và sơ đồ Mermaid.',
    features: [
      'Đồ thị chức năng với 6 loại quan hệ (include, extend, generalize, depends, triggers, shares_data).',
      'Khai báo bảng dữ liệu, khoá chính/ngoại, ước lượng số dòng và ma trận CRUD theo Use Case.',
      'Lưu trữ sơ đồ kiến trúc, trình tự, hoạt động (Mermaid / PlantUML / ảnh).'
    ]
  },
  {
    id: 'work',
    name: '4. Công việc, Sprint & Nguồn lực',
    screens: ['#/tasks', '#/sprints', '#/backlog', '#/timeline', '#/resources', '#/myplan'],
    cmds: 46,
    summary: 'Hệ thống quản lý công việc độc lập: Kanban, Danh sách, Bảng, Timeline, Sprint và Nhật ký giờ.',
    features: [
      'Đủ ngày dự kiến / thực tế (actual_start, done_at tự ghi), người chủ trì, tham gia, theo dõi.',
      'Chặn phụ thuộc vòng lặp, checklist tự tính % tiến độ, Saved Views cá nhân & dùng chung.',
      'Quản lý Sprint (Capacity, Burndown, Velocity) và biểu đồ tải nguồn lực theo tuần.'
    ]
  },
  {
    id: 'quality',
    name: '5. Kiểm thử & Quản lý Bug',
    screens: ['#/testcases', '#/runs', '#/bugs'],
    cmds: 17,
    summary: 'Kiểm thử chức năng, UAT/OAT, hiệu năng (load/stress) và vòng đời Bug chặt chẽ.',
    features: [
      'AI sinh Testcase chi tiết từ đặc tả Use Case; tạo đợt test gắn bản build & môi trường.',
      'Chấm Fail tạo trực tiếp Bug kế thừa bước lỗi, expected/actual; Dev tạo Fix Task 1 chạm.',
      'Retest Bug tự động đóng (closed) hoặc mở lại (reopened) và tăng bộ đếm reopen_count.'
    ]
  },
  {
    id: 'security',
    name: '6. An toàn thông tin (ATTT)',
    screens: ['#/security'],
    cmds: 6,
    summary: 'Hồ sơ cấp độ ATTT và bảng kiểm 27 tiêu chí theo TCVN 11930 / Nghị định 85.',
    features: [
      'Nạp sẵn 27 tiêu chí nhóm Quản lý & Kỹ thuật cho hệ thống thông tin cấp độ 1–5.',
      'Ghi nhận kết quả đánh giá, minh chứng và xác nhận theo bên liên quan.',
      'Chuyển trực tiếp tiêu chí chưa đạt (gap) thành công việc khắc phục trong dự án.'
    ]
  },
  {
    id: 'delivery',
    name: '7. Hạ tầng, Release & Triển khai',
    screens: ['#/envs', '#/infra', '#/releases', '#/deploys', '#/incidents'],
    cmds: 10,
    summary: 'Quản lý môi trường, máy chủ, chứng chỉ SSL, đóng băng phát hành, triển khai và sự cố.',
    features: [
      'Quản lý máy chủ & dịch vụ an toàn (chỉ lưu credentials_ref, tuyệt đối không lưu mật khẩu).',
      'Cảnh báo tên miền / chứng chỉ SSL sắp hết hạn.',
      'Quy trình Release: Freeze → Publish (tự cập nhật mốc) → Deploy checklist → Incident tracking.'
    ]
  },
  {
    id: 'estimate',
    name: '8. Dự toán UCP & Tính ngược TMĐT',
    screens: ['#/estimate', '#/reverse'],
    cmds: 12,
    summary: 'Ước lượng phần mềm theo điểm Use Case (UCP) và thuật toán tính ngược từ Tổng mức đầu tư.',
    features: [
      'Tự đếm TAW/TBF từ Actors & Use Cases, áp dụng TCF/EF, P, H theo định mức chuẩn.',
      'Cây khoản mục dự toán (percent_of, norm, ucp, manual), VAT, đọc số thành chữ, xuất Excel.',
      'Tính ngược TMĐT hội tụ ra chi phí phần mềm G, AUCP, phân bổ về từng phân hệ.'
    ]
  },
  {
    id: 'documents',
    name: '9. 23 Hồ sơ Nghiệm thu & BC KTKT',
    screens: ['#/documents', '#/dossiers', '#/ktkt'],
    cmds: 22,
    summary: 'Kho tài liệu 10 giai đoạn, sinh tự động 23 hồ sơ nghiệm thu và Báo cáo KTKT bằng AI.',
    features: [
      'Sinh văn bản .docx chuẩn OOXML không cần thư viện ngoài, đóng gói .zip tiếng Việt.',
      'Trợ lý AI soạn các khối phân tích trong BC KTKT & Hồ sơ, hỗ trợ duyệt từng khối.',
      'Quản lý phiên bản tài liệu và liên kết ngược vào các mốc nghiệm thu.'
    ]
  },
  {
    id: 'org',
    name: '10. Đối tác, Thanh toán & Đào tạo',
    screens: ['#/parties', '#/contracts', '#/training', '#/handover'],
    cmds: 9,
    summary: 'Quản lý bên liên quan, tổ nghiệm thu, mốc hợp đồng, tạm ứng/thanh toán và đào tạo bàn giao.',
    features: [
      'Khai báo Chủ đầu tư, Nhà thầu, Tư vấn, Tổ nghiệm thu và nhân sự ký duyệt.',
      'Theo dõi tiến độ thanh toán luỹ kế theo hợp đồng và biên bản bàn giao.',
      'Quản lý lớp đào tạo chuyển giao và import danh sách học viên.'
    ]
  },
  {
    id: 'reports',
    name: '11. Tiến độ EVM, Cảnh báo & Báo cáo',
    screens: ['#/progress', '#/alerts', '#/periodic'],
    cmds: 16,
    summary: 'Đo lường giá trị thu được (EVM), 7 quy tắc cảnh báo sớm và báo cáo định kỳ cá nhân.',
    features: [
      'Tự động chụp snapshot PV/EV/AC, tính SPI/CPI và cập nhật sức khoẻ dự án lúc 07:00.',
      '7 quy tắc cảnh báo (SPI thấp, trễ mốc, task quá hạn, bug blocker, SSL, ATTT gap...).',
      'Báo cáo tuần/tháng tự điền số liệu hoàn thành, nộp và duyệt ngay trong plugin.'
    ]
  },
  {
    id: 'erp',
    name: '12. Task Tổng ERP & Duyệt Ngày',
    screens: ['#/daily-approval', '#/settings'],
    cmds: 15,
    summary: 'Tự động gom hoạt động cuối ngày thành Task Tổng trên Kanban Làm việc và duyệt 1 chạm.',
    features: [
      'Mỗi 15 phút (đến 17:30 hoặc live), gom hoạt động thành 1 Task Tổng ở trạng thái Xem xét.',
      'Checklist tự phản chiếu trạng thái mới nhất (VD: Bug đóng → tick Xong) không mở lại duyệt.',
      'Trưởng phòng / Giám đốc bấm Duyệt cả ngày (1 click) chuyển Task Tổng sang Xong.'
    ]
  }
];

const ROLES_DATA = {
  pm: {
    title: 'Quản trị dự án (PM)',
    badge: 'Toàn quyền dự án',
    points: [
      'Điều phối cả lớp sản phẩm (Phân hệ, YC, UC) lẫn lớp thực thi (Task, Sprint, Nguồn lực).',
      'Theo dõi EVM (SPI/CPI), cảnh báo tự động và chụp baseline chỉ với 1 chạm.',
      'Cấu hình quy tắc gom Task Tổng ERP theo từng dự án và duyệt báo cáo định kỳ.'
    ]
  },
  ba: {
    title: 'Phân tích nghiệp vụ (BA)',
    badge: 'analysis.write · doc.write',
    points: [
      'Dùng AI tách yêu cầu từ TOR, chuyển thành Use Case và xem ma trận truy vết 100%.',
      'Đặc tả Use Case 9 tab: luồng, tác nhân, giao diện đa nền tảng, ma trận CRUD, đồ thị.',
      'Soạn Báo cáo KTKT và sinh bộ 23 Hồ sơ nghiệm thu (.docx / .zip) trực tiếp từ dữ liệu thật.'
    ]
  },
  dev: {
    title: 'Lập trình viên (Dev)',
    badge: 'task.write · bug.write',
    points: [
      'Làm việc tập trung trên Việc của tôi / Kanban: kéo Đang làm tự ghi actual_start.',
      'Log giờ thực tế, tạo Fix Task trực tiếp từ Bug và ghi nhận commit/build khi sửa xong.',
      'Không cần viết báo cáo cuối ngày: 17:30 plugin tự gom việc đã làm gửi sang ERP.'
    ]
  },
  tester: {
    title: 'Kiểm thử viên (Tester)',
    badge: 'test.write · bug.write',
    points: [
      'Sinh Testcase bằng AI từ Use Case, gom thành Đợt test gắn bản build & môi trường.',
      'Chấm Fail tự tạo Bug kế thừa sẵn bước lỗi, expected/actual và đính kèm minh chứng.',
      'Retest nhanh: Đạt tự đóng Bug, Chưa đạt tự mở lại và tăng biến đếm reopen_count.'
    ]
  },
  devops: {
    title: 'DevOps & Chuyên viên ATTT',
    badge: 'deploy.write · security.write',
    points: [
      'Quản lý môi trường, máy chủ (không lưu mật khẩu thô), cảnh báo chứng chỉ SSL hết hạn.',
      'Quy trình Freeze → Publish Release → Deploy checklist và theo dõi sự cố (Incident).',
      'Đánh giá 27 tiêu chí ATTT TCVN 11930, chuyển mục chưa đạt thành công việc khắc phục.'
    ]
  },
  accountant: {
    title: 'Kế toán & Tài chính',
    badge: 'finance.write · doc.write',
    points: [
      'Tính điểm Use Case (UCP) theo định mức chuẩn và lập bảng dự toán cây khoản mục.',
      'Chạy thuật toán Tính ngược từ TMĐT để ra giá trị phần mềm G và phân bổ theo phân hệ.',
      'Xuất Excel dự toán đa sheet (kèm đọc số thành chữ) và theo dõi đợt thanh toán hợp đồng.'
    ]
  },
  manager: {
    title: 'Trưởng phòng / Giám đốc / Boss',
    badge: 'Duyệt ngày · Giám sát',
    points: [
      'Duyệt báo cáo ngày cho cả phòng ban bằng 1 click (Duyệt cả ngày) tại #/daily-approval.',
      'Trả lại báo cáo kèm lý do gửi thẳng qua chat nội bộ VHMT Mywork.',
      'Giám sát danh mục dự án đa chiều: sức khoẻ, tiến độ, tài chính và cảnh báo rủi ro.'
    ]
  }
};

function initTheme() {
  const saved = localStorage.getItem('devpm_docs_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  const btn = document.getElementById('themeToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', cur);
      localStorage.setItem('devpm_docs_theme', cur);
    });
  }
}

function initExplorer() {
  const tabsEl = document.getElementById('expTabs');
  const panelEl = document.getElementById('expPanel');
  if (!tabsEl || !panelEl) return;

  let activeId = SUBSYSTEMS[0].id;
  function render() {
    tabsEl.innerHTML = SUBSYSTEMS.map((s) =>
      `<button class="exp-tab ${s.id === activeId ? 'active' : ''}" data-id="${s.id}">
        <span>${s.name}</span>
        <span class="badge badge-pri">${s.cmds} API</span>
      </button>`
    ).join('');
    const cur = SUBSYSTEMS.find((s) => s.id === activeId) || SUBSYSTEMS[0];
    panelEl.innerHTML = `
      <div class="exp-meta">
        ${cur.screens.map((sc) => `<span class="badge badge-pri">${sc}</span>`).join('')}
        <span class="badge badge-ok">${cur.cmds} lệnh backend</span>
      </div>
      <h3>${cur.name}</h3>
      <p style="color:var(--mute); margin:0 0 12px;">${cur.summary}</p>
      <ul class="exp-features">
        ${cur.features.map((f) => `<li>${f}</li>`).join('')}
      </ul>
      <div style="margin-top:16px; display:flex; gap:8px; flex-wrap:wrap;">
        <a class="btn btn-pri" href="../guide/index.html">Xem hướng dẫn tương tác</a>
        <a class="btn" href="../docs/01-huong-dan-theo-phuong-phap.md">Sổ tay phương pháp</a>
      </div>
    `;
    tabsEl.querySelectorAll('.exp-tab').forEach((b) => {
      b.addEventListener('click', () => { activeId = b.dataset.id; render(); });
    });
  }
  render();
}

function initRoles() {
  const tabsEl = document.getElementById('roleTabs');
  const bodyEl = document.getElementById('roleBody');
  if (!tabsEl || !bodyEl) return;

  const keys = Object.keys(ROLES_DATA);
  let active = keys[0];
  function render() {
    tabsEl.innerHTML = keys.map((k) =>
      `<button class="role-btn ${k === active ? 'active' : ''}" data-role="${k}">${ROLES_DATA[k].title}</button>`
    ).join('');
    const r = ROLES_DATA[active];
    bodyEl.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
        <h3 style="margin:0; font-size:17px;">${r.title}</h3>
        <span class="badge badge-pri">${r.badge}</span>
      </div>
      <ul class="exp-features" style="margin-bottom:14px;">
        ${r.points.map((p) => `<li>${p}</li>`).join('')}
      </ul>
      <a class="btn btn-pri" href="../guide/index.html?axis=role&scenario=role-${active === 'manager' ? 'approver' : active}">Thử luồng ${r.title} trên HTML Guide</a>
    `;
    tabsEl.querySelectorAll('.role-btn').forEach((b) => {
      b.addEventListener('click', () => { active = b.dataset.role; render(); });
    });
  }
  render();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initExplorer();
  initRoles();
});
