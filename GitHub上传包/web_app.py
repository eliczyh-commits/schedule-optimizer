from __future__ import annotations

import json
import math
import os
import sys
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from urllib.parse import parse_qs, quote, urlparse

BASE_DIR = Path(__file__).resolve().parent
SEARCH_DIRS = [BASE_DIR, Path.cwd()]
for local_libs in [candidate / "libs" for candidate in SEARCH_DIRS]:
    if local_libs.exists():
        sys.path.insert(0, str(local_libs))

try:
    from openpyxl import Workbook, load_workbook
except ImportError:  # pragma: no cover
    load_workbook = None

import schedule_model as model

STATIC_DIR = BASE_DIR / "web"
DEBUG_PAYLOAD_PATH = BASE_DIR / "tmp_last_solve_payload.json"
DEBUG_RESULT_PATH = BASE_DIR / "tmp_last_solve_result.json"
DEBUG_ERROR_PATH = BASE_DIR / "tmp_last_solve_error.json"

EMPTY_DEFAULTS = {
    "resources": [{"period": "", "total": "", "foreign": "", "domestic": "", "hrb500e": "", "six_hundred": "", "four_hundred": ""}],
    "calendar": [{"period": "上旬", "line": "棒三", "days": ""}, {"period": "上旬", "line": "棒五A线", "days": ""}, {"period": "上旬", "line": "棒五B线", "days": ""}],
    "foreign": [],
    "efficiency": [],
    "cashflow": [],
    "demands": [],
    "specials": [],
    "ratios": [],
    "grade_ratios": [{"grade": "HRB400E", "lower": 60, "upper": 100}, {"grade": "HRB400", "lower": 30, "upper": 40}],
    "forecast": [],
    "production_customer_demand": [],
    "production_processing": [],
    "production_inventory": [],
    "production_adjustment": [],
    "message": "已打开空模板，请直接在网页中输入数据。",
}


def clean_rows(rows):
    return [
        {key: value for key, value in row.items() if value not in ("", None)}
        for row in rows
        if any(value not in ("", None) for value in row.values())
    ]


def to_float(value, default=0.0):
    if value in ("", None):
        return default
    return float(value)


def to_int(value, default=0):
    if value in ("", None):
        return default
    return int(round(float(value)))


def read_defaults() -> dict:
    return json.loads(json.dumps(EMPTY_DEFAULTS, ensure_ascii=False))


def parse_multipart_file(body: bytes, content_type: str) -> bytes:
    marker = "boundary="
    if marker not in content_type:
        raise model.ModelInputError("导入失败：没有找到上传文件边界。")
    boundary = content_type.split(marker, 1)[1].split(";", 1)[0].strip().strip('"')
    delimiter = ("--" + boundary).encode("utf-8")
    for part in body.split(delimiter):
        if b"filename=" not in part:
            continue
        header_end = part.find(b"\r\n\r\n")
        if header_end < 0:
            continue
        content = part[header_end + 4 :]
        if content.endswith(b"\r\n"):
            content = content[:-2]
        if content.endswith(b"--"):
            content = content[:-2]
        if not content:
            raise model.ModelInputError("导入失败：上传文件为空。")
        return content
    raise model.ModelInputError("导入失败：没有读取到 Excel 文件。")


def row_value(row: dict, names: list[str]):
    for name in names:
        value = row.get(name)
        if value not in ("", None):
            return value
    return ""



def sheet_has_headers(ws, required_headers: list[str]) -> bool:
    rows = list(ws.iter_rows(values_only=True))
    for row in rows[:30]:
        names = [model.norm_text(value) for value in row]
        if all(header in names for header in required_headers):
            return True
    return False


def workbook_has_headers(wb, preferred_sheets: list[str], required_headers: list[str]) -> bool:
    candidates = []
    for name in preferred_sheets:
        if name in wb.sheetnames:
            candidates.append(wb[name])
    candidates.extend(ws for ws in wb.worksheets if ws not in candidates)
    return any(sheet_has_headers(ws, required_headers) for ws in candidates)


def find_rows_in_workbook(wb, preferred_sheets: list[str], required_headers: list[str]) -> list[dict]:
    candidates = []
    for name in preferred_sheets:
        if name in wb.sheetnames:
            candidates.append(wb[name])
    candidates.extend(ws for ws in wb.worksheets if ws not in candidates)
    for ws in candidates:
        rows = model.sheet_rows(ws, required_headers)
        if rows:
            return rows
    return []


def zh(text: str) -> str:
    try:
        return text.encode("ascii").decode("unicode_escape")
    except UnicodeEncodeError:
        return text


def cell_value(ws, row: int, col: int):
    value = ws.cell(row=row, column=col).value
    if value is None:
        return ""
    if isinstance(value, str):
        return value.strip()
    return value


