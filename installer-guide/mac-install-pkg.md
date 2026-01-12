# Tải bộ cài macOS cũ: Phương pháp Ngoại tuyến (Offline)

Phương pháp này cho phép chúng ta tải xuống bộ cài đầy đủ từ Apple, tuy nhiên bị giới hạn ở các phiên bản macOS sau:

* Lion (10.7)
* Mountain Lion (10.8)
* Yosemite (10.10)
* El Capitan (10.11)
* Sierra (10.12)

::: tip MẸO

Phiên bản Mavericks (10.9) không có sẵn với phương pháp này. Đọc [Hệ điều hành macOS cũ: Phương pháp Trực tuyến (Online)](./mac-install-recovery.md) để tải phiên bản này.

:::

Để bắt đầu, hãy truy cập vào một trong các liên kết sau:

* [Bộ cài Mac OS X Lion](https://support.apple.com/kb/DL2077)
* [Bộ cài OS X Mountain Lion](https://support.apple.com/kb/DL2076)
* [Cách tải các phiên bản macOS cũ](https://support.apple.com/en-us/HT211683) (dành cho bộ cài 10.10 - 10.12)

Tải phiên bản bạn mong muốn và bạn sẽ nhận được một file .dmg, bên trong có chứa file .pkg.

Tùy thuộc vào hệ điều hành bạn đang sử dụng, bạn có thể cài đặt gói này, nó sẽ cung cấp cho bạn ứng dụng "Install (macOS version).app" và sau đó bạn có thể chuyển đến phần [Thiết lập bộ cài](#thiet-lap-bo-cai); tuy nhiên nếu bạn gặp lỗi này:

![](../images/installer-guide/legacy-mac-install-md/unsupported.png)

Có nghĩa là SMBIOS của bạn quá mới để chạy phiên bản đó một cách trực tiếp (native); ngay cả khi bạn chỉ đang cố tạo USB để cài cho một máy tính khác, nó vẫn kiểm tra. Điều này có nghĩa là chúng ta sẽ cần giải nén bộ cài một cách thủ công.

### Giải nén Bộ cài

Để bắt đầu, hãy lấy file InstallMacOSX/InstallOS.dmg và mount (gắn) nó vào:

![](../images/installer-guide/legacy-mac-install-md/mount.png)

Tiếp theo, hãy mở cửa sổ Terminal và giải nén gói cài đặt vào một thư mục trên màn hình (Desktop). Cái này có thể mất một lúc mới chạy xong.

* Dành cho Lion và Mountain Lion:

```sh
cd ~/Desktop
pkgutil --expand-full "/Volumes/Install Mac OS X/InstallMacOSX.pkg" OSInstaller
```

* Dành cho Yosemite và El Capitan:

```sh
cd ~/Desktop
pkgutil --expand-full "/Volumes/Install OS X/InstallMacOSX.pkg" OSInstaller
```

* Dành cho Sierra:

```sh
cd ~/Desktop
pkgutil --expand-full "/Volumes/Install macOS/InstallOS.pkg" OSInstaller
```

Tiếp theo, chạy các lệnh sau (từng dòng một):

* Lion:

```sh
cd OSInstaller/InstallMacOSX.pkg
mv InstallESD.dmg "Payload/Install Mac OS X Lion.app/Contents/SharedSupport/"
mv "Payload/Install Mac OS X Lion.app" /Applications
```

* Mountain Lion:

```sh
cd OSInstaller/InstallMacOSX.pkg
mv InstallESD.dmg "Payload/Install OS X Mountain Lion.app/Contents/SharedSupport/"
mv "Payload/Install OS X Mountain Lion.app" /Applications
```

* Yosemite:

```sh
cd OSInstaller/InstallMacOSX.pkg
mv InstallESD.dmg "Payload/Install OS X Yosemite.app/Contents/SharedSupport/"
mv "Payload/Install OS X Yosemite.app" /Applications
```

* El Capitan:

```sh
cd OSInstaller/InstallMacOSX.pkg
mv InstallESD.dmg "Payload/Install OS X El Capitan.app/Contents/SharedSupport/"
mv "Payload/Install OS X El Capitan.app" /Applications
```

* Sierra:

```sh
cd OSInstaller/InstallOS.pkg
mv InstallESD.dmg "Payload/Install macOS Sierra.app/Contents/SharedSupport/"
mv "Payload/Install macOS Sierra.app" /Applications
```

### Sau khi hoàn tất, bạn có thể quay lại phần [Thiết lập bộ cài](./mac-install.md#thiet-lap-bo-cai)
