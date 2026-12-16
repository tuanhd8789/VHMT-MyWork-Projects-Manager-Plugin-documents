'use strict';

const GROUPS = ['Tổng quan', 'Phân tích', 'Công việc', 'Kiểm thử', 'ATTT', 'Triển khai', 'Hồ sơ & Dự toán', 'Duyệt ngày'];

const SUBTABS = {
  'Tổng quan': ['Danh mục dự án', 'Tổng quan dự án'],
  'Phân tích': ['Yêu cầu', 'Chi tiết Use Case'],
  'Công việc': ['Công việc', 'Sprint'],
  'Kiểm thử': ['Đợt test', 'Quản lý Bug'],
  'ATTT': ['Hồ sơ & Kiểm tra'],
  'Triển khai': ['Phát hành'],
  'Hồ sơ & Dự toán': ['Tính ngược TMĐT', 'BC KTKT & 23 Hồ sơ'],
  'Duyệt ngày': ['Duyệt báo cáo ngày']
};

const state = {
  axis: 'method',
  scenarioId: window.GUIDE_SCENARIOS[0].id,
  stepIdx: 0,
  autoPlay: false,
  autoTimer: null,
  sim: {
    sprintActive: false,
    taskMoved: false,
    bugCreated: false,
    bugClosed: false,
    ucDrawerOpen: false,
    reverseDone: false,
    dayApproved: false
  }
};

function currentScenario() {
  return window.GUIDE_SCENARIOS.find((s) => s.id === state.scenarioId) || window.GUIDE_SCENARIOS[0];
}

function currentStep() {
  const sc = currentScenario();
  return sc.steps[Math.min(state.stepIdx, sc.steps.length - 1)];
}

function resetSimForScenario() {
  state.sim = {
    sprintActive: false,
    taskMoved: false,
    bugCreated: false,
    bugClosed: false,
    ucDrawerOpen: false,
    reverseDone: false,
    dayApproved: false
  };
}

function renderSidebar() {
  document.querySelectorAll('.axis-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.axis === state.axis);
  });

  const list = document.getElementById('scenarioList');
  const items = window.GUIDE_SCENARIOS.filter((s) => s.axis === state.axis);
  if (!items.some((s) => s.id === state.scenarioId) && items.length) {
    state.scenarioId = items[0].id;
    state.stepIdx = 0;
    resetSimForScenario();
  }

  list.innerHTML = items.map((s) => `
    <button class="sc-card ${s.id === state.scenarioId ? 'active' : ''}" data-sc="${s.id}">
      <div class="sc-card-head">
        <span class="sc-card-title">${s.title}</span>
        <span class="badge badge-pri">${s.steps.length} bước</span>
      </div>
      <div class="sc-card-desc">${s.desc}</div>
    </button>
  `).join('');

  list.querySelectorAll('.sc-card').forEach((b) => {
    b.addEventListener('click', () => {
      stopAuto();
      state.scenarioId = b.dataset.sc;
      state.stepIdx = 0;
      resetSimForScenario();
      renderAll();
    });
  });

  const sc = currentScenario();
  const cl = document.getElementById('stepChecklist');
  cl.innerHTML = `<h4>Các bước (${sc.badge})</h4>` + sc.steps.map((st, idx) => `
    <button class="step-mini ${idx === state.stepIdx ? 'active' : idx < state.stepIdx ? 'done' : ''}" data-step="${idx}">
      <span class="step-num">${idx + 1}</span>
      <span>${st.title}</span>
    </button>
  `).join('');

  cl.querySelectorAll('.step-mini').forEach((b) => {
    b.addEventListener('click', () => {
      stopAuto();
      state.stepIdx = Number(b.dataset.step);
      renderAll();
    });
  });
}

