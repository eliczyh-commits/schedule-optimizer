(() => {
  const table = document.getElementById("productionAdjustment");
  const panel = table.closest(".production-workbench-panel");
  const header = panel.querySelector(".panel-head");
  const bar = document.createElement("section");
  bar.id = "productionResourceCheck";
  bar.setAttribute("aria-label", "资源与产能实时校验");
  bar.setAttribute("aria-live", "polite");
  table.before(bar);
  let selection = "";

  function allocationFor(row) {
    const key = specKey(row.period, row.grade, row.spec);
    const byLine = new Map();
    for (const plan of adjustmentPlan) {
      if (adjustmentKey(plan) !== key) continue;
      const line = plan["生产条线"] || "";
      byLine.set(line, (byLine.get(line) || 0) + toNumber(plan["吨位"]));
    }
    return byLine;
  }

  function tons(value) {
    return value.toLocaleString("zh-CN", { maximumFractionDigits: 6 }) + " 吨";
  }

  function selectionHtml(row, allocation) {
    if (!row) return '<span>当前明细</span><span>未选中厂部轧制明细</span>';
    const total = sumBy([...allocation.values()], value => value);
    const title = `${row.period} · ${row.grade} · Φ${row.spec} × ${displayLengthMm(row.length)} mm`;
    const parts = [];
    for (const [line, amount] of allocation) {
      const share = total ? amount / total : 1 / allocation.size;
      const daily = dailyFor(line, row.grade, row.spec);
      const percent = total ? `（${Number((share * 100).toFixed(1))}%）` : "";
      const rate = daily > 0 ? `日产 ${tons(daily)} · 每增 100 吨约占 ${(100 * share / daily).toFixed(3)} 天` : "缺少日产量";
      parts.push(`<span><b>${escapeText(line || "未分配产线")}</b> ${tons(amount)}${percent}${line ? " · " + rate : ""}</span>`);
    }
    return `<strong>${escapeText(title)}</strong><span>同牌号同规格</span>${parts.join("") || "<span>暂无排产</span>"}`;
  }

  function renderCheck(capacity) {
    const rows = state.production_adjustment || [];
    const row = rows.find(item => productionRowKey(item) === selection);
    if (!row) selection = "";
    const allocation = row ? allocationFor(row) : new Map();
    const available = sumBy(state.resources, r => r.four_hundred);
    const fixed = sumBy(lastResult.specials || [], r => r.tons);
    const current = fixed + sumBy(rows, r => isFourHundredGrade(r.grade) ? r.factory_detail : 0);
    const remaining = Number((available - current).toFixed(6));
    const resourceStatus = !available && !current ? "待录入" : remaining < 0
      ? "超出 " + tons(-remaining) : remaining > 0 ? "剩余 " + tons(remaining) : "刚好用完";
    const hasPlan = adjustmentPlan.length > 0;
    const lineHtml = capacity.rows.map(line => {
      const active = row?.period === line.period && allocation.has(line.line);
      const tone = line.diff === null ? "unknown" : !hasPlan ? "" :
        line.diff < 0 ? "over" : line.diff > 0 ? "free" : "";
      const status = !hasPlan && line.diff !== null ? "待生成方案" : line.status;
      const used = line.used === null || !hasPlan ? "—" : formatDays(line.used);
      const days = line.available === null ? "—" : formatDays(line.available);
      return `<div class="capacity-item ${tone}${active ? " affected" : ""}">
        <div><b>${escapeText(line.line)}</b><span>${escapeText(line.period)}</span><strong>${status}</strong></div>
        <small>已用 ${used} / 可用 ${days} 天</small>
      </div>`;
    }).join("");
    const warning = capacity.warnings.length
      ? `<div class="capacity-warning">产能未完整核算：${escapeText(capacity.warnings.join("；"))}</div>` : "";
    bar.innerHTML = `
      <div class="capacity-grid">
        <div class="capacity-item ${remaining < 0 ? "over" : remaining > 0 ? "free" : ""}">
          <div><b>400兆帕资源</b><strong>${resourceStatus}</strong></div>
          <small>厂部轧制 ${tons(current)} / 可用 ${tons(available)}${fixed ? "（含特殊保供 " + tons(fixed) + "）" : ""}</small>
        </div>
        ${lineHtml || '<div class="capacity-item"><b>产线天数</b><small>暂无生产日历</small></div>'}
      </div>
      ${warning}
      <div class="capacity-selection">${selectionHtml(row, allocation)}</div>`;
  }

  table.addEventListener("focusin", event => {
    if (!event.target.matches('input[data-field="factory_detail"]')) return;
    const row = state.production_adjustment[Number(event.target.dataset.row)];
    selection = productionRowKey(row);
    renderCheck(adjustmentCapacity());
  });
  const resize = new ResizeObserver(() => {
    syncStickyOffsets();
    if (!header.offsetHeight) return;
    panel.style.setProperty("--workbench-header-h", header.offsetHeight + "px");
    panel.style.setProperty("--workbench-check-h", bar.offsetHeight + "px");
    const fixed = parseFloat(document.documentElement.style.getPropertyValue("--fixed-header-h"));
    panel.classList.toggle("compact-height", innerHeight - fixed - header.offsetHeight - bar.offsetHeight < 238);
  });
  resize.observe(header);
  resize.observe(bar);
  resize.observe(document.getElementById("dashboardShell"));
  resize.observe(document.querySelector(".topbar"));
  resize.observe(document.documentElement);

  function setDiscountTitle() {
    const discountedHeader = Array.from(table.querySelectorAll("thead th"))
      .find(th => th.textContent.trim() === "协议折后量");
    if (discountedHeader) {
      discountedHeader.title = "协议折后量 = 厂部轧制明细 + 代加工厂部入库量 + 库存 - 办事处实际需求合计 - 前旬所缺量";
      discountedHeader.classList.add("formula-header");
    }
  }
  new MutationObserver(setDiscountTitle).observe(table, { childList: true });
  setDiscountTitle();
  window.renderWorkbenchCapacity = renderCheck;
  renderCheck(adjustmentCapacity());
})();
