const schemas = {
  resources: {
    mount: "resources",
    columns: [["period", "旬度"], ["total", "总资源"], ["foreign", "外贸资源", true], ["domestic", "内贸资源", true], ["hrb500e", "HRB500E保供", true], ["six_hundred", "600兆帕保供", true], ["four_hundred", "400兆帕资源", true], ["special", "其中特殊保供", true], ["regular", "常规可排量", true]],
    blank: { period: "", total: "", foreign: "", domestic: "", hrb500e: "", six_hundred: "", four_hundred: "" }
  },
  calendar: {
    mount: "calendar",
    columns: [["period", "旬度"], ["line", "产线"], ["days", "生产天数"]],
    blank: { period: "上旬", line: "棒三", days: "" }
  },
  foreign: {
    mount: "foreignTable",
    columns: [["period", "旬度"], ["line", "产线"], ["grade", "牌号"], ["spec", "规格"], ["tons", "吨位"]],
    blank: { period: "上旬", line: "", grade: "", spec: "", tons: "" }
  },
  efficiency: {
    mount: "efficiency",
    columns: [["line", "产线"], ["grade", "牌号"], ["spec", "规格"], ["daily", "日产量"]],
    blank: { line: "", grade: "", spec: "", daily: "" }
  },
  cashflow: {
    mount: "cashflow",
    columns: [["grade", "牌号"], ["spec", "规格"], ["cashflow", "现金流"]],
    blank: { grade: "", spec: "", cashflow: "" }
  },
  specials: {
    mount: "specials",
    columns: [["period", "旬度"], ["grade", "牌号"], ["spec", "规格"], ["length", "长度（mm）"], ["tons", "吨位（吨）"], ["cashflow", "现金流（元/吨）"]],
    blank: { period: "", grade: "", spec: "", length: "", tons: "", cashflow: "" }
  },
  demands: {
    mount: "demands",
    columns: [["period", "旬度"], ["grade", "牌号"], ["spec", "规格"], ["tons", "需求吨位"]],
    blank: { period: "上旬", grade: "", spec: "", tons: "" }
  },
  ratios: {
    mount: "ratios",
    columns: [["spec", "\u89c4\u683c"], ["lower", "\u6bd4\u4f8b\u4e0b\u9650(%)"], ["upper", "\u6bd4\u4f8b\u4e0a\u9650(%)"]],
    blank: { spec: "", lower: "", upper: "" }
  },
  grade_ratios: {
    mount: "gradeRatios",
    columns: [["grade", "\u724c\u53f7"], ["lower", "\u6bd4\u4f8b\u4e0b\u9650(%)"], ["upper", "\u6bd4\u4f8b\u4e0a\u9650(%)"]],
    blank: { grade: "HRB400E", lower: "", upper: "" }
  },
  forecast: {
    mount: "forecast",
    columns: [["period", "旬度"], ["grade", "牌号"], ["spec", "规格"], ["length", "长度"], ["tons", "客户预报吨位"]],
    blank: { period: "上旬", grade: "", spec: "", length: "", tons: "" }
 
  },
  production_customer_demand: {
    mount: "productionCustomerDemand",
    columns: [["period", "\u65ec\u5ea6"], ["spec", "\u89c4\u683c"], ["grade", "\u724c\u53f7"], ["length", "\u957f\u5ea6(mm)"], ["forecast_total", "\u5ba2\u6237\u9884\u62a5\u603b\u91cf", true], ["prior_shortage", "\u524d\u65ec\u6240\u7f3a\u91cf"], ["suxichang", "\u82cf\u9521\u5e38"], ["shanghai", "\u4e0a\u6d77"], ["nanjing", "\u5357\u4eac"], ["yangzhou", "\u626c\u5dde"], ["nantong", "\u5357\u901a"], ["yangzhou_actual", "\u626c\u5dde\u529e\u4e8b\u5904\u5b9e\u9645"], ["yangzhou_forecast", "\u626c\u5dde\u529e\u4e8b\u5904\u9884\u62a5"], ["nantong_actual", "\u5357\u901a\u529e\u4e8b\u5904\u5b9e\u9645"], ["nantong_forecast", "\u5357\u901a\u529e\u4e8b\u5904\u9884\u62a5"], ["hangzhou_actual", "\u676d\u5dde\u529e\u4e8b\u5904\u5b9e\u9645"], ["hangzhou_forecast", "\u676d\u5dde\u529e\u4e8b\u5904\u9884\u62a5"], ["ningbo_actual", "\u5b81\u6ce2\u529e\u4e8b\u5904\u5b9e\u9645"], ["ningbo_forecast", "\u5b81\u6ce2\u529e\u4e8b\u5904\u9884\u62a5"], ["direct_actual", "\u76f4\u8425\u5b9e\u9645"], ["direct_forecast", "\u76f4\u8425\u9884\u62a5"], ["agreement_total", "\u534f\u8bae\u91cf\u5408\u8ba1", true], ["demand_total", "\u9700\u6c42\u603b\u91cf", true]],
    blank: { period: "\u4e0a\u65ec", spec: "", grade: "", length: "", forecast_total: "", prior_shortage: "", suxichang: "", shanghai: "", nanjing: "", yangzhou: "", nantong: "", yangzhou_actual: "", yangzhou_forecast: "", nantong_actual: "", nantong_forecast: "", hangzhou_actual: "", hangzhou_forecast: "", ningbo_actual: "", ningbo_forecast: "", direct_actual: "", direct_forecast: "", agreement_total: "", demand_total: "" }
  },
  production_processing: {
    mount: "productionProcessing",
    columns: [["period", "\u65ec\u5ea6"], ["spec", "\u89c4\u683c"], ["grade", "\u724c\u53f7"], ["length", "\u957f\u5ea6(mm)"], ["processing_total", "\u4ee3\u52a0\u5de5\u603b\u91cf", true], ["processing_detail", "\u4ee3\u52a0\u5de5\u5408\u8ba1", true], ["hangzhou", "\u676d\u5dde"], ["suzhou", "\u82cf\u5dde"], ["dongtai", "\u4e1c\u53f0"], ["jingu", "\u91d1\u8c37"], ["nanjing", "\u5357\u4eac"], ["shanghai", "\u4e0a\u6d77"], ["yangzhou", "\u626c\u5dde"], ["factory", "\u5382\u90e8"]],
    blank: { period: "\u4e0a\u65ec", spec: "", grade: "", length: "", processing_total: "", processing_detail: "", hangzhou: "", suzhou: "", dongtai: "", jingu: "", nanjing: "", shanghai: "", yangzhou: "", factory: "" }
  },
  production_inventory: {
    mount: "productionInventory",
    columns: [["spec", "\u89c4\u683c"], ["grade", "\u724c\u53f7"], ["length", "\u957f\u5ea6(mm)"], ["stock", "\u5e93\u5b58"]],
    blank: { spec: "", grade: "", length: "", stock: "" }
  },
  production_adjustment: {
    mount: "productionAdjustment",
    columns: [["period", "\u65ec\u5ea6"], ["spec", "\u89c4\u683c"], ["grade", "\u724c\u53f7"], ["length", "\u957f\u5ea6(mm)"], ["optimal_factory_total", "\u6700\u4f18\u65b9\u6848\u91cf", true], ["factory_total", "\u5382\u90e8\u8f67\u5236\u603b\u91cf", true], ["factory_detail", "\u5382\u90e8\u8f67\u5236\u660e\u7ec6"], ["processing_storage", "\u4ee3\u52a0\u5de5\u5382\u90e8\u5165\u5e93\u91cf"], ["stock", "\u5e93\u5b58"], ["customer_demand_total", "\u5ba2\u6237\u9700\u6c42\u603b\u91cf"], ["prior_shortage_total", "\u524d\u65ec\u6240\u7f3a\u91cf", true], ["agreement_total", "\u534f\u8bae\u91cf\u5408\u8ba1", true], ["actual_demand_total", "\u529e\u4e8b\u5904\u5b9e\u9645\u9700\u6c42\u5408\u8ba1", true], ["production_demand_gap", "\u4ea7\u9700\u5dee\u989d", true], ["agreement_discounted", "\u534f\u8bae\u6298\u540e\u91cf"], ["agreement_discount", "\u534f\u8bae\u91cf\u6298\u6263"]],
    blank: { period: "\u4e0a\u65ec", spec: "", grade: "", length: "", optimal_factory_total: "", factory_total: "", factory_detail: "", processing_storage: "", stock: "", customer_demand_total: "", prior_shortage_total: "", agreement_total: "", actual_demand_total: "", production_demand_gap: "", agreement_discounted: "", agreement_discount: "" }
  }
};

const state = Object.fromEntries(Object.keys(schemas).map((key) => [key, []]));
let processingPlanEntered = false;
const CONDITION_CONFIG_STORAGE = {
  base: "schedule_optimizer_base_config_v1",
  rules: "schedule_optimizer_rule_config_v1"
};
const defaultGradeRatios = [
  { grade: "HRB400E", lower: 60, upper: 100 },
  { grade: "HRB400", lower: 30, upper: 40 }
];
const selectOptions = {
  specials: { period: ["上旬", "中旬", "下旬"], grade: ["HRB400", "HRB400E"] },
  resources: {
    period: ["上旬", "中旬", "下旬"]
  },
  calendar: {
    period: ["上旬", "中旬", "下旬"],
    line: ["棒三", "棒五A线", "棒五B线", "线三", "线五"]
  }
};

function defaultCalendarRows() {
  return ["棒三", "棒五A线", "棒五B线"].map((line) => ({ period: "上旬", line, days: "" }));
}
const productionPlanTables = ["production_customer_demand", "production_processing", "production_inventory", "production_adjustment"];
const productionMergedTotalFields = {
  production_customer_demand: new Set(["forecast_total"]),
  production_processing: new Set(["processing_total"]),
  production_adjustment: new Set(["optimal_factory_total", "factory_total"])
};
const productionCustomerEditableFields = new Set(["yangzhou_actual", "nantong_actual", "hangzhou_actual", "ningbo_actual", "direct_actual"]);
const productionAdjustmentLinkedFields = new Set(["period", "spec", "grade", "length", "optimal_factory_total", "processing_storage", "stock", "customer_demand_total", "prior_shortage_total", "agreement_total", "actual_demand_total", "agreement_discounted", "agreement_discount"]);
const NUMERIC_EPS = 1e-6;
const DAY_TOLERANCE = 0.005;
const productionSpecs = [10, 12, 14, 16, 18, 20, 22, 25, 28, 32];
const productionPattern = [
  { grade: "HRB400", length: 9000 },
  { grade: "HRB400", length: 12000 },
  { grade: "HRB400E", length: 9000 },
  { grade: "HRB400E", length: 12000 }
];

function isUnavailableProductionCombination(row) {
  const grade = String(row?.grade ?? "").trim();
  const spec = Number(row?.spec);
  const length = lengthMm(row?.length);
  return ["HRB400", "HRB400E"].includes(grade) && spec === 10 && length === 12000;
}

function createProductionTemplateRows(key) {
  const blank = schemas[key].blank;
  return productionSpecs.flatMap((spec) => productionPattern
    .map((item) => ({ ...blank, ...(key === "production_inventory" ? {} : { period: "\u4e0a\u65ec" }), spec, grade: item.grade, length: item.length }))
    .filter((row) => !isUnavailableProductionCombination(row)));
}

function syncProductionAdjustmentPeriodsFromPlan() {
  const periods = Array.from(new Set((lastResult.plan || [])
    .map((row) => String(row["\u65ec\u5ea6"] ?? row.period ?? "").trim())
    .filter(Boolean)));
  if (!periods.length) return;

  const sourceRows = (state.production_adjustment || []).length
    ? state.production_adjustment
    : createProductionTemplateRows("production_adjustment");
  const productRows = [];
  const seen = new Set();
  sourceRows.forEach((row) => {
    const productKey = [String(row.grade || "").trim(), row.spec || "", normalizedLengthKeyPart(row.length)].join("|");
    if (seen.has(productKey)) return;
    seen.add(productKey);
    productRows.push({ spec: row.spec, grade: row.grade, length: row.length });
  });

  state.production_adjustment = periods.flatMap((period) => productRows.map((row) => ({
    ...schemas.production_adjustment.blank,
    period,
    ...row
  })));
}

function isProductionPlanTable(key) {
  return productionPlanTables.includes(key);
}

function sumFields(row, fields) {
  return fields.reduce((sum, field) => sum + toNumber(row[field]), 0);
}

function groupKey(row) {
  return `${row.period || "\u4e0a\u65ec"}|${row.spec || ""}`;
}
function normalizedLengthKeyPart(value) {
  const mm = lengthMm(value);
  return mm === null ? String(value ?? "").trim() : formatNumber(mm);
}

function productionRowKey(row) {
  return lengthKey(row.period || "\u4e0a\u65ec", row.grade || "", row.spec || "", row.length);
}

function inventoryRowKey(row) {
  return [String(row.grade || "").trim(), row.spec || "", normalizedLengthKeyPart(row.length)].join("|");
}

function productionValueMap(rows, valueField) {
  return productionComputedValueMap(rows, (row) => toNumber(row[valueField]));
}

function productionComputedValueMap(rows, valueFn) {
  const result = new Map();
  (rows || []).forEach((row) => {
    const key = productionRowKey(row);
    result.set(key, (result.get(key) || 0) + toNumber(valueFn(row)));
  });
  return result;
}


function applyGroupTotals(rows, valueField, totalField) {
  const totals = new Map();
  rows.forEach((row) => totals.set(groupKey(row), (totals.get(groupKey(row)) || 0) + toNumber(row[valueField])));
  rows.forEach((row) => { row[totalField] = formatNumber(totals.get(groupKey(row)) || 0); });
}

function planTotalsByPeriodSpec(rows) {
  const totals = new Map();
  (rows || []).forEach((row) => {
    if (row.special_rate != null) return;
    const grade = String(row["\u724c\u53f7"] ?? row.grade ?? "").trim();
    if (!["HRB400", "HRB400E"].includes(grade)) return;
    const period = row["\u65ec\u5ea6"] ?? row.period ?? "\u4e0a\u65ec";
    const spec = row["\u89c4\u683c"] ?? row.spec ?? "";
    const tons = row["\u5428\u4f4d"] ?? row.tons ?? 0;
    const key = `${period}|${spec}`;
    totals.set(key, (totals.get(key) || 0) + toNumber(tons));
  });
  return totals;
}

function planTotalsByGradeSpec(rows) {
  const totals = new Map();
  (rows || []).forEach((row) => {
    if (row.special_rate != null) return;
    const period = row["旬度"] ?? row.period ?? "上旬";
    const grade = String(row["牌号"] ?? row.grade ?? "").trim();
    const spec = row["规格"] ?? row.spec ?? "";
    if (!["HRB400", "HRB400E"].includes(grade) || spec === "") return;
    const key = specKey(period, grade, spec);
    totals.set(key, (totals.get(key) || 0) + toNumber(row["吨位"] ?? row.tons));
  });
  return totals;
}

