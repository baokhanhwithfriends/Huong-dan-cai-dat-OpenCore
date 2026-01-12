# Quy trình tạo USB cài đặt

Yêu cầu như sau:

* [OpenCorePkg](https://github.com/acidanthera/OpenCorePkg/releases), cực kỳ khuyến khích chạy phiên bản debug để hiện nhiều thông tin gỡ lỗi hơn (giúp dễ sửa lỗi).
* [ProperTree](https://github.com/corpnewt/ProperTree) để chỉnh sửa các file .plist (OpenCore Configurator là một công cụ khác nhưng nó đã quá lỗi thời và phiên bản của Mackie nổi tiếng là hay gây lỗi/hỏng file config. **(Làm ơn hãy tránh xa các loại công cụ này bằng mọi giá!).**
* Bạn phải gỡ bỏ hoàn toàn Clover khỏi hệ thống nếu muốn dùng OpenCore làm boot-loader chính. Hãy giữ lại một bản sao lưu EFI Clover cũ của bạn. Đọc tại đây để biết những gì cần phải dọn dẹp: [Chuyển đổi từ Clover](https://github.com/dortania/OpenCore-Install-Guide/tree/master/clover-conversion)

### Bộ cài Online (Trực tuyến) và Offline (Ngoại tuyến)

Bộ cài Offline có chứa một bản sao đầy đủ của macOS, trong khi bộ cài Online chỉ là một bộ khôi phục (recovery image) nặng khoảng 500MB, sau đó nó sẽ tải macOS từ máy chủ Apple khi đã khởi động vào USB.

* Ngoại tuyến
  * Chỉ có thể tạo trên macOS.
  * Windows/Linux không có các driver APFS/HFS cần thiết để đóng gói một bộ cài đầy đủ.
* Trực tuyến
  * Có thể tạo trên macOS/Linux/Windows.
  * Yêu cầu phải có kết nối internet thông qua card mạng (LAN/Wi-Fi) mà macOS hỗ trợ trên cái máy bạn định cài.

### Tiến hành tạo Bộ cài

Tùy thuộc vào hệ điều hành bạn đang sử dụng, hãy xem phần hướng dẫn cụ thể dưới đây để tạo USB:

* [Tạo bộ cài trên macOS](../installer-guide/mac-install.md)
  * Hỗ trợ tạo bộ cài Offline từ Mac OS X 10.4 đến hiện tại.
  * Hỗ trợ cài đặt chuẩn Legacy và UEFI.
* [Tạo bộ cài trên Windows](../installer-guide/windows-install.md)
  * Hỗ trợ tạo bộ cài từ Mac OS X 10.7 đến hiện tại.
  * Chỉ tạo được bộ cài Online.
  * Hỗ trợ cài đặt chuẩn Legacy và UEFI.
* [Tạo bộ cài trên Linux (UEFI)](../installer-guide/linux-install.md)
  * Hỗ trợ từ Mac OS X 10.7 đến hiện tại.
  * Chỉ tạo được bộ cài Online.
  * Hỗ trợ cài đặt chuẩn Legacy và UEFI.