def nonzero_or_text(value):
    if value in ("", None):
        return ""
    try:
        number = float(value)
        if abs(number) < 1e-9:
            return ""
    except (TypeError, ValueError):
        pass
    return value


def round_half_up_integer(value):
    if value in ("", None):
        return ""
    try:
        return int(Decimal(str(value)).quantize(Decimal("1"), rounding=ROUND_HALF_UP))
    except (InvalidOperation, ValueError, TypeError):
        return value


CUSTOMER_DEMAND_QUANTITY_FIELDS = {
    "prior_shortage",
    "suxichang",
    "shanghai",
    "nanjing",
    "yangzhou",
    "nantong",
    "yangzhou_actual",
    "yangzhou_forecast",
    "nantong_actual",
    "nantong_forecast",
    "hangzhou_actual",
    "hangzhou_forecast",
    "ningbo_actual",
    "ningbo_forecast",
    "direct_actual",
    "direct_forecast",
}


def normalized_length_mm(value):
    if value in ("", None):
        return None
    try:
        number = float(str(value).strip())
    except (TypeError, ValueError):
        return None
    return number * 1000 if 0 < number < 100 else number


def is_unavailable_production_combination(grade, spec, length) -> bool:
    try:
        normalized_spec = float(str(spec).strip())
    except (TypeError, ValueError):
        return False
    return (
        model.norm_text(grade) in {"HRB400", "HRB400E"}
        and normalized_spec == 10
        and normalized_length_mm(length) == 12000
    )



def import_production_fixed_rows(wb, table: str) -> list[dict]:
    ws = wb.worksheets[0]
    result = []
    last_period = zh("\u4e0a\u65ec")
    last_spec = ""
    for row_index in range(3, ws.max_row + 1):
        period = model.norm_text(cell_value(ws, row_index, 1)) or last_period
        spec = cell_value(ws, row_index, 2) or last_spec
        grade = model.norm_text(cell_value(ws, row_index, 3))
        length = cell_value(ws, row_index, 4)
        if period:
            last_period = period
        if spec not in ("", None):
            last_spec = spec
        if all(cell_value(ws, row_index, col) in ("", None) for col in range(1, ws.max_column + 1)):
            continue
        if is_unavailable_production_combination(grade, spec, length):
            continue
        base = {"period": period or zh("\u4e0a\u65ec"), "spec": spec, "grade": grade, "length": length}
        if table == "production_customer_demand":
            base.update({
                "prior_shortage": cell_value(ws, row_index, 6),
                "suxichang": cell_value(ws, row_index, 7),
                "shanghai": cell_value(ws, row_index, 8),
                "nanjing": cell_value(ws, row_index, 9),
                "yangzhou": cell_value(ws, row_index, 10),
                "nantong": cell_value(ws, row_index, 11),
                "yangzhou_actual": cell_value(ws, row_index, 12),
                "yangzhou_forecast": cell_value(ws, row_index, 13),
                "nantong_actual": cell_value(ws, row_index, 14),
                "nantong_forecast": cell_value(ws, row_index, 15),
                "hangzhou_actual": cell_value(ws, row_index, 16),
                "hangzhou_forecast": cell_value(ws, row_index, 17),
                "ningbo_actual": cell_value(ws, row_index, 18),
                "ningbo_forecast": cell_value(ws, row_index, 19),
                "direct_actual": cell_value(ws, row_index, 20),
                "direct_forecast": cell_value(ws, row_index, 21),
            })
        elif table == "production_processing":
            base.update({
                "hangzhou": cell_value(ws, row_index, 7),
                "suzhou": cell_value(ws, row_index, 8),
                "dongtai": cell_value(ws, row_index, 9),
                "jingu": cell_value(ws, row_index, 10),
                "nanjing": cell_value(ws, row_index, 11),
                "shanghai": cell_value(ws, row_index, 12),
                "yangzhou": cell_value(ws, row_index, 13),
                "factory": cell_value(ws, row_index, 14),
            })
        elif table == "production_adjustment":
            base.update({
                "factory_detail": cell_value(ws, row_index, 6),
                "processing_storage": cell_value(ws, row_index, 7),
                "stock": cell_value(ws, row_index, 8),
                "customer_demand_total": cell_value(ws, row_index, 9),
                "prior_shortage_total": cell_value(ws, row_index, 10),
                "agreement_total": cell_value(ws, row_index, 11),
                "actual_demand_total": cell_value(ws, row_index, 12),
                "production_demand_gap": cell_value(ws, row_index, 13),
                "agreement_discounted": cell_value(ws, row_index, 14),
                "agreement_discount": cell_value(ws, row_index, 15),
            })
        if table == "production_customer_demand":
            for field in CUSTOMER_DEMAND_QUANTITY_FIELDS:
                base[field] = round_half_up_integer(base.get(field))
        cleaned = {key: nonzero_or_text(value) for key, value in base.items()}
        if cleaned.get("grade") or cleaned.get("spec") not in ("", None) or cleaned.get("length") not in ("", None):
            result.append(cleaned)
    return result

