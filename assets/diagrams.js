'use strict';
/**
 * VHMT_DIAGRAMS — Precision Orthogonal Rounded-Corner SVG & Interactive 2D/3D Graph Engine.
 * Zero external dependencies. Supports Mindmap, BPMN 2.0 Swimlanes, Block/ERD, and 2D/3D Force Graph.
 */
(function () {
  const PAL = {
    blue:    { stroke: '#2563EB', fill: '#EFF6FF', text: '#1E3A8A', darkFill: '#172554', darkStroke: '#60A5FA', darkText: '#DBEAFE' },
    emerald: { stroke: '#059669', fill: '#ECFDF5', text: '#065F46', darkFill: '#064E3B', darkStroke: '#34D399', darkText: '#D1FAE5' },
    amber:   { stroke: '#D97706', fill: '#FFFBEB', text: '#92400E', darkFill: '#451A03', darkStroke: '#FBBF24', darkText: '#FEF3C7' },
    violet:  { stroke: '#7C3AED', fill: '#F5F3FF', text: '#4C1D95', darkFill: '#2E1065', darkStroke: '#A78BFA', darkText: '#EDE9FE' },
    cyan:    { stroke: '#0891B2', fill: '#ECFEFF', text: '#155E75', darkFill: '#083344', darkStroke: '#22D3EE', darkText: '#CFFAFE' },
    rose:    { stroke: '#DC2626', fill: '#FEF2F2', text: '#991B1B', darkFill: '#450A0A', darkStroke: '#F87171', darkText: '#FEE2E2' },
    slate:   { stroke: '#475569', fill: '#F8FAFC', text: '#1E293B', darkFill: '#1E293B', darkStroke: '#94A3B8', darkText: '#F1F5F9' }
  };

  function isDark() { return document.documentElement.getAttribute('data-theme') === 'dark'; }
  function pal(key) {
    const p = PAL[key] || PAL.blue;
    return isDark()
      ? { stroke: p.darkStroke, fill: p.darkFill, text: p.darkText }
      : { stroke: p.stroke, fill: p.fill, text: p.text };
  }
  function surfaceColors() {
    return isDark()
      ? { card: '#1D2127', line: '#374151', fg: '#EEF2F7', mute: '#94A3B8', laneAlt: '#191D23', laneBg: '#161A20' }
      : { card: '#FFFFFF', line: '#CBD5E1', fg: '#081C36', mute: '#47586E', laneAlt: '#F8FAFC', laneBg: '#FFFFFF' };
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /**
   * Build an orthogonal SVG path with smooth rounded 90° corners.
   */
  function orthoPath(rawPts, radius = 8) {
    const pts = [];
    for (const p of rawPts) {
      if (!pts.length || Math.hypot(p[0] - pts[pts.length - 1][0], p[1] - pts[pts.length - 1][1]) > 0.5) {
        pts.push([p[0], p[1]]);
      }
    }
    if (pts.length < 2) return '';
    if (pts.length === 2) return `M ${pts[0][0]} ${pts[0][1]} L ${pts[1][0]} ${pts[1][1]}`;

    // Remove collinear intermediate points
    const clean = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = clean[clean.length - 1], b = pts[i], c = pts[i + 1];
      const sameX = Math.abs(a[0] - b[0]) < 0.5 && Math.abs(b[0] - c[0]) < 0.5;
      const sameY = Math.abs(a[1] - b[1]) < 0.5 && Math.abs(b[1] - c[1]) < 0.5;
      if (!sameX && !sameY) clean.push(b);
    }
    clean.push(pts[pts.length - 1]);
    if (clean.length === 2) return `M ${clean[0][0]} ${clean[0][1]} L ${clean[1][0]} ${clean[1][1]}`;

    let d = `M ${clean[0][0].toFixed(1)} ${clean[0][1].toFixed(1)}`;
    for (let i = 1; i < clean.length - 1; i++) {
      const prev = clean[i - 1], curr = clean[i], next = clean[i + 1];
      const dx1 = curr[0] - prev[0], dy1 = curr[1] - prev[1];
      const dx2 = next[0] - curr[0], dy2 = next[1] - curr[1];
      const len1 = Math.hypot(dx1, dy1), len2 = Math.hypot(dx2, dy2);
      const r = Math.min(radius, len1 / 2, len2 / 2);
      if (r < 1) {
        d += ` L ${curr[0].toFixed(1)} ${curr[1].toFixed(1)}`;
        continue;
      }
      const p1x = curr[0] - (dx1 / len1) * r, p1y = curr[1] - (dy1 / len1) * r;
      const p2x = curr[0] + (dx2 / len2) * r, p2y = curr[1] + (dy2 / len2) * r;
      d += ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${curr[0].toFixed(1)} ${curr[1].toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
    }
    const last = clean[clean.length - 1];
    d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    return d;
  }

  function defsMarkers(idPrefix) {
    const keys = Object.keys(PAL);
    return `<defs>${keys.map((k) => {
      const c = pal(k).stroke;
      return `<marker id="${idPrefix}-arr-${k}" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 1 1.5 L 7 4 L 1 6.5 z" fill="${c}"/>
      </marker>
      <marker id="${idPrefix}-dot-${k}" viewBox="0 0 8 8" refX="4" refY="4" markerWidth="5" markerHeight="5">
        <circle cx="4" cy="4" r="2.6" fill="#FFFFFF" stroke="${c}" stroke-width="1.5"/>
      </marker>`;
    }).join('')}</defs>`;
  }

  function uid() { return 'd' + Math.random().toString(36).slice(2, 8); }

  // ── 1. MINDMAP RENDERER ───────────────────────────────────────────
  function renderMindmap(el, spec) {
    if (!el) return;
    const idP = uid();
    const sf = surfaceColors();
    const branches = spec.branches || [];
    const leafH = 30, leafGap = 8, branchGap = 16;
    const xRoot = 24, wRoot = 178, hRoot = 52;
    const xBranch = 246, wBranch = 190, hBranch = 38;
    const xLeaf = 482, wLeaf = spec.leafWidth || 230;

    let curY = 20;
    const placedBranches = branches.map((b) => {
      const leaves = b.children || [];
      const count = Math.max(1, leaves.length);
      const blockH = count * leafH + (count - 1) * leafGap;
      const startY = curY;
      const placedLeaves = leaves.map((lf, idx) => ({
        ...lf,
        x: xLeaf,
        y: startY + idx * (leafH + leafGap),
        w: wLeaf,
        h: leafH
      }));
      const by = startY + (blockH - hBranch) / 2;
      curY += Math.max(blockH, hBranch) + branchGap;
      return { ...b, x: xBranch, y: by, w: wBranch, h: hBranch, leaves: placedLeaves };
    });

    const totalH = Math.max(220, curY + 6);
    const totalW = xLeaf + wLeaf + 28;
    const rootY = (totalH - hRoot) / 2;

    let svg = `<svg viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="${esc(spec.title || 'Sơ đồ Mindmap')}">`;
    svg += defsMarkers(idP);

    // Connectors: Root -> Branches (parallel bus X staggered cleanly)
    const rootOutX = xRoot + wRoot, rootOutY = rootY + hRoot / 2;
    placedBranches.forEach((b, bi) => {
      const c = pal(b.color || 'blue');
      const busX = rootOutX + 18 + (bi % 3) * 7;
      const d = orthoPath([[rootOutX, rootOutY], [busX, rootOutY], [busX, b.y + b.h / 2], [b.x, b.y + b.h / 2]], 9);
      svg += `<path d="${d}" fill="none" stroke="${c.stroke}" stroke-width="1.8" opacity="0.85"/>`;

      b.leaves.forEach((lf) => {
        const lBusX = b.x + b.w + 22;
        const ld = orthoPath([[b.x + b.w, b.y + b.h / 2], [lBusX, b.y + b.h / 2], [lBusX, lf.y + lf.h / 2], [lf.x, lf.y + lf.h / 2]], 8);
        svg += `<path d="${ld}" fill="none" stroke="${c.stroke}" stroke-width="1.5" opacity="0.72"/>`;
      });
    });

    // Root Node
    const rc = pal('blue');
    svg += `<g class="mm-node" style="cursor:default">
      <rect x="${xRoot}" y="${rootY}" width="${wRoot}" height="${hRoot}" rx="12" fill="${rc.stroke}" stroke="${rc.stroke}" stroke-width="1.5"/>
      <text x="${xRoot + wRoot / 2}" y="${rootY + 23}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#FFFFFF">${esc(spec.root)}</text>
      ${spec.sub ? `<text x="${xRoot + wRoot / 2}" y="${rootY + 40}" text-anchor="middle" font-size="12.5" fill="#DBEAFE">${esc(spec.sub)}</text>` : ''}
    </g>`;

    // Branch & Leaf Nodes
    placedBranches.forEach((b) => {
      const c = pal(b.color || 'blue');
      const tag = b.href ? 'a' : 'g';
      const attr = b.href ? `href="${esc(b.href)}"` : '';
      svg += `<${tag} ${attr}>
        <rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="9" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.6"/>
        <text x="${b.x + 12}" y="${b.y + 23}" font-size="13" font-weight="600" fill="${c.text}">${esc(b.label)}</text>
      </${tag}>`;

      b.leaves.forEach((lf) => {
        const ltag = lf.href ? 'a' : 'g';
        const lattr = lf.href ? `href="${esc(lf.href)}"` : '';
        svg += `<${ltag} ${lattr}>
          <rect x="${lf.x}" y="${lf.y}" width="${lf.w}" height="${lf.h}" rx="7" fill="${sf.card}" stroke="${c.stroke}" stroke-opacity="0.55" stroke-width="1.2"/>
          <circle cx="${lf.x + 12}" cy="${lf.y + lf.h / 2}" r="3.2" fill="${c.stroke}"/>
          <text x="${lf.x + 22}" y="${lf.y + 19}" font-size="12.5" font-weight="500" fill="${sf.fg}">${esc(lf.label)}</text>
        </${ltag}>`;
      });
    });

    svg += '</svg>';
    el.innerHTML = `<div class="diagram-svg-wrap">${svg}</div>`;
  }

  // ── 2. BPMN 2.0 SWIMLANE RENDERER ─────────────────────────────────
  function nodeRect(n, laneInfo) {
    const cy = laneInfo.y + laneInfo.h / 2 + (n.dy || 0);
    const kind = n.kind || 'task';
    if (kind === 'start' || kind === 'end' || kind === 'end_bad' || kind === 'timer' || kind === 'message') {
      const r = 16;
      return { cx: n.x, cy, x: n.x - r, y: cy - r, w: r * 2, h: r * 2, r };
    }
    if (kind === 'gateway_xor' || kind === 'gateway_and') {
      const s = 20;
      return { cx: n.x, cy, x: n.x - s, y: cy - s, w: s * 2, h: s * 2, s };
    }
    const w = n.w || 132, h = n.h || 46;
    return { cx: n.x, cy, x: n.x - w / 2, y: cy - h / 2, w, h };
  }

  function portPt(box, side) {
    if (side === 'right') return [box.x + box.w, box.cy];
    if (side === 'left') return [box.x, box.cy];
    if (side === 'top') return [box.cx, box.y];
    if (side === 'bottom') return [box.cx, box.y + box.h];
    return [box.cx, box.cy];
  }

  function renderBpmn(el, spec) {
    if (!el) return;
    const idP = uid();
    const sf = surfaceColors();
    const lanes = spec.lanes || [{ id: 'main', title: 'Quy trình', color: 'blue', h: 120 }];
    const laneHeaderW = spec.hideLaneHeader ? 0 : 124;
    const totalW = spec.width || 960;

    let curY = 8;
    const laneMap = new Map();
    lanes.forEach((ln, idx) => {
      const h = ln.h || 116;
      const info = { ...ln, y: curY, h, idx };
      laneMap.set(ln.id, info);
      curY += h;
    });
    const totalH = curY + 8;

    const boxes = new Map();
    (spec.nodes || []).forEach((n) => {
      const ln = laneMap.get(n.lane) || [...laneMap.values()][0];
      boxes.set(n.id, { n, box: nodeRect(n, ln) });
    });

    let svg = `<svg viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="${esc(spec.title || 'Sơ đồ BPMN')}">`;
    svg += defsMarkers(idP);

    // Draw Lanes
    for (const ln of laneMap.values()) {
      const c = pal(ln.color || 'blue');
      const bg = ln.idx % 2 === 0 ? sf.laneBg : sf.laneAlt;
      svg += `<rect x="4" y="${ln.y}" width="${totalW - 8}" height="${ln.h}" rx="6" fill="${bg}" stroke="${sf.line}" stroke-width="1"/>`;
      if (laneHeaderW > 0) {
        svg += `<rect x="4" y="${ln.y}" width="${laneHeaderW}" height="${ln.h}" rx="6" fill="${c.fill}" stroke="${sf.line}" stroke-width="1"/>`;
        svg += `<text x="${4 + laneHeaderW / 2}" y="${ln.y + ln.h / 2 - (ln.sub ? 4 : 0)}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${c.text}">${esc(ln.title)}</text>`;
        if (ln.sub) {
          svg += `<text x="${4 + laneHeaderW / 2}" y="${ln.y + ln.h / 2 + 13}" text-anchor="middle" font-size="12.5" fill="${c.text}" opacity="0.85">${esc(ln.sub)}</text>`;
        }
      }
    }

    // Draw Edges (orthogonal rounded-corner routing)
    (spec.edges || []).forEach((e, ei) => {
      const from = boxes.get(e.from), to = boxes.get(e.to);
      if (!from || !to) return;
      const cKey = e.color || (e.kind === 'msg' ? 'blue' : 'slate');
      const c = pal(cKey);
      const fromSide = e.fromSide || (Math.abs(from.box.cy - to.box.cy) > 35 && Math.abs(from.box.cx - to.box.cx) < 40
        ? (to.box.cy > from.box.cy ? 'bottom' : 'top') : 'right');
      const toSide = e.toSide || (Math.abs(from.box.cy - to.box.cy) > 35 && Math.abs(from.box.cx - to.box.cx) < 40
        ? (to.box.cy > from.box.cy ? 'top' : 'bottom') : 'left');

      const p1 = portPt(from.box, fromSide);
      const p2 = portPt(to.box, toSide);

      let pts;
      if (e.waypoints && e.waypoints.length) {
        pts = [p1, ...e.waypoints, p2];
      } else if (Math.abs(p1[1] - p2[1]) < 2 || Math.abs(p1[0] - p2[0]) < 2) {
        pts = [p1, p2];
      } else if (fromSide === 'right' && toSide === 'left') {
        const midX = p1[0] + (p2[0] - p1[0]) * (e.split || 0.5);
        pts = [p1, [midX, p1[1]], [midX, p2[1]], p2];
      } else if ((fromSide === 'bottom' || fromSide === 'top') && toSide === 'left') {
        pts = [p1, [p1[0], p2[1]], p2];
      } else if (fromSide === 'right' && (toSide === 'top' || toSide === 'bottom')) {
        pts = [p1, [p2[0], p1[1]], p2];
      } else {
        const midY = p1[1] + (p2[1] - p1[1]) * 0.5;
        pts = [p1, [p1[0], midY], [p2[0], midY], p2];
      }

      const d = orthoPath(pts, 8);
      const dash = e.kind === 'msg' ? 'stroke-dasharray="5 4"' : '';
      const mStart = e.kind === 'msg' ? `marker-start="url(#${idP}-dot-${cKey})"` : '';
      svg += `<path d="${d}" fill="none" stroke="${c.stroke}" stroke-width="1.65" ${dash} ${mStart} marker-end="url(#${idP}-arr-${cKey})"/>`;

      if (e.label) {
        const lx = e.lx != null ? e.lx : (pts[Math.floor(pts.length / 2)][0] + pts[Math.floor(pts.length / 2) - 1][0]) / 2;
        const ly = e.ly != null ? e.ly : (pts[Math.floor(pts.length / 2)][1] + pts[Math.floor(pts.length / 2) - 1][1]) / 2 - 8;
        const lw = e.label.length * 6.8 + 12;
        svg += `<rect x="${lx - lw / 2}" y="${ly - 10}" width="${lw}" height="17" rx="4" fill="${sf.card}" stroke="${c.stroke}" stroke-opacity="0.45" stroke-width="1"/>`;
        svg += `<text x="${lx}" y="${ly + 2}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${c.text}">${esc(e.label)}</text>`;
      }
    });

    // Draw Nodes
    for (const { n, box } of boxes.values()) {
      const c = pal(n.color || (n.kind === 'service' ? 'violet' : n.kind === 'start' ? 'emerald' : n.kind === 'end_bad' ? 'rose' : 'blue'));
      const hrefAttr = n.href ? `style="cursor:pointer" data-href="${esc(n.href)}"` : '';
      svg += `<g class="bpmn-node" data-node="${esc(n.id)}" ${hrefAttr}>`;

      if (n.kind === 'start') {
        svg += `<circle cx="${box.cx}" cy="${box.cy}" r="${box.r}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="2.2"/>`;
        if (n.label) svg += `<text x="${box.cx}" y="${box.cy + 30}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${sf.fg}">${esc(n.label)}</text>`;
      } else if (n.kind === 'end' || n.kind === 'end_bad') {
        svg += `<circle cx="${box.cx}" cy="${box.cy}" r="${box.r}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="3.6"/>`;
        if (n.label) svg += `<text x="${box.cx}" y="${box.cy + 30}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${sf.fg}">${esc(n.label)}</text>`;
      } else if (n.kind === 'timer' || n.kind === 'message') {
        svg += `<circle cx="${box.cx}" cy="${box.cy}" r="${box.r}" fill="${sf.card}" stroke="${c.stroke}" stroke-width="1.8"/>`;
        svg += `<circle cx="${box.cx}" cy="${box.cy}" r="${box.r - 3.5}" fill="none" stroke="${c.stroke}" stroke-width="1.2"/>`;
        if (n.kind === 'timer') {
          svg += `<polyline points="${box.cx},${box.cy - 6} ${box.cx},${box.cy} ${box.cx + 4.5},${box.cy + 2.5}" fill="none" stroke="${c.stroke}" stroke-width="1.6" stroke-linecap="round"/>`;
        } else {
          svg += `<rect x="${box.cx - 6.5}" y="${box.cy - 4.5}" width="13" height="9" rx="1.5" fill="none" stroke="${c.stroke}" stroke-width="1.4"/><polyline points="${box.cx - 6.5},${box.cy - 4.5} ${box.cx},${box.cy + 1} ${box.cx + 6.5},${box.cy - 4.5}" fill="none" stroke="${c.stroke}" stroke-width="1.4"/>`;
        }
        if (n.label) svg += `<text x="${box.cx}" y="${box.cy + 30}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${sf.fg}">${esc(n.label)}</text>`;
      } else if (n.kind === 'gateway_xor' || n.kind === 'gateway_and') {
        const s = box.s;
        svg += `<polygon points="${box.cx},${box.cy - s} ${box.cx + s},${box.cy} ${box.cx},${box.cy + s} ${box.cx - s},${box.cy}" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.8"/>`;
        if (n.kind === 'gateway_xor') {
          svg += `<line x1="${box.cx - 6}" y1="${box.cy - 6}" x2="${box.cx + 6}" y2="${box.cy + 6}" stroke="${c.stroke}" stroke-width="2.2" stroke-linecap="round"/><line x1="${box.cx + 6}" y1="${box.cy - 6}" x2="${box.cx - 6}" y2="${box.cy + 6}" stroke="${c.stroke}" stroke-width="2.2" stroke-linecap="round"/>`;
        } else {
          svg += `<line x1="${box.cx}" y1="${box.cy - 7}" x2="${box.cx}" y2="${box.cy + 7}" stroke="${c.stroke}" stroke-width="2.2" stroke-linecap="round"/><line x1="${box.cx - 7}" y1="${box.cy}" x2="${box.cx + 7}" y2="${box.cy}" stroke="${c.stroke}" stroke-width="2.2" stroke-linecap="round"/>`;
        }
        if (n.label) svg += `<text x="${box.cx}" y="${box.cy + s + 14}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${sf.fg}">${esc(n.label)}</text>`;
      } else {
        const dash = n.kind === 'service' ? 'stroke-dasharray="4 3"' : '';
        svg += `<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="8" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.6" ${dash}/>`;
        if (n.sub) {
          svg += `<text x="${box.cx}" y="${box.cy - 3}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${c.text}">${esc(n.label)}</text>`;
          svg += `<text x="${box.cx}" y="${box.cy + 13}" text-anchor="middle" font-size="12.5" fill="${c.text}" opacity="0.82">${esc(n.sub)}</text>`;
        } else {
          svg += `<text x="${box.cx}" y="${box.cy + 4.5}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${c.text}">${esc(n.label)}</text>`;
        }
      }
      svg += '</g>';
    }

    svg += '</svg>';

    let legendHtml = '';
    if (spec.legend) {
      legendHtml = `
        <div class="bpmn-legend">
          <span class="bpmn-leg-item"><svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="${pal('emerald').fill}" stroke="${pal('emerald').stroke}" stroke-width="2"/></svg>Bắt đầu</span>
          <span class="bpmn-leg-item"><svg width="18" height="18" viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="12" rx="4" fill="${pal('blue').fill}" stroke="${pal('blue').stroke}" stroke-width="1.6"/></svg>Thao tác người dùng</span>
          <span class="bpmn-leg-item"><svg width="18" height="18" viewBox="0 0 20 20"><rect x="2" y="4" width="16" height="12" rx="4" fill="${pal('violet').fill}" stroke="${pal('violet').stroke}" stroke-width="1.6" stroke-dasharray="3 2"/></svg>Hệ thống tự động</span>
          <span class="bpmn-leg-item"><svg width="18" height="18" viewBox="0 0 20 20"><polygon points="10,2 18,10 10,18 2,10" fill="${pal('amber').fill}" stroke="${pal('amber').stroke}" stroke-width="1.6"/></svg>Cổng rẽ nhánh (XOR / +)</span>
          <span class="bpmn-leg-item"><svg width="26" height="12" viewBox="0 0 26 12"><line x1="2" y1="6" x2="21" y2="6" stroke="${pal('slate').stroke}" stroke-width="1.6"/><polygon points="20,3 25,6 20,9" fill="${pal('slate').stroke}"/></svg>Luồng tuần tự</span>
          <span class="bpmn-leg-item"><svg width="26" height="12" viewBox="0 0 26 12"><line x1="3" y1="6" x2="21" y2="6" stroke="${pal('blue').stroke}" stroke-width="1.6" stroke-dasharray="3 2"/><polygon points="20,3 25,6 20,9" fill="${pal('blue').stroke}"/></svg>Đồng bộ chéo / Tin nhắn</span>
        </div>`;
    }

    el.innerHTML = `<div class="diagram-svg-wrap">${svg}</div>${legendHtml}`;
    el.querySelectorAll('.bpmn-node[data-href]').forEach((g) => {
      g.addEventListener('click', () => { window.location.href = g.dataset.href; });
    });
  }

  // ── 3. BLOCK & ERD RENDERER (Image 8 Orthogonal Bus Style) ─────────
  function renderBlock(el, spec) {
    if (!el) return;
    const idP = uid();
    const sf = surfaceColors();
    const totalW = spec.width || 960;
    const totalH = spec.height || 340;

    let svg = `<svg viewBox="0 0 ${totalW} ${totalH}" width="${totalW}" height="${totalH}" role="img" aria-label="${esc(spec.title || 'Sơ đồ khối')}">`;
    svg += defsMarkers(idP);

    // Group containers
    (spec.groups || []).forEach((g) => {
      const c = pal(g.color || 'slate');
      svg += `<rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="10" fill="${c.fill}" fill-opacity="0.45" stroke="${c.stroke}" stroke-opacity="0.5" stroke-width="1.3"/>`;
      svg += `<text x="${g.x + 12}" y="${g.y + 20}" font-size="12.5" font-weight="700" fill="${c.text}">${esc(g.label)}</text>`;
    });

    const nodeMap = new Map();
    (spec.nodes || []).forEach((n) => nodeMap.set(n.id, n));

    // Edges first (parallel orthogonal rounded bus)
    (spec.edges || []).forEach((e) => {
      const a = nodeMap.get(e.from), b = nodeMap.get(e.to);
      if (!a || !b) return;
      const cKey = e.color || 'blue';
      const c = pal(cKey);
      const p1 = e.fromPt || [a.x + a.w, a.y + a.h / 2];
      const p2 = e.toPt || [b.x, b.y + b.h / 2];
      const pts = e.waypoints ? [p1, ...e.waypoints, p2] : [p1, p2];
      const d = orthoPath(pts, 9);
      const dash = e.dashed ? 'stroke-dasharray="5 4"' : '';
      svg += `<path d="${d}" fill="none" stroke="${c.stroke}" stroke-width="1.7" ${dash} marker-end="url(#${idP}-arr-${cKey})"/>`;
      if (e.label) {
        const lx = e.lx != null ? e.lx : (p1[0] + p2[0]) / 2;
        const ly = e.ly != null ? e.ly : (p1[1] + p2[1]) / 2 - 8;
        const lw = e.label.length * 6.8 + 14;
        svg += `<rect x="${lx - lw / 2}" y="${ly - 10}" width="${lw}" height="18" rx="5" fill="${sf.card}" stroke="${c.stroke}" stroke-opacity="0.45" stroke-width="1"/>`;
        svg += `<text x="${lx}" y="${ly + 3}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${c.text}">${esc(e.label)}</text>`;
      }
    });

    // Nodes (rect or cylinder db)
    (spec.nodes || []).forEach((n) => {
      const c = pal(n.color || 'blue');
      if (n.kind === 'db') {
        const rx = n.w / 2, ry = 9;
        svg += `<path d="M ${n.x} ${n.y + ry} L ${n.x} ${n.y + n.h - ry} A ${rx} ${ry} 0 0 0 ${n.x + n.w} ${n.y + n.h - ry} L ${n.x + n.w} ${n.y + ry} Z" fill="${c.fill}" stroke="${c.stroke}" stroke-width="1.6"/>`;
        svg += `<ellipse cx="${n.x + rx}" cy="${n.y + ry}" rx="${rx}" ry="${ry}" fill="${sf.card}" stroke="${c.stroke}" stroke-width="1.6"/>`;
        svg += `<text x="${n.x + rx}" y="${n.y + n.h / 2 + 4}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${c.text}">${esc(n.label)}</text>`;
        if (n.sub) svg += `<text x="${n.x + rx}" y="${n.y + n.h / 2 + 19}" text-anchor="middle" font-size="12.5" fill="${c.text}" opacity="0.85">${esc(n.sub)}</text>`;
      } else {
        svg += `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8" fill="${sf.card}" stroke="${c.stroke}" stroke-width="1.6"/>`;
        if (n.sub) {
          svg += `<text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 - 3}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${sf.fg}">${esc(n.label)}</text>`;
          svg += `<text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 13}" text-anchor="middle" font-size="12.5" fill="${c.text}">${esc(n.sub)}</text>`;
        } else {
          svg += `<text x="${n.x + n.w / 2}" y="${n.y + n.h / 2 + 4.5}" text-anchor="middle" font-size="12.5" font-weight="600" fill="${sf.fg}">${esc(n.label)}</text>`;
        }
      }
    });

    svg += '</svg>';
    el.innerHTML = `<div class="diagram-svg-wrap">${svg}</div>`;
  }

  // ── 4. BOOKMAN-STYLE INTERACTIVE 2D / 3D RELATIONSHIP GRAPH ───────
  function renderGraph(el, spec) {
    if (!el) return;
    const cats = spec.categories || [];
    const catMap = new Map(cats.map((c) => [c.id, c]));
    const nodes = (spec.nodes || []).map((n, i) => ({
      ...n,
      idx: i,
      x: (Math.cos(i * 2.39996) * Math.sqrt(i + 1)) * 42,
      y: (Math.sin(i * 2.39996) * Math.sqrt(i + 1)) * 42,
      z: ((i % 5) - 2) * 38,
      vx: 0, vy: 0
    }));
    const nMap = new Map(nodes.map((n) => [n.id, n]));
    const edges = (spec.edges || []).filter((e) => nMap.has(e.from) && nMap.has(e.to));

    // Pre-stabilize 180 force ticks synchronously so graph opens calm & balanced
    const repulse = 2600, springK = 0.035, targetDist = 110;
    for (let tick = 0; tick < 180; tick++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          let dx = b.x - a.x, dy = b.y - a.y;
          let d2 = dx * dx + dy * dy + 16;
          let f = repulse / d2;
          let d = Math.sqrt(d2);
          a.vx -= (dx / d) * f; a.vy -= (dy / d) * f;
          b.vx += (dx / d) * f; b.vy += (dy / d) * f;
        }
      }
      for (const e of edges) {
        const a = nMap.get(e.from), b = nMap.get(e.to);
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        const f = (d - targetDist) * springK;
        a.vx += (dx / d) * f; a.vy += (dy / d) * f;
        b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
      }
      for (const n of nodes) {
        n.vx = (n.vx - n.x * 0.018) * 0.82;
        n.vy = (n.vy - n.y * 0.018) * 0.82;
        n.x += n.vx; n.y += n.vy;
      }
    }

    const counts = {};
    nodes.forEach((n) => { counts[n.cat] = (counts[n.cat] || 0) + 1; });

    el.innerHTML = `
      <div class="graph-shell">
        <div class="graph-top">
          <div class="graph-cats">
            ${cats.map((c) => `<button class="g-cat-btn" data-cat="${esc(c.id)}" type="button"><span class="g-cat-dot" style="background:${c.color}"></span><span>${esc(c.label)}</span><span style="opacity:0.75">${counts[c.id] || 0}</span></button>`).join('')}
          </div>
          <div class="graph-tools-right">
            <div class="g-mode-seg">
              <button class="g-mode-btn active" data-gmode="2d" type="button">2D Phẳng</button>
              <button class="g-mode-btn" data-gmode="3d" type="button">3D Không gian</button>
            </div>
            <input class="g-search" type="search" placeholder="Tìm nút..." aria-label="Tìm nút trong đồ thị">
          </div>
        </div>
        <div class="graph-canvas-wrap">
          <canvas></canvas>
          <div class="graph-inspector" role="region" aria-label="Chi tiết nút"></div>
        </div>
        <div class="graph-bottom">
          <div style="display:flex;gap:6px;align-items:center;">
            <button class="g-btn" data-act="zin" type="button" title="Phóng to">+</button>
            <button class="g-btn" data-act="zout" type="button" title="Thu nhỏ">&minus;</button>
            <button class="g-btn" data-act="fit" type="button">Vừa khung</button>
            <button class="g-btn" data-act="reset" type="button">Đặt lại</button>
          </div>
          <div class="g-slider-wrap">
            <span>Độ giãn</span>
            <input type="range" min="60" max="180" value="100" aria-label="Độ giãn đồ thị">
            <span class="g-spread-val">100%</span>
          </div>
          <div class="g-stats">${nodes.length} nút &middot; ${edges.length} cạnh</div>
        </div>
      </div>
    `;

    const canvas = el.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const insp = el.querySelector('.graph-inspector');
    const hiddenCats = new Set();
    let mode3d = false, zoom = 1, panX = 0, panY = 0, yaw = 0.45, pitch = 0.25, spread = 1;
    let selectedId = null, hoverId = null, searchQ = '';
    let dragging = null, lastPtr = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(300, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function project(n, w, h) {
      let x = n.x * spread, y = n.y * spread, z = n.z * spread;
      if (mode3d) {
        const cy = Math.cos(yaw), sy = Math.sin(yaw);
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        const persp = 520 / (520 + z2);
        return { sx: w / 2 + panX + x1 * zoom * persp, sy: h / 2 + panY + y2 * zoom * persp, z: z2, scale: zoom * persp };
      }
      return { sx: w / 2 + panX + x * zoom, sy: h / 2 + panY + y * zoom, z: 0, scale: zoom };
    }

    function neighborSet(id) {
      const set = new Set([id]);
      edges.forEach((e) => { if (e.from === id) set.add(e.to); if (e.to === id) set.add(e.from); });
      return set;
    }

    function draw() {
      const w = canvas.clientWidth || 600, h = canvas.clientHeight || 470;
      ctx.clearRect(0, 0, w, h);
      const focusId = selectedId || hoverId;
      const focusNeighbors = focusId ? neighborSet(focusId) : null;
      const q = searchQ.trim().toLowerCase();

      const proj = new Map();
      nodes.forEach((n) => {
        if (!hiddenCats.has(n.cat)) proj.set(n.id, project(n, w, h));
      });

      // Edges
      edges.forEach((e) => {
        const pa = proj.get(e.from), pb = proj.get(e.to);
        if (!pa || !pb) return;
        const isHot = focusId && (e.from === focusId || e.to === focusId);
        const alpha = focusId ? (isHot ? 0.92 : 0.08) : 0.28;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = isHot ? '#34D399' : '#64748B';
        ctx.lineWidth = isHot ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.stroke();
        if (isHot && e.label) {
          const mx = (pa.sx + pb.sx) / 2, my = (pa.sy + pb.sy) / 2;
          ctx.globalAlpha = 0.95;
          ctx.font = '600 11px "Segoe UI", sans-serif';
          const tw = ctx.measureText(e.label).width + 10;
          ctx.fillStyle = '#0F172A';
          ctx.fillRect(mx - tw / 2, my - 9, tw, 17);
          ctx.fillStyle = '#E2E8F0';
          ctx.textAlign = 'center';
          ctx.fillText(e.label, mx, my + 3.5);
        }
        ctx.restore();
      });

      // Nodes sorted back-to-front in 3D
      const visible = nodes.filter((n) => proj.has(n.id)).sort((a, b) => proj.get(b.id).z - proj.get(a.id).z);
      visible.forEach((n) => {
        const p = proj.get(n.id);
        const cat = catMap.get(n.cat) || { color: '#3B82F6' };
        const isSel = n.id === selectedId;
        const isMatch = q && n.label.toLowerCase().includes(q);
        const dimmed = (focusNeighbors && !focusNeighbors.has(n.id)) || (q && !isMatch);
        const baseR = (n.size || 10) * Math.max(0.7, Math.min(1.4, p.scale));

        ctx.save();
        ctx.globalAlpha = dimmed ? 0.14 : 1;
        if (mode3d) {
          const g = ctx.createRadialGradient(p.sx - baseR * 0.3, p.sy - baseR * 0.3, baseR * 0.15, p.sx, p.sy, baseR);
          g.addColorStop(0, '#FFFFFF');
          g.addColorStop(0.35, isSel ? '#F59E0B' : cat.color);
          g.addColorStop(1, '#0F172A');
          ctx.fillStyle = g;
        } else {
          ctx.fillStyle = isSel ? '#F59E0B' : cat.color;
        }
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, isSel ? baseR + 3 : baseR, 0, Math.PI * 2);
        ctx.fill();

        if (isSel || isMatch) {
          ctx.strokeStyle = '#FBBF24';
          ctx.lineWidth = 2.2;
          ctx.stroke();
        }

        const showLabel = nodes.length <= 45 || focusId ? !dimmed : (n.size >= 11 || isMatch || isSel);
        if (showLabel) {
          ctx.font = `${isSel ? '700' : '500'} 12px "Segoe UI", sans-serif`;
          ctx.fillStyle = isSel ? '#FDE68A' : '#E2E8F0';
          ctx.textAlign = 'center';
          ctx.fillText(n.label, p.sx, p.sy + baseR + 14);
        }
        ctx.restore();
      });

      // 3D XYZ gizmo bottom-left
      if (mode3d) {
        const gx = 36, gy = h - 36, len = 22;
        const axes = [['X', [1, 0, 0], '#EF4444'], ['Y', [0, 1, 0], '#22C55E'], ['Z', [0, 0, 1], '#3B82F6']];
        const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
        axes.forEach(([lbl, v, col]) => {
          const x1 = v[0] * cy - v[2] * sy;
          const z1 = v[0] * sy + v[2] * cy;
          const y2 = v[1] * cp - z1 * sp;
          ctx.strokeStyle = col; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + x1 * len, gy + y2 * len); ctx.stroke();
          ctx.fillStyle = col; ctx.font = '700 10.5px sans-serif';
          ctx.fillText(lbl, gx + x1 * (len + 8), gy + y2 * (len + 8));
        });
      }
    }

    function showInspector(n) {
      if (!n) { insp.classList.remove('open'); return; }
      const cat = catMap.get(n.cat) || { label: n.cat, color: '#3B82F6' };
      const rels = edges.filter((e) => e.from === n.id || e.to === n.id).map((e) => {
        const other = nMap.get(e.from === n.id ? e.to : e.from);
        return { other, label: e.label || (e.from === n.id ? '→' : '←') };
      });
      insp.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:#93C5FD;">
            <span class="g-cat-dot" style="background:${cat.color}"></span>${esc(cat.label)}
          </span>
          <button type="button" class="g-btn" data-close-insp style="height:22px;padding:0 7px;">&times;</button>
        </div>
        <h3>${esc(n.label)}</h3>
        ${n.desc ? `<p>${esc(n.desc)}</p>` : ''}
        <div style="font-size:11.5px;color:#94A3B8;">Liên kết trực tiếp (${rels.length}):</div>
        <div class="graph-rel-list">
          ${rels.slice(0, 12).map((r) => `<div class="graph-rel-item" data-jump="${esc(r.other.id)}"><span>${esc(r.other.label)}</span><span style="color:#6EE7B7">${esc(r.label)}</span></div>`).join('')}
        </div>
        ${n.href ? `<div style="margin-top:10px;"><a class="btn btn-pri btn-sm" href="${esc(n.href)}">Mở màn hình này</a></div>` : ''}
      `;
      insp.classList.add('open');
      insp.querySelector('[data-close-insp]').onclick = () => { selectedId = null; insp.classList.remove('open'); draw(); };
      insp.querySelectorAll('[data-jump]').forEach((item) => {
        item.onclick = () => { selectedId = item.dataset.jump; showInspector(nMap.get(selectedId)); draw(); };
      });
    }

    function hitTest(mx, my) {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      let best = null, bestD = 999;
      nodes.forEach((n) => {
        if (hiddenCats.has(n.cat)) return;
        const p = project(n, w, h);
        const r = (n.size || 10) * Math.max(0.7, Math.min(1.4, p.scale)) + 6;
        const d = Math.hypot(mx - p.sx, my - p.sy);
        if (d <= r && d < bestD) { best = n; bestD = d; }
      });
      return best;
    }

    canvas.addEventListener('mousedown', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      const hit = hitTest(mx, my);
      lastPtr = { x: e.clientX, y: e.clientY, moved: false };
      dragging = hit && !mode3d ? { type: 'node', node: hit } : { type: mode3d ? 'orbit' : 'pan' };
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragging || !lastPtr) return;
      const dx = e.clientX - lastPtr.x, dy = e.clientY - lastPtr.y;
      if (Math.hypot(dx, dy) > 3) lastPtr.moved = true;
      lastPtr.x = e.clientX; lastPtr.y = e.clientY;
      if (dragging.type === 'node') {
        dragging.node.x += dx / (zoom * spread);
        dragging.node.y += dy / (zoom * spread);
      } else if (dragging.type === 'orbit') {
        yaw += dx * 0.008;
        pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * 0.008));
      } else {
        panX += dx; panY += dy;
      }
      draw();
    });
    window.addEventListener('mouseup', (e) => {
      if (dragging && lastPtr && !lastPtr.moved) {
        const rect = canvas.getBoundingClientRect();
        const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
        selectedId = hit ? hit.id : null;
        showInspector(hit);
        draw();
      }
      dragging = null;
    });
    canvas.addEventListener('mousemove', (e) => {
      if (dragging) return;
      const rect = canvas.getBoundingClientRect();
      const hit = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      const next = hit ? hit.id : null;
      if (next !== hoverId) { hoverId = next; canvas.style.cursor = hit ? 'pointer' : 'grab'; draw(); }
    });
    canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      zoom = Math.max(0.4, Math.min(2.6, zoom * (e.deltaY < 0 ? 1.1 : 0.9)));
      draw();
    }, { passive: false });

    el.querySelectorAll('.g-cat-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const id = b.dataset.cat;
        if (hiddenCats.has(id)) hiddenCats.delete(id); else hiddenCats.add(id);
        b.classList.toggle('off', hiddenCats.has(id));
        draw();
      });
    });
    el.querySelectorAll('.g-mode-btn').forEach((b) => {
      b.addEventListener('click', () => {
        mode3d = b.dataset.gmode === '3d';
        el.querySelectorAll('.g-mode-btn').forEach((x) => x.classList.toggle('active', x === b));
        draw();
      });
    });
    el.querySelector('.g-search').addEventListener('input', (e) => { searchQ = e.target.value; draw(); });
    el.querySelector('[data-act="zin"]').addEventListener('click', () => { zoom = Math.min(2.6, zoom * 1.2); draw(); });
    el.querySelector('[data-act="zout"]').addEventListener('click', () => { zoom = Math.max(0.4, zoom * 0.82); draw(); });
    el.querySelector('[data-act="fit"]').addEventListener('click', () => { zoom = 1; panX = 0; panY = 0; draw(); });
    el.querySelector('[data-act="reset"]').addEventListener('click', () => {
      zoom = 1; panX = 0; panY = 0; yaw = 0.45; pitch = 0.25; spread = 1;
      el.querySelector('input[type="range"]').value = '100';
      el.querySelector('.g-spread-val').textContent = '100%';
      selectedId = null; showInspector(null); draw();
    });
    el.querySelector('input[type="range"]').addEventListener('input', (e) => {
      spread = Number(e.target.value) / 100;
      el.querySelector('.g-spread-val').textContent = e.target.value + '%';
      draw();
    });

    window.addEventListener('resize', resize);
    resize();
  }

  window.VHMT_DIAGRAMS = { orthoPath, renderMindmap, renderBpmn, renderBlock, renderGraph };
})();
