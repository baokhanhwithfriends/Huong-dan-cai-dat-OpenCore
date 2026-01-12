# Khắc phục sự cố chung

Phần này dành cho những bạn gặp sự cố khi khởi động OpenCore, khởi động macOS hoặc gặp những vấn đề về mặt trải nghiệm trong khi sử dụng macOS. Nếu bạn đang bối rối không biết chính xác mình bị kẹt ở đâu trong quá trình khởi động, việc đọc trang [Quy trình khởi động macOS](../troubleshooting/boot.md) có thể giúp làm sáng tỏ mọi thứ.

**Và nếu vấn đề của bạn không được đề cập ở đây, vui lòng đọc tài liệu OpenCore chính thức: [Configuration.pdf](https://github.com/acidanthera/OpenCorePkg/blob/master/Docs/Configuration.pdf)**. Tài liệu này đi sâu vào chi tiết kỹ thuật hơn nhiều về cách OpenCore hoạt động và có thông tin chi tiết hơn về tất cả các quirk (cấu hình đặc biệt) được hỗ trợ.

## Mục lục

Nếu bạn không chắc mình đang bị kẹt ở đâu, vui lòng xem tại đây: [Hiểu về quy trình khởi động macOS](../troubleshooting/boot.md)

* [Các vấn đề khi khởi động OpenCore](./extended/opencore-issues.md)
  * Phần này đề cập những lỗi từ khi boot vào USB cho đến khi đến được menu chọn (picker) của OpenCore. Bất cứ lỗi nào xảy ra sau menu chọn (ví dụ như khi chọn boot vào macOS), hãy xem phần bên dưới.
* [Các vấn đề trong giai đoạn nạp Kernel (nhân)](./extended/kernel-issues.md)
  * Bao gồm mọi lỗi có thể xảy ra trong quá trình khởi động sớm (early boot), từ khoảnh khắc bạn chọn macOS trong menu OpenCore, cho đến ngay trước khi logo Táo cắn dở xuất hiện và giao diện cài đặt (GUI) hiện lên.
* [Các vấn đề trong giai đoạn giao diện người dùng (Userspace)](./extended/userspace-issues.md)
  * Bao gồm những lỗi, sự cố từ lúc giao diện GUI của macOS xuất hiện đến lúc cài đặt macOS lên ổ đĩa.
* [Các vấn đề sau cài đặt (Post-Install)](./extended/post-issues.md)
  * Bao gồm những lỗi, vấn đề sau khi macOS đã được cài đặt và khởi động thành công (VD: Tính năng phần cứng, chức năng phần mềm của hệ điều hành không sử dụng được hay không chạy đúng cách).
* [Các vấn đề hỗn hợp (Miscellaneous Issues)](./extended/misc-issues.md)
  * Bao gồm những sự cố, vấn đề khác sau khi cài đặt macOS hoặc các vấn đề với các hệ điều hành khác.