def import_inventory_rows(wb) -> list[dict]:
    ws = wb.worksheets[0]
    result = []
    last_spec = ""
    for row_index in range(2, ws.max_row + 1):
        spec = cell_value(ws, row_index, 1) or last_spec
        grade = model.norm_text(cell_value(ws, row_index, 2))
        length = cell_value(ws, row_index, 3)
        stock = cell_value(ws, row_index, 4)
        if spec not in ("", None):
            last_spec = spec
        if all(cell_value(ws, row_index, col) in ("", None) for col in range(1, min(ws.max_column, 4) + 1)):
            continue
        if not grade and spec in ("", None) and length in ("", None):
            continue
        if is_unavailable_production_combination(grade, spec, length):
            continue
        result.append({
            "spec": spec,
            "grade": grade,
            "length": length,
            "stock": stock,
        })
    return result

def import_actual_output(wb) -> list[dict]:
    fields = ("旬度", "牌号", "规格", "产出量")
    for ws in wb.worksheets:
        rows = enumerate(ws.iter_rows(values_only=True), 1)
        for number, values in rows:
            if number > 30:
                break
            names = [model.norm_text(v) for v in values]
            if not all(field in names for field in fields):
                continue
            columns = [names.index(field) for field in fields]
            result = []
            for index, values in rows:
                period, grade, spec, tons = [model.norm_text(values[i]) for i in columns]
                if not any((period, grade, spec, tons)):
                    continue
                if any(v in ("小计", "合计", "总计") for v in (period, grade, spec)):
                    continue
                pos = f"{ws.title} 第{index}行"
                if period not in ("上旬", "中旬", "下旬"):
                    raise model.ModelInputError(f"{pos}：旬度必须为上旬、中旬或下旬。")
                grade = model.norm_grade(grade)
                if not grade or not grade[0].isalnum():
                    raise model.ModelInputError(f"{pos}：请检查牌号。")
                size = model.as_float(spec.lstrip("Φφ"), f"{pos} 规格")
                if not size.is_integer() or size <= 0:
                    raise model.ModelInputError(f"{pos}：规格必须为正整数。")
                amount = model.as_float(tons, f"{pos} 产出量")
                if not math.isfinite(amount) or amount < 0:
                    raise model.ModelInputError(f"{pos}：产出量必须为非负数。")
                result.append({"period": period, "grade": grade, "spec": int(size), "tons": amount})
            if not result:
                raise model.ModelInputError("实际产量表没有明细，未替换已有数据。")
            return result
    raise model.ModelInputError("实际产量表需包含四列：旬度、牌号、规格、产出量。")


def special_orders(rows):
    rates = {}
    amounts = {}
    for index, row in enumerate(rows, 1):
        if not any(model.norm_text(v) for v in row.values()):
            continue
        label = f"特殊规格保供第{index}条"
        period = model.norm_text(row.get("period"))
        grade = model.norm_grade(row.get("grade"))
        if period not in ("上旬", "中旬", "下旬") or grade not in model.FOUR_HUNDRED_GRADES:
            raise model.ModelInputError(f"{label}：请检查旬度和牌号，仅限 HRB400、HRB400E")
        spec = model.as_float(model.norm_text(row.get("spec")).lstrip("Φφ"), label + "规格")
        length = normalized_length_mm(row.get("length"))
        tons = model.as_float(row.get("tons"), label + "吨位")
        if not spec.is_integer() or spec <= 0 or not length or not length.is_integer() or length <= 0:
            raise model.ModelInputError(f"{label}：请输入正整数规格和有效长度（毫米）")
        if spec in (10, 12, 14, 16, 18, 20, 22, 25, 28, 32):
            raise model.ModelInputError(f"{label}：{int(spec)} 为常规规格，请勿重复录入")
        if not math.isfinite(tons) or tons <= 0 or round(tons, 6) != tons:
            raise model.ModelInputError(f"{label}：吨位必须大于零且最多六位小数")
        key = period, grade, int(spec)
        if model.norm_text(row.get("cashflow")):
            rate = model.as_float(row["cashflow"], label + "现金流")
            if not math.isfinite(rate) or (key in rates and rates[key] != rate):
                raise model.ModelInputError(f"{period} {grade} 规格{int(spec)}：不同长度的吨均现金流必须一致")
            rates[key] = rate
        detail = key, int(length)
        amounts[detail] = amounts.get(detail, 0) + tons
    result = []
    for (key, length), tons in amounts.items():
        period, grade, spec = key
        if key not in rates:
            raise model.ModelInputError(f"{period} {grade} 规格{spec}：请在特殊规格保供表中填写吨均现金流")
        result.append(dict(period=period, grade=grade, spec=spec, length=length,
                           tons=round(tons, 6), cashflow=rates[key]))
    return result