function syncForecastFromProductionDemand() {
  const rows = state.production_customer_demand || [];
  state.forecast = rows
    .map((row) => ({
      period: row.period || "上旬",
      grade: row.grade || "",
      spec: row.spec || "",
      length: row.length || "",
      tons: formatNumber(toNumber(row.demand_total))
    }))
    .filter((row) => row.grade && row.spec !== "");
}
function recalcProductionDemandPlan() {
  productionPlanTables.forEach((key) => {
    state[key] = (state[key] || []).filter((row) => !isUnavailableProductionCombination(row));
    if (!state[key] || !state[key].length) state[key] = createProductionTemplateRows(key);
  });

  state.production_customer_demand.forEach((row) => {
    row.agreement_total = formatNumber(sumFields(row, ["suxichang", "shanghai", "nanjing", "yangzhou", "nantong"]));
    row.demand_total = formatNumber(sumFields(row, ["prior_shortage", "yangzhou_actual", "nantong_actual", "hangzhou_actual", "ningbo_actual", "direct_actual"]) + toNumber(row.agreement_total));
  });
  applyGroupTotals(state.production_customer_demand, "demand_total", "forecast_total");
  syncForecastFromProductionDemand();

  state.production_processing.forEach((row) => {
    row.processing_detail = formatNumber(sumFields(row, ["hangzhou", "suzhou", "dongtai", "jingu", "nanjing", "shanghai", "yangzhou", "factory"]));
  });
  applyGroupTotals(state.production_processing, "processing_detail", "processing_total");

  const factoryDetailMap = productionLengthAllocationMap();
  const optimalFactoryTotals = planTotalsByPeriodSpec(lastResult.plan || []);
  const customerDemandMap = productionValueMap(state.production_customer_demand, "demand_total");
  const customerActualMap = productionComputedValueMap(state.production_customer_demand, (row) => sumFields(row, ["yangzhou_actual", "nantong_actual", "hangzhou_actual", "ningbo_actual", "direct_actual"]));
  const priorShortageMap = productionValueMap(state.production_customer_demand, "prior_shortage");
  const agreementTotalMap = productionValueMap(state.production_customer_demand, "agreement_total");
  const processingMap = productionValueMap(state.production_processing, "factory");
  const inventoryMap = new Map();
  state.production_inventory.forEach((row) => {
    const key = inventoryRowKey(row);
    inventoryMap.set(key, (inventoryMap.get(key) || 0) + toNumber(row.stock));
  });
  state.production_adjustment.forEach((row) => {
    const key = productionRowKey(row);
    row.optimal_factory_total = formatNumber(optimalFactoryTotals.get(groupKey(row)) || 0);
    row.factory_detail = formatNumber(factoryDetailMap.get(key) || 0);
    row.customer_demand_total = formatNumber(customerDemandMap.get(key) || 0);
    row.processing_storage = formatNumber(processingMap.get(key) || 0);
    row.stock = formatNumber(inventoryMap.get(inventoryRowKey(row)) || 0);
    const priorShortageTotal = priorShortageMap.get(key) || 0;
    const agreementTotal = agreementTotalMap.get(key) || 0;
    const actualDemandTotal = customerActualMap.get(key) || 0;
    row.prior_shortage_total = formatNumber(priorShortageTotal);
    row.agreement_total = formatNumber(agreementTotal);
    row.actual_demand_total = formatNumber(actualDemandTotal);
    const productionDemandGap = toNumber(row.factory_detail) + toNumber(row.processing_storage) + toNumber(row.stock) - toNumber(row.customer_demand_total);
    row.production_demand_gap = formatNumber(productionDemandGap);
    const agreementDiscounted = toNumber(row.factory_detail) + toNumber(row.processing_storage) + toNumber(row.stock) - actualDemandTotal - priorShortageTotal;
    const agreementBase = priorShortageTotal + agreementTotal;
    row.agreement_discounted = formatNumber(agreementDiscounted);
    row.agreement_discount = productionDemandGap < 0 && agreementBase ? formatNumber(agreementDiscounted / agreementBase) : "";
  });
  applyGroupTotals(state.production_adjustment, "factory_detail", "factory_total");
}

let pendingImportTable = null;
let lastResult = { plan: [], cashflow_summary: [] };
let adjustmentPlan = [];
let selectedAdjustmentKey = "";
let solveTimer = null;

function setSolvingState(active) {
  const button = document.getElementById("solve");
  if (!button) return;
  if (active) {
    const startedAt = Date.now();
    button.disabled = true;
    button.dataset.originalText = button.dataset.originalText || button.textContent;
    button.textContent = "最优方案生成中...";
    setStatus("最优方案生成中，请稍候（已用 0 秒）");
    if (solveTimer) clearInterval(solveTimer);
    solveTimer = setInterval(() => {
      const seconds = Math.floor((Date.now() - startedAt) / 1000);
      setStatus(`最优方案生成中，请稍候（已用 ${seconds} 秒）`);
    }, 1000);
    return;
  }
  if (solveTimer) {
    clearInterval(solveTimer);
    solveTimer = null;
  }
  button.disabled = false;
  button.textContent = button.dataset.originalText || "生成方案";
}
const lengthAllocationOverrides = new Map();
const factoryUndoHistory = [];
let pendingFactoryEdit = null;

function factoryEditSnapshot() {
  return {
    rows: (state.production_adjustment || []).map((row) => ({ ...row })),
    overrides: Array.from(lengthAllocationOverrides.entries()),
    plan: adjustmentPlan.map((row) => ({ ...row }))
  };
}

function updateFactoryUndoButton() {
  const button = document.getElementById("undoFactoryDetail");
  if (button) button.disabled = factoryUndoHistory.length === 0;
}

function clearFactoryUndoHistory() {
  factoryUndoHistory.length = 0;
  pendingFactoryEdit = null;
  updateFactoryUndoButton();
}

function recordFactoryUndo(before) {
  const after = factoryEditSnapshot();
  if (JSON.stringify(before) === JSON.stringify(after)) return;
  factoryUndoHistory.push(before);
  if (factoryUndoHistory.length > 50) factoryUndoHistory.shift();
  updateFactoryUndoButton();
}

function commitFactoryEdit(target) {
  if (!pendingFactoryEdit || pendingFactoryEdit.element !== target) return;
  recordFactoryUndo(pendingFactoryEdit.before);
  pendingFactoryEdit = null;
}

function renderFactoryTablePreservingScroll() {
  const previousWrap = document.querySelector("#productionAdjustment .production_adjustment-wrap");
  const top = previousWrap?.scrollTop || 0;
  const left = previousWrap?.scrollLeft || 0;
  const pageY = window.scrollY;
  renderEditableTable("production_adjustment");
  const nextWrap = document.querySelector("#productionAdjustment .production_adjustment-wrap");
  if (nextWrap) {
    nextWrap.scrollTop = top;
    nextWrap.scrollLeft = left;
  }
  window.scrollTo(window.scrollX, pageY);
}

function undoFactoryEdit() {
  if (!factoryUndoHistory.length) return;
  const before = factoryUndoHistory.pop();
  state.production_adjustment = before.rows.map((row) => ({ ...row }));
  adjustmentPlan = before.plan.map((row) => ({ ...row }));
  lengthAllocationOverrides.clear();
  before.overrides.forEach(([key, value]) => lengthAllocationOverrides.set(key, value));
  pendingFactoryEdit = null;
  renderFactoryTablePreservingScroll();
  renderAdjustmentPlan();
  updateFactoryUndoButton();
  setStatus("已撤销产需平衡工作台的上一步操作");
}

function setStatus(text) {
  const stale = lastResult.specialInput !== undefined && lastResult.specialInput !== JSON.stringify(state.specials);
  document.getElementById("status").textContent = stale && !solveTimer && !text.startsWith("最优方案生成中")
    ? [text, "特殊规格保供已变更，请重新生成方案"].filter(Boolean).join("。")
    : text;
}

function readSavedConditionConfig(type) {
  try {
    const raw = window.localStorage.getItem(CONDITION_CONFIG_STORAGE[type]);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function formatSavedTime(value) {
  if (!value) return "尚未保存";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "尚未保存";
  return `更新于 ${date.toLocaleString("zh-CN", { hour12: false })}`;
}

function renderConditionConfigStatus() {
  const base = readSavedConditionConfig("base");
  const rules = readSavedConditionConfig("rules");
  const baseNode = document.getElementById("baseConfigUpdated");
  const ruleNode = document.getElementById("ruleConfigUpdated");
  if (baseNode) {
    baseNode.textContent = formatSavedTime(base?.updated_at);
    baseNode.classList.remove("dirty");
  }
  if (ruleNode) {
    ruleNode.textContent = formatSavedTime(rules?.updated_at);
    ruleNode.classList.remove("dirty");
  }
}

function saveConditionConfig(type) {
  const payload = type === "base"
    ? { updated_at: new Date().toISOString(), efficiency: state.efficiency }
    : { updated_at: new Date().toISOString(), grade_ratios: state.grade_ratios, ratios: state.ratios };
  try {
    window.localStorage.setItem(CONDITION_CONFIG_STORAGE[type], JSON.stringify(payload));
    renderConditionConfigStatus();
    setStatus(type === "base" ? "基础资料已保存" : "排产约束规则已保存");
  } catch (error) {
    alert("保存失败，请检查浏览器是否允许保存网站数据。");
  }
}

function restoreSavedConditionConfigs() {
  const base = readSavedConditionConfig("base");
  const rules = readSavedConditionConfig("rules");
  if (Array.isArray(base?.efficiency)) state.efficiency = base.efficiency;
  if (Array.isArray(rules?.grade_ratios)) state.grade_ratios = rules.grade_ratios;
  if (Array.isArray(rules?.ratios)) state.ratios = rules.ratios;
  renderConditionConfigStatus();
}

function markConditionConfigDirty(table) {
  const node = table === "efficiency"
    ? document.getElementById("baseConfigUpdated")
    : ["grade_ratios", "ratios"].includes(table) ? document.getElementById("ruleConfigUpdated") : null;
  if (!node) return;
  node.textContent = "有未保存修改";
  node.classList.add("dirty");
}

function renderConditionEntryStatus() {
  const container = document.getElementById("conditionEntryStatus");
  if (!container) return;
  const items = [
    ["旬度资源", (state.resources || []).some((row) => toNumber(row.total) > 0)],
    ["生产日历", (state.calendar || []).some((row) => row.line && toNumber(row.days) > 0)],
    ["外贸排产", (state.foreign || []).some((row) => row.grade && row.spec !== "" && toNumber(row.tons) > 0)],
    ["保供需求", (state.demands || []).some((row) => row.grade && row.spec !== "" && toNumber(row.tons) > 0)],
    ["现金流", (state.cashflow || []).some((row) => row.grade && row.spec !== "" && row.cashflow !== "")],
    ["代加工计划", processingPlanEntered || (state.production_processing || []).some((row) => toNumber(row.processing_detail) !== 0)],
    ["库存明细", (state.production_inventory || []).some((row) => toNumber(row.stock) !== 0)]
  ];
  container.innerHTML = items.map(([label, ready]) => `
    <div class="condition-status-item ${ready ? "ready" : "pending"}">
      <span class="condition-status-dot"></span>
      <strong>${label}</strong>
      <em>${ready ? "已录入" : "待录入"}</em>
    </div>
  `).join("");
}

function syncStickyOffsets() {
  const topbar = document.querySelector(".topbar");
  const dashboard = document.getElementById("dashboardShell");
  const root = document.documentElement;
  const topbarH = topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 0;
  const dashboardH = dashboard ? Math.ceil(dashboard.getBoundingClientRect().height) : 0;
  root.style.setProperty("--topbar-h", `${topbarH}px`);
  root.style.setProperty("--dashboard-shell-h", `${dashboardH}px`);
  root.style.setProperty("--tabs-h", "0px");
  root.style.setProperty("--fixed-header-h", `${topbarH + dashboardH + 18}px`);
}

function applySidebarState(collapsed) {
  document.body.classList.toggle("sidebar-collapsed", collapsed);
  const button = document.getElementById("toggleSidebar");
  if (button) {
    button.setAttribute("aria-expanded", String(!collapsed));
    button.setAttribute("aria-label", collapsed ? "展开导航" : "收起导航");
    button.title = collapsed ? "展开导航" : "收起导航";
  }
  window.setTimeout(syncStickyOffsets, 190);
}

function restoreSidebarState() {
  try {
    applySidebarState(window.localStorage.getItem("schedule_optimizer_sidebar_collapsed") === "1");
  } catch (error) {
    applySidebarState(false);
  }
}

function toNumber(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "";
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(4)));
}

function formatDays(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(2) : "";
}

function formatTons(value) {
  const number = toNumber(value);
  if (!Number.isFinite(number)) return "";
  return String(Number(number.toFixed(6)));
}

function formatInteger(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return "";
  return String(Math.round(number));
}

function formatDiscount(value) {
  if (!Number.isFinite(value)) return "";
  return Number(value.toFixed(1)).toFixed(1);
}

function percentForDisplay(value) {
  if (value === "" || value === null || value === undefined) return null;
  const number = Number(value);
  if (!Number.isFinite(number)) return null;
  return number > 0 && number <= 1 ? number * 100 : number;
}

function percentInputValue(key, field, value) {
  if (!["ratios", "grade_ratios"].includes(key) || !["lower", "upper"].includes(field)) return value;
  const display = percentForDisplay(value);
  return display === null ? value : formatNumber(display);
}

