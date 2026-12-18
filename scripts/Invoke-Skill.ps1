<#
.SYNOPSIS
PowerShell runner for standalone skill repository tax-cit-sme-startup-incentives.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/tax-cit-sme-startup-incentives'
)

$ErrorActionPreference = 'Stop'
$SkillId = '037'
$SkillSlug = 'tax-cit-sme-startup-incentives'
$RepoUrl = 'https://github.com/vbc-official/tax-cit-sme-startup-incentives.git'

$RequiredInputs = @(
    @{ Field = 'Giấy chứng nhận ĐKDN'; Detail = 'Ngày cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu, lịch sử thành lập của người đại diện pháp luật/chủ sở hữu.' },
    @{ Field = 'Tiêu chí quy mô DNNVV'; Detail = 'Số lao động tham gia BHXH bình quân năm, tổng doanh thu năm hoặc tổng nguồn vốn theo lĩnh vực.' },
    @{ Field = 'Hồ sơ ĐMST (nếu là Startup)'; Detail = 'Giấy chứng nhận doanh nghiệp khởi nghiệp sáng tạo hoặc hồ sơ xác nhận hoạt động ĐMST theo quy định.' },
    @{ Field = 'Cơ cấu thu nhập trong năm'; Detail = 'Thu nhập từ hoạt động SXKD chính được ưu đãi tách riêng với thu nhập khác (thanh lý tài sản, lãi tiền gửi...).' }
)
$Checklist = @(
    'Báo cáo thẩm định đủ điều kiện hưởng ưu đãi NQ 198/2025/QH15 (DNNVV hoặc Startup ĐMST).',
    'Phụ lục ưu đãi 03-3A/TNDN kèm thuyết minh cách xác định thời gian miễn giảm.',
    'Bảng tách riêng thu nhập chịu thuế được ưu đãi và không được ưu đãi.',
    'Lịch theo dõi ngày hết hạn ưu đãi 3 năm để chuyển tiếp nộp thuế.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Áp dụng ưu đãi miễn 3 năm DNNVV và Startup ĐMST theo NQ 198/2025/QH15'
            Category = 'Thuế & Kế toán Doanh nghiệp 2026'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