function renderScreenContent(step) {
  const s = state.sim;
  switch (step.screen) {
    case 'portfolio':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Danh mục dự án <span class="badge badge-pri">3</span></h2>
          <div class="pm-actions">
            <button class="btn btn-pri">Tạo dự án</button>
            <button class="btn" data-tour="btn-derive">Tạo dự án con</button>
          </div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Mã</th><th>Tên dự án</th><th>Loại</th><th>Phương pháp</th><th>Sức khoẻ</th><th>SPI</th></tr></thead>
            <tbody>
              <tr><td><strong>HSCV</strong></td><td>Hồ sơ công việc Sở Nội vụ</td><td>Ngắn hạn</td><td>Hybrid</td><td><span style="color:var(--ok);font-weight:600">Tốt</span></td><td>1.02</td></tr>
              <tr><td><strong>MYSHOP</strong></td><td>Ứng dụng bán hàng MyShop</td><td>Startup</td><td>Scrum</td><td><span style="color:var(--warn);font-weight:600">Chú ý</span></td><td>0.88</td></tr>
              <tr><td><strong>HSCV-B</strong></td><td>Hồ sơ công việc (Phái sinh Tỉnh B)</td><td>Phái sinh (Fork)</td><td>Kanban</td><td><span style="color:var(--ok);font-weight:600">Tốt</span></td><td>1.00</td></tr>
            </tbody>
          </table>
        </div>`;

    case 'dashboard':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Tổng quan dự án <span class="badge badge-ok">HSCV</span></h2>
          <div class="pm-actions"><button class="btn">Chụp số liệu</button><button class="btn btn-pri">Báo cáo nhanh</button></div>
        </div>
        <div class="kpi-strip" data-tour="kpi-evm">
          <div class="kpi-box"><span>SPI / CPI</span><strong style="color:var(--ok)">1.02 / 0.98</strong></div>
          <div class="kpi-box"><span>Hoàn thành UC</span><strong>24 / 28 (86%)</strong></div>
          <div class="kpi-box"><span>Bug mở / Blocker</span><strong style="color:var(--warn)">4 / 0</strong></div>
          <div class="kpi-box"><span>Task Tổng 17:30</span><strong>2 chờ duyệt</strong></div>
        </div>
        <div class="pm-card" style="padding:14px;">
          <div style="font-weight:600;margin-bottom:8px;">Mốc hợp đồng &amp; Bàn giao</div>
          <table class="pm-table">
            <thead><tr><th>Mã</th><th>Tên mốc</th><th>Loại</th><th>Ngày kế hoạch</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>M01</td><td>Khảo sát &amp; Phân tích</td><td>Giai đoạn</td><td>15/11/2026</td><td><span style="color:var(--ok)">Xong</span></td></tr>
              <tr><td>M02</td><td>Thiết kế &amp; Dự toán</td><td>Giai đoạn</td><td>10/12/2026</td><td><span style="color:var(--pri)">Đang làm</span></td></tr>
              <tr><td>M03</td><td>Nghiệm thu UAT &amp; ATTT</td><td>Nghiệm thu</td><td>30/01/2027</td><td><span style="color:var(--mute)">Kế hoạch</span></td></tr>
            </tbody>
          </table>
        </div>`;

    case 'requirements':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Yêu cầu chức năng <span class="badge badge-pri">11</span></h2>
          <div class="pm-actions">
            <button class="btn btn-pri" data-tour="btn-ai-split">AI tách yêu cầu</button>
            <button class="btn">Chốt Baseline</button>
            <button class="btn">Thêm yêu cầu</button>
          </div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Mã</th><th>Tiêu đề yêu cầu</th><th>MoSCoW</th><th>Phân hệ</th><th>Độ phủ UC</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>YC-001</td><td>Tạo và lưu hồ sơ công việc theo mẫu</td><td>Must</td><td>PH01</td><td><span style="color:var(--ok)">Đủ (2 UC)</span></td><td>Đã duyệt</td></tr>
              <tr><td>YC-002</td><td>Chuyển xử lý văn bản theo quy trình</td><td>Must</td><td>PH02</td><td><span style="color:var(--ok)">Đủ (3 UC)</span></td><td>Đã duyệt</td></tr>
              <tr><td>YC-003</td><td>Ký số văn bản bằng chứng thư số</td><td>Must</td><td>PH03</td><td><span style="color:var(--warn)">Chưa phủ</span></td><td>Bản nháp</td></tr>
            </tbody>
          </table>
        </div>`;

    case 'uc':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Danh sách Use Case <span class="badge badge-pri">28</span></h2>
          <div class="pm-actions"><button class="btn btn-pri">Thêm Use Case</button><button class="btn">Tách công việc</button></div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Mã</th><th>Tên Use Case</th><th>Độ khó / BMT</th><th>Giao diện</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td>UC-PH01-001</td><td>Tiếp nhận hồ sơ công việc</td><td>Trung bình (M)</td><td>Web, Mobile</td><td><span style="color:var(--ok)">Đã duyệt</span></td></tr>
              <tr><td>UC-PH02-003</td><td>Luân chuyển văn bản trình ký</td><td>Phức tạp (T)</td><td>Web, Desktop</td><td><span style="color:var(--pri)">Đang dev</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="pm-drawer">
          <div class="pm-drawer-head">
            <span>UC-PH01-001 · Tiếp nhận hồ sơ</span>
            <span class="badge badge-ok">v1.1 · Đã duyệt</span>
          </div>
          <div class="pm-drawer-tabs" data-tour="uc-drawer-tabs">
            <button class="pm-subtab active">Đặc tả</button>
            <button class="pm-subtab">Độ khó UCP</button>
            <button class="pm-subtab">Sơ đồ</button>
            <button class="pm-subtab">Giao diện</button>
            <button class="pm-subtab">CSDL (CRUD)</button>
            <button class="pm-subtab">Quan hệ</button>
            <button class="pm-subtab">Phiên bản</button>
          </div>
          <div class="pm-drawer-body">
            <div><strong>Tác nhân chính:</strong> Chuyên viên, Văn thư</div>
            <div><strong>Mục tiêu:</strong> Cho phép tạo mới hồ sơ, gán mã tự động và đính kèm văn bản.</div>
            <div><strong>Ma trận CRUD:</strong> <code>ho_so (CRU)</code>, <code>nguoi_dung (R)</code></div>
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button class="btn btn-pri btn-sm">Lưu đặc tả</button>
              <button class="btn btn-sm">AI sinh testcase</button>
            </div>
          </div>
        </div>`;

    case 'tasks':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Công việc dự án <span class="badge ${s.sprintActive ? 'badge-ok' : 'badge-pri'}">${s.sprintActive ? 'Sprint 3 · Đang chạy' : 'Sprint 3 · Kế hoạch'}</span></h2>
          <div class="pm-actions">
            <button class="btn ${s.sprintActive ? 'btn-ok' : 'btn-pri'}" data-tour="btn-start-sprint">${s.sprintActive ? 'Sprint đang chạy' : 'Bắt đầu Sprint'}</button>
            <button class="btn">Thêm việc</button>
          </div>
        </div>
        <div class="kanban-grid">
          <div class="kanban-col">
            <div class="kanban-col-head"><span>Cần làm</span><span>${s.taskMoved ? 1 : 2}</span></div>
            ${!s.taskMoved ? `
              <div class="k-card" data-tour="kanban-card-1">
                <div class="k-card-title"><span class="prio-dot" style="background:var(--bad)"></span><span>CV-0102 · API tiếp nhận hồ sơ</span></div>
                <div class="k-card-foot"><span>Nguyễn Văn Dev</span><span>8h · 16/12</span></div>
              </div>` : ''}
            <div class="k-card">
              <div class="k-card-title"><span class="prio-dot" style="background:var(--warn)"></span><span>CV-0103 · Màn hình tra cứu</span></div>
              <div class="k-card-foot"><span>Nguyễn Văn Dev</span><span>6h · 18/12</span></div>
            </div>
          </div>
          <div class="kanban-col">
            <div class="kanban-col-head"><span>Đang làm</span><span>${s.taskMoved ? 2 : 1}</span></div>
            ${s.taskMoved ? `
              <div class="k-card" data-tour="kanban-card-1" style="border-color:var(--pri)">
                <div class="k-card-title"><span class="prio-dot" style="background:var(--bad)"></span><span>CV-0102 · API tiếp nhận hồ sơ</span></div>
                <div class="k-card-foot"><span style="color:var(--pri)">actual_start đã ghi</span><span>4h / 8h</span></div>
              </div>` : ''}
            <div class="k-card">
              <div class="k-card-title"><span class="prio-dot" style="background:var(--pri)"></span><span>CV-0101 · Tích hợp ký số</span></div>
              <div class="k-card-foot"><span>Vũ DevOps</span><span>4h · 17/12</span></div>
            </div>
          </div>
          <div class="kanban-col review">
            <div class="kanban-col-head"><span>Xem xét</span><span>1</span></div>
            <div class="k-card">
              <div class="k-card-title"><span class="prio-dot" style="background:var(--ok)"></span><span>CV-0099 · Thiết kế CSDL</span></div>
              <div class="k-card-foot"><span>Trần Thị BA</span><span>100%</span></div>
            </div>
          </div>
          <div class="kanban-col">
            <div class="kanban-col-head"><span>Xong</span><span>1</span></div>
            <div class="k-card">
              <div class="k-card-title"><span class="prio-dot" style="background:var(--ok)"></span><span>CV-0095 · Khởi tạo repo</span></div>
              <div class="k-card-foot"><span>Vũ DevOps</span><span>15/12</span></div>
            </div>
          </div>
        </div>`;

    case 'runs':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Kiểm thử &amp; Bug <span class="badge badge-pri">Build 1.2.0</span></h2>
          <div class="pm-actions">
            <button class="btn" data-tour="bug-fix-btn">Đánh dấu Đã sửa</button>
            <button class="btn btn-ok" data-tour="bug-retest-btn">${s.bugClosed ? 'Đã đóng (Closed)' : 'Retest Đạt'}</button>
          </div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Mã</th><th>Kịch bản / Bug</th><th>Mức độ</th><th>Trạng thái</th><th>Thao tác nhanh</th></tr></thead>
            <tbody>
              <tr>
                <td>TC-PH01-002</td>
                <td>Đính kèm file &gt; 20MB và lưu hồ sơ</td>
                <td>Critical</td>
                <td>${s.bugCreated ? '<span style="color:var(--bad);font-weight:600">Fail → BUG-0015</span>' : '<span style="color:var(--mute)">Chưa chấm</span>'}</td>
                <td><button class="btn btn-sm ${s.bugCreated ? '' : 'btn-pri'}" data-tour="btn-fail-bug">${s.bugCreated ? 'Đã tạo BUG-0015' : 'Fail + Bug'}</button></td>
              </tr>
              <tr>
                <td>BUG-0014</td>
                <td>Ký số hàng loạt bị timeout ở bước 3</td>
                <td>Major</td>
                <td>${s.bugClosed ? '<span style="color:var(--ok);font-weight:600">Đã đóng</span>' : '<span style="color:var(--pri);font-weight:600">Đã sửa (Chờ Retest)</span>'}</td>
                <td><span class="badge badge-pri">reopen: 0</span></td>
              </tr>
            </tbody>
          </table>
        </div>`;

    case 'security':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">An toàn thông tin — TCVN 11930 <span class="badge badge-pri">Cấp độ 3 · 27 tiêu chí</span></h2>
          <div class="pm-actions"><button class="btn">Xuất bảng kiểm</button></div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Mã</th><th>Nhóm</th><th>Tiêu chí kiểm tra</th><th>Đánh giá</th><th>Khắc phục</th></tr></thead>
            <tbody>
              <tr><td>QL-01</td><td>Quản lý</td><td>Quy trình quản lý định danh và cấp phát quyền truy cập</td><td><span style="color:var(--ok)">Đạt</span></td><td>—</td></tr>
              <tr><td>KT-08</td><td>Kỹ thuật</td><td>Mã hoá dữ liệu nhạy cảm trên đường truyền &amp; lưu trữ</td><td><span style="color:var(--bad);font-weight:600">Chưa đạt</span></td><td><button class="btn btn-pri btn-sm" data-tour="btn-gap-task">Tạo việc</button></td></tr>
            </tbody>
          </table>
        </div>`;

    case 'releases':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Phát hành &amp; Triển khai <span class="badge badge-ok">v1.2.0</span></h2>
          <div class="pm-actions">
            <button class="btn">Đóng băng</button>
            <button class="btn btn-pri" data-tour="btn-publish-rel">Phát hành</button>
          </div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Phiên bản</th><th>Môi trường</th><th>Số UC / Bug</th><th>Trạng thái</th></tr></thead>
            <tbody>
              <tr><td><strong>v1.2.0</strong></td><td>PROD (motcua.gov.vn)</td><td>6 UC · 12 Bug đã đóng</td><td><span style="color:var(--pri)">Sẵn sàng phát hành</span></td></tr>
              <tr><td><strong>v1.1.0</strong></td><td>STAGING</td><td>10 UC · 18 Bug đã đóng</td><td><span style="color:var(--ok)">Đã triển khai</span></td></tr>
            </tbody>
          </table>
        </div>`;

    case 'reverse':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Tính ngược từ Tổng mức đầu tư (TMĐT)</h2>
          <div class="pm-actions">
            <button class="btn btn-pri" data-tour="btn-reverse-calc">${s.reverseDone ? 'Đã giải lặp (Hội tụ)' : 'Tính ngược'}</button>
            <button class="btn">Áp vào dự toán</button>
          </div>
        </div>
        <div class="kpi-strip">
          <div class="kpi-box"><span>TMĐT mục tiêu</span><strong>4.800.000.000 đ</strong></div>
          <div class="kpi-box"><span>Chi phí PM (G)</span><strong style="color:var(--pri)">${s.reverseDone ? '3.412.500.000 đ' : '—'}</strong></div>
          <div class="kpi-box"><span>Điểm AUCP</span><strong>${s.reverseDone ? '642.8' : '—'}</strong></div>
          <div class="kpi-box"><span>UC TB tương đương</span><strong>${s.reverseDone ? '64 UC' : '—'}</strong></div>
        </div>`;

    case 'ktkt':
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">BC KTKT &amp; 23 Hồ sơ Nghiệm thu</h2>
          <div class="pm-actions">
            <button class="btn btn-pri" data-tour="btn-ai-ktkt">AI soạn khối</button>
            <button class="btn" data-tour="btn-export-xlsx">Xuất Excel</button>
            <button class="btn">Xuất Word</button>
          </div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Khối nội dung</th><th>Loại</th><th>Trạng thái duyệt</th></tr></thead>
            <tbody>
              <tr><td>1. Sự cần thiết &amp; Căn cứ pháp lý</td><td>Khối AI + Biến</td><td><span style="color:var(--ok)">Đã duyệt</span></td></tr>
              <tr><td>2. Giải pháp kỹ thuật &amp; Kiến trúc hệ thống</td><td>Khối AI</td><td><span style="color:var(--pri)">Chờ duyệt</span></td></tr>
              <tr><td>3. Bảng tổng hợp Dự toán UCP (3,41 tỷ)</td><td>Bảng dữ liệu thật</td><td><span style="color:var(--ok)">Đã duyệt</span></td></tr>
            </tbody>
          </table>
        </div>`;

    case 'approval':
    default:
      return `
        <div class="pm-header-row">
          <h2 class="pm-title">Duyệt báo cáo ngày ERP <span class="badge ${s.dayApproved ? 'badge-ok' : 'badge-warn'}">${s.dayApproved ? 'Đã duyệt hết' : '2 chờ duyệt'}</span></h2>
          <div class="pm-actions">
            <button class="btn" data-tour="btn-sync-now">Đồng bộ ngay</button>
          </div>
        </div>
        <div class="pm-card">
          <table class="pm-table">
            <thead><tr><th>Nhân sự</th><th>Ngày</th><th>Task Tổng gửi ERP</th><th>Trạng thái ERP</th><th>Thao tác</th></tr></thead>
            <tbody>
              <tr data-tour="erp-row-dev">
                <td><strong>Nguyễn Văn Dev</strong></td>
                <td>16/12</td>
                <td>[HSCV] Sửa bug · 16/12 (3 mục)</td>
                <td>${s.dayApproved ? '<span style="color:var(--ok);font-weight:600">Xong (done)</span>' : '<span style="color:var(--warn);font-weight:600">Xem xét (review)</span>'}</td>
                <td>
                  <button class="btn ${s.dayApproved ? 'btn-ok' : 'btn-pri'} btn-sm" data-tour="btn-approve-all">${s.dayApproved ? 'Đã duyệt' : 'Duyệt cả ngày'}</button>
                </td>
              </tr>
              <tr>
                <td><strong>Hoàng Tester</strong></td>
                <td>16/12</td>
                <td>[HSCV] Chạy test &amp; Log bug · 16/12 (5 mục)</td>
                <td><span style="color:var(--warn);font-weight:600">Xem xét (review)</span></td>
                <td><button class="btn btn-sm">Chi tiết</button></td>
              </tr>
            </tbody>
          </table>
        </div>`;
  }
}

