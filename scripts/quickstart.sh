#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="037"
SKILL_SLUG="tax-cit-sme-startup-incentives"
REPO_URL="https://github.com/vbc-official/tax-cit-sme-startup-incentives.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Giấy chứng nhận ĐKDN" "Ngày cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu, lịch sử thành lập của người đại diện pháp luật/chủ sở hữu."
  printf '  - %s: %s\n' "Tiêu chí quy mô DNNVV" "Số lao động tham gia BHXH bình quân năm, tổng doanh thu năm hoặc tổng nguồn vốn theo lĩnh vực."
  printf '  - %s: %s\n' "Hồ sơ ĐMST (nếu là Startup)" "Giấy chứng nhận doanh nghiệp khởi nghiệp sáng tạo hoặc hồ sơ xác nhận hoạt động ĐMST theo quy định."
  printf '  - %s: %s\n' "Cơ cấu thu nhập trong năm" "Thu nhập từ hoạt động SXKD chính được ưu đãi tách riêng với thu nhập khác (thanh lý tài sản, lãi tiền gửi...)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Báo cáo thẩm định đủ điều kiện hưởng ưu đãi NQ 198/2025/QH15 (DNNVV hoặc Startup ĐMST)."
  printf '%s\n' "2. [ ] Phụ lục ưu đãi 03-3A/TNDN kèm thuyết minh cách xác định thời gian miễn giảm."
  printf '%s\n' "3. [ ] Bảng tách riêng thu nhập chịu thuế được ưu đãi và không được ưu đãi."
  printf '%s\n' "4. [ ] Lịch theo dõi ngày hết hạn ưu đãi 3 năm để chuyển tiếp nộp thuế."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