function inputDisplayValue(key, field, value) {
  if (key === "production_adjustment" && field === "optimal_factory_total") return formatInteger(value);
  if (["ratios", "grade_ratios"].includes(key) && ["lower", "upper"].includes(field)) return percentInputValue(key, field, value);
  if (key === "production_adjustment" && field === "agreement_discount") {
    const number = Number(value);
    return Number.isFinite(number) ? number.toFixed(2) : "";
  }
  return value;
}
function escapeAttr(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function escapeText(value) {
  return String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function syncGradeRatios() {
}

function sumForeignByPeriod(period) {
  return (state.foreign || []).reduce((sum, row) => String(row.period ?? "") === String(period ?? "") ? sum + toNumber(row.tons) : sum, 0);
}

function sumDemandByPeriod(period, predicate) {
  return (state.demands || []).reduce((sum, row) => String(row.period ?? "") === String(period ?? "") && predicate(String(row.grade || "").trim()) ? sum + toNumber(row.tons) : sum, 0);
}

function recalcResources() {
  state.resources.forEach((row) => {
    const period = row.period ?? "";
    if (!String(period).trim()) {
      ["foreign", "domestic", "hrb500e", "six_hundred", "four_hundred", "special", "regular"].forEach((field) => { row[field] = ""; });
      return;
    }
    const total = toNumber(row.total);
    const foreign = sumForeignByPeriod(period);
    const hrb500e = sumDemandByPeriod(period, (grade) => grade === "HRB500E");
    const sixHundred = sumDemandByPeriod(period, (grade) => ["T63E/E/G", "T63/E/G"].includes(grade));
    const domestic = total - foreign;
    const fourHundred = domestic - hrb500e - sixHundred;
    const special = sumBy(state.specials, r => r.period === period ? r.tons : 0);
    row.special = formatTons(special);
    row.regular = formatTons(fourHundred - special);
    row.foreign = formatNumber(foreign);
    row.hrb500e = formatNumber(hrb500e);
    row.six_hundred = formatNumber(sixHundred);
    row.domestic = total || foreign ? formatNumber(domestic) : "";
    row.four_hundred = total || foreign || hrb500e || sixHundred ? formatNumber(fourHundred) : "";
  });
}

function normalizeDefaults(data) {
  Object.keys(schemas).forEach((key) => {
    state[key] = key === "calendar" ? ((data[key] && data[key].length) ? data[key] : defaultCalendarRows()) : (data[key] || []);
  });
  recalcResources();
  syncGradeRatios();
  recalcProductionDemandPlan();
}

function isReadonlyCell(key, field, readonly) {
  if (key === "production_customer_demand") return !productionCustomerEditableFields.has(field);
  if (key === "production_adjustment" && productionAdjustmentLinkedFields.has(field)) return true;
  return Boolean(readonly);
}


function controlHtml(key, row, rowIndex, field, readonly) {
  const locked = isReadonlyCell(key, field, readonly);
  const options = selectOptions[key]?.[field];
  if (options) {
    const current = row[field] ?? "";
    const optionHtml = options.map((option) => `<option value="${escapeAttr(option)}" ${String(current) === option ? "selected" : ""}>${option}</option>`).join("");
    const disabled = locked ? 'disabled aria-readonly="true" class="readonly"' : "";
    return `<select ${disabled} data-table="${key}" data-row="${rowIndex}" data-field="${field}"><option value=""></option>${optionHtml}</select>`;
  }
  const noDiscountNeeded = key === "production_adjustment" && field === "agreement_discount" && toNumber(row.production_demand_gap) >= 0;
  const classNames = [locked ? "readonly" : "", noDiscountNeeded ? "no-discount" : ""].filter(Boolean).join(" ");
  const attr = `${locked ? "readonly aria-readonly=\"true\"" : ""}${classNames ? ` class="${classNames}"` : ""}`;
  const pendingTitle = key === "production_adjustment" && field === "factory_detail" && toNumber(row.customer_demand_total) === 0 && Number(row.spec) !== 10 && toNumber(row[field]) === 0
    ? ' title="客户需求为0，待手工分配吨位"'
    : noDiscountNeeded ? ' title="产需差额大于等于0，无需折扣"' : "";
  const displayValue = noDiscountNeeded ? "—" : inputDisplayValue(key, field, row[field]);
  return `<input ${attr}${pendingTitle} data-table="${key}" data-row="${rowIndex}" data-field="${field}" value="${escapeAttr(displayValue)}">`;
}

function tableSummaryTfoot(key) {
  if (key === "foreign") {
    const total = state.foreign.reduce((sum, row) => sum + toNumber(row.tons), 0);
    return `<tfoot><tr class="total-row"><td colspan="4">合计</td><td data-foreign-total>${formatNumber(total)}</td><td></td></tr></tfoot>`;
  }
  if (key === "demands") {
    const hrb500e = state.demands.reduce((sum, row) => String(row.grade || "").trim() === "HRB500E" ? sum + toNumber(row.tons) : sum, 0);
    const sixHundred = state.demands.reduce((sum, row) => ["T63E/E/G", "T63/E/G"].includes(String(row.grade || "").trim()) ? sum + toNumber(row.tons) : sum, 0);
    return `<tfoot><tr class="total-row"><td colspan="3">HRB500E总量</td><td data-demand-hrb500e>${formatNumber(hrb500e)}</td><td></td></tr><tr class="total-row"><td colspan="3">600兆帕总量</td><td data-demand-six>${formatNumber(sixHundred)}</td><td></td></tr></tfoot>`;
  }
  if (["production_customer_demand", "production_processing", "production_inventory", "production_adjustment"].includes(key)) return productionSummaryTfoot(key);
  return "";
}

function productionSummaryValue(key, field) {
  const rows = state[key] || [];
  if (key === "production_adjustment" && field === "agreement_discount") {
    const discountRows = rows.filter((row) => toNumber(row.production_demand_gap) < 0);
    const discounted = discountRows.reduce((sum, row) => sum + toNumber(row.agreement_discounted), 0);
    const agreementBase = discountRows.reduce((sum, row) => sum + toNumber(row.prior_shortage_total) + toNumber(row.agreement_total), 0);
    return agreementBase ? discounted / agreementBase : null;
  }
  if (isMergedProductionField(key, field)) {
    const seen = new Set();
    return rows.reduce((sum, row) => {
      const keyValue = groupKey(row);
      if (seen.has(keyValue)) return sum;
      seen.add(keyValue);
      return sum + toNumber(row[field]);
    }, 0);
  }
  return rows.reduce((sum, row) => sum + toNumber(row[field]), 0);
}

function productionSummaryDisplayValue(key, field) {
  const value = productionSummaryValue(key, field);
  if (key === "production_adjustment" && field === "optimal_factory_total") return formatInteger(value);
  if (key === "production_adjustment" && field === "agreement_discount") {
    return value === null ? "—" : Number(value).toFixed(2);
  }
  return formatNumber(value);
}

function productionSummaryTfoot(key) {
  const schema = schemas[key];
  if (!schema) return "";
  const totalCells = schema.columns.map(([field, , readonly], index) => {
    if (index === 0) return `<td>合计</td>`;
    if (["period", "spec", "grade", "length"].includes(field)) return "<td></td>";
    return `<td data-production-total="${key}|${field}">${productionSummaryDisplayValue(key, field)}</td>`;
  }).join("");
  return `<tfoot><tr class="total-row production-total-row">${totalCells}<td></td></tr></tfoot>`;
}
function updateTableSummaryFooter(key) {
  if (key === "foreign") {
    const cell = document.querySelector('[data-foreign-total]');
    if (!cell) return;
    const total = state.foreign.reduce((sum, row) => sum + toNumber(row.tons), 0);
    cell.textContent = formatNumber(total);
  }
  if (key === "demands") {
    const hrb500eCell = document.querySelector('[data-demand-hrb500e]');
    const sixCell = document.querySelector('[data-demand-six]');
    const hrb500e = state.demands.reduce((sum, row) => String(row.grade || "").trim() === "HRB500E" ? sum + toNumber(row.tons) : sum, 0);
    const sixHundred = state.demands.reduce((sum, row) => ["T63E/E/G", "T63/E/G"].includes(String(row.grade || "").trim()) ? sum + toNumber(row.tons) : sum, 0);
    if (hrb500eCell) hrb500eCell.textContent = formatNumber(hrb500e);
    if (sixCell) sixCell.textContent = formatNumber(sixHundred);
  }
  if (["production_customer_demand", "production_processing", "production_inventory", "production_adjustment"].includes(key)) {
    const schema = schemas[key];
    schema.columns.forEach(([field]) => {
      const cell = document.querySelector(`[data-production-total="${key}|${field}"]`);
      if (cell) cell.textContent = productionSummaryDisplayValue(key, field);
    });
  }
}
function isMergedProductionField(key, field) {
  return Boolean(productionMergedTotalFields[key]?.has(field));
}

function isProductionGroupStart(rows, index) {
  return index === 0 || groupKey(rows[index]) !== groupKey(rows[index - 1]);
}

function productionGroupRowspan(rows, index) {
  const current = groupKey(rows[index]);
  let span = 1;
  for (let i = index + 1; i < rows.length; i += 1) {
    if (groupKey(rows[i]) !== current) break;
    span += 1;
  }
  return span;
}

function productionCellHtml(key, row, index, field, readonly, rows) {
  const negativeClass = key === "production_adjustment" && field === "production_demand_gap" && toNumber(row[field]) < 0 ? " production-negative" : "";
  if (!isMergedProductionField(key, field)) {
    return `<td class="${negativeClass.trim()}">${controlHtml(key, row, index, field, readonly)}</td>`;
  }
  if (!isProductionGroupStart(rows, index)) return "";
  const span = productionGroupRowspan(rows, index);
  const smallBatchClass = key === "production_adjustment" && field === "factory_total" && toNumber(row[field]) > 0 && toNumber(row[field]) < 700 ? " small-batch" : "";
  return `<td class="production-merged-total${smallBatchClass}" rowspan="${span}"><span class="production-merged-value" data-table="${key}" data-row="${index}" data-field="${field}">${escapeText(inputDisplayValue(key, field, row[field]))}</span></td>`;
}

const productionFormulaTitles = {
  customer_demand_total: "客户需求总量 = 前旬所缺量 + 协议量合计 + 办事处实际需求合计",
  production_demand_gap: "产需差额 = 厂部轧制明细 + 代加工厂部入库量 + 库存 - 客户需求总量",
  agreement_discount: "协议量折扣 = 协议折后量 ÷（前旬所缺量 + 协议量合计）"
};

function headerCellHtml(key, field, label) {
  const formula = key === "production_adjustment" ? productionFormulaTitles[field] : "";
  return `<th${formula ? ` title="${escapeAttr(formula)}" class="formula-header"` : ""}>${label}</th>`;
}

function headerHtmlForTable(key, schema) {
  if (key !== "production_customer_demand") {
    return `<tr>${schema.columns.map(([field, label]) => headerCellHtml(key, field, label)).join("")}<th></th></tr>`;
  }
  return `<tr>
    <th rowspan="2">\u65ec\u5ea6</th><th rowspan="2">\u89c4\u683c</th><th rowspan="2">\u724c\u53f7</th><th rowspan="2">\u957f\u5ea6(mm)</th><th rowspan="2">\u5ba2\u6237\u9884\u62a5\u603b\u91cf</th><th rowspan="2">\u524d\u65ec\u6240\u7f3a\u91cf</th><th rowspan="2">\u82cf\u9521\u5e38</th><th rowspan="2">\u4e0a\u6d77</th><th rowspan="2">\u5357\u4eac</th><th rowspan="2">\u626c\u5dde</th><th rowspan="2">\u5357\u901a</th>
    <th colspan="2" class="office-head">\u626c\u5dde\u529e\u4e8b\u5904</th><th colspan="2" class="office-head">\u5357\u901a\u529e\u4e8b\u5904</th><th colspan="2" class="office-head">\u676d\u5dde\u529e\u4e8b\u5904</th><th colspan="2" class="office-head">\u5b81\u6ce2\u529e\u4e8b\u5904</th><th colspan="2" class="office-head">\u76f4\u8425</th>
    <th rowspan="2">\u5408\u8ba1(\u534f\u8bae\u5ba2\u6237)</th><th rowspan="2">\u9700\u6c42\u603b\u91cf</th><th rowspan="2"></th>
  </tr><tr>
    <th>\u5b9e\u9645</th><th>\u9884\u62a5</th><th>\u5b9e\u9645</th><th>\u9884\u62a5</th><th>\u5b9e\u9645</th><th>\u9884\u62a5</th><th>\u5b9e\u9645</th><th>\u9884\u62a5</th><th>\u5b9e\u9645</th><th>\u9884\u62a5</th>
  </tr>`;
}

function renderEditableTable(key) {
  if (key === "specials") updateSpecialResources();
  if (key === "resources") recalcResources();
  if (key === "grade_ratios") syncGradeRatios();
  if (isProductionPlanTable(key)) recalcProductionDemandPlan();
  const schema = schemas[key];
  const container = document.getElementById(schema.mount);
  if (!container) return;
  const rows = state[key];
  const headers = headerHtmlForTable(key, schema);
  const body = rows.map((row, index) => {
    const cells = schema.columns.map(([field, , readonly]) => isProductionPlanTable(key) ? productionCellHtml(key, row, index, field, readonly, rows) : `<td>${controlHtml(key, row, index, field, readonly)}</td>`).join("");
    return `<tr>${cells}<td><button class="row-remove" data-remove="${key}" data-row="${index}" type="button" aria-label="\u5220\u9664">&times;</button></td></tr>`;
  }).join("");
  const wrapClass = isProductionPlanTable(key) ? `table-wrap sticky-table-wrap production-table-wrap ${key}-wrap` : "table-wrap";
  container.innerHTML = `<div class="${wrapClass}"><table><thead>${headers}</thead><tbody>${body}</tbody>${tableSummaryTfoot(key)}</table></div>`;
}

function renderAllInputs() {
  recalcResources();
  syncGradeRatios();
  recalcProductionDemandPlan();
  Object.keys(schemas).forEach(renderEditableTable);
  renderDashboard();
  renderAdjustmentValidation();
  renderAdjustmentInsight();
}

function updateResourceReadonlyCells(rowIndex) {
  ["foreign", "domestic", "hrb500e", "six_hundred", "four_hundred", "special", "regular"].forEach((field) => {
    const input = document.querySelector(`input[data-table="resources"][data-row="${rowIndex}"][data-field="${field}"]`);
    if (input) input.value = state.resources[rowIndex]?.[field] ?? "";
  });
}

function updateAllResourceReadonlyCells() {
  recalcResources();
  state.resources.forEach((_, index) => updateResourceReadonlyCells(index));
}

function updateSpecialResources() {
  updateAllResourceReadonlyCells();
  if (lastResult.specialInput !== undefined) {
    setStatus(lastResult.specialInput === JSON.stringify(state.specials) ? "特殊规格保供与现有方案一致" : "");
  }
  const count = state.specials.length;
  document.getElementById("specialTotal").textContent = count
    ? `${count} 条 · ${formatTons(sumBy(state.specials, r => r.tons))} 吨` : "选填";
}

const SPECIAL_HEADERS = ["旬度", "牌号", "规格", "长度", "吨位", "现金流"];
function lockedSpecialRows() {
  return (lastResult.specials || []).map(r => ({
    "旬度": r.period, "牌号": r.grade, "规格": r.spec, "长度（mm）": r.length,
    "保供量（吨）": r.tons, "现金流（元/吨）": r.cashflow, "总现金流（元）": Math.round(r.cashflow * r.tons)
  }));
}

function renderSpecialDetails() {
  const rows = lockedSpecialRows();
  document.getElementById("specialLocked").hidden = !rows.length;
  if (!rows.length) return;
  document.getElementById("lockedTotal").textContent = `合计 ${formatTons(sumBy(lastResult.specials, r => r.tons))} 吨`;
  renderReadOnly("specialDetails", rows, Object.keys(rows[0]));
}

function updateGradeRatioReadonlyCells() {
  state.grade_ratios.forEach((row, rowIndex) => {
    ["grade", "lower", "upper"].forEach((field) => {
      const input = document.querySelector(`input[data-table="grade_ratios"][data-row="${rowIndex}"][data-field="${field}"]`);
      if (input && input !== document.activeElement) input.value = row[field] ?? "";
    });
  });
}


function updateProductionReadonlyCells(key) {
  if (!isProductionPlanTable(key)) return;
  recalcProductionDemandPlan();
  const schema = schemas[key];
  (state[key] || []).forEach((row, rowIndex) => {
    schema.columns.forEach(([field, , readonly]) => {
      const isAutoFactoryDetail = key === "production_adjustment" && field === "factory_detail";
      if (!isReadonlyCell(key, field, readonly) && !isAutoFactoryDetail) return;
      const input = document.querySelector(`input[data-table="${key}"][data-row="${rowIndex}"][data-field="${field}"]`);
      const mergedValue = document.querySelector(`.production-merged-value[data-table="${key}"][data-row="${rowIndex}"][data-field="${field}"]`);
      if (mergedValue) {
        mergedValue.textContent = inputDisplayValue(key, field, row[field]);
        mergedValue.closest(".production-merged-total")?.classList.toggle("small-batch", key === "production_adjustment" && field === "factory_total" && toNumber(row[field]) > 0 && toNumber(row[field]) < 700);
      }
      if (input && input !== document.activeElement) {
        const noDiscountNeeded = key === "production_adjustment" && field === "agreement_discount" && toNumber(row.production_demand_gap) >= 0;
        input.value = noDiscountNeeded ? "—" : inputDisplayValue(key, field, row[field]);
        input.classList.toggle("no-discount", noDiscountNeeded);
        input.title = noDiscountNeeded ? "产需差额大于等于0，无需折扣" : "";
      }
      if (key === "production_adjustment" && field === "production_demand_gap" && input) {
        input.closest("td")?.classList.toggle("production-negative", toNumber(row[field]) < 0);
      }
    });
  });
  updateTableSummaryFooter(key);
}
function refreshProductionDependentViews() {
  syncAdjustmentPlanFromFactoryDetail();
  renderAdjustmentPlan();
  renderAdjustmentInsight();
  renderDashboard();
  renderAdjustmentValidation();
}

const PLAN_HEADERS = ["旬度", "牌号", "规格", "吨位", "生产条线"];
const CASHFLOW_HEADERS = ["分类", "吨位", "现金流", "说明"];
const ADJUSTMENT_DEMAND_HEADERS = ["旬度", "规格", "牌号", "规格汇总吨位", "长度(mm)", "客户预报吨位", "排产吨位", "折扣", "现金流"];

function isFourHundredGrade(grade) {
  return ["HRB400", "HRB400E"].includes(String(grade ?? "").trim());
}

function gradeDisplayRank(grade) {
  const text = String(grade ?? "").trim();
  if (text === "HRB400") return 0;
  if (text === "HRB400E") return 1;
  return 2;
}

function demandGradeGroupRank(grade) {
  const text = String(grade ?? "").trim();
  if (["HRB400", "HRB400E"].includes(text)) return 0;
  if (text === "HRB500E") return 1;
  if (text.startsWith("T63")) return 2;
  return 3;
}

function demandSummaryCompare(a, b) {
  return String(a.period).localeCompare(String(b.period))
    || demandGradeGroupRank(a.grade) - demandGradeGroupRank(b.grade)
    || Number(a.spec) - Number(b.spec)
    || gradeDisplayRank(a.grade) - gradeDisplayRank(b.grade)
    || String(a.grade).localeCompare(String(b.grade))
    || lengthSortValue(a.length) - lengthSortValue(b.length)
    || String(a.length).localeCompare(String(b.length));
}

function planEntryCompare(a, b) {
  return Number(a.row["规格"]) - Number(b.row["规格"])
    || gradeDisplayRank(a.row["牌号"]) - gradeDisplayRank(b.row["牌号"])
    || String(a.row["生产条线"] ?? "").localeCompare(String(b.row["生产条线"] ?? ""))
    || a.index - b.index;
}

function orderedPlanEntries(rows) {
  const result = [];
  let block = [];
  const flush = () => {
    if (!block.length) return;
    result.push(...block.sort(planEntryCompare));
    block = [];
  };
  (rows || []).forEach((row, index) => {
    const entry = { row, index };
    if (isFourHundredGrade(row["牌号"])) {
      block.push(entry);
    } else {
      flush();
      result.push(entry);
    }
  });
  flush();
  return result;
}

function orderedPlanRows(rows) {
  return orderedPlanEntries(rows).map((entry) => entry.row);
}

function unitCashflow(grade, spec) {
  const item = state.cashflow.find((cash) => String(cash.grade ?? "").trim() === String(grade ?? "").trim() && Number(cash.spec) === Number(spec));
  return toNumber(item?.cashflow);
}

function rowCashflow(row) {
  const spec = Number(row["规格"]);
  const grade = String(row["牌号"] ?? "").trim();
  const tons = toNumber(row["吨位"]);
  return tons * (row.special_rate ?? unitCashflow(grade, spec));
}

function requiredDemandCashflowTotal() {
  const orders = lastResult.specials ?? state.specials ?? [];
  const rates = new Map(orders.filter(r => String(r.cashflow ?? "").trim())
    .map(r => [specKey(r.period, r.grade, Number(r.spec)), toNumber(r.cashflow)]));
  const fixed = sumBy(orders, r => r.tons * rates.get(specKey(r.period, r.grade, Number(r.spec))));
  return (state.demands || []).reduce((sum, row) => {
    const grade = String(row.grade ?? "").trim();
    if (!["HRB500E", "T63E/E/G", "T63/E/G"].includes(grade)) return sum;
    return sum + toNumber(row.tons) * unitCashflow(row.grade, row.spec);
  }, fixed);
}

// A dashboard-only assumption, never included in the solver payload.
let forecastPercent = 100;

function forecastCashflowTotal(percent = 100) {
  const fourHundredForecast = (state.production_customer_demand || []).reduce((sum, row) => {
    if (!isFourHundredGrade(row.grade)) return sum;
    const tons = sumFields(row, [
      "suxichang", "shanghai", "nanjing", "yangzhou", "nantong",
      "yangzhou_forecast", "nantong_forecast", "ningbo_forecast", "hangzhou_forecast", "direct_forecast"
    ]);
    return sum + tons * unitCashflow(row.grade, row.spec);
  }, 0);
  return fourHundredForecast * (percent / 100) + requiredDemandCashflowTotal();
}

function forecastCashflowWan() {
  return formatInteger(forecastCashflowTotal(forecastPercent) / 10000);
}

function updateForecastPercent(event) {
  const input = event.target;
  if (input.id !== "forecastPercent") return;
  if (input.validity.valid && Number.isFinite(input.valueAsNumber)) {
    forecastPercent = input.valueAsNumber;
    input.closest(".kpi-card").querySelector("strong").textContent = forecastCashflowWan();
  }
  if (event.type === "focusout") input.value = String(forecastPercent);
}

function productionAdjustedCashflowTotal() {
  const fourHundredCashflow = (state.production_adjustment || []).reduce((sum, row) => {
    const grade = String(row.grade || "").trim();
    if (!["HRB400", "HRB400E"].includes(grade)) return sum;
    return sum + toNumber(row.factory_detail) * unitCashflow(grade, row.spec);
  }, 0);
  return fourHundredCashflow + requiredDemandCashflowTotal();
}

function planTotals(rows) {
  return {
    tons: rows.reduce((sum, row) => sum + toNumber(row["吨位"]), 0),
    cash: rows.reduce((sum, row) => sum + rowCashflow(row), 0)
  };
}

function planBreakdown(rows) {
  const list = rows || [];
  const four = list.reduce((sum, row) => ["HRB400", "HRB400E"].includes(String(row["\u724c\u53f7"] ?? "").trim()) ? sum + toNumber(row["\u5428\u4f4d"]) : sum, 0);
  const hrb500e = list.reduce((sum, row) => String(row["\u724c\u53f7"] ?? "").trim() === "HRB500E" ? sum + toNumber(row["\u5428\u4f4d"]) : sum, 0);
  const sixHundred = list.reduce((sum, row) => ["T63E/E/G", "T63/E/G"].includes(String(row["\u724c\u53f7"] ?? "").trim()) ? sum + toNumber(row["\u5428\u4f4d"]) : sum, 0);
  return { ...planTotals(list), four, hrb500e, sixHundred };
}


function adjustmentKey(row) {
  return [row["\u65ec\u5ea6"] ?? "", row["\u724c\u53f7"] ?? "", row["\u89c4\u683c"] ?? ""].join("|");
}

function sumBy(rows, getter) {
  return rows.reduce((sum, row) => sum + toNumber(getter(row)), 0);
}

function activeTabId() {
  return document.querySelector(".tabs button.active")?.dataset.tab || "conditions";
}

function dashboardCardRowsForActiveTab() {
  const resources = state.resources || [];
  const totalResources = sumBy(resources, (row) => row.total);
  const foreignResources = sumBy(resources, (row) => row.foreign);
  const totalDomestic = sumBy(resources, (row) => row.domestic);
  const fourHundred = sumBy(resources, (row) => row.four_hundred);
  const hrb500e = sumBy(resources, (row) => row.hrb500e);
  const sixHundred = sumBy(resources, (row) => row.six_hundred);
  const active = activeTabId();
  if (active === "outputReview") return outputReview.render(adjustmentPlan);
  const resourceCards = [
    ["内贸资源（吨）", formatTons(totalDomestic), ""],
    ["400兆帕资源（吨）", formatTons(fourHundred), ""],
    ["500兆帕资源（吨）", formatTons(hrb500e), ""],
    ["600兆帕资源（吨）", formatTons(sixHundred), ""]
  ];
  const cashflowCards = (adjustedCashflow) => [
    ["客户预报现金流（万元）", forecastCashflowWan(), "", "forecast"],
    ["最优方案现金流（元）", formatInteger(planTotals(lastResult.plan || []).cash), ""],
    ["调整方案现金流（元）", formatInteger(adjustedCashflow), ""]
  ];

  if (active === "initialPlan") {
    const rows = lastResult.plan || [];
    const summary = planBreakdown(rows);
    return [
      [
        ["最优方案总吨位（吨）", formatTons(summary.tons), ""],
        ["400兆帕吨位（吨）", formatTons(summary.four), "HRB400 + HRB400E"],
        ["500兆帕吨位（吨）", formatTons(summary.hrb500e), ""],
        ["600兆帕吨位（吨）", formatTons(summary.sixHundred), "T63E/E/G + T63/E/G"]
      ],
      [["最优方案现金流（元）", formatInteger(summary.cash), rows.length ? "已有方案" : "待生成"]]
    ];
  }

  if (active === "productionPlan") {
    return [
      resourceCards,
      cashflowCards(productionAdjustedCashflowTotal())
    ];
  }

  if (active === "adjustedPlan") {
    return [
      resourceCards,
      cashflowCards(planTotals(adjustmentPlan).cash)
    ];
  }

  return [
    [
      ["总资源（吨）", formatTons(totalResources), ""],
      ["外贸资源（吨）", formatTons(foreignResources), ""],
      ["内贸资源（吨）", formatTons(totalDomestic), ""]
    ],
    [
      ["400兆帕资源（吨）", formatTons(fourHundred), ""],
      ["500兆帕资源（吨）", formatTons(hrb500e), ""],
      ["600兆帕资源（吨）", formatTons(sixHundred), ""]
    ]
  ];
}

function renderDashboard() {
  const container = document.getElementById("dashboard");
  if (!container) return;
  const rows = dashboardCardRowsForActiveTab();
  const rowLabels = {
    conditions: ["资源总量", "资源分项"],
    initialPlan: ["吨位", "现金流"],
    productionPlan: ["资源", "现金流"],
    adjustedPlan: ["资源", "现金流"],
    outputReview: ["内贸产量"]
  }[activeTabId()] || ["概览", "数据"];
  const columnCount = Math.max(...rows.map((cards) => cards.length), 1);
  container.innerHTML = rows.map((cards, rowIndex) => `
    <div class="dashboard-row" style="--kpi-count: ${columnCount}">
      <div class="dashboard-row-label">${rowLabels[rowIndex] || "数据"}</div>
      ${cards.map(([label, value, meta, kind], index) => `
        <article class="kpi-card ${rowIndex === rows.length - 1 && index === cards.length - 1 ? "kpi-card-strong" : ""}" data-short-label="${label.replace(/（.*$/, "")}">
          <span>${label}</span>
          <strong>${value || "0"}</strong>
          ${kind === "forecast" ? `<label class="forecast-percent" title="仅修正常规400兆帕客户预报现金流，保供不变">
            修正比例 <input id="forecastPercent" type="number" inputmode="decimal" aria-label="客户预报现金流修正比例（%）"
              min="0" step="any" required value="${forecastPercent}"> %
          </label>` : `<em>${meta}</em>`}
        </article>
      `).join("")}
    </div>
  `).join("");
  if (activeTabId() === "outputReview") {
    const gap = container.querySelector(".kpi-card-strong");
    gap.classList.toggle("negative", gap.querySelector("strong").textContent.startsWith("-"));
  }
  renderConditionEntryStatus();
  syncStickyOffsets();
}


function adjustmentGroups() {
  const groups = new Map();
  adjustmentPlan.forEach((row) => {
    const key = adjustmentKey(row);
    if (!groups.has(key)) {
      groups.set(key, { key, period: row["\u65ec\u5ea6"] ?? "", grade: row["\u724c\u53f7"] ?? "", spec: row["\u89c4\u683c"] ?? "", tons: 0, lines: new Map(), cash: 0 });
    }
    const group = groups.get(key);
    const tons = toNumber(row["\u5428\u4f4d"]);
    const line = row["\u751f\u4ea7\u6761\u7ebf"] ?? "";
    group.tons += tons;
    group.cash += rowCashflow(row);
    if (line) group.lines.set(line, (group.lines.get(line) || 0) + tons);
  });
  return groups;
}

function factoryDetailTotalsByGradeSpec() {
  const totals = new Map();
  (state.production_adjustment || []).forEach((row) => {
    const grade = String(row.grade || "").trim();
    if (!["HRB400", "HRB400E"].includes(grade) || row.spec === "") return;
    const key = specKey(row.period || "上旬", grade, row.spec);
    totals.set(key, (totals.get(key) || 0) + toNumber(row.factory_detail));
  });
  return totals;
}

function splitTonsByWeights(totalTons, rows) {
  const target = Math.max(0, Math.round(toNumber(totalTons)));
  if (!rows.length) return [];
  const weightTotal = rows.reduce((sum, row) => sum + toNumber(row["吨位"]), 0);
  const weightedRows = rows.map((row) => ({ tons: weightTotal > 0 ? toNumber(row["吨位"]) : 1 }));
  return balancedIntegerLengthAllocations(weightedRows, target, weightedRows.reduce((sum, row) => sum + row.tons, 0));
}

function syncAdjustmentPlanFromFactoryDetail(referencePlan = adjustmentPlan) {
  const currentGroups = new Map();
  referencePlan.forEach((row) => {
    const key = adjustmentKey(row);
    if (!currentGroups.has(key)) currentGroups.set(key, []);
    currentGroups.get(key).push(row);
  });

  const initialGroups = new Map();
  (lastResult.plan || []).forEach((row) => {
    const key = adjustmentKey(row);
    if (!initialGroups.has(key)) initialGroups.set(key, []);
    initialGroups.get(key).push(row);
  });

  const factoryTotals = factoryDetailTotalsByGradeSpec();
  const next = [];
  initialGroups.forEach((initialRows, key) => {
    const sample = initialRows[0];
    if (sample.special_rate != null) {
      // Length orders are fixed. Keep the existing execution split, including fractional tons.
      const fixedRows = currentGroups.get(key) || initialRows;
      next.push(...fixedRows.map(row => ({ ...row })));
      return;
    }
    const grade = String(sample["牌号"] || "").trim();
    const target = ["HRB400", "HRB400E"].includes(grade)
      ? (factoryTotals.get(key) || 0)
      : initialRows.reduce((sum, row) => sum + toNumber(row["吨位"]), 0);
    const currentRows = currentGroups.get(key) || [];
    const structureRows = currentRows.length ? currentRows : initialRows;
    const allocated = splitTonsByWeights(target, structureRows);
    structureRows.forEach((row, index) => {
      next.push({
        "旬度": row["旬度"] ?? "",
        "牌号": row["牌号"] ?? "",
        "规格": row["规格"] ?? "",
        "吨位": formatTons(allocated[index] || 0),
        "生产条线": row["生产条线"] ?? ""
      });
    });
  });

  factoryTotals.forEach((tons, key) => {
    if (initialGroups.has(key) || tons <= 0) return;
    const [period, grade, spec] = key.split("|");
    const currentRows = currentGroups.get(key) || [];
    const structureRows = currentRows.length ? currentRows : [{ "生产条线": "", "吨位": tons }];
    const allocated = splitTonsByWeights(tons, structureRows);
    structureRows.forEach((row, index) => {
      next.push({
        "旬度": period,
        "牌号": grade,
        "规格": spec,
        "吨位": formatTons(allocated[index] || 0),
        "生产条线": row["生产条线"] ?? ""
      });
    });
  });
  adjustmentPlan = next;
}

function adjustmentGroupIndexes(key) {
  const indexes = [];
  adjustmentPlan.forEach((row, index) => {
    if (adjustmentKey(row) === key) indexes.push(index);
  });
  return indexes;
}

function adjustmentTargetTons(key) {
  const fixed = (lastResult.plan || []).filter(r => r.special_rate != null && adjustmentKey(r) === key);
  if (fixed.length) return Number(sumBy(fixed, r => r["吨位"]).toFixed(6));
  const [period, grade] = key.split("|");
  if (["HRB400", "HRB400E"].includes(String(grade || "").trim())) {
    return Math.max(0, Math.round(factoryDetailTotalsByGradeSpec().get(key) || 0));
  }
  return Math.max(0, Math.round((lastResult.plan || []).reduce((sum, row) => adjustmentKey(row) === key ? sum + toNumber(row["吨位"]) : sum, 0)));
}

function splitAdjustmentRow(index) {
  const row = adjustmentPlan[index];
  if (!row) return;
  const total = row.special_rate != null ? toNumber(row["吨位"]) : Math.max(0, Math.round(toNumber(row["吨位"])));
  const secondTons = Math.floor(total / 2);
  const firstTons = total - secondTons;
  row["吨位"] = String(Number(firstTons.toFixed(6)));
  adjustmentPlan.splice(index + 1, 0, {
    ...row,
    "吨位": formatTons(secondTons)
  });
  selectedAdjustmentKey = adjustmentKey(row);
  renderAdjustmentPlan();
  setStatus("已拆分执行方案，请分别选择生产条线");
}

function rebalanceAdjustmentGroup(changedIndex, requestedTons) {
  const row = adjustmentPlan[changedIndex];
  if (!row) return;
  const key = adjustmentKey(row);
  const indexes = adjustmentGroupIndexes(key);
  if (indexes.length < 2) return;
  const target = adjustmentTargetTons(key);
  const special = row.special_rate != null;
  const changedTons = Math.min(target, Math.max(0, special ? Number(toNumber(requestedTons).toFixed(6)) : Math.round(toNumber(requestedTons))));
  const otherIndexes = indexes.filter((index) => index !== changedIndex);
  const otherRows = otherIndexes.map((index) => adjustmentPlan[index]);
  const scale = special ? 1e6 : 1;
  const allocated = splitTonsByWeights((target - changedTons) * scale, otherRows).map(t => t / scale);
  row["吨位"] = String(changedTons);
  otherIndexes.forEach((index, position) => {
    adjustmentPlan[index]["吨位"] = String(allocated[position] || 0);
  });
  selectedAdjustmentKey = key;
  renderAdjustmentPlan();
}

function removeAdjustmentSplitRow(index) {
  const row = adjustmentPlan[index];
  if (!row) return;
  const key = adjustmentKey(row);
  const indexes = adjustmentGroupIndexes(key);
  if (indexes.length < 2) return;
  const returnedTons = Math.max(0, toNumber(row["吨位"]));
  const receiverIndex = indexes.find((item) => item !== index);
  adjustmentPlan.splice(index, 1);
  const adjustedReceiverIndex = receiverIndex > index ? receiverIndex - 1 : receiverIndex;
  adjustmentPlan[adjustedReceiverIndex]["吨位"] = String(Number((toNumber(adjustmentPlan[adjustedReceiverIndex]["吨位"]) + returnedTons).toFixed(6)));
  selectedAdjustmentKey = key;
  renderAdjustmentPlan();
  setStatus("已撤销该拆分行，吨位已归回同组方案");
}

function productionAdjustmentMetrics(period, grade, spec) {
  const rows = (state.production_adjustment || []).filter((row) =>
    String(row.period || "") === String(period || "")
    && String(row.grade || "").trim() === String(grade || "").trim()
    && Number(row.spec) === Number(spec));
  const gap = rows.reduce((sum, row) => sum + toNumber(row.production_demand_gap), 0);
  const discounted = rows.reduce((sum, row) => sum + toNumber(row.agreement_discounted), 0);
  const agreementBase = rows.reduce((sum, row) => sum + toNumber(row.prior_shortage_total) + toNumber(row.agreement_total), 0);
  return { gap, discount: agreementBase ? discounted / agreementBase : null };
}

function adjustmentCapacity() {
  const lines = new Map();
  const warnings = new Set();
  const problems = [];
  function getLine(period, line) {
    const key = `${period}|${line}`;
    if (!lines.has(key)) lines.set(key, { period, line, calendar: null, foreign: 0, used: 0, missing: new Set() });
    return lines.get(key);
  }
  for (const { period, line, days } of state.calendar) {
    if (!period || !line || !String(days ?? "").trim()) continue;
    getLine(period, line).calendar = toNumber(days);
  }
  function addOrder(period, line, grade, spec, tons, field) {
    if (toNumber(tons) <= 0) return;
    const product = `${period || "未选旬度"} ${field === "foreign" ? "外贸 " : ""}${grade} Φ${spec}`;
    if (!period || !line) {
      warnings.add(`${product}（${formatTons(tons)} 吨）${!line ? "未分配产线" : "缺少旬度"}`);
      return;
    }
    const row = getLine(period, line);
    const daily = dailyFor(line, grade, spec);
    if (daily <= 0) {
      row.missing.add(field);
      warnings.add(`${product} ${line} 缺少日产量`);
      return;
    }
    row[field] += toNumber(tons) / daily;
  }
  state.foreign.forEach(r => addOrder(r.period, r.line, r.grade, r.spec, r.tons, "foreign"));
  adjustmentPlan.forEach(r => addOrder(r["旬度"], r["生产条线"], r["牌号"], r["规格"], r["吨位"], "used"));
  const rows = Array.from(lines.values());
  for (const row of rows) {
    const name = `${row.period} ${row.line}`;
    if (row.calendar === null) warnings.add(`${name} 未填生产天数`);
    row.available = row.calendar === null || row.missing.has("foreign") ? null : row.calendar - row.foreign;
    if (row.missing.has("used")) row.used = null;
    if (row.available === null || row.used === null) {
      row.diff = null;
      row.status = row.missing.size ? "缺少日产量" : "未填生产天数";
      continue;
    }
    const diff = row.available - row.used;
    row.diff = Math.abs(diff) < DAY_TOLERANCE ? 0 : diff;
    row.status = row.diff < 0 ? `超出 ${formatDays(-row.diff)} 天`
      : row.diff > 0 ? `剩余 ${formatDays(row.diff)} 天` : "刚好排满";
    if (row.diff < 0) problems.push(`${name} ${row.status}`);
  }
  return { rows, warnings: [...warnings], problems: [...warnings, ...problems] };
}

function renderAdjustmentValidation(capacity = adjustmentCapacity()) {
  window.renderWorkbenchCapacity?.(capacity);
  const container = document.getElementById("adjustmentValidation");
  if (!container) return;
  const resourceTotal = sumBy(state.resources || [], (row) => row.domestic);
  const planTotal = planTotals(adjustmentPlan).tons;
  const resourceDiff = planTotal - resourceTotal;
  const normalizedResourceDiff = Math.abs(resourceDiff) < NUMERIC_EPS ? 0 : resourceDiff;
  const resourceTone = normalizedResourceDiff === 0 ? "good" : normalizedResourceDiff > 0 ? "danger" : "warn";
  const resourceText = normalizedResourceDiff === 0 ? "刚好排满" : normalizedResourceDiff > 0 ? `超出 ${formatTons(normalizedResourceDiff)} 吨` : `剩余 ${formatTons(Math.abs(normalizedResourceDiff))} 吨`;
  const lineRows = capacity.rows;
  const lineBody = lineRows.map((row) => {
    const tone = row.diff === null || row.diff < 0 ? "danger" : row.diff > 0 ? "good" : "";
    const diffText = row.diff === null ? row.status : row.diff < 0 ? `超 ${formatDays(-row.diff)}` : formatDays(row.diff);
    return `<tr class="${tone}"><td>${escapeText(row.period)}</td><td>${escapeText(row.line)}</td><td>${row.available === null ? "—" : formatDays(row.available)}</td><td>${row.used === null ? "—" : formatDays(row.used)}</td><td>${diffText}</td></tr>`;
  }).join("");
  const table = lineRows.length
    ? `<div class="table-wrap validation-table-wrap"><table><thead><tr><th>旬度</th><th>产线</th><th>可用天数</th><th>占用天数</th><th>剩余</th></tr></thead><tbody>${lineBody}</tbody></table></div>`
    : `<div class="empty-state">填写生产日历后，这里会显示每条产线的可用天数和调整方案占用天数。</div>`;
  container.innerHTML = `
    <div class="validation-summary">
      <div class="validation-card"><span>内贸总资源量</span><strong>${formatTons(resourceTotal)}</strong><em>吨</em></div>
      <div class="validation-card"><span>调整方案总吨位</span><strong>${formatTons(planTotal)}</strong><em>吨</em></div>
      <div class="validation-card ${resourceTone}"><span>资源差额</span><strong>${resourceText}</strong><em>调整方案 - 内贸资源</em></div>
    </div>
    ${table}
    ${capacity.warnings.length ? `<p class="capacity-warning">${escapeText(capacity.warnings.join("；"))}</p>` : ""}
    <p class="validation-note">可用天数 = 生产日历天数 - 外贸占用天数；占用天数按调整方案吨位 / 对应日产量计算。</p>
  `;
}
function renderAdjustmentInsight() {
  const container = document.getElementById("adjustmentInsight");
  if (!container) return;
  const groups = adjustmentGroups();
  if (!groups.size) {
    container.innerHTML = `<div class="adjustment-insight-title"><span>当前选中</span><strong>生成或复制方案后显示</strong></div>`;
    return;
  }
  if (!selectedAdjustmentKey || !groups.has(selectedAdjustmentKey)) selectedAdjustmentKey = Array.from(groups.keys())[0];
  const group = groups.get(selectedAdjustmentKey);
  const orders = (lastResult.specials || []).filter(r => specKey(r.period, r.grade, r.spec) === selectedAdjustmentKey);
  if (orders.length) {
    const lines = Array.from(group.lines, ([line, tons]) => `${line} ${formatTons(tons)}吨`).join("、");
    container.innerHTML = `
      <div class="adjustment-insight-title"><span>特殊保供</span><strong>${group.period} ${group.grade} ${group.spec}规格</strong></div>
      <div class="adjustment-insight-metrics">
        ${orders.map(r => `<span class="insight-chip">${r.length} mm <b>${r.tons} 吨</b></span>`).join("")}
        <span class="insight-chip">锁定合计 <b>${formatTons(group.tons)} 吨</b></span>
        <span class="insight-chip">吨均现金流 <b>${orders[0].cashflow} 元/吨</b></span>
        <span class="insight-chip">现金流 <b>${formatInteger(group.cash)} 元</b></span>
        <span class="insight-chip wide">产线 <b>${escapeText(lines || "未分配")}</b></span>
      </div>`;
    return;
  }
  const forecast = forecastTotal(group.period, group.grade, group.spec);
  const initial = (lastResult.plan || []).reduce((sum, row) => adjustmentKey(row) === selectedAdjustmentKey ? sum + toNumber(row["吨位"]) : sum, 0);
  const productionMetrics = productionAdjustmentMetrics(group.period, group.grade, group.spec);
  const discount = productionMetrics.discount;
  const gap = productionMetrics.gap;
  const lineText = Array.from(group.lines.entries()).map(([line, tons]) => `${line} ${formatTons(tons)}吨`).join("、") || "未分配";
  const tone = gap === null ? "" : gap >= 0 ? "good" : "warn";
  container.innerHTML = `
    <div class="adjustment-insight-title">
      <span>当前选中</span>
      <strong>${group.period || "-"} ${group.grade || "-"} ${group.spec || "-"}规格</strong>
    </div>
    <div class="adjustment-insight-metrics">
      <span class="insight-chip">客户预报 <b>${forecast ? formatTons(forecast) : "未报"}</b></span>
      <span class="insight-chip">初始 <b>${formatTons(initial)}</b></span>
      <span class="insight-chip">调整 <b>${formatTons(group.tons)}</b></span>
      <span class="insight-chip ${tone}">产需差额 <b>${formatTons(gap)}</b></span>
      <span class="insight-chip">协议量折扣 <b>${discount === null ? "—" : formatDiscount(discount)}</b></span>
      <span class="insight-chip">现金流 <b>${formatInteger(group.cash)}</b></span>
      <span class="insight-chip wide">产线 <b>${escapeText(lineText)}</b></span>
    </div>
  `;
}

function renderPlanWithSummary(containerId, rows) {
  const container = document.getElementById(containerId);
  const body = orderedPlanRows(rows || []).map((row) => `<tr>${PLAN_HEADERS.map((header) => `<td>${row[header] ?? ""}${header === "规格" && row.special_rate != null ? " · 特殊保供" : ""}</td>`).join("")}</tr>`).join("");
  const totals = planTotals(rows || []);
  const foot = `<tfoot><tr class="total-row"><td colspan="3">合计</td><td>${formatTons(totals.tons)}</td><td>总现金流：${formatInteger(totals.cash)}</td></tr></tfoot>`;
  container.innerHTML = `<div class="table-wrap sticky-table-wrap ${containerId === "plan" ? "initial-plan-wrap" : ""}"><table><thead><tr>${PLAN_HEADERS.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${body}</tbody>${foot}</table></div>`;
}

function availableLines() {
  const lines = [
    ...state.calendar.map((row) => row.line),
    ...state.efficiency.map((row) => row.line),
    ...state.foreign.map((row) => row.line),
    ...(lastResult.plan || []).map((row) => row["\u751f\u4ea7\u6761\u7ebf"]),
    ...adjustmentPlan.map((row) => row["\u751f\u4ea7\u6761\u7ebf"]),
    "\u68d2\u4e09", "\u68d2\u4e94A\u7ebf", "\u68d2\u4e94B\u7ebf", "\u7ebf\u4e09", "\u7ebf\u4e94"
  ];
  return Array.from(new Set(lines.map((line) => String(line || "").trim()).filter(Boolean)));
}

function dailyFor(line, grade, spec) {
  for (let index = state.efficiency.length - 1; index >= 0; index -= 1) {
    const row = state.efficiency[index];
    const matches = String(row.line ?? "").trim() === String(line ?? "").trim()
      && String(row.grade ?? "").trim() === String(grade ?? "").trim()
      && Number(row.spec) === Number(spec);
    if (matches) return toNumber(row.daily);
  }
  return 0;
}

function forecastTotal(period, grade, spec) {
  return state.forecast.reduce((sum, row) => {
    const samePeriod = String(row.period ?? "") === String(period ?? "");
    const sameGrade = String(row.grade ?? "").trim() === String(grade ?? "").trim();
    const sameSpec = Number(row.spec) === Number(spec);
    return samePeriod && sameGrade && sameSpec ? sum + toNumber(row.tons) : sum;
  }, 0);
}

function lengthKey(period, grade, spec, length) {
  return [period ?? "", grade ?? "", spec ?? "", normalizedLengthKeyPart(length)].join("|");
}

function specKey(period, grade, spec) {
  return [period ?? "", grade ?? "", spec ?? ""].join("|");
}

function lengthMm(value) {
  const text = String(value ?? "").trim();
  if (!text) return null;
  const numeric = Number(text.replace(/[^0-9.]/g, ""));
  if (!Number.isFinite(numeric) || numeric <= 0) return null;
  return numeric < 100 ? numeric * 1000 : numeric;
}

function displayLengthMm(value) {
  const mm = lengthMm(value);
  return mm === null ? (String(value ?? "").trim() || "-") : formatNumber(mm);
}

function lengthSortValue(value) {
  const mm = lengthMm(value);
  return mm === null ? 999999999 : mm;
}

function adjustmentTotalBySpec() {
  const totals = new Map();
  adjustmentPlan.forEach((row) => {
    const key = specKey(row["\u65ec\u5ea6"], row["\u724c\u53f7"], row["\u89c4\u683c"]);
    totals.set(key, (totals.get(key) || 0) + toNumber(row["\u5428\u4f4d"]));
  });
  return totals;
}

function forecastRowsByLength() {
  const rows = [];
  const seen = new Map();
  state.forecast.forEach((row) => {
    const period = row.period ?? "";
    const grade = row.grade ?? "";
    const spec = row.spec ?? "";
    const length = row.length ?? "";
    if (!grade || spec === "") return;
    const key = lengthKey(period, grade, spec, length);
    if (!seen.has(key)) {
      seen.set(key, { period, grade, spec, length, tons: 0 });
      rows.push(seen.get(key));
    }
    seen.get(key).tons += toNumber(row.tons);
  });
  return rows;
}

function productionLengthAllocationSourceRows() {
  const demandByLength = productionValueMap(state.production_customer_demand, "demand_total");
  return (state.production_adjustment || [])
    .filter((row) => ["HRB400", "HRB400E"].includes(String(row.grade || "").trim()) && row.spec !== "")
    .map((row) => ({
      period: row.period || "上旬",
      grade: row.grade || "",
      spec: row.spec,
      length: row.length || "",
      tons: demandByLength.get(productionRowKey(row)) || 0
    }));
}
function plannedLengthTons(row, adjustedTotals, forecastTotals) {
  const key = lengthKey(row.period, row.grade, row.spec, row.length);
  if (lengthAllocationOverrides.has(key)) return Math.round(toNumber(lengthAllocationOverrides.get(key)));
  const total = adjustedTotals.get(specKey(row.period, row.grade, row.spec)) || 0;
  const forecast = forecastTotals.get(specKey(row.period, row.grade, row.spec)) || 0;
  return forecast ? Math.round(total * row.tons / forecast) : 0;
}

function balancedIntegerLengthAllocations(rows, targetTons, forecastTons) {
  const target = Math.max(0, Math.round(toNumber(targetTons)));
  if (!rows.length) return [];
  const raw = forecastTons > 0
    ? rows.map((row) => target * toNumber(row.tons) / forecastTons)
    : rows.map(() => target / rows.length);
  const allocated = raw.map((value) => Math.floor(value));
  let remainder = target - allocated.reduce((sum, value) => sum + value, 0);
  const order = raw.map((value, index) => ({ index, fraction: value - Math.floor(value), length: lengthSortValue(rows[index].length) }))
    .sort((a, b) => b.fraction - a.fraction || a.length - b.length);
  for (let index = 0; index < remainder; index += 1) allocated[order[index % order.length].index] += 1;
  return allocated;
}

function productionLengthAllocationMap() {
  const sourceRows = productionLengthAllocationSourceRows();
  const initialTotals = planTotalsByGradeSpec(lastResult.plan || []);
  const groupedRows = new Map();
  sourceRows.forEach((row) => {
    const key = specKey(row.period, row.grade, row.spec);
    if (!groupedRows.has(key)) groupedRows.set(key, []);
    groupedRows.get(key).push(row);
  });
  const periodGroups = new Map();
  groupedRows.forEach((rows, key) => {
    const period = rows[0].period;
    if (!periodGroups.has(period)) periodGroups.set(period, []);
    periodGroups.get(period).push({ key, tons: initialTotals.get(key) || 0 });
  });
  const roundedGroupTotals = new Map();
  periodGroups.forEach((groups, period) => {
    const exactTotal = groups.reduce((sum, group) => sum + group.tons, 0);
    const resourceRows = (state.resources || []).filter((row) => String(row.period || "") === String(period));
    const resourceTons = sumBy(resourceRows, (row) => row.regular ?? row.four_hundred);
    const roundedTotal = Math.round(exactTotal);
    const target = resourceRows.length && Math.abs(resourceTons - exactTotal) < 0.01
      ? Math.min(roundedTotal, Math.floor(resourceTons + NUMERIC_EPS))
      : roundedTotal;
    const allocations = balancedIntegerLengthAllocations(groups, target, exactTotal);
    groups.forEach((group, index) => roundedGroupTotals.set(group.key, allocations[index] || 0));
  });
  const result = new Map();
  groupedRows.forEach((rows, key) => {
    const forecastTotal = rows.reduce((sum, row) => sum + toNumber(row.tons), 0);
    const automatic = balancedIntegerLengthAllocations(rows, roundedGroupTotals.get(key) || 0, forecastTotal);
    rows.forEach((row, index) => {
      const rowKey = lengthKey(row.period, row.grade, row.spec, row.length);
      const tons = lengthAllocationOverrides.has(rowKey)
        ? Math.round(toNumber(lengthAllocationOverrides.get(rowKey)))
        : automatic[index];
      result.set(rowKey, tons);
    });
  });
  return result;
}

function adjustmentDemandPlannedMap() {
  return productionLengthAllocationMap();
}

function adjustmentDemandSummaryData() {
  const sourceRows = productionLengthAllocationSourceRows().sort(demandSummaryCompare);
  const adjustedTotals = adjustmentTotalBySpec();
  const forecastTotals = new Map();
  sourceRows.forEach((row) => {
    const key = specKey(row.period, row.grade, row.spec);
    forecastTotals.set(key, (forecastTotals.get(key) || 0) + row.tons);
  });
  const groupCounts = new Map();
  sourceRows.forEach((row) => {
    const key = specKey(row.period, row.grade, row.spec);
    groupCounts.set(key, (groupCounts.get(key) || 0) + 1);
  });
  const seenGroups = new Set();
  const allocatedTotals = new Map();
  const rows = sourceRows.map((row) => {
    const skey = specKey(row.period, row.grade, row.spec);
    const key = lengthKey(row.period, row.grade, row.spec, row.length);
    const planned = plannedLengthTons(row, adjustedTotals, forecastTotals);
    const discount = row.tons ? planned / row.tons : null;
    const cash = planned * unitCashflow(row.grade, row.spec);
    allocatedTotals.set(skey, (allocatedTotals.get(skey) || 0) + planned);
    const isFirst = !seenGroups.has(skey);
    seenGroups.add(skey);
    return {
      key,
      specKey: skey,
      period: row.period,
      grade: row.grade,
      spec: row.spec,
      specAdjusted: adjustedTotals.get(skey) || 0,
      length: row.length,
      lengthMm: displayLengthMm(row.length),
      forecast: row.tons,
      planned,
      discount,
      cash,
      isFirst,
      rowSpan: groupCounts.get(skey) || 1
    };
  });
  const warnings = [];
  adjustedTotals.forEach((adjusted, key) => {
    const forecast = forecastTotals.get(key) || 0;
    if (!forecast) return;
    const allocated = allocatedTotals.get(key) || 0;
    if (Math.abs(allocated - adjusted) > 1e-6) warnings.push(`${key.replaceAll("|", "-")} \u957f\u5ea6\u5206\u914d\u5408\u8ba1 ${formatTons(allocated)} \u5428\uff0c\u8c03\u6574\u65b9\u6848\u5408\u8ba1 ${formatTons(adjusted)} \u5428\uff0c\u5dee\u989d ${formatTons(allocated - adjusted)} \u5428`);
  });
  const uniqueSpecTotal = new Map();
  rows.forEach((row) => {
    if (!uniqueSpecTotal.has(row.specKey)) uniqueSpecTotal.set(row.specKey, row.specAdjusted);
  });
  const totals = {
    specAdjusted: Array.from(uniqueSpecTotal.values()).reduce((sum, value) => sum + value, 0),
    forecast: rows.reduce((sum, row) => sum + row.forecast, 0),
    planned: rows.reduce((sum, row) => sum + row.planned, 0),
    cash: rows.reduce((sum, row) => sum + row.cash, 0)
  };
  totals.discount = totals.forecast ? totals.planned / totals.forecast : null;
  return { rows, warnings, totals };
}

function adjustmentDemandRowsForExport() {
  const data = adjustmentDemandSummaryData();
  const rows = data.rows.map((row) => ({
    "\u65ec\u5ea6": row.period,
    "\u89c4\u683c": row.spec,
    "\u724c\u53f7": row.grade,
    "\u89c4\u683c\u6c47\u603b\u5428\u4f4d": formatTons(row.specAdjusted),
    "\u957f\u5ea6(mm)": row.lengthMm,
    "\u5ba2\u6237\u9884\u62a5\u5428\u4f4d": formatTons(row.forecast),
    "\u6392\u4ea7\u5428\u4f4d": formatTons(row.planned),
    "\u6298\u6263": row.discount === null ? "" : formatDiscount(row.discount),
    "\u73b0\u91d1\u6d41": formatInteger(row.cash)
  }));
  if (rows.length) {
    rows.push({
      "\u65ec\u5ea6": "\u5408\u8ba1",
      "\u89c4\u683c": "",
      "\u724c\u53f7": "",
      "\u89c4\u683c\u6c47\u603b\u5428\u4f4d": formatTons(data.totals.specAdjusted),
      "\u957f\u5ea6(mm)": "",
      "\u5ba2\u6237\u9884\u62a5\u5428\u4f4d": formatTons(data.totals.forecast),
      "\u6392\u4ea7\u5428\u4f4d": formatTons(data.totals.planned),
      "\u6298\u6263": data.totals.discount === null ? "" : formatDiscount(data.totals.discount),
      "\u73b0\u91d1\u6d41": formatInteger(data.totals.cash)
    });
  }
  return rows;
}

function renderAdjustmentDemandSummary() {
  const container = document.getElementById("adjustmentDemandSummary");
  if (!container) return;
  const previousWrap = container.querySelector(".demand-summary-wrap");
  const previousScrollTop = previousWrap ? previousWrap.scrollTop : 0;
  const previousScrollLeft = previousWrap ? previousWrap.scrollLeft : 0;
  const data = adjustmentDemandSummaryData();
  if (!data.rows.length) {
    container.innerHTML = `<div class="empty-state">\u5ba2\u6237\u9700\u6c42\u9884\u62a5\u5bfc\u5165\u6216\u586b\u5199\u540e\uff0c\u8fd9\u91cc\u4f1a\u6309\u957f\u5ea6(mm)\u663e\u793a\u6392\u4ea7\u5428\u4f4d\u3001\u6298\u6263\u548c\u73b0\u91d1\u6d41\u3002</div>`;
    return;
  }
  const body = data.rows.map((row) => {
    const specSummaryCell = row.isFirst ? `<td rowspan="${row.rowSpan}" class="merged-cell">${formatTons(row.specAdjusted)}</td>` : "";
    return `<tr>
      <td>${escapeText(row.period)}</td>
      <td>${escapeText(row.spec)}</td>
      <td>${escapeText(row.grade)}</td>
      ${specSummaryCell}
      <td>${escapeText(row.lengthMm)}</td>
      <td>${formatTons(row.forecast)}</td>
      <td><input class="compact-input" data-length-allocation="${escapeAttr(row.key)}" value="${escapeAttr(formatTons(row.planned))}"></td>
      <td data-length-discount="${escapeAttr(row.key)}">${row.discount === null ? "-" : formatDiscount(row.discount)}</td>
      <td>${formatInteger(row.cash)}</td>
    </tr>`;
  }).join("");
  const notice = data.warnings.length
    ? `<div class="allocation-warning">${data.warnings.map((item) => `<div>${escapeText(item)}</div>`).join("")}</div>`
    : `<div class="allocation-ok">\u5ba2\u6237\u957f\u5ea6\u9700\u6c42\u5df2\u6309\u8c03\u6574\u65b9\u6848\u5206\u914d</div>`;
  const foot = `<tfoot><tr class="total-row"><td colspan="3">\u5408\u8ba1</td><td>${formatTons(data.totals.specAdjusted)}</td><td></td><td>${formatTons(data.totals.forecast)}</td><td>${formatTons(data.totals.planned)}</td><td>${data.totals.discount === null ? "-" : formatDiscount(data.totals.discount)}</td><td>${formatInteger(data.totals.cash)}</td></tr></tfoot>`;
  container.innerHTML = `${notice}<div class="table-wrap sticky-table-wrap demand-summary-wrap"><table><thead><tr><th>\u65ec\u5ea6</th><th>\u89c4\u683c</th><th>\u724c\u53f7</th><th>\u89c4\u683c\u6c47\u603b\u5428\u4f4d</th><th>\u957f\u5ea6(mm)</th><th>\u5ba2\u6237\u9884\u62a5\u5428\u4f4d</th><th>\u6392\u4ea7\u5428\u4f4d</th><th>\u6298\u6263</th><th>\u73b0\u91d1\u6d41</th></tr></thead><tbody>${body}</tbody>${foot}</table></div>`;
  const nextWrap = container.querySelector(".demand-summary-wrap");
  if (nextWrap) {
    nextWrap.scrollTop = previousScrollTop;
    nextWrap.scrollLeft = previousScrollLeft;
  }
}
function renderAdjustmentSpecRatios() {
  const specTotals = new Map();
  const fourHundredRows = adjustmentPlan.filter((row) => isFourHundredGrade(row["牌号"]) && row.special_rate == null);
  const fourHundredTons = fourHundredRows.reduce((sum, row) => sum + toNumber(row["吨位"]), 0);
  fourHundredRows.forEach((row) => {
    const spec = row["规格"];
    specTotals.set(spec, (specTotals.get(spec) || 0) + toNumber(row["吨位"]));
  });

  const ratioRules = new Map((state.ratios || []).map((row) => [String(Number(row.spec)), row]));
  const specs = new Set([...specTotals.keys(), ...(state.ratios || []).map((row) => row.spec)].map((spec) => String(Number(spec))));
  const rows = Array.from(specs).sort((a, b) => Number(a) - Number(b)).map((spec) => {
    const tons = Array.from(specTotals.entries()).reduce((sum, [itemSpec, itemTons]) => Number(itemSpec) === Number(spec) ? sum + itemTons : sum, 0);
    const rule = ratioRules.get(spec);
    const lower = rule ? percentForDisplay(rule.lower) : null;
    const upper = rule ? percentForDisplay(rule.upper) : null;
    const range = lower === null || upper === null ? "-" : `${formatNumber(lower)}% - ${formatNumber(upper)}%`;
    return {
      "规格": spec,
      "吨位": formatTons(tons),
      "占比": fourHundredTons ? formatInteger((tons / fourHundredTons) * 100) + "%" : "",
      "规则范围": range
    };
  });
  renderReadOnly("adjustmentSpecRatios", rows, ["规格", "吨位", "占比", "规则范围"]);
}

function renderAdjustmentPlan() {
  recalcProductionDemandPlan();
  updateProductionReadonlyCells("production_adjustment");
  const container = document.getElementById("adjustmentPlan");
  if (!container) return;
  const previousWrap = container.querySelector(".adjustment-plan-wrap");
  const previousScrollTop = previousWrap ? previousWrap.scrollTop : 0;
  const previousScrollLeft = previousWrap ? previousWrap.scrollLeft : 0;
  const lines = availableLines();
  const body = orderedPlanEntries(adjustmentPlan).map(({ row, index }) => {
    const key = adjustmentKey(row);
    const groupCount = adjustmentGroupIndexes(key).length;
    const selectedClass = selectedAdjustmentKey === key ? " class=\"selected-row\"" : "";
    const lineOptions = lines.map((line) => `<option value="${escapeAttr(line)}" ${String(row["生产条线"]) === line ? "selected" : ""}>${line}</option>`).join("");
    const forecast = forecastTotal(row["旬度"], row["牌号"], row["规格"]);
    const forecastText = row.special_rate != null ? "特殊保供" : forecast ? formatTons(forecast) : "未报";
    const tonsInput = groupCount > 1
      ? `<input class="split-tons-input" data-adjust-row="${index}" data-adjust-tons-row="${index}" value="${escapeAttr(row["吨位"])}" title="修改后，同组其他行会自动补足，总吨位保持 ${formatTons(adjustmentTargetTons(key))} 吨">`
      : `<input class="readonly" readonly aria-readonly="true" title="点击拆分后可分配到多条产线" value="${escapeAttr(row["吨位"])}">`;
    const removeButton = groupCount > 1
      ? `<button class="icon-text-button danger" type="button" data-remove-adjust-row="${index}" title="撤销该拆分行">撤销</button>`
      : "";
    return `<tr${selectedClass} data-adjust-key="${escapeAttr(key)}"><td>${row["旬度"] ?? ""}</td><td>${row["牌号"] ?? ""}</td><td>${row["规格"] ?? ""}</td><td>${tonsInput}</td><td><select data-adjust-row="${index}" data-adjust-field="生产条线"><option value=""></option>${lineOptions}</select></td><td><span class="forecast-pill">${forecastText}</span></td><td class="plan-row-actions"><button class="icon-text-button" type="button" data-split-adjust-row="${index}" title="将本行吨位拆分到另一条产线">拆分</button>${removeButton}</td></tr>`;
  }).join("");
  const totals = planTotals(adjustmentPlan);
  const capacity = adjustmentCapacity();
  const status = capacity.problems.length ? `不可排：${escapeText(capacity.problems.join("；"))}` : "可以排入产线";
  const splitFoot = `<tfoot><tr class="total-row"><td colspan="3">合计</td><td>${formatTons(totals.tons)}</td><td colspan="3">总现金流 ${formatInteger(totals.cash)}；${status}</td></tr></tfoot>`;
  container.innerHTML = `<div class="execution-split-note">同一牌号规格需要安排到多条产线时，点击“拆分”；修改其中一行吨位后，同组其余行会自动补足。</div><div class="table-wrap sticky-table-wrap adjustment-plan-wrap"><table><thead><tr>${[...PLAN_HEADERS, "客户预报参考", "操作"].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${body}</tbody>${splitFoot}</table></div>`;
  const nextWrap = container.querySelector(".adjustment-plan-wrap");
  if (nextWrap) {
    nextWrap.scrollTop = previousScrollTop;
    nextWrap.scrollLeft = previousScrollLeft;
  }
  renderAdjustmentDemandSummary();
  renderAdjustmentSpecRatios();
  renderAdjustmentInsight();
  renderDashboard();
  renderAdjustmentValidation(capacity);
}
function copyInitialToAdjustment() {
  renderSpecialDetails();
  selectedAdjustmentKey = "";
  lengthAllocationOverrides.clear();
  clearFactoryUndoHistory();
  adjustmentPlan = [];
  syncProductionAdjustmentPeriodsFromPlan();
  recalcProductionDemandPlan();
  syncAdjustmentPlanFromFactoryDetail();
  renderEditableTable("production_adjustment");
  renderAdjustmentPlan();
  renderDashboard();
  renderAdjustmentValidation();
}
function displayCellValue(header, value, row = {}) {
  const label = String(header);
  if (label === "现金流（元/吨）") return formatNumber(value);
  if (label === "数值" && row["校验项"] === "产线生产天数") return formatDays(toNumber(value));
  if (label.includes("现金流")) return formatInteger(toNumber(value));
  if (label.includes("吨")) return formatTons(value);
  return value ?? "";
}

function renderReadOnly(containerId, rows, headers) {
  const container = document.getElementById(containerId);
  const body = rows.map((row) => `<tr>${headers.map((header) => `<td>${displayCellValue(header, row[header], row)}</td>`).join("")}</tr>`).join("");
  container.innerHTML = `<div class="table-wrap"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function clearResults() {
  document.getElementById("specialLocked").hidden = true;
  ["plan", "checks", "diagnostics", "cashflowSummary", "adjustmentPlan", "adjustmentDemandSummary", "adjustmentSpecRatios", "adjustmentInsight", "adjustmentValidation"].forEach((id) => {
    const node = document.getElementById(id);
    if (node) node.innerHTML = "";
  });
}

function renderDiagnostics(rows) {
  const panel = document.getElementById("diagnosticsPanel");
  const list = rows || [];
  if (!list.length) {
    if (panel) panel.classList.add("hidden");
    const container = document.getElementById("diagnostics");
    if (container) container.innerHTML = "";
    return;
  }
  if (panel) panel.classList.remove("hidden");
  renderReadOnly("diagnostics", list, ["\u5206\u6790\u9879", "\u5bf9\u8c61", "\u5224\u65ad", "\u8bf4\u660e"]);
}

async function loadDefaults() {
  setStatus("正在重置空模板");
  const response = await fetch("/api/defaults");
  const data = await response.json();
  if (!response.ok) {
    setStatus(data.error || "空模板读取失败");
    return;
  }
  lengthAllocationOverrides.clear();
  clearFactoryUndoHistory();
  processingPlanEntered = false;
  forecastPercent = 100;
  window.outputReview?.reset();
  lastResult = { plan: [], cashflow_summary: [] };
  adjustmentPlan = [];
  selectedAdjustmentKey = "";
  clearResults();
  normalizeDefaults(data);
  restoreSavedConditionConfigs();
  renderAllInputs();
  setStatus(data.message || "已打开空模板");
}

async function solve() {
  recalcResources();
  const specialInput = JSON.stringify(state.specials);
  const errorBox = document.getElementById("errorBox");
  errorBox.classList.add("hidden");
  clearResults();
  renderDiagnostics([]);
  setSolvingState(true);
  try {
    const response = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(state)
    });
    const data = await response.json();
    document.querySelector('[data-tab="initialPlan"]').click();
    if (!response.ok) {
      errorBox.textContent = data.error || "生成失败";
      errorBox.classList.remove("hidden");
      renderDiagnostics(data.diagnostics || []);
      lastResult = { plan: [], cashflow_summary: [] };
      adjustmentPlan = [];
      selectedAdjustmentKey = "";
      lengthAllocationOverrides.clear();
      clearFactoryUndoHistory();
      renderDashboard();
      renderAdjustmentValidation();
      renderAdjustmentInsight();
      setStatus("生成失败");
      return;
    }
    lastResult = data;
    lastResult.specialInput = specialInput;
    renderPlanWithSummary("plan", data.plan || []);
    copyInitialToAdjustment();
    renderReadOnly("cashflowSummary", data.cashflow_summary || [], ["分类", "吨位", "现金流", "说明"]);
    renderReadOnly("checks", data.checks, ["校验项", "旬度", "产线", "结果", "数值", "说明"]);
    renderDiagnostics([]);
    renderDashboard();
    renderAdjustmentValidation();
    setStatus("严格最优方案已生成");
  } catch (error) {
    errorBox.textContent = `程序错误：${error.message || error}`;
    errorBox.classList.remove("hidden");
    setStatus("生成失败");
  } finally {
    setSolvingState(false);
    if (lastResult.specialInput !== undefined && specialInput !== JSON.stringify(state.specials)) setStatus("");
  }
}

async function importExcel(table, file) {
  const form = new FormData();
  form.append("file", file);
  setStatus("正在导入 Excel");
  const response = await fetch(`/api/import-excel?table=${encodeURIComponent(table)}`, { method: "POST", body: form });
  const data = await response.json();
  if (!response.ok) {
    setStatus(data.error || "导入失败");
    alert(data.error || "导入失败");
    return;
  }
  const factoryBefore = table === "production_adjustment" ? factoryEditSnapshot() : null;
  state[table] = data.rows || [];
  if (table === "specials") document.getElementById("specials").closest(".panel").classList.remove("collapsed");
  if (table === "production_processing") processingPlanEntered = true;
  markConditionConfigDirty(table);
  if (table === "demands") state[table] = state[table].filter((row) => toNumber(row.tons) !== 0);
  if (isProductionPlanTable(table)) recalcProductionDemandPlan();
  if (factoryBefore) {
    syncAdjustmentPlanFromFactoryDetail();
    recordFactoryUndo(factoryBefore);
  }
  if (table === "ratios") {
    state[table] = state[table].map((row) => ({ ...row, lower: percentInputValue("ratios", "lower", row.lower), upper: percentInputValue("ratios", "upper", row.upper) }));
  }
  renderEditableTable(table);
  if (factoryBefore) renderAdjustmentPlan();
  if (["production_customer_demand", "production_processing", "production_inventory"].includes(table)) renderEditableTable("production_adjustment");
  if (["foreign", "demands"].includes(table)) renderEditableTable("resources");
  if (["cashflow", "forecast", "production_customer_demand"].includes(table)) {
    renderAdjustmentDemandSummary();
    renderAdjustmentInsight();
  }
  if (table === "production_customer_demand") refreshProductionDependentViews();
  renderDashboard();
  renderAdjustmentValidation();
  setStatus(`已导入 ${state[table].length} 行`);
}

function rowsFromRenderedTable(containerId) {
  const table = document.querySelector(`#${containerId} table`);
  if (!table) return [];
  const headers = Array.from(table.querySelectorAll("thead th")).map((th) => th.textContent.trim()).filter(Boolean);
  return Array.from(table.querySelectorAll("tbody tr")).map((tr) => {
    const cells = Array.from(tr.querySelectorAll("td"));
    const row = {};
    headers.forEach((header, index) => {
      row[header] = cells[index]?.textContent.trim() ?? "";
    });
    return row;
  }).filter((row) => Object.values(row).some((value) => value !== ""));
}

async function exportExcel(rows, headers, filename, sheetName) {
  if (headers === PLAN_HEADERS && rows.some(row => row.special_rate != null)) headers = [...headers, "类别"];
  if (!rows || !rows.length) {
    alert("\u6ca1\u6709\u53ef\u5bfc\u51fa\u7684\u6570\u636e\uff0c\u8bf7\u5148\u751f\u6210\u65b9\u6848\u3002");
    return;
  }
  const exportRows = rows.map((row) => Object.fromEntries(Object.entries(row).map(([field, value]) => [field, field.includes("折扣") && value === "—" ? "" : value])));
  const response = await fetch("/api/export-excel", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ rows: exportRows, headers, filename, sheetName })
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    alert(data.error || "\u5bfc\u51fa\u5931\u8d25");
    return;
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function productionAdjustmentExportRows() {
  recalcProductionDemandPlan();
  const key = "production_adjustment";
  const columns = schemas[key].columns;
  const rows = state[key] || [];
  const exported = rows.map((row, index) => Object.fromEntries(columns.map(([field, label]) => {
    if (isMergedProductionField(key, field) && !isProductionGroupStart(rows, index)) return [label, ""];
    if (field === "agreement_discount" && toNumber(row.production_demand_gap) >= 0) return [label, ""];
    const value = row[field];
    if (value === "" || value === null || value === undefined) return [label, ""];
    return [label, ["period", "grade"].includes(field) ? String(value) : (Number.isFinite(Number(value)) ? Number(value) : String(value))];
  })));
  const total = Object.fromEntries(columns.map(([field, label], index) => {
    if (index === 0) return [label, "\u5408\u8ba1"];
    if (["period", "spec", "grade", "length"].includes(field)) return [label, ""];
    const value = productionSummaryValue(key, field);
    return [label, value === null ? "" : value];
  }));
  return [...exported, total];
}

function updateField(target, eventType = "input") {
  if (!target.matches("input[data-table], select[data-table]") || target.readOnly) return;
  const table = target.dataset.table;
  const row = Number(target.dataset.row);
  const field = target.dataset.field;
  const nextValue = table === "production_adjustment" && field === "factory_detail"
    ? Math.round(toNumber(target.value))
    : target.value;
  state[table][row][field] = nextValue;
  if (table === "specials") {
    updateSpecialResources();
    renderDashboard();
  }
  if (table === "production_processing" && !["period", "spec", "grade", "length"].includes(field)) processingPlanEntered = true;
  markConditionConfigDirty(table);
  if (table === "production_adjustment" && field === "factory_detail") {
    lengthAllocationOverrides.set(productionRowKey(state[table][row]), nextValue);
    if (eventType === "change") target.value = String(nextValue);
  }
  if (isProductionPlanTable(table)) {
    updateProductionReadonlyCells(table);
    if (["production_customer_demand", "production_processing", "production_inventory"].includes(table)) updateProductionReadonlyCells("production_adjustment");
    if (table === "production_customer_demand") refreshProductionDependentViews();
    if (table === "production_adjustment" && field === "factory_detail") {
      // Keep the original split weights while the user clears and retypes a quantity.
      syncAdjustmentPlanFromFactoryDetail(pendingFactoryEdit?.before.plan);
      renderAdjustmentPlan();
    } else if (table === "production_adjustment") {
      renderAdjustmentInsight();
    } else if (["production_processing", "production_inventory"].includes(table)) {
      renderAdjustmentInsight();
    }
  }
  if (table === "resources") {
    recalcResources();
    updateResourceReadonlyCells(row);
    renderDashboard();
  renderAdjustmentValidation();
  }
  if (table === "foreign") {
    updateTableSummaryFooter("foreign");
    updateAllResourceReadonlyCells();
    renderDashboard();
  renderAdjustmentValidation();
  }
  if (table === "demands") {
    updateTableSummaryFooter("demands");
    updateAllResourceReadonlyCells();
    renderDashboard();
  renderAdjustmentValidation();
  }
  if (["cashflow", "forecast"].includes(table)) {
    renderAdjustmentDemandSummary();
    renderAdjustmentInsight();
    renderDashboard();
  renderAdjustmentValidation();
  }
  renderConditionEntryStatus();
}

document.addEventListener("focusin", (event) => {
  const target = event.target;
  if (target.matches('input[data-table="production_adjustment"][data-field="factory_detail"]')) {
    pendingFactoryEdit = { element: target, before: factoryEditSnapshot() };
  }
});
document.addEventListener("input", (event) => updateField(event.target, "input"));
document.addEventListener("change", (event) => updateField(event.target, "change"));
document.addEventListener("change", (event) => commitFactoryEdit(event.target));
document.addEventListener("focusout", (event) => {
  const target = event.target;
  if (!target.matches('input[data-table="production_adjustment"][data-field="factory_detail"]')) return;
  const row = Number(target.dataset.row);
  target.value = String(Math.round(toNumber(state.production_adjustment[row]?.factory_detail)));
  commitFactoryEdit(target);
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!target.matches("select[data-adjust-row]")) return;
  const row = Number(target.dataset.adjustRow);
  const field = target.dataset.adjustField;
  adjustmentPlan[row][field] = target.value;
  selectedAdjustmentKey = adjustmentKey(adjustmentPlan[row]);
  updateProductionReadonlyCells("production_adjustment");
  renderAdjustmentDemandSummary();
  renderAdjustmentSpecRatios();
  renderAdjustmentInsight();
  renderDashboard();
  renderAdjustmentValidation();
});

document.addEventListener("focusin", (event) => {
  const target = event.target;
  if (!target.matches("input[data-adjust-row], select[data-adjust-row]")) return;
  const row = Number(target.dataset.adjustRow);
  selectedAdjustmentKey = adjustmentKey(adjustmentPlan[row]);
  renderAdjustmentInsight();
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!target.matches("select[data-adjust-row]")) return;
  const row = Number(target.dataset.adjustRow);
  const field = target.dataset.adjustField;
  adjustmentPlan[row][field] = target.value;
  updateProductionReadonlyCells("production_adjustment");
  renderAdjustmentPlan();
  renderDashboard();
  renderAdjustmentValidation();
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!target.matches("input[data-adjust-tons-row]")) return;
  rebalanceAdjustmentGroup(Number(target.dataset.adjustTonsRow), target.value);
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!target.matches("input[data-length-allocation]")) return;
  const value = toNumber(target.value);
  lengthAllocationOverrides.set(target.dataset.lengthAllocation, value);
  target.value = formatTons(value);
  recalcProductionDemandPlan();
  updateProductionReadonlyCells("production_adjustment");
  renderAdjustmentDemandSummary();
  renderAdjustmentInsight();
  renderDashboard();
  renderAdjustmentValidation();
});