function renderWorkspace(step) {
  const groupsEl = document.getElementById('pmGroups');
  groupsEl.innerHTML = GROUPS.map((g) => `<button class="pm-group-pill ${g === step.group ? 'active' : ''}">${g}</button>`).join('');

  const subEl = document.getElementById('pmSubnav');
  const subs = SUBTABS[step.group] || [step.subtab];
  subEl.innerHTML = subs.map((sb) => `<button class="pm-subtab ${sb === step.subtab ? 'active' : ''}">${sb}</button>`).join('');

  document.getElementById('pmContent').innerHTML = renderScreenContent(step);
}

function positionTour(step) {
  const spot = document.getElementById('tourSpotlight');
  const tip = document.getElementById('tourTooltip');
  const sc = currentScenario();

  document.querySelectorAll('.tour-target-active').forEach((el) => el.classList.remove('tour-target-active'));

  const target = document.querySelector(step.target);
  if (!target) {
    spot.classList.remove('active');
    tip.classList.remove('active');
    return;
  }

  target.classList.add('tour-target-active');
  target.scrollIntoView({ block: 'nearest', inline: 'nearest' });

  const r = target.getBoundingClientRect();
  const pad = 6;
  spot.style.top = (r.top - pad) + 'px';
  spot.style.left = (r.left - pad) + 'px';
  spot.style.width = (r.width + pad * 2) + 'px';
  spot.style.height = (r.height + pad * 2) + 'px';
  spot.classList.add('active');

  // Wire direct click-through on target
  target.onclick = () => {
    if (step.mutate) step.mutate(state.sim);
    if (state.stepIdx < sc.steps.length - 1) {
      state.stepIdx++;
      renderAll();
    } else {
      renderAll();
    }
  };

  // Tooltip content
  document.getElementById('tipStepBadge').textContent = `Bước ${state.stepIdx + 1} / ${sc.steps.length}`;
  document.getElementById('tipTimeBadge').textContent = step.time;
  document.getElementById('tipTitle').textContent = step.title;
  document.getElementById('tipText').textContent = step.text;
  document.getElementById('tipProtip').textContent = step.tip;

  const dotsEl = document.getElementById('tipDots');
  dotsEl.innerHTML = sc.steps.map((_, i) => `<span class="tour-dot ${i === state.stepIdx ? 'active' : ''}"></span>`).join('');

  document.getElementById('tipPrev').disabled = state.stepIdx === 0;
  document.getElementById('tipNext').textContent = state.stepIdx === sc.steps.length - 1 ? 'Hoàn thành' : 'Tiếp theo';

  tip.classList.add('active');

  // Auto-position tooltip without clipping
  const tipRect = tip.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let top = r.bottom + 14;
  let left = r.left;

  if (top + tipRect.height > vh - 12) {
    top = Math.max(12, r.top - tipRect.height - 14);
  }
  if (left + tipRect.width > vw - 12) {
    left = Math.max(12, vw - tipRect.width - 12);
  }
  if (left < 12) left = 12;

  tip.style.top = top + 'px';
  tip.style.left = left + 'px';
}

