# Tải bộ cài macOS cũ: Phương pháp tạo File ảnh đĩa

Phương pháp này dựa vào các file ảnh đĩa (disk images) được lưu trữ bởi Apple hoặc Acidanthera, sau đó khôi phục (restore) chúng lên ổ đĩa của bạn.

#### Các bộ cài từ Acidanthera

Các bộ cài dưới đây được trích xuất từ đĩa khôi phục máy Mac chính hãng (genuine Mac restore disks) đã được gỡ bỏ khóa SMBIOS, nội dung của bản thân hệ điều hành OS X không bị chỉnh sửa dưới bất kỳ hình thức nào.

* [OS X 10.4.10(8R4088)](https://archive.org/details/10.4.10-8-r-4088-acdt)[Link dự phòng MEGA](https://mega.nz/folder/D3ASzLzA#7sjYXE2X09f6aGjol_C7dg)

* [OS X 10.5.7(9J3050)](https://archive.org/details/10.5.7-9-j-3050)[Link dự phòng MEGA](https://mega.nz/folder/inRBTarD#zanf7fUbviwz3WHBU5xpCg)

* [OS X 10.6.7(10J4139)](https://archive.org/details/10.6.7-10j3250-disk-images)[Link dự phòng MEGA](https://mega.nz/folder/z5YUhYTb#gA_IRY5KMuYpnNCg7kR3ug/file/ioQkTagI)

#### Các bộ cài từ Apple

Lưu ý rằng các file ảnh đĩa này yêu cầu bạn phải có tài khoản Apple Developer (Nhà phát triển Apple) mới truy cập được.

* [OS X 10.5.0 Golden Master(9a581)](https://download.developer.apple.com/Mac_OS_X/mac_os_x_v10.5_leopard_9a581/leopard_9a581_userdvd.dmg)

* [OS X 10.6.0 Golden Master(10a432)](https://download.developer.apple.com/Mac_OS_X/mac_os_x_version_10.6_snow_leopard_build_10a432/mac_os_x_v10.6_build_10a432_user_dvd.dmg)

### Khôi phục (Restore) vào ổ đĩa

Bây giờ đến phần thú vị đây. Đầu tiên bạn mở file dmg vừa tải về để nó mount (gắn) vào máy. Sau đó mở Disk Utility và format (định dạng) ổ đĩa của bạn ở chuẩn macOS Extended (HFS+) với bản đồ phân vùng GUID Partition Map:

![Formatting the USB](../images/installer-guide/mac-install-md/format-usb.png)

Tiếp theo chúng ta có 2 cách để thực hiện:

* [Khôi phục bằng ASR](#khoi-phuc-bang-asr) (Tiện ích khôi phục phần mềm Apple - Apple Software Restore)
  * Dựa trên giao diện dòng lệnh Terminal, hoạt động ngay cả khi bật SIP.
* [Khôi phục bằng Disk Utility](#khoi-phuc-bang-disk-utility-tien-ich-o-đia)
  * Có thể yêu cầu phải tắt SIP trên các hệ điều hành mới hơn.
  
#### Khôi phục bằng ASR

Ở đây bạn chỉ cần đơn giản mở Terminal và chạy lệnh sau:

```sh
sudo asr restore -source /Volumes/Mac\ OS\ X\ Install\ DVD  -target /Volumes/MyVolume -erase -noverify
```

* **Lưu ý**: Lệnh này có thể không khớp hoàn toàn với thiết lập của bạn, hãy thay đổi cho phù hợp:
  * Sửa lại `/Volumes/Mac\ OS\ X\ Install\ DVD` thành tên File ảnh đĩa (Disk Image) bạn đã gắn (mount).
  * Sửa lại `/Volumes/MyVolume` thành tên USB của bạn.

### Sau khi hoàn tất, bạn có thể quay lại phần [Thiết lập môi trường EFI cho OpenCore](./mac-install.md#thiet-lap-moi-truong-efi-cho-opencore)
  
#### Khôi phục bằng Disk Utility (Tiện ích ổ đĩa)

Do một số vấn đề phiền toái với Disk Utility, nhiều quá trình khôi phục có thể bị lỗi nếu SIP đang được bật. Nếu gặp lỗi, mình khuyên bạn nên sử dụng [phương pháp ASR](#khoi-phuc-bang-asr) hoặc tạm thời tắt SIP đi.

Để bắt đầu, mở Tiện ích ổ đĩa, bạn sẽ thấy cả USB và File ảnh đĩa ở thanh bên trái. Từ đây, chọn Restore (Khôi phục).

![](../images/installer-guide/legacy-mac-install-md/pre-restore.png)
![](../images/installer-guide/legacy-mac-install-md/restore.png)

::: details Khắc phục sự cố (Troubleshooting)

Nếu bạn gặp lỗi như thế này trong quá trình khôi phục:

![](../images/installer-guide/legacy-mac-install-md/sip-fail.png)

Cái này có nghĩa là SIP cần được tắt, tuy nhiên mình khuyên bạn nên sử dụng [phương pháp ASR](#khoi-phuc-bang-asr) thay thế.

:::

### Sau khi hoàn tất, bạn có thể quay lại phần [Thiết lập môi trường EFI cho OpenCore](./mac-install.md#thiet-lap-moi-truong-efi-cho-opencore)