document.addEventListener("click", (event) => {
  const target = event.target;
  const splitButton = target.closest("button[data-split-adjust-row]");
  if (splitButton) {
    splitAdjustmentRow(Number(splitButton.dataset.splitAdjustRow));
    return;
  }
  const removeSplitButton = target.closest("button[data-remove-adjust-row]");
  if (removeSplitButton) {
    removeAdjustmentSplitRow(Number(removeSplitButton.dataset.removeAdjustRow));
    return;
  }
  const tabButton = target.closest(".tabs button[data-tab]");
  if (tabButton) {
    document.querySelectorAll(".tabs button[data-tab]").forEach((button) => button.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
    tabButton.classList.add("active");
    document.getElementById(tabButton.dataset.tab).classList.add("active");
    renderDashboard();
  renderAdjustmentValidation();
    if (tabButton.dataset.tab === "adjustedPlan") renderAdjustmentInsight();
  }
  if (target.dataset.add) {
    const key = target.dataset.add;
    if (key === "specials") target.closest(".panel").classList.remove("collapsed");
    const factoryBefore = key === "production_adjustment" ? factoryEditSnapshot() : null;
    state[key].push({ ...schemas[key].blank });
    markConditionConfigDirty(key);
    if (isProductionPlanTable(key)) recalcProductionDemandPlan();
    if (factoryBefore) syncAdjustmentPlanFromFactoryDetail();
    if (factoryBefore) renderFactoryTablePreservingScroll(); else renderEditableTable(key);
    if (factoryBefore) {
      renderAdjustmentPlan();
      recordFactoryUndo(factoryBefore);
    }
    if (["production_customer_demand", "production_processing", "production_inventory"].includes(key)) renderEditableTable("production_adjustment");
    if (key === "production_customer_demand") refreshProductionDependentViews();
  }
  if (target.dataset.clear) {
    const key = target.dataset.clear;
    const factoryBefore = key === "production_adjustment" ? factoryEditSnapshot() : null;
    if (factoryBefore) lengthAllocationOverrides.clear();
    state[key] = isProductionPlanTable(key) ? createProductionTemplateRows(key) : key === "grade_ratios" ? defaultGradeRatios.map((row) => ({ ...row })) : key === "resources" ? [{ ...schemas[key].blank }] : key === "calendar" ? defaultCalendarRows() : [];
    if (key === "production_processing") processingPlanEntered = false;
    markConditionConfigDirty(key);
    if (key === "resources") recalcResources();
    if (["foreign", "demands"].includes(key)) renderEditableTable("resources");
    if (key === "grade_ratios") syncGradeRatios();
    if (isProductionPlanTable(key)) recalcProductionDemandPlan();
    if (factoryBefore) syncAdjustmentPlanFromFactoryDetail();
    if (factoryBefore) renderFactoryTablePreservingScroll(); else renderEditableTable(key);
    if (factoryBefore) {
      renderAdjustmentPlan();
      recordFactoryUndo(factoryBefore);
    }
    if (["production_customer_demand", "production_processing", "production_inventory"].includes(key)) renderEditableTable("production_adjustment");
    if (key === "production_customer_demand") refreshProductionDependentViews();
    renderDashboard();
  renderAdjustmentValidation();
    setStatus("\u5df2\u6e05\u9664\u5f53\u524d\u6a21\u5757");
  }
  if (target.dataset.remove) {
    const key = target.dataset.remove;
    const factoryBefore = key === "production_adjustment" ? factoryEditSnapshot() : null;
    state[key].splice(Number(target.dataset.row), 1);
    markConditionConfigDirty(key);
    if (isProductionPlanTable(key)) recalcProductionDemandPlan();
    if (factoryBefore) syncAdjustmentPlanFromFactoryDetail();
    if (factoryBefore) renderFactoryTablePreservingScroll(); else renderEditableTable(key);
    if (factoryBefore) {
      renderAdjustmentPlan();
      recordFactoryUndo(factoryBefore);
    }
    if (["production_customer_demand", "production_processing", "production_inventory"].includes(key)) renderEditableTable("production_adjustment");
    if (["foreign", "demands"].includes(key)) renderEditableTable("resources");
    if (key === "production_customer_demand") refreshProductionDependentViews();
    renderDashboard();
  renderAdjustmentValidation();
  }
  const adjustmentRow = target.closest("tr[data-adjust-key]");
  if (adjustmentRow && !target.matches("input, select, button")) {
    selectedAdjustmentKey = adjustmentRow.dataset.adjustKey || "";
    renderAdjustmentPlan();
  }
  if (target.dataset.togglePanel !== undefined) {
    target.closest(".panel").classList.toggle("collapsed");
  }
  if (target.dataset.toggleConditionGroup !== undefined) {
    target.closest(".condition-group").classList.toggle("collapsed");
  }
  if (target.dataset.import) {
    pendingImportTable = target.dataset.import;
    const input = document.getElementById("excelImport");
    input.value = "";
    input.click();
  }
});

document.getElementById("excelImport").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (file && pendingImportTable) importExcel(pendingImportTable, file);
});

