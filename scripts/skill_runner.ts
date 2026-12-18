import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
