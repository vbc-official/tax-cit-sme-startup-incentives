#!/usr/bin/env python3
"""Python runner and input validator for tax-cit-sme-startup-incentives."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "037",
  "slug": "tax-cit-sme-startup-incentives",
  "title": "Áp dụng ưu đãi miễn 3 năm DNNVV và Startup ĐMST theo NQ 198/2025/QH15",
  "description": "Thẩm định điều kiện hưởng ưu đãi miễn thuế TNDN trong 3 năm đầu cho doanh nghiệp nhỏ và vừa (DNNVV) đăng ký kinh doanh lần đầu và chính sách miễn/giảm cho doanh nghiệp khởi nghiệp sáng tạo theo Nghị quyết 198/2025/QH15.",
  "category": "Thuế & Kế toán Doanh nghiệp 2026",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Giấy chứng nhận ĐKDN",
      "detail": "Ngày cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu, lịch sử thành lập của người đại diện pháp luật/chủ sở hữu."
    },
    {
      "field": "Tiêu chí quy mô DNNVV",
      "detail": "Số lao động tham gia BHXH bình quân năm, tổng doanh thu năm hoặc tổng nguồn vốn theo lĩnh vực."
    },
    {
      "field": "Hồ sơ ĐMST (nếu là Startup)",
      "detail": "Giấy chứng nhận doanh nghiệp khởi nghiệp sáng tạo hoặc hồ sơ xác nhận hoạt động ĐMST theo quy định."
    },
    {
      "field": "Cơ cấu thu nhập trong năm",
      "detail": "Thu nhập từ hoạt động SXKD chính được ưu đãi tách riêng với thu nhập khác (thanh lý tài sản, lãi tiền gửi...)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Thẩm định điều kiện 'đăng ký kinh doanh lần đầu' và quy mô DNNVV",
      "actions": [
        "Kiểm tra doanh nghiệp không phải thành lập mới do chia, tách, hợp nhất, sáp nhập, chuyển đổi loại hình hoặc chuyển đổi từ hộ kinh doanh/DN trước đó không đủ điều kiện.",
        "Đối chiếu tiêu chí lao động, doanh thu, nguồn vốn của doanh nghiệp với ngưỡng DNNVV theo quy định hiện hành."
      ]
    },
    {
      "stepTitle": "Xác định mốc thời gian bắt đầu hưởng ưu đãi miễn 3 năm",
      "actions": [
        "Xác định thời điểm tính 3 năm miễn thuế TNDN kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu (theo NQ 198/2025/QH15).",
        "Lưu ý: Nếu là Startup ĐMST thuộc diện miễn 2 năm, giảm 50% trong 4 năm tiếp theo thì tính từ khi có thu nhập chịu thuế (hoặc theo văn bản hướng dẫn cụ thể)."
      ]
    },
    {
      "stepTitle": "Hạch toán tách riêng thu nhập được ưu đãi và không được ưu đãi",
      "actions": [
        "Theo dõi riêng doanh thu, chi phí của hoạt động được ưu đãi và hoạt động không được ưu đãi (như chuyển nhượng BĐS, chuyển nhượng vốn...).",
        "Phân bổ chi phí chung theo tỷ lệ doanh thu hoặc chi phí nếu không hạch toán riêng được hoàn toàn."
      ]
    },
    {
      "stepTitle": "Lập Phụ lục 03-3A/TNDN và kê khai vào Tờ khai 03/TNDN",
      "actions": [
        "Chọn đúng mã/mục ưu đãi theo Nghị quyết 198/2025/QH15 trên Phụ lục 03-3A/TNDN.",
        "Kết chuyển số thuế TNDN được miễn, giảm sang Chỉ tiêu C11/C12 (tùy phiên bản HTKK) trên Tờ khai 03/TNDN."
      ]
    },
    {
      "stepTitle": "Lưu trữ hồ sơ chứng minh và theo dõi chuyển tiếp sau hết hạn miễn",
      "actions": [
        "Lưu giữ bản sao GPKD lần đầu, bảng xác định tiêu chí DNNVV hàng năm (danh sách BHXH, BCTC) để giải trình khi thanh tra.",
        "Lập lịch nhắc thời điểm kết thúc 3 năm miễn để chuyển sang áp dụng thuế suất 15%/17%/20% kịp thời."
      ]
    }
  ],
  "rules": [
    "DNNVV đăng ký kinh doanh lần đầu: Miễn thuế TNDN trong 03 năm kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu (NQ 198/2025/QH15).",
    "Doanh nghiệp khởi nghiệp ĐMST: Miễn thuế 02 năm và giảm 50% số thuế phải nộp trong 04 năm tiếp theo đối với thu nhập từ hoạt động khởi nghiệp ĐMST.",
    "Nguyên tắc chọn ưu đãi: Nếu đồng thời đủ điều kiện nhiều mức ưu đãi cho cùng một khoản thu nhập thì chọn mức có lợi nhất."
  ],
  "pitfalls": [
    "Thành lập mới nhưng thực chất là tách từ công ty cũ hoặc người đại diện/chủ sở hữu thuộc diện loại trừ chống trục lợi chính sách vẫn tự kê khai miễn 3 năm.",
    "Áp dụng ưu đãi miễn thuế cho cả thu nhập từ chuyển nhượng bất động sản hoặc chuyển nhượng vốn.",
    "Không lưu hồ sơ chứng minh quy mô DNNVV (bảng kê lao động tham gia BHXH) dẫn đến bị truy thu khi hậu kiểm."
  ],
  "checklist": [
    "Báo cáo thẩm định đủ điều kiện hưởng ưu đãi NQ 198/2025/QH15 (DNNVV hoặc Startup ĐMST).",
    "Phụ lục ưu đãi 03-3A/TNDN kèm thuyết minh cách xác định thời gian miễn giảm.",
    "Bảng tách riêng thu nhập chịu thuế được ưu đãi và không được ưu đãi.",
    "Lịch theo dõi ngày hết hạn ưu đãi 3 năm để chuyển tiếp nộp thuế."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