function renderAll() {
  renderSidebar();
  const step = currentStep();
  renderWorkspace(step);
  requestAnimationFrame(() => positionTour(step));
}

function stopAuto() {
  state.autoPlay = false;
  if (state.autoTimer) { clearInterval(state.autoTimer); state.autoTimer = null; }
  const btn = document.getElementById('autoPlayBtn');
  if (btn) btn.textContent = 'Tự chạy';
}

function toggleAuto() {
  if (state.autoPlay) { stopAuto(); return; }
  state.autoPlay = true;
  document.getElementById('autoPlayBtn').textContent = 'Dừng chạy';
  state.autoTimer = setInterval(() => {
    const sc = currentScenario();
    const cur = currentStep();
    if (cur.mutate) cur.mutate(state.sim);
    if (state.stepIdx < sc.steps.length - 1) {
      state.stepIdx++;
    } else {
      state.stepIdx = 0;
      resetSimForScenario();
    }
    renderAll();
  }, 3200);
}

function initFromQuery() {
  const q = new URLSearchParams(window.location.search);
  const ax = q.get('axis');
  const sc = q.get('scenario');
  if (ax && ['method', 'role', 'fast'].includes(ax)) state.axis = ax;
  if (sc && window.GUIDE_SCENARIOS.some((x) => x.id === sc)) {
    const found = window.GUIDE_SCENARIOS.find((x) => x.id === sc);
    state.axis = found.axis;
    state.scenarioId = found.id;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('devpm_docs_theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);

  initFromQuery();

  document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    localStorage.setItem('devpm_docs_theme', cur);
  });

  document.querySelectorAll('.axis-btn').forEach((b) => {
    b.addEventListener('click', () => {
      stopAuto();
      state.axis = b.dataset.axis;
      state.stepIdx = 0;
      resetSimForScenario();
      renderAll();
    });
  });

  document.getElementById('tipPrev').addEventListener('click', () => {
    stopAuto();
    if (state.stepIdx > 0) { state.stepIdx--; renderAll(); }
  });

  document.getElementById('tipNext').addEventListener('click', () => {
    stopAuto();
    const sc = currentScenario();
    const cur = currentStep();
    if (cur.mutate) cur.mutate(state.sim);
    if (state.stepIdx < sc.steps.length - 1) {
      state.stepIdx++;
      renderAll();
    } else {
      state.stepIdx = 0;
      resetSimForScenario();
      renderAll();
    }
  });

  document.getElementById('autoPlayBtn').addEventListener('click', toggleAuto);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') document.getElementById('tipNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('tipPrev').click();
    if (e.key === 'Escape') stopAuto();
  });

  window.addEventListener('resize', () => positionTour(currentStep()));

  renderAll();
});