def import_excel_rows(table: str, file_bytes: bytes) -> list[dict]:
    if load_workbook is None:
        raise model.ModelInputError(zh("\u5bfc\u5165\u5931\u8d25\uff1a\u672a\u5b89\u88c5 openpyxl \u4f9d\u8d56\u3002"))
    wb = load_workbook(BytesIO(file_bytes), data_only=True)
    if table == "actual_output":
        return import_actual_output(wb)
    if table == "specials":
        fields = dict(period="旬度", grade="牌号", spec="规格", length="长度", tons="吨位", cashflow="现金流")
        rows = find_rows_in_workbook(wb, ["特殊规格保供需求"], list(fields.values()))
        result = special_orders([{k: row.get(v) for k, v in fields.items()} for row in rows
                                 if model.norm_text(row.get("旬度")) not in ("合计", "总计", "小计")])
        if not result:
            raise model.ModelInputError("未找到特殊规格保供明细，表头应为：旬度、牌号、规格、长度、吨位、现金流")
        return result

    h_period = zh("\u65ec\u5ea6")
    h_line = zh("\u4ea7\u7ebf")
    h_line2 = zh("\u751f\u4ea7\u6761\u7ebf")
    h_grade = zh("\u724c\u53f7")
    h_spec = zh("\u89c4\u683c")
    h_length = zh("\u957f\u5ea6")
    h_tons = zh("\u5428\u4f4d")
    h_demand_tons = zh("\u9700\u6c42\u5428\u4f4d")
    h_daily = zh("\u65e5\u4ea7\u91cf")
    h_daily2 = zh("\u65e5\u5747\u4ea7\u91cf")
    h_cashflow = zh("\u73b0\u91d1\u6d41")
    h_lower = zh("\u6bd4\u4f8b\u4e0b\u9650")
    h_upper = zh("\u6bd4\u4f8b\u4e0a\u9650")
    h_forecast_tons = zh("\u5ba2\u6237\u9884\u62a5\u5428\u4f4d")
    h_forecast2 = zh("\u9884\u62a5\u5428\u4f4d")
    h_total_resource = zh("\u603b\u8d44\u6e90\u91cf")
    h_total = zh("\u603b\u8d44\u6e90")
    h_foreign_resource = zh("\u5916\u8d38\u8d44\u6e90\u91cf")
    h_domestic_resource = zh("\u5185\u8d38\u8d44\u6e90\u91cf")
    h_hrb500e_supply = zh("HRB500E\u4fdd\u4f9b\u91cf")
    h_six_supply = zh("600\u5146\u5e15\u4fdd\u4f9b\u91cf")
    h_four_resource = zh("HRB400/HRB400E\u8d44\u6e90\u91cf")
    h_days = zh("\u751f\u4ea7\u5929\u6570")
    h_days2 = zh("\u5929\u6570")
    h_stock = zh("\u5e93\u5b58")

    valid_empty = False

    if table == "resources":
        rows = find_rows_in_workbook(wb, [zh("\u65ec\u5ea6\u8d44\u6e90\u8bf4\u660e")], [h_period])
        result = []
        for row in rows:
            period = model.norm_text(row_value(row, [h_period]))
            total = row_value(row, [h_total_resource, h_total])
            if total in ("", None):
                continue
            result.append({
                "period": period,
                "total": total,
                "foreign": row_value(row, [h_foreign_resource]),
                "domestic": row_value(row, [h_domestic_resource]),
                "hrb500e": row_value(row, [h_hrb500e_supply]),
                "six_hundred": row_value(row, [h_six_supply]),
                "four_hundred": row_value(row, [h_four_resource]),
            })
    elif table == "calendar":
        rows = find_rows_in_workbook(wb, [zh("\u751f\u4ea7\u65e5\u5386")], [h_line, h_days])
        if not rows:
            rows = find_rows_in_workbook(wb, [zh("\u751f\u4ea7\u65e5\u5386")], [h_line, h_days2])
        result = []
        last_period = zh("\u4e0a\u65ec")
        for row in rows:
            period = model.norm_text(row_value(row, [h_period])) or last_period
            if period:
                last_period = period
            line = model.norm_text(row_value(row, [h_line, h_line2]))
            days = row_value(row, [h_days, h_days2])
            if not line or days in ("", None):
                continue
            result.append({"period": period or zh("\u4e0a\u65ec"), "line": line, "days": days})
    elif table == "production_inventory":
        result = import_inventory_rows(wb)
    elif table in {"production_customer_demand", "production_processing", "production_adjustment"}:
        result = import_production_fixed_rows(wb, table)
    elif table == "foreign":
        required = [h_period, h_line, h_grade, h_spec, h_tons]
        rows = find_rows_in_workbook(wb, [zh("\u5916\u8d38\u6392\u4ea7\u660e\u7ec6")], required)
        valid_empty = workbook_has_headers(wb, [zh("\u5916\u8d38\u6392\u4ea7\u660e\u7ec6")], required)
        result = [
            {
                "period": model.norm_text(row_value(row, [h_period])),
                "line": model.norm_text(row_value(row, [h_line, h_line2])),
                "grade": model.norm_text(row_value(row, [h_grade])),
                "spec": row_value(row, [h_spec]),
                "tons": row_value(row, [h_tons, h_demand_tons]),
            }
            for row in rows
        ]
    elif table == "efficiency":
        rows = find_rows_in_workbook(wb, [zh("\u4ea7\u54c1\u751f\u4ea7\u6548\u7387\u8868")], [h_line, h_grade, h_spec, h_daily])
        result = [
            {
                "line": model.norm_text(row_value(row, [h_line, h_line2])),
                "grade": model.norm_text(row_value(row, [h_grade])),
                "spec": row_value(row, [h_spec]),
                "daily": row_value(row, [h_daily, h_daily2]),
            }
            for row in rows
        ]
    elif table == "cashflow":
        rows = find_rows_in_workbook(wb, [zh("\u73b0\u91d1\u6d41\u91cf\u8868")], [h_grade, h_spec, h_cashflow])
        result = [
            {
                "grade": model.norm_text(row_value(row, [h_grade])),
                "spec": row_value(row, [h_spec]),
                "cashflow": row_value(row, [h_cashflow]),
            }
            for row in rows
        ]
    elif table == "demands":
        rows = find_rows_in_workbook(wb, [zh("\u4fdd\u4f9b\u91cf"), "HRB500E" + zh("\u53ca600\u5146\u5e15\u9700\u6c42\u8868")], [h_grade, h_spec])
        result = []
        last_period = zh("\u4e0a\u65ec")
        last_grade = ""
        for row in rows:
            period = model.norm_text(row_value(row, [h_period])) or last_period
            grade = model.norm_text(row_value(row, [h_grade])) or last_grade
            if period:
                last_period = period
            if grade:
                last_grade = grade
            tons = row_value(row, [h_demand_tons, h_tons])
            if tons in ("", None):
                continue
            try:
                if float(tons) == 0:
                    continue
            except (TypeError, ValueError):
                pass
            result.append({"period": period, "grade": grade, "spec": row_value(row, [h_spec]), "tons": tons})
    elif table == "ratios":
        rows = find_rows_in_workbook(wb, [zh("\u89c4\u683c\u6bd4\u4f8b\u7ea6\u675f"), "400" + zh("\u5146\u5e15\u89c4\u683c\u6bd4\u4f8b\u7ea6\u675f")], [h_spec, h_lower, h_upper])
        result = []
        for row in rows:
            spec = row_value(row, [h_spec])
            lower = row_value(row, [h_lower])
            upper = row_value(row, [h_upper])
            if spec in ("", None) or lower in ("", None) or upper in ("", None):
                continue
            try:
                if abs(float(spec) - round(float(spec))) > 1e-9:
                    continue
            except (TypeError, ValueError):
                continue
            result.append({"spec": spec, "lower": lower, "upper": upper})
    elif table == "forecast":
        rows = find_rows_in_workbook(wb, ["400" + zh("\u5146\u5e15\u5ba2\u6237\u9700\u6c42\u9884\u62a5")], [h_grade, h_spec])
        result = []
        for row in rows:
            tons = row_value(row, [h_forecast_tons, h_forecast2, h_demand_tons, h_tons])
            if tons in ("", None):
                continue
            spec = row_value(row, [h_spec])
            length = row_value(row, [h_length])
            if (length in ("", None)) and isinstance(spec, str) and "*" in spec:
                left, right = spec.split("*", 1)
                spec = left.strip()
                length = right.strip()
            result.append({
                "period": model.norm_text(row_value(row, [h_period])) or zh("\u4e0a\u65ec"),
                "grade": model.norm_text(row_value(row, [h_grade])),
                "spec": spec,
                "length": model.norm_text(length),
                "tons": tons,
            })
    else:
        raise model.ModelInputError(zh("\u5bfc\u5165\u5931\u8d25\uff1a\u672a\u77e5\u7684\u8868\u683c\u7c7b\u578b\u3002"))

    result = [row for row in result if any(value not in ("", None) for value in row.values())]
    if not result and not valid_empty:
        raise model.ModelInputError(zh("\u5bfc\u5165\u5931\u8d25\uff1a\u6ca1\u6709\u8bc6\u522b\u5230\u6709\u6548\u6570\u636e\uff0c\u8bf7\u68c0\u67e5\u5de5\u4f5c\u8868\u540d\u79f0\u548c\u8868\u5934\u3002"))
    return result



