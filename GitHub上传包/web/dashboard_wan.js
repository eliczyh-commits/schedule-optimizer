(() => {
  const dashboard = document.getElementById("dashboard");
  if (!dashboard) return;

  let scheduled = false;

  function formatCashflowCards() {
    dashboard.querySelectorAll(".kpi-card").forEach((card) => {
      const label = card.querySelector("span");
      const value = card.querySelector("strong");
      if (!label || !value || !label.textContent.includes("现金流（元）")) return;

      const amount = Number(value.textContent.replace(/,/g, "").trim());
      label.textContent = label.textContent.replace("现金流（元）", "现金流（万元）");
      if (Number.isFinite(amount)) value.textContent = Math.round(amount / 10000).toString();
    });
  }

  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      formatCashflowCards();
    });
  });

  observer.observe(dashboard, { childList: true, subtree: true });
  formatCashflowCards();
})();
