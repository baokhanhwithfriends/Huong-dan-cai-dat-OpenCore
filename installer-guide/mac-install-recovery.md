# Tải bộ cài macOS cũ: Phương pháp Trực tuyến (Online)

Phương pháp này cho phép chúng ta tải các phiên bản macOS cũ từ 10.7 đến hiện tại, tuy nhiên đây chỉ là bộ khôi phục (recovery installers) nên sẽ yêu cầu kết nối internet ngay trong quá trình cài đặt.

Để bắt đầu, bạn sẽ cần sử dụng macrecovery.py. Công cụ này thực ra đã được đóng gói sẵn bên trong OpenCorePkg (nằm trong thư mục Utilities/macrecovery):

![](../images/installer-guide/legacy-mac-install-md/macrecovery.png)
<br>
*(Lưu ý: Bạn cần cài đặt trước Python để chạy các lệnh này).*

Cách chạy khá đơn giản, hãy chọn một trong các lệnh bên dưới tùy thuộc vào phiên bản OS mà bạn muốn tải về:

```sh
# Lion (10.7):
python3 ./macrecovery.py -b Mac-2E6FAB96566FE58C -m 00000000000F25Y00 download
python3 ./macrecovery.py -b Mac-C3EC7CD22292981F -m 00000000000F0HM00 download

# Mountain Lion (10.8):
python3 ./macrecovery.py -b Mac-7DF2A3B5E5D671ED -m 00000000000F65100 download

# Mavericks (10.9):
python3 ./macrecovery.py -b Mac-F60DEB81FF30ACF6 -m 00000000000FNN100 download

# Yosemite (10.10):
python3 ./macrecovery.py -b Mac-E43C1C25D4880AD6 -m 00000000000GDVW00 download

# El Capitan (10.11):
python3 ./macrecovery.py -b Mac-FFE5EF870D7BA81A -m 00000000000GQRX00 download

# Sierra (10.12):
python3 ./macrecovery.py -b Mac-77F17D7DA9285301 -m 00000000000J0DX00 download

# High Sierra (10.13)
python3 ./macrecovery.py -b Mac-7BA5B2D9E42DDD94 -m 00000000000J80300 download
python3 ./macrecovery.py -b Mac-BE088AF8C5EB4FA2 -m 00000000000J80300 download

# Mojave (10.14)
python3 ./macrecovery.py -b Mac-7BA5B2DFE22DDD8C -m 00000000000KXPG00 download

# Catalina (10.15)
python3 ./macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000PHCD00 download
python3 ./macrecovery.py -b Mac-00BE6ED71E35EB86 -m 00000000000000000 download

# Big Sur (11)
python3 ./macrecovery.py -b Mac-2BD1B31983FE1663 -m 00000000000000000 download

# Monterey (12)
python3 ./macrecovery.py -b Mac-E43C1C25D4880AD6 -m 00000000000000000 download

# Ventura (13)
python3 ./macrecovery.py -b Mac-B4831CEBD52A0C4C -m 00000000000000000 download

# Sonoma (14)
python3 ./macrecovery.py -b Mac-827FAC58A8FDFA22 -m 00000000000000000 download

# Sequoia (15)
python3 ./macrecovery.py -b Mac-7BA5B2D9E42DDD94 -m 00000000000000000 download

# Bản mới nhất (Tahoe, 26)
python3 ./macrecovery.py -b Mac-CFF7D910A743CAAF -m 00000000000000000 -os latest download
```

* **Lưu ý cho macOS 12 trở lên**: Vì các phiên bản macOS gần đây có thay đổi về Hệ thống quản lý USB của hệ điều hành (USB stack), bạn rất nên lập sơ đồ (map) các cổng USB (sử dụng USBToolBox) trước khi cài đặt macOS.
  * <span style="color:red"> CẢNH BÁO: </span> Với macOS 11.3 và mới hơn, [XhciPortLimit gây lỗi dẫn đến treo logo (boot loop).](https://github.com/dortania/bugtracker/issues/162).
    * Nếu bạn đã [map cổng USB](https://dortania.github.io/OpenCore-Post-Install/usb/) và tắt `XhciPortLimit`, bạn có thể boot vào macOS 11.3+ mà không gặp vấn đề gì.

Từ đây, chạy một trong các lệnh trên trong Terminal và sau khi hoàn tất, bạn sẽ nhận được thông báo tương tự như sau:

![](../images/installer-guide/legacy-mac-install-md/download-done.png)

Sau khi xong bước trên, hãy format (định dạng) USB của bạn chuẩn FAT32 với bản đồ phân vùng GUID Partition Scheme:

![](../images/installer-guide/legacy-mac-install-md/fat32-erase.png)

Và cuối cùng, tạo một thư mục ở thư mục gốc (root) của ổ đĩa này tên là `com.apple.recovery.boot` và chép các file BaseSystem/RecoveryImage cùng với (file chunklist nếu có) vừa tải về vào trong đó:

![](../images/installer-guide/legacy-mac-install-md/dmg-chunklist.png)

### Sau khi hoàn tất, bạn có thể quay lại phần [Thiết lập môi trường EFI cho OpenCore](./mac-install.md#thiet-lap-moi-truong-efi-cho-opencore)