def normalize_plan_rows(rows: list[dict]) -> list[dict]:
    k_period = zh("\u65ec\u5ea6")
    k_grade = zh("\u724c\u53f7")
    k_spec = zh("\u89c4\u683c")
    k_tons = zh("\u5428\u4f4d")
    k_line = zh("\u751f\u4ea7\u6761\u7ebf")
    normalized = []
    for row in rows:
        values = list(row.values())
        normalized.append({
            k_period: row.get(k_period, values[0] if len(values) > 0 else ""),
            k_grade: row.get(k_grade, values[1] if len(values) > 1 else ""),
            k_spec: row.get(k_spec, values[2] if len(values) > 2 else ""),
            k_tons: row.get(k_tons, values[3] if len(values) > 3 else ""),
            k_line: row.get(k_line, values[4] if len(values) > 4 else ""),
        })
    return normalized


def cashflow_category(grade: str) -> str:
    grade = model.norm_grade(grade)
    if grade in model.FOUR_HUNDRED_GRADES:
        return zh("\u0034\u0030\u0030\u5146\u5e15")
    if grade == "HRB500E":
        return "HRB500E"
    if grade in model.SIX_HUNDRED_GRADES:
        return "T63E"
    return grade or zh("\u5176\u4ed6")


def build_cashflow_summary(plan: list[dict], cashflow: dict[tuple[str, int], float]) -> list[dict]:
    cat_400 = zh("\u0034\u0030\u0030\u5146\u5e15")
    cat_other = zh("\u5176\u4ed6")
    key_category = zh("\u5206\u7c7b")
    key_tons = zh("\u5428\u4f4d")
    key_cash = zh("\u73b0\u91d1\u6d41")
    key_note = zh("\u8bf4\u660e")
    key_grade = zh("\u724c\u53f7")
    key_spec = zh("\u89c4\u683c")
    buckets = {
        cat_400: {"tons": 0.0, "cash": 0.0, "missing": set()},
        "HRB500E": {"tons": 0.0, "cash": 0.0, "missing": set()},
        "T63E": {"tons": 0.0, "cash": 0.0, "missing": set()},
    }
    total_tons = 0.0
    total_cash = 0.0
    total_missing = set()
    for row in plan:
        grade = model.norm_grade(row.get(key_grade))
        spec = to_int(row.get(key_spec))
        tons = to_float(row.get(key_tons))
        category = cashflow_category(grade)
        if category not in buckets:
            buckets[category] = {"tons": 0.0, "cash": 0.0, "missing": set()}
        unit_cash = row.get("special_rate", cashflow.get((grade, spec)))
        buckets[category]["tons"] += tons
        total_tons += tons
        if unit_cash is None:
            buckets[category]["missing"].add(f"{grade}-{spec}")
            total_missing.add(f"{grade}-{spec}")
            continue
        amount = tons * unit_cash
        buckets[category]["cash"] += amount
        total_cash += amount
    rows = []
    ordered_categories = [cat_400, "HRB500E", "T63E"] + sorted(k for k in buckets if k not in {cat_400, "HRB500E", "T63E"})
    for category in ordered_categories:
        item = buckets[category]
        note = ""
        if item["missing"]:
            note = zh("\u7f3a\u5c11\u73b0\u91d1\u6d41\uff1a") + zh("\u3001").join(sorted(item["missing"]))
        rows.append({key_category: category, key_tons: round(item["tons"], 4), key_cash: round(item["cash"]), key_note: note})
    rows.append({
        key_category: zh("\u6c47\u603b"),
        key_tons: round(total_tons, 4),
        key_cash: round(total_cash),
        key_note: "" if not total_missing else zh("\u90e8\u5206\u724c\u53f7\u89c4\u683c\u7f3a\u5c11\u73b0\u91d1\u6d41\uff0c\u6c47\u603b\u672a\u5305\u542b\u7f3a\u5931\u9879"),
    })
    return rows

