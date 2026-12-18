---
name: tax-cit-sme-startup-incentives
description: >-
  Kích hoạt khi: Doanh nghiệp nhỏ và vừa mới thành lập đăng ký kinh doanh lần đầu muốn áp dụng chính sách miễn thuế TNDN 3 năm theo Nghị quyết 198/2025/QH15. Thẩm định điều kiện hưởng ưu đãi miễn thuế TNDN trong 3 năm đầu cho doanh nghiệp nhỏ và vừa (DNNVV) đăng ký kinh doanh lần đầu và chính sách miễn/giảm cho doanh nghiệp khởi nghiệp sáng tạo theo Nghị quyết 198/2025/QH15. Đầu ra: Báo cáo thẩm định đủ điều kiện hưởng ưu đãi NQ 198/2025/QH15 (DNNVV hoặc Startup ĐMST).
---

# Áp dụng ưu đãi miễn 3 năm DNNVV và Startup ĐMST theo NQ 198/2025/QH15

> **Nhóm chuyên môn:** Thuế & Kế toán Doanh nghiệp 2026 | **Repository:** `vbc-official/tax-cit-sme-startup-incentives`

## 1. Khi nào kích hoạt
- Doanh nghiệp nhỏ và vừa mới thành lập đăng ký kinh doanh lần đầu muốn áp dụng chính sách miễn thuế TNDN 3 năm theo Nghị quyết 198/2025/QH15.
- Doanh nghiệp khởi nghiệp sáng tạo (Startup ĐMST), tổ chức trung gian hỗ trợ khởi nghiệp ĐMST cần xác định thời gian miễn 2 năm, giảm 50% trong 4 năm tiếp theo.
- Cần kê khai ưu đãi miễn giảm trên Phụ lục 03-3A/TNDN và kiểm tra các điều kiện loại trừ (sáp nhập, chia tách, chuyển đổi chủ sở hữu).

## 2. Căn cứ pháp lý & Chuẩn nghiệp vụ
- Nghị quyết 198/2025/QH15 của Quốc hội về một số cơ chế, chính sách đặc biệt phát triển kinh tế tư nhân (miễn thuế TNDN 3 năm cho DNNVV đăng ký lần đầu; miễn 2 năm giảm 50% 4 năm cho Startup ĐMST).
- Luật Hỗ trợ doanh nghiệp nhỏ và vừa và Nghị định hướng dẫn xác định tiêu chí DNNVV (lao động tham gia BHXH, doanh thu, nguồn vốn).
- Luật Thuế TNDN 67/2025/QH15 và nguyên tắc lựa chọn ưu đãi có lợi nhất khi doanh nghiệp hưởng đồng thời nhiều mức ưu đãi.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 3. Dữ liệu đầu vào cần thu thập
| Thông tin cần có | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Giấy chứng nhận ĐKDN** | Ngày cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu, lịch sử thành lập của người đại diện pháp luật/chủ sở hữu. |
| **Tiêu chí quy mô DNNVV** | Số lao động tham gia BHXH bình quân năm, tổng doanh thu năm hoặc tổng nguồn vốn theo lĩnh vực. |
| **Hồ sơ ĐMST (nếu là Startup)** | Giấy chứng nhận doanh nghiệp khởi nghiệp sáng tạo hoặc hồ sơ xác nhận hoạt động ĐMST theo quy định. |
| **Cơ cấu thu nhập trong năm** | Thu nhập từ hoạt động SXKD chính được ưu đãi tách riêng với thu nhập khác (thanh lý tài sản, lãi tiền gửi...). |

## 4. Quy trình thực hiện từng bước
### Bước 1: Thẩm định điều kiện 'đăng ký kinh doanh lần đầu' và quy mô DNNVV
  - Kiểm tra doanh nghiệp không phải thành lập mới do chia, tách, hợp nhất, sáp nhập, chuyển đổi loại hình hoặc chuyển đổi từ hộ kinh doanh/DN trước đó không đủ điều kiện.
  - Đối chiếu tiêu chí lao động, doanh thu, nguồn vốn của doanh nghiệp với ngưỡng DNNVV theo quy định hiện hành.