document.getElementById("loadDefaults").addEventListener("click", loadDefaults);
document.getElementById("specialTemplate").addEventListener("click", () =>
  exportExcel([{}], SPECIAL_HEADERS, "特殊规格保供需求.xlsx", "特殊规格保供需求"));
document.getElementById("exportSpecial").addEventListener("click", () => {
  const rows = lockedSpecialRows();
  if (rows.length) exportExcel(rows, Object.keys(rows[0]), "特殊规格保供明细.xlsx", "特殊规格保供明细");
});
document.getElementById("solve").addEventListener("click", solve);
const dashboard = document.getElementById("dashboard");
dashboard.addEventListener("input", updateForecastPercent);
dashboard.addEventListener("focusout", updateForecastPercent);
document.getElementById("saveBaseConfig").addEventListener("click", () => saveConditionConfig("base"));
document.getElementById("saveRuleConfig").addEventListener("click", () => saveConditionConfig("rules"));
document.getElementById("toggleSidebar").addEventListener("click", () => {
  const collapsed = !document.body.classList.contains("sidebar-collapsed");
  applySidebarState(collapsed);
  try {
    window.localStorage.setItem("schedule_optimizer_sidebar_collapsed", collapsed ? "1" : "0");
  } catch (error) {
  }
});
document.getElementById("toggleDashboard").addEventListener("click", () => {
  const shell = document.getElementById("dashboardShell");
  const button = document.getElementById("toggleDashboard");
  const collapsed = shell.classList.toggle("collapsed");
  button.setAttribute("aria-expanded", String(!collapsed));
  button.querySelector(".toggle-text").textContent = collapsed ? "\u5c55\u5f00\u603b\u6570" : "\u6536\u8d77\u603b\u6570";
  syncStickyOffsets();
});
document.getElementById("exportPlan").addEventListener("click", () => exportExcel(lastResult.plan || [], PLAN_HEADERS, "内贸排产初始方案.xlsx", "内贸排产初始方案"));
document.getElementById("exportAdjustment").addEventListener("click", () => exportExcel(adjustmentPlan || [], PLAN_HEADERS, "\u5185\u8d38\u6392\u4ea7\u8c03\u6574\u65b9\u6848.xlsx", "\u5185\u8d38\u6392\u4ea7\u8c03\u6574\u65b9\u6848"));
document.getElementById("undoFactoryDetail").addEventListener("click", undoFactoryEdit);
document.getElementById("exportProductionAdjustment").addEventListener("click", () => {
  const headers = schemas.production_adjustment.columns.map(([, label]) => label);
  exportExcel(productionAdjustmentExportRows(), headers, "\u4ea7\u9700\u5e73\u8861\u5de5\u4f5c\u53f0.xlsx", "\u4ea7\u9700\u5e73\u8861\u5de5\u4f5c\u53f0");
});
document.getElementById("redistributeFactoryDetail").addEventListener("click", () => {
  const factoryBefore = factoryEditSnapshot();
  lengthAllocationOverrides.clear();
  recalcProductionDemandPlan();
  syncAdjustmentPlanFromFactoryDetail();
  renderFactoryTablePreservingScroll();
  renderAdjustmentPlan();
  recordFactoryUndo(factoryBefore);
  setStatus("已按客户需求长度比例重新分配厂部轧制明细");
});
window.addEventListener("resize", syncStickyOffsets);

document.getElementById("exportCashflow").addEventListener("click", () => exportExcel(lastResult.cashflow_summary || [], CASHFLOW_HEADERS, "现金流汇总.xlsx", "现金流汇总"));

restoreSidebarState();
renderAllInputs();
loadDefaults();





















