def workbook_bytes(rows: list[dict], headers: list[str], sheet_name: str) -> bytes:
    wb = Workbook()
    ws = wb.active
    ws.title = (sheet_name or zh("\u5bfc\u51fa"))[:31]
    ws.append(headers)
    for row in rows:
        ws.append([row.get(header, "") for header in headers])
    stream = BytesIO()
    wb.save(stream)
    return stream.getvalue()

def write_debug_json(path: Path, payload: dict) -> None:
    try:
        path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    except OSError:
        pass


def solve_payload(payload: dict) -> dict:
    foreign_by_period = {}
    for row in clean_rows(payload.get("foreign", [])):
        period = model.norm_text(row.get("period"))
        foreign_by_period[period] = foreign_by_period.get(period, 0.0) + to_float(row.get("tons"))

    hrb500e_by_period = {}
    six_by_period = {}
    for row in clean_rows(payload.get("demands", [])):
        period = model.norm_text(row.get("period"))
        grade = model.norm_grade(row.get("grade"))
        tons = to_float(row.get("tons"))
        if grade == "HRB500E":
            hrb500e_by_period[period] = hrb500e_by_period.get(period, 0.0) + tons
        if grade in model.SIX_HUNDRED_GRADES:
            six_by_period[period] = six_by_period.get(period, 0.0) + tons

    def resource_value(row, field, fallback):
        value = row.get(field)
        return fallback if value in ("", None) else value

    resources = []
    for row in clean_rows(payload.get("resources", [])):
        period = model.norm_text(row.get("period"))
        if not period:
            raise model.ModelInputError("旬度资源：请先选择旬度")
        total = model.tons_from_resource(row.get("total"), f"{period} 总资源量")
        foreign = model.tons_from_resource(resource_value(row, "foreign", foreign_by_period.get(period, 0.0)), f"{period} 外贸资源量")
        domestic = total - foreign
        hrb500e = model.tons_from_resource(resource_value(row, "hrb500e", hrb500e_by_period.get(period, 0.0)), f"{period} 500兆帕保供量")
        six = model.tons_from_resource(resource_value(row, "six_hundred", six_by_period.get(period, 0.0)), f"{period} 600兆帕保供量")
        four_tons = domestic - hrb500e - six
        resources.append(model.ResourceRow(period, total, foreign, domestic, hrb500e, six, four_tons))

    calendar = {}
    for row in clean_rows(payload.get("calendar", [])):
        calendar[(model.norm_text(row.get("period")), model.norm_line(row.get("line")))] = to_float(row.get("days"))

    foreign_rows = []
    for row in clean_rows(payload.get("foreign", [])):
        foreign_rows.append(
            model.ForeignRow(
                model.norm_text(row.get("period")),
                model.norm_line(row.get("line")),
                model.norm_grade(row.get("grade")),
                to_int(row.get("spec")),
                to_float(row.get("tons")),
            )
        )

    efficiency = {}
    for row in clean_rows(payload.get("efficiency", [])):
        efficiency[(model.norm_line(row.get("line")), model.norm_grade(row.get("grade")), to_int(row.get("spec")))] = to_float(row.get("daily"))

    cashflow = {}
    for row in clean_rows(payload.get("cashflow", [])):
        cashflow[(model.norm_grade(row.get("grade")), to_int(row.get("spec")))] = to_float(row.get("cashflow"))

    demands = []
    for row in clean_rows(payload.get("demands", [])):
        tons = to_float(row.get("tons"))
        if tons == 0:
            continue
        if model.norm_grade(row.get("grade")) not in model.PRIORITY_GRADES:
            raise model.ModelInputError("HRB500E及600兆帕需求表中存在其他牌号，请检查是否应填入特殊规格保供表")
        demands.append(model.DemandRow(model.norm_text(row.get("period")), model.norm_grade(row.get("grade")), to_int(row.get("spec")), model.tons_to_units(tons, "保供需求吨位") * model.UNIT_TONS))

    ratios = []
    for row in clean_rows(payload.get("ratios", [])):
        ratios.append(model.RatioRow(to_int(row.get("spec")), to_float(row.get("lower")), to_float(row.get("upper"))))

    grade_ratios = {}
    for row in clean_rows(payload.get("grade_ratios", [])):
        grade = model.norm_grade(row.get("grade"))
        if not grade:
            continue
        grade_ratios[grade] = (to_float(row.get("lower")), to_float(row.get("upper")))

    forecasts = []
    for row in clean_rows(payload.get("forecast", [])):
        try:
            tons = to_float(row.get("tons"))
        except (TypeError, ValueError, model.ModelInputError):
            continue
        if tons == 0:
            continue
        grade = model.norm_grade(row.get("grade"))
        if not grade:
            continue
        try:
            spec = to_int(row.get("spec"))
        except (TypeError, ValueError, model.ModelInputError):
            continue
        forecasts.append(model.ForecastRow(model.norm_text(row.get("period")), grade, spec, model.norm_text(row.get("length")), tons))

    if not resources:
        raise model.ModelInputError("至少需要填写一行旬度资源")

    specials = special_orders(payload.get("specials", []))
    fixed = {}
    for order in specials:
        key = order["period"], order["grade"], order["spec"]
        if sum(r.period == key[0] for r in resources) != 1:
            raise model.ModelInputError(f"特殊规格保供 {key[0]}：请在旬度资源中填写且仅填写一行对应资源")
        fixed[key] = fixed.get(key, 0) + order["tons"]
    for key, tons in fixed.items():
        demands.append(model.DemandRow(*key, round(tons, 6)))

    foreign_days = model.compute_foreign_days(foreign_rows, efficiency)
    all_plan = []
    all_checks = []
    for resource in resources:
        rates = {(s["grade"], s["spec"]): s["cashflow"] for s in specials if s["period"] == resource.period}
        try:
            plan, checks = model.solve_period(resource, calendar, foreign_days, efficiency, cashflow | rates, demands, ratios, grade_ratios)
        except model.ModelInputError as exc:
            if not hasattr(exc, "diagnostics") and hasattr(model, "diagnose_period_input"):
                exc.diagnostics = model.diagnose_period_input(resource, calendar, foreign_days, efficiency, demands, ratios, grade_ratios)
            raise
        for row in normalize_plan_rows(plan):
            key = row["牌号"], row["规格"]
            if key in rates:
                row["special_rate"] = rates[key]
                row["类别"] = "特殊保供"
            all_plan.append(row)
        all_checks.extend(checks)
    suggestions = model.build_suggestions([row for row in all_plan if "special_rate" not in row], forecasts)
    cashflow_summary = build_cashflow_summary(all_plan, cashflow)
    return {"plan": all_plan, "specials": specials, "checks": all_checks, "suggestions": suggestions, "cashflow_summary": cashflow_summary}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, format, *args):  # noqa: A003
        return

    def send_json(self, status: int, body: dict) -> None:
        data = json.dumps(body, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def send_excel(self, filename: str, rows: list[dict], headers: list[str], sheet_name: str) -> None:
        data = workbook_bytes(rows, headers, sheet_name)
        safe_name = quote(filename)
        self.send_response(200)
        self.send_header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
        self.send_header("Content-Disposition", "attachment; filename*=UTF-8''" + safe_name)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):  # noqa: N802
        parsed = urlparse(self.path)
        if parsed.path == "/api/defaults":
            self.send_json(200, read_defaults())
            return
        target = STATIC_DIR / ("index.html" if parsed.path in ("/", "") else parsed.path.lstrip("/"))
        if not target.resolve().is_relative_to(STATIC_DIR.resolve()) or not target.exists():
            self.send_error(404)
            return
        content_type = "text/html; charset=utf-8" if target.suffix == ".html" else "text/plain; charset=utf-8"
        if target.suffix == ".css":
            content_type = "text/css; charset=utf-8"
        elif target.suffix == ".js":
            content_type = "application/javascript; charset=utf-8"
        elif target.suffix == ".xlsx":
            content_type = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):  # noqa: N802
        parsed = urlparse(self.path)
        length = int(self.headers.get("Content-Length", "0"))
        try:
            if parsed.path == "/api/solve":
                payload = json.loads(self.rfile.read(length).decode("utf-8"))
                write_debug_json(DEBUG_PAYLOAD_PATH, payload)
                result = solve_payload(payload)
                write_debug_json(DEBUG_RESULT_PATH, {"plan_count": len(result.get("plan", [])), "check_count": len(result.get("checks", []))})
                self.send_json(200, result)
                return
            if parsed.path == "/api/export-excel":
                payload = json.loads(self.rfile.read(length).decode("utf-8"))
                self.send_excel(payload.get("filename", "export.xlsx"), payload.get("rows", []), payload.get("headers", []), payload.get("sheetName", zh("\u5bfc\u51fa")))
                return
            if parsed.path == "/api/import-excel":
                table = parse_qs(parsed.query).get("table", [""])[0]
                body = self.rfile.read(length)
                file_bytes = parse_multipart_file(body, self.headers.get("Content-Type", ""))
                self.send_json(200, {"rows": import_excel_rows(table, file_bytes)})
                return
            self.send_error(404)
        except model.ModelInputError as exc:
            body = {"error": str(exc)}
            diagnostics = getattr(exc, "diagnostics", None)
            if diagnostics is not None:
                body["diagnostics"] = diagnostics
            self.send_json(400, body)
            write_debug_json(DEBUG_ERROR_PATH, body)
        except Exception as exc:  # pragma: no cover
            self.send_json(500, {"error": f"程序错误：{exc}"})


def main() -> None:
    port = int(os.environ.get("PORT", "8765"))
    server = ThreadingHTTPServer(("0.0.0.0", port), Handler)
    print(f"排产网页应用已启动：http://127.0.0.1:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()






