### Bước 2: Xác định mốc thời gian bắt đầu hưởng ưu đãi miễn 3 năm
  - Xác định thời điểm tính 3 năm miễn thuế TNDN kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu (theo NQ 198/2025/QH15).
  - Lưu ý: Nếu là Startup ĐMST thuộc diện miễn 2 năm, giảm 50% trong 4 năm tiếp theo thì tính từ khi có thu nhập chịu thuế (hoặc theo văn bản hướng dẫn cụ thể).

### Bước 3: Hạch toán tách riêng thu nhập được ưu đãi và không được ưu đãi
  - Theo dõi riêng doanh thu, chi phí của hoạt động được ưu đãi và hoạt động không được ưu đãi (như chuyển nhượng BĐS, chuyển nhượng vốn...).
  - Phân bổ chi phí chung theo tỷ lệ doanh thu hoặc chi phí nếu không hạch toán riêng được hoàn toàn.

### Bước 4: Lập Phụ lục 03-3A/TNDN và kê khai vào Tờ khai 03/TNDN
  - Chọn đúng mã/mục ưu đãi theo Nghị quyết 198/2025/QH15 trên Phụ lục 03-3A/TNDN.
  - Kết chuyển số thuế TNDN được miễn, giảm sang Chỉ tiêu C11/C12 (tùy phiên bản HTKK) trên Tờ khai 03/TNDN.

### Bước 5: Lưu trữ hồ sơ chứng minh và theo dõi chuyển tiếp sau hết hạn miễn
  - Lưu giữ bản sao GPKD lần đầu, bảng xác định tiêu chí DNNVV hàng năm (danh sách BHXH, BCTC) để giải trình khi thanh tra.
  - Lập lịch nhắc thời điểm kết thúc 3 năm miễn để chuyển sang áp dụng thuế suất 15%/17%/20% kịp thời.

## 5. Công thức & Quy tắc kiểm soát
- DNNVV đăng ký kinh doanh lần đầu: Miễn thuế TNDN trong 03 năm kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp lần đầu (NQ 198/2025/QH15).
- Doanh nghiệp khởi nghiệp ĐMST: Miễn thuế 02 năm và giảm 50% số thuế phải nộp trong 04 năm tiếp theo đối với thu nhập từ hoạt động khởi nghiệp ĐMST.
- Nguyên tắc chọn ưu đãi: Nếu đồng thời đủ điều kiện nhiều mức ưu đãi cho cùng một khoản thu nhập thì chọn mức có lợi nhất.

## 6. Lỗi thường gặp & Checklist nghiệm thu
### Lỗi thực tế cần tránh
- [!] Thành lập mới nhưng thực chất là tách từ công ty cũ hoặc người đại diện/chủ sở hữu thuộc diện loại trừ chống trục lợi chính sách vẫn tự kê khai miễn 3 năm.
- [!] Áp dụng ưu đãi miễn thuế cho cả thu nhập từ chuyển nhượng bất động sản hoặc chuyển nhượng vốn.
- [!] Không lưu hồ sơ chứng minh quy mô DNNVV (bảng kê lao động tham gia BHXH) dẫn đến bị truy thu khi hậu kiểm.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo thẩm định đủ điều kiện hưởng ưu đãi NQ 198/2025/QH15 (DNNVV hoặc Startup ĐMST).
- [ ] Phụ lục ưu đãi 03-3A/TNDN kèm thuyết minh cách xác định thời gian miễn giảm.
- [ ] Bảng tách riêng thu nhập chịu thuế được ưu đãi và không được ưu đãi.
- [ ] Lịch theo dõi ngày hết hạn ưu đãi 3 năm để chuyển tiếp nộp thuế.
