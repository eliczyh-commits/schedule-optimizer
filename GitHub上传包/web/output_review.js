window.outputReview = (() => {
  const actuals = new Map();
  const periodSelect = document.getElementById("reviewPeriod");
  const picker = document.getElementById("actualOutputFile");
  const importButton = document.getElementById("importActualOutput");
  const clearButton = document.getElementById("clearActualOutput");
  const error = document.getElementById("reviewError");
  let revision = 0;
  let selected = "";
  const amount = value => value == null ? "—" : Number(value.toFixed(6)).toLocaleString("zh-CN", { maximumFractionDigits: 6 });
  const signed = value => value > 0 ? "+" + amount(value) : amount(value);
  const diff = (actual, plan) => actual == null || plan == null ? null : Number((actual - plan).toFixed(6));
  const diffCell = n => `<td class="${n < 0 ? "review-negative" : n > 0 ? "review-positive" : ""}">${signed(n)}</td>`;
  const keyGrade = g => String(g).trim().replaceAll(" ", "").toUpperCase();

  function compare(plan, actual) {
    const bySpec = new Map();
    function add(grade, spec, tons, field) {
      grade = keyGrade(grade);
      spec = Number(spec);
      const key = grade + "|" + spec;
      if (!bySpec.has(key)) bySpec.set(key, { grade, spec, plan: plan.length ? 0 : null, actual: actual ? 0 : null });
      bySpec.get(key)[field] += toNumber(tons);
    }
    plan.forEach(r => add(r["牌号"], r["规格"], r["吨位"], "plan"));
    actual?.forEach(r => add(r.grade, r.spec, r.tons, "actual"));
    const specs = [...bySpec.values()].sort(demandSummaryCompare);
    function total(rows, grade) {
      const p = plan.length ? sumBy(rows, r => r.plan) : null;
      const a = actual ? sumBy(rows, r => r.actual) : null;
      return { grade, plan: p, actual: a, gap: diff(a, p) };
    }
    const four = specs.filter(r => isFourHundredGrade(r.grade));
    const grades = [];
    for (const grade of new Set(four.map(r => r.grade))) {
      grades.push(total(four.filter(r => r.grade === grade), grade));
    }
    if (four.length) grades.push({ ...total(four, "400兆帕小计"), subtotal: true });
    const other = specs.filter(r => !isFourHundredGrade(r.grade));
    const gradeNames = [...new Set(other.map(r => r.grade))];
    const six = gradeNames.filter(g => g === "T63E/E/G" || g === "T63/E/G");
    for (const grade of gradeNames) {
      grades.push(total(other.filter(r => r.grade === grade), grade));
      if (six.length > 1 && grade === six[six.length - 1]) {
        grades.push({ ...total(other.filter(r => six.includes(r.grade)), "600兆帕小计"), subtotal: true });
      }
    }
    const bySize = new Map();
    for (const r of specs) {
      r.gap = diff(r.actual, r.plan);
      r.note = r.plan === 0 && r.actual > 0 ? "计划外生产" : "";
      if (!isFourHundredGrade(r.grade)) continue;
      if (!bySize.has(r.spec)) bySize.set(r.spec, []);
      bySize.get(r.spec).push(r);
    }
    for (const group of bySize.values()) {
      group[0].span = group.length;
      group[0].groupGap = total(group).gap;
    }
    return { specs, grades, summary: total(specs, "合计") };
  }

  const quantityHeaders = ["计划量（吨）", "实际产量（吨）", "差额（吨）"];
  function renderTable(rows, summary, detail) {
    const mount = document.getElementById(detail ? "reviewSpecs" : "reviewGrades");
    const button = document.getElementById(detail ? "exportSpecOutput" : "exportGradeOutput");
    button.disabled = !rows.length || summary.actual == null || summary.plan == null;
    const headers = detail ? ["规格", "牌号", ...quantityHeaders, "400兆帕同规格差额（吨）", "备注"] : ["牌号", ...quantityHeaders];
    const quantities = r => `<td>${amount(r.plan)}</td><td>${amount(r.actual)}</td>${diffCell(r.gap)}`;
    const body = rows.map(r => {
      if (!detail) return `<tr class="${r.subtotal ? "review-subtotal" : ""}"><td>${escapeText(r.grade)}</td>${quantities(r)}</tr>`;
      const grouped = !isFourHundredGrade(r.grade) ? "<td>—</td>" : r.span
        ? `<td rowspan="${r.span}" class="review-group">${signed(r.groupGap)}</td>` : "";
      return `<tr><td>${r.spec}</td><td>${escapeText(r.grade)}</td>${quantities(r)}${grouped}<td class="review-note">${r.note}</td></tr>`;
    }).join("");
    mount.innerHTML = rows.length ? `<div class="table-wrap sticky-table-wrap"><table>
      <thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${body}</tbody><tfoot><tr class="total-row"><td colspan="${detail ? 2 : 1}">合计</td>
      ${quantities(summary)}${detail ? '<td colspan="2"></td>' : ""}</tr></tfoot></table></div>`
      : '<div class="empty-state">暂无执行方案和实际产量</div>';
    button.onclick = () => {
      const name = detail ? "规格产量明细" : "牌号产量对比";
      const records = [...rows, summary].map(r => {
        const values = [r.grade, r.plan, r.actual, r.gap];
        if (detail) {
          values.unshift(r.spec ?? "");
          values.push(r.groupGap ?? "", r.note ?? "");
        }
        return { 旬度: selected, ...Object.fromEntries(headers.map((h, i) => [h, values[i]])) };
      });
      exportExcel(records, ["旬度", ...headers], selected + name + ".xlsx", name);
    };
  }

  function render(plan) {
    const periods = ["上旬", "中旬", "下旬"].filter(p =>
      plan.some(r => r["旬度"] === p) || actuals.has(p) || state.resources.some(r => r.period === p));
    if (!periods.includes(selected)) selected = periods.find(p => plan.some(r => r["旬度"] === p)) || periods[0] || "";
    periodSelect.replaceChildren(...(periods.length ? periods.map(p => new Option(p, p)) : [new Option("暂无旬度", "")]));
    periodSelect.value = selected;
    periodSelect.disabled = periods.length < 2;
    const current = plan.filter(r => r["旬度"] === selected);
    const imported = actuals.get(selected);
    const { specs, grades, summary } = compare(current, imported?.rows);
    clearButton.disabled = !imported || importButton.disabled;
    document.getElementById("reviewStatus").textContent = [
      !current.length && "本旬暂无执行方案",
      imported ? imported.filename + " · " + imported.rows.length + " 条明细" : "待导入实际产量"
    ].filter(Boolean).join(" · ");
    renderTable(grades, summary, false);
    renderTable(specs, summary, true);
    return [[["内贸计划量（吨）", amount(summary.plan), ""],
      ["实际产量（吨）", amount(summary.actual), ""],
      ["产量差额（吨）", signed(summary.gap), "实际 − 计划"]]];
  }

  periodSelect.onchange = () => {
    selected = periodSelect.value;
    error.hidden = true;
    renderDashboard();
  };
  importButton.onclick = () => picker.click();
  picker.onchange = async () => {
    const file = picker.files[0];
    if (!file) return;
    picker.value = "";
    const atStart = revision;
    const form = new FormData();
    form.append("file", file);
    importButton.disabled = clearButton.disabled = true;
    importButton.textContent = "正在导入…";
    error.hidden = true;
    try {
      const response = await fetch("/api/import-excel?table=actual_output", {method: "POST", body: form});
      const data = await response.json();
      if (atStart !== revision) return;
      if (!response.ok) throw new Error(data.error || "导入失败，请检查文件格式。");
      const periods = [...new Set(data.rows.map(r => r.period))];
      const replaced = periods.filter(p => actuals.has(p));
      if (replaced.length && !confirm("替换" + replaced.join("、") + "已有的整旬实际产量？")) return;
      for (const period of periods) {
        actuals.set(period, { filename: file.name, rows: data.rows.filter(r => r.period === period) });
      }
      if (!periods.includes(selected)) selected = periods[0];
      setStatus("已导入" + periods.join("、") + "实际产量，共 " + data.rows.length + " 条明细");
    } catch (e) {
      if (revision !== atStart) return;
      error.textContent = e.message;
      error.hidden = false;
    } finally {
      importButton.disabled = false;
      importButton.textContent = "导入实际产量";
      if (activeTabId() === "outputReview") renderDashboard();
    }
  };
  clearButton.onclick = () => {
    if (!confirm("清除" + selected + "实际产量？执行方案不受影响。")) return;
    actuals.delete(selected);
    error.hidden = true;
    setStatus("已清除" + selected + "实际产量");
    renderDashboard();
  };
  return { render, reset() { revision++; actuals.clear(); selected = ""; error.hidden = true; } };
})();
