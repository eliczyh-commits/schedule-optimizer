(() => {
  const CHECK_ID = "productionResourceCheck";
  const FOUR_HUNDRED_GRADES = new Set(["HRB400", "HRB400E"]);

  const numberValue = (value) => {
    const parsed = Number(String(value ?? "").replace(/,/g, "").trim());
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const formatTons = (value) => Math.round(value).toLocaleString("zh-CN");

  function removeUnusedAdjustmentActions() {
    document
      .querySelectorAll(
        'button[data-import="production_adjustment"], button[data-add="production_adjustment"]'
      )
      .forEach((button) => button.remove());
  }

  function availableResource() {
    return Array.from(
      document.querySelectorAll('#resources input[data-field="four_hundred"]')
    ).reduce((sum, input) => sum + numberValue(input.value), 0);
  }

  function currentFactoryTotal() {
    return Array.from(document.querySelectorAll("#productionAdjustment tbody tr")).reduce(
      (sum, row) => {
        const grade = row.querySelector('input[data-field="grade"]')?.value?.trim();
        const detail = row.querySelector('input[data-field="factory_detail"]');
        if (!detail || !FOUR_HUNDRED_GRADES.has(grade)) return sum;
        return sum + numberValue(detail.value);
      },
      0
    );
  }

  function ensureCheckBar() {
    const table = document.getElementById("productionAdjustment");
    if (!table) return null;

    let bar = document.getElementById(CHECK_ID);
    if (bar) return bar;

    bar = document.createElement("section");
    bar.id = CHECK_ID;
    bar.className = "production-resource-check is-neutral";
    bar.setAttribute("aria-live", "polite");
    table.parentElement?.insertBefore(bar, table);
    return bar;
  }

  function renderCheck() {
    removeUnusedAdjustmentActions();

    const discountedHeader = Array.from(
      document.querySelectorAll("#productionAdjustment thead th")
    ).find((header) => header.textContent.trim() === "协议折后量");
    if (discountedHeader) {
      discountedHeader.title =
        "协议折后量 = 厂部轧制明细 + 代加工厂部入库量 + 库存 - 办事处实际需求合计";
      discountedHeader.classList.add("formula-header");
    }

    const bar = ensureCheckBar();
    if (!bar) return;

    const available = availableResource();
    const current = currentFactoryTotal();
    const remaining = available - current;
    const hasData = available !== 0 || current !== 0;

    let state = "is-neutral";
    let difference = "待录入";
    let message = "录入400兆帕资源并生成方案后，将在这里实时校验资源。";

    if (hasData && remaining < 0) {
      state = "is-over";
      difference = `超出 ${formatTons(Math.abs(remaining))} 吨`;
      message = "当前厂部轧制总量已超过400兆帕资源，执行方案将无法满足资源约束。";
    } else if (hasData && remaining === 0) {
      state = "is-exact";
      difference = "刚好用完";
      message = "当前厂部轧制总量与400兆帕资源一致。";
    } else if (hasData) {
      state = "is-available";
      difference = `剩余 ${formatTons(remaining)} 吨`;
      message = "当前厂部轧制总量未超过400兆帕资源。";
    }

    bar.className = `production-resource-check ${state}`;
    bar.innerHTML = `
      <div class="production-resource-check__title">
        <strong>400兆帕资源校验</strong>
        <span>${message}</span>
      </div>
      <div class="production-resource-check__metrics">
        <div><span>可用资源</span><strong>${formatTons(available)} 吨</strong></div>
        <div><span>当前厂部轧制总量</span><strong>${formatTons(current)} 吨</strong></div>
        <div class="production-resource-check__difference"><span>资源差额</span><strong>${difference}</strong></div>
      </div>
    `;
  }

  let queued = false;
  function queueRender() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      renderCheck();
    });
  }

  document.addEventListener("input", (event) => {
    if (event.target.closest("#productionAdjustment, #resources")) queueRender();
  });
  document.addEventListener("change", (event) => {
    if (event.target.closest("#productionAdjustment, #resources")) queueRender();
  });

  const observer = new MutationObserver(queueRender);
  const resources = document.getElementById("resources");
  const adjustment = document.getElementById("productionAdjustment");
  if (resources) observer.observe(resources, { childList: true, subtree: true });
  if (adjustment) observer.observe(adjustment, { childList: true, subtree: true });
  removeUnusedAdjustmentActions();
  queueRender();
})();
