# Cách thiết lập cấu hình cho Comet Lake (Máy bàn)

| Hỗ trợ | Phiên bản |
| :--- | :--- |
| Phiên bản macOS đầu tiên được hỗ trợ | macOS 10.15.5, Catalina |
| Phiên bản macOS cuối cùng được hỗ trợ | macOS 26, Tahoe |

## Điểm bắt đầu (Starting Point)

Việc tạo một file config.plist nghe có vẻ rất là khó khăn, nhưng thực ra không phải vậy đâu. Nó chỉ tốn chút thời gian của bạn thôi, hướng dẫn này sẽ chỉ bạn cách cấu hình từ A tới Z, bạn sẽ không bị "bỏ rơi giữa chợ" đâu. Cái này cũng có nghĩa là nếu bạn gặp lỗi trong quá trình chạy thử, trước tiên bạn cứ bình tĩnh rà soát lại mấy cài đặt config để đảm bảo tụi nó đã được cấu hình chính xác. Những điều quan trọng cần lưu ý với OpenCore:

* **Tất cả các dòng thuộc tính (properties) đều phải có mặt trong file config**, OpenCore không có chế độ tự nạp lại giá trị mặc định nếu bị xóa đâu, nên bạn **đừng xóa/điều chỉnh các mục cài đặt trừ khi được hướng dẫn cụ thể**. Nếu hướng dẫn cấu hình không nhắc tới phần cài đặt đó, hãy để nó ở giá trị mặc định.
* **Không được sử dụng file Sample.plist nguyên bản (As-Is)**, bạn phải cấu hình nó cho phù hợp với hệ thống của mình.
* **ĐỪNG XÀI MẤY CÁI PHẦN MỀM CẤU HÌNH (CONFIGURATORS)**, mấy cái công cụ này hiếm khi tuân theo cấu trúc của OpenCore, một số cái như của Mackie sẽ thêm vào các thuộc tính của Clover (OpenCore không hiểu) và làm hỏng file plist của bạn!

Bây giờ, hãy nhớ lại các công cụ chúng ta cần:

* [ProperTree](https://github.com/corpnewt/ProperTree)
  * Trình chỉnh sửa file plist đa năng
* [GenSMBIOS](https://github.com/corpnewt/GenSMBIOS)
  * Để tạo dữ liệu SMBIOS cho máy phục vụ cho chuyện Fake Macintosh
* [Sample/config.plist](https://github.com/acidanthera/OpenCorePkg/releases)
  * Xem phần trước để biết cách tải: [tệp config.plist](../config.plist/README.md)

::: warning CẢNH BÁO

 Hãy đọc kỹ hướng dẫn này nhiều lần trước khi thiết lập OpenCore để đảm bảo bạn đã cấu hình đúng. Lưu ý rằng hình ảnh minh họa có thể không phải lúc nào cũng là hình mới nhất, vì vậy hãy đọc kỹ phần văn bản chú thích bên dưới chúng; nếu không có gì được nhắc tới, hãy để mặc định.

:::

## Phần ACPI (Chỉnh sửa sao cho giống với máy Mac thiệt)

![ACPI](../images/config/config.plist/cometlake/acpi.png)

### Mục Add (Bổ sung)

::: tip CHI TIẾT

Đây là nơi bạn sẽ nạp các file SSDT cho hệ thống. Mấy cái này cực kỳ quan trọng để **khởi động macOS** và có nhiều công dụng như [lập sơ đồ cổng USB](https://dortania.github.io/OpenCore-Post-Install/usb/), [vô hiệu hóa card màn hình không được hỗ trợ](../extras/spoof.md) và nhiều trò thú dzị khác. Với hệ thống của chúng ta, **không có SSDT là hông boot được luôn á**. Hướng dẫn tạo SSDT có tại đây: [**Khởi đầu với ACPI**](https://dortania.github.io/Getting-Started-With-ACPI/)

Chúng ta cần phải có một số cái SSDT để lấy lại các chức năng tương đương mà trước đây Clover cung cấp sẵn:

| SSDT bắt buộc | Mô tả vì sao phải sử dụng |
| :--- | :--- |
| **[SSDT-PLUG](https://dortania.github.io/Getting-Started-With-ACPI/)** | Mở khóa hệ thống điều phối điện năng CPU (XCPM) có thể chạy trực tiếp (native) trên các dòng chip Haswell và đời mới hơn cho máy Hack. Về cách tạo file này, bạn đọc thêm tại [Khởi đầu với ACPI](https://dortania.github.io/Getting-Started-With-ACPI/) để biết thêm chi tiết. |
| **[SSDT-EC-USBX](https://dortania.github.io/Getting-Started-With-ACPI/)** | 1 file nhưng 2 công dụng, vừa giúp sửa lỗi cho bộ điều khiển nhúng (Embedded Controller - EC), vừa sửa lỗi điều phối nguồn điện trong cổng USB, đọc thêm tại [Khởi đầu với ACPI](https://dortania.github.io/Getting-Started-With-ACPI/) để biết thêm chi tiết. |
| **[SSDT-AWAC](https://dortania.github.io/Getting-Started-With-ACPI/)** | Đây là [bản vá lỗi đồng hồ thời gian thực (RTC) dành cho mainboard đời 300 series](https://www.hackintosh-forum.de/forum/thread/39846-asrock-z390-taichi-ultimate/?pageNo=2), Nó cực kỳ cần thiết cho hầu hết các dòng B360, B365, H310, H370, Z390 và một số main Z370 vốn bị lỗi chặn không cho boot vào macOS. Nếu máy bạn hông tương thích với bản AWAC (do thiếu đồng hồ RTC truyền thống), bạn có thể xài [SSDT-RTC0](https://dortania.github.io/Getting-Started-With-ACPI/) để thay thế. Để biết chính xác máy mình cần cái nào, bạn coi kỹ ở trang [Khởi đầu với ACPI](https://dortania.github.io/Getting-Started-With-ACPI/) nha. |
| **[SSDT-RHUB](https://dortania.github.io/Getting-Started-With-ACPI/)** | Cần thiết để sửa lỗi liên quan đến chờ thiết bị khởi động (Root-device errors) trên các dòng bo mạch chủ Asus và có thể là cả MSI. Riêng bo mạch chủ của Gigabyte và AsRock thì **KHÔNG CẦN** file SSDT này nha |

Lưu ý rằng bạn **không nên** thêm file `DSDT.aml` (Bảng ACPI chi tiết) được trích xuất đi kèm vào đây, vì nó đã có sẵn trong firmware (vi chương trình) rồi. Vì vậy, nếu có, hãy xóa mục đó trong `config.plist` và trong thư mục EFI/OC/ACPI. Trong mọi trường hợp chúng ta sẽ làm việc với SSDT chứ không chỉnh sửa DSDT.

Đối với những bạn đọc muốn tìm hiểu sâu hơn về cách trích xuất (dump) DSDT, cách tạo và biên dịch (compile) các SSDT này, vui lòng đọc **trang** [**Khởi đầu với ACPI**](https://dortania.github.io/Getting-Started-With-ACPI/). Các SSDT sau khi biên dịch sẽ có đuôi **.aml** (Assembled) và sẽ được bỏ vào thư mục `EFI/OC/ACPI`, đồng thời **phải** được khai báo trong config tại mục `ACPI -> Add`.

:::

### Mục Delete (Loại trừ)

Mục này dùng để chặn một số bảng ACPI không cho tải lên, chúng ta có thể bỏ qua phần này.

### Mục Patch (Bản vá) 

Phần này cho phép chúng ta vá nóng (vá trực tiếp) các thành phần của ACPI (DSDT, SSDT, v.v.) thông qua OpenCore. Với chúng ta, các bản vá đã được xử lý bởi các file SSDT rồi. Với mình thì mấy cái SSDT đã lo hết rồi, hông cần vá thủ công ở đây. Cách này sạch sẽ hơn nhiều vì giúp mình boot được cả Windows và các hệ điều hành khác bằng OpenCore mà hông bị xung đột.

### Mục Quirks (Cài đặt chuyên sâu)

Mấy cài đặt liên quan tới ACPI, cứ để mặc định hết nha bạn, mình hông có xài tới mấy cái này đâu.

## Phần Booter (Bộ nạp khởi động)

![Booter](../images/config/config-universal/hedt-booter.png)

Phần này dành riêng cho các cài đặt chuyên sâu (quirks) liên quan đến việc vá lỗi boot.efi bằng OpenRuntime, cái thay thế cho AptioMemoryFix.efi hồi xưa trên Clover đó

### Mục MmioWhitelist (Danh sách vùng nhớ ưu tiên)

Phần này cho phép bạn cài đặt các khoảng trống (spaces) trong bộ nhớ để chuyển tiếp tới macOS mà thường bị ngó lơ khi Kernel thực hiện KASLR, sẽ hữu ích hơn nếu bạn xài chung với cài đặt `DevirtualiseMmio`. Sẽ nói chi tiết hơn ở phần vá lỗi KASLR

### Mục Quirks (Cài đặt chuyên sâu)

::: tip CHI TIẾT
Mấy cài đặt liên quan đến việc vá lỗi boot.efi và sửa lỗi firmware. Đối với cấu hình của tụi mình, bạn cần thay đổi các mục sau đây:

| Quirk (Cài đặt chuyên sâu) | Enabled (Có kích hoạt hay không) | Comment (Ghi chú) |
| :--- | :--- | :--- |
| DevirtualiseMmio | YES | |
| EnableWriteUnprotector | NO | |
| ProtectUefiServices | YES | |
| RebuildAppleMemoryMap | YES | |
| ResizeAppleGpuBars | -1 | Nếu firmware (BIOS) của bạn có hỗ trợ tính năng tăng kích thước GPU Bar (tức là Resizable BAR Support), hãy chỉnh giá trị này thành `0` nha |
| SetupVirtualMap | NO | |
| SyncRuntimePermissions | YES | |
:::

::: details Thông tin chuyên sâu hơn

* **AvoidRuntimeDefrag**: YES
  * Sửa lỗi các dịch vụ UEFI runtime như ngày, giờ, NVRAM, điều phối điện năng.
* **DevirtualiseMmio**: YES
  * Giúp giảm lượng bộ nhớ bị chiếm dụng (Stolen Memory), tạo thêm nhiều khoảng trống cho các giá trị `slide=N` và cực kỳ hữu ích trong việc sửa các lỗi liên quan đến cấp phát bộ nhớ. Lưu ý: Nếu bạn đang xài mainboard dòng Z490, bạn bắt buộc phải mở kèm theo mục `ProtectUefiServices` nữa nha.
* **EnableSafeModeSlide**: YES
  * Cho phép các biến slide hoạt động ngay cả khi bạn vào Chế độ an toàn (Safe Mode).
* **EnableWriteUnprotector**: NO
  * Cài đặt này và RebuildAppleMemoryMap thường hay "anh em tương tàn" (xung đột). Lời khuyên của mình là trên các đời máy mới, bạn nên mở cái sau và tắt cái này đi.
  * Tuy nhiên, do một số hãng máy (OEM) hông thèm cập nhật bản build EDKII mới nhất, nên sự kết hợp trên có thể làm máy bị lỗi ngay từ lúc mới boot. Cái này là do thiếu `MEMORY_ATTRIBUTE_TABLE` và mình khuyên bạn thử làm ngược lại, tắt RebuildAppleMemoryMap và mở EnableWriteUnprotector. Xem thêm lỗi này ở [phần xử lý sự cố](/troubleshooting/extended/kernel-issues.md#bi-treo-o-loi-eb-log-exitbs-start) nha.
* **ProtectUefiServices**: YES
  * Giúp bảo vệ các dịch vụ UEFI hông bị firmware ghi đè lên, bắt buộc phải mở trên Z490.
* **ProvideCustomSlide**: YES
  * Được sử dụng để tính toán biến Slide. Bạn sẽ cần mở cài đặt này nếu khởi động máy thông báo lỗi `OCABC: Only N/256 slide values are usable!`trong nhật ký gỡ lỗi (debug log). Nếu thấy dòng `OCABC: All slides are usable! You can disable ProvideCustomSlide!` có trong log của bạn, bạn có thể tắt `ProvideCustomSlide`.
* **RebuildAppleMemoryMap**: YES
  * Tạo ra một sơ đồ bộ nhớ (Memory Map) tương thích với macOS. Cái này có thể gây lỗi trên firmware của một số dòng Laptop, nên nếu bạn bị lỗi ngay khi vừa mới boot thì hãy tắt nó đi nha.
* **ResizeAppleGpuBars**: -1
  * Sẽ giảm kích thước thanh ghi PCI của card màn hình nếu để giá trị là `0` khi boot macOS. Để giá trị là `-1` để tắt tính năng này.
  * Bạn cũng có thể thiết lập các giá trị PCI Bar khác, tuy nhiên có thể gây ra vấn đề không ổn định.
  * Chỉ cần để giá trị là không nếu trong BIOS của bạn đang bật tính năng Resizable BAR Support.
* **SetupVirtualMap**: NO
  * Sửa lỗi các lệnh gọi địa chỉ ảo. Bình thường thì từ đời Skylake trở đi hông cần nữa, nhưng một số hãng như Gigabyte vẫn bắt buộc phải có, hông có là dính lỗi Kernel Panic liền.
* **SyncRuntimePermissions**: YES
  * Chỉnh lại quyền hạn cho các bảng MAT, giúp boot song song Windows và Linux mượt mà hơn, đồng thời cũng rất tốt cho macOS. Đặc biệt quan trọng nếu bạn đang mở RebuildAppleMemoryMap.

:::

## Phần DeviceProperties (Điều chỉnh thuộc tính của các phần cứng/thiết bị trong máy bạn)

![DeviceProperties](../images/config/config.plist/cometlake/DeviceProperties.png)

### Mục Add (Bổ sung thuộc tính thiết bị)

Thiết lập các thuộc tính thiết bị từ sơ đồ (map) có sẵn.

::: tip PciRoot(0x0)/Pci(0x2,0x0)

Phần này được thiết lập như thế nào dựa theo [Hướng dẫn vá Framebuffer](https://github.com/acidanthera/WhateverGreen/blob/master/Manual/FAQ.IntelHD.en.md) của WhateverGreen, sử dụng để chỉnh các thông số quan trọng cho iGPU. **Nếu bạn đang xài dòng CPU đuôi `-F` (ví dụ Core i5-10400F), bạn có thể bỏ qua phần này luôn vì chip của bạn hông có card đồ họa tích hợp (iGPU) đâu**

Trong file config.plist mẫu có thể chưa có sẵn phần này, nên bạn sẽ phải tự tay tạo nó nha.

Thông số `AAPL,ig-platform-id` là cái để macOS xác định cách driver iGPU tương tác với hệ thống. Bạn có 2 lựa chọn như sau:

| AAPL,ig-platform-id (Thông số) | Comment (Ghi chú) |
| :--- | :--- |
| **`07009B3E`** | Sử dụng khi bạn muốn sử dụng card màn hình onboard (máy bàn) làm cổng xuất hình chính ra màn hình |
| **`00009B3E`** | Phương án thay thế cho mã `07009B3E` nếu cái trên không chạy |
| **`0300C89B`** | Xài cái này khi bạn muốn card màn hình onboard (máy bàn) chỉ chạy ngầm để xử lý tác vụ (như render video), còn việc xuất hình đã có card rời (dGPU) lo, tương tự như cách iMac hoạt động |

* **Lưu ý**: Kể từ bản macOS 10.15.5 trở lên, có vẻ như rất nhiều bạn gặp lỗi đen màn hình khi xài mã `07009B3E`. Nếu bạn cũng bị y chang vậy, hãy thử đổi sang mã `00009B3E` xem có khắc phục được không nhé.

Tụi mình cũng thêm vào 2 thuộc tính nữa là: `framebuffer-patch-enable` và `framebuffer-stolenmem`. Cái đầu tiên dùng để kích hoạt tính năng vá (patch) thông qua kext WhateverGreen.kext, cái thứ hai sử dụng để thiết lập bộ nhớ đồ họa tối thiểu (stolen memory) là 19MB. hường thì mấy cái này hông cần thiết lắm vì mình có thể chỉnh trực tiếp trong BIOS (khuyên chỉnh 64MB), nhưng nếu BIOS máy bạn quá "nghèo nàn" hông có chỗ chỉnh thì bắt buộc phải xài tới mấy bản vá này thôi.

* **Lưu ý**: Với kiểu chạy Headless (tức là xài card rời dGPU để xuất hình, card onboard iGPU chỉ chạy ngầm cho các tác vụ đặc biệt) thì bạn hông cần thêm 2 mục `framebuffer-patch-enable` và `framebuffer-stolenmem`

Cấu hình ví dụ:

| Key (Khóa) | Type (Loại dữ liệu) | Value (Giá trị) |
| :--- | :--- | :--- |
| AAPL,ig-platform-id | Data | `07009B3E` |
| framebuffer-patch-enable | Data | `01000000` |
| framebuffer-stolenmem | Data | `00003001` |

(Đây là ví dụ cho máy bàn chạy chip HD 630, không có card rời và BIOS cũng không có chỗ chỉnh bộ nhớ iGPU)

:::

::: tip PciRoot(0x0)/Pci(0x1C,0x1)/Pci(0x0,0x0)

Mục này liên quan tới bộ điều khiển mạng Intel I225-V 2.5GBe thường thấy trên các dòng mainboard Comet Lake cao cấp. Những gì tụi mình sắp làm ở đây là "đánh lừa" driver I225LM của Apple để nó chịu hỗ trợ con chip mạng I225-V trên máy mình:

| Key (Khóa) | Type (Loại dữ liệu) | Value (Giá trị) |
| :--- | :--- | :--- |
| device-id | Data | `F2150000` |

* **Lưu ý**: Nếu mainboard của bạn hông có chip mạng Intel I225 này thì hông có lý do gì để thêm mục này vô cấu hình hết nha.
* **Lưu ý số 2**: Nếu bạn bị lỗi Kernel Panic (treo máy) liên quan tới kext AppleIntelI210Ethernet, thì có khả năng đường dẫn cổng Ethernet của bạn là `PciRoot(0x0)/Pci(0x1C,0x4)/Pci(0x0,0x0)` đó.

:::

::: tip PciRoot(0x0)/Pci(0x1b,0x0)

`layout-id`

* Sử dụng để nạp mã định danh của codec âm thanh cho kext AppleALC. Bạn cần tự tìm hiểu xem bo mạch chủ của mình xài chip âm thanh (codec) gì để chọn layout phù hợp tại đây: [Danh sách Codec được AppleALC hỗ trợ](https://github.com/acidanthera/AppleALC/wiki/Supported-codecs).
* Hiện tại bạn có thể xóa luôn mục này vì tụi mình hông dùng tới nó ở bước này

Thay vào đó, tụi mình sẽ xài tham số khởi động `alcid=xxx` trong phần NVRAM để điều chỉnh layout âm thanh cho lẹ. Lệnh `alcid`sẽ có quyền ưu tiên cao nhất, đè lên tất cả các thiết lập layout-ID khác. Chi tiết hơn mình sẽ bàn ở trang [Sau cài đặt](https://dortania.github.io/OpenCore-Post-Install/)

:::

### Mục Delete (Loại trừ)

Xóa bỏ các thuộc tính thiết bị (ẩn nó không cho macOS thấy để tránh gây xung đột), với trường hợp của chúng ta hông cần dùng, cứ kệ nó.

## Phần Kernel (Quản lý kext và bổ sung bản vá, cài đặt cách nhân hệ thống hoạt động)

![Kernel](../images/config/config-universal/kernel-modern-XCPM.png)

### Mục Add (Bổ sung kext)

Đây là nơi bạn khai báo: nạp kext nào, thứ tự nạp ra sao và kext đó dành cho kiến trúc CPU nào. Tốt nhất là cứ để ProperTree tự làm việc của nó, nhưng nếu bạn xài CPU 32-bit thì đọc kỹ bên dưới nha:

::: details Giải thích chi tiết

Điểm quan trọng nhất bạn cần nhớ là:

* Thứ tự nạp (Load order)
  * Nhớ giùm mình: mấy con "đệ" (plugin) phải nạp sau "đại ca" (dependency) của nó.
  * Nghĩa là mấy kext như **bắt buộc** phải nằm trên đầu (chạy đầu tiên), rồi mới tới VirtualSMC, AppleALC, WhateverGreen,...

Mẹo: Trong [ProperTree](https://github.com/corpnewt/ProperTree) bạn có thể nhấn tổ hợp phím **Cmd/Ctrl + Shift + R** để nó tự động nhận diện và sắp xếp kext đúng thứ tự luôn cho khỏe cái thân.

* **Kiến trúc (Arc)**
  * Những kiến trúc mà kext đó hỗ trợ.
  * Giá trị thường dùng là `Any` (cái nào cũng chơi), `i386` (32-bit) và `x86_64` (64-bit). Lưu ý là kể từ bản OS X 10.8 là phiên bản 64-bit hoàn toàn nên đừng cài đặt là i386 nếu không là không chạy được đâu.
* **BundlePath**
  * Tên của kext
  * VD: `Lilu.kext`
* **Có kích hoạt hay không (Enabled)**
  * Cái này thì quá rõ rồi, kích hoạt hoặc vô hiệu hóa kext đó.
* **ExecutablePath**
  * Đường dẫn tới file thực thi nằm sâu bên trong kext, bạn có thể kiếm đường dẫn tới file thực thi của kext bằng cách chuột phải và chọn `Show Package Contents`. Đường dẫn thường là `Contents/MacOS/Kext` nhưng một số kext sẽ bị ẩn sau thư mục `Plugin`. Lưu ý là mấy kext chỉ có file plist thì hông cần điền chỗ này.
  * VD: `Contents/MacOS/Lilu`
* **MinKernel**
  * Giới hạn phiên bản nhân (Kernel) thấp nhất của hệ điều hành mà Kext này có thể nạp vô, đọc bảng bên dưới để biết thông số điền cho đúng.
   * VD: Gõ là `12.00.00` cho OS X 10.8
* **MaxKernel**
  * Giới hạn phiên bản nhân (Kernel) thấp nhất của hệ điều hành  mà Kext này có thể nạp vô, đọc bảng bên dưới để biết thông số điền cho đúng.
  * VD: Gõ là `11.99.99`cho Mac OS X 10.7
* **PlistPath**
  * Đường dẫn đến file `info.plist` ẩn bên trong kext.
  * VD: `Contents/Info.plist`

::: details Bảng tra cứu phiên bản Kernel

| Phiên bản OS X | MinKernel (Kernel thấp nhất) | MaxKernel (Kernel cao nhất) |
| :--- | :--- | :--- |
| 10.4 | 8.0.0 | 8.99.99 |
| 10.5 | 9.0.0 | 9.99.99 |
| 10.6 | 10.0.0 | 10.99.99 |
| 10.7 | 11.0.0 | 11.99.99 |
| 10.8 | 12.0.0 | 12.99.99 |
| 10.9 | 13.0.0 | 13.99.99 |
| 10.10 | 14.0.0 | 14.99.99 |
| 10.11 | 15.0.0 | 15.99.99 |
| 10.12 | 16.0.0 | 16.99.99 |
| 10.13 | 17.0.0 | 17.99.99 |
| 10.14 | 18.0.0 | 18.99.99 |
| 10.15 | 19.0.0 | 19.99.99 |
| 11 | 20.0.0 | 20.99.99 |
| 12 | 21.0.0 | 21.99.99 |
| 13 | 22.0.0 | 22.99.99 |
| 14 | 23.0.0 | 23.99.99 |
| 15 | 24.0.0 | 24.99.99 |
| 26 | 25.0.0 | 25.99.99 |

:::

### Mục Emulate (Giả lập thông tin CPU)

Phần này dùng để giả lập (spoof) cho những dòng CPU hông được macOS hỗ trợ chính thức. May mắn là từ bản 10.15.5 trở đi, macOS đã hỗ trợ dòng Comet Lake S rồi nên bạn hông cần phải giả lập gì ở đây hết. Tuy nhiên, với những bạn muốn chạy các bản cũ hơn như High Sierra hoặc Mojave, bạn sẽ cần các thiết lập bên dưới để giả lập thành một model CPU được hỗ trợ (nhưng mà vì mấy vụ này hay gây ra lỗi không ổn định, nên hướng dẫn này sẽ hỏng đi sâu vào cách spoof CPUID đó nha)

### Mục Force (Ép nạp kext) 

Dùng để nạp các kext nằm ngoài phân vùng EFI. Cái này chỉ quan trọng với mấy cái OS đời "cổ đại" khi mà một số kext hông có sẵn trong bộ nhớ đệm (cache) – (ví dụ như IONetworkingFamily trong 10.6).

Với anh em mình thì cứ ngó lơ mục này đi.

### Mục Block (Chặn)

Dùng để chặn hông cho nạp một số kext nhất định. Hông liên quan tới mình, bỏ qua luôn.

### Mục Patch (Vá)

Xài để vá lỗi cho Nhân hệ điều hành (Kernel) lẫn kext.

::: tip Sửa lỗi card mạng I225-V

Mục này liên quan tới chip mạng Intel I225-V 2.5GBe trên các dòng mainboard Comet Lake cao cấp. Ở đây, tụi mình sẽ "phù phép" để driver I225LM của Apple chịu nhận và hỗ trợ con chip I225-V của mình. Tuy nhiên, cách này chỉ cần thiết nếu bạn đang chạy macOS Catalina hoặc Big Sur (cho tới bản 11.3) thôi nha. Bản mới hơn thì bạn có thể bỏ qua được rồi

| Key (Khóa) | Type (Loại dữ liệu) | Value (Giá trị) |
| :--- | :--- | :--- |
| Base | String | __Z18e1000_set_mac_typeP8e1000_hw |
| Comment | String | I225-V patch |
| Count | Number | 1 |
| Enabled | Boolean | True |
| Find | Data | `F2150000` |
| Identifier | String | com.apple.driver.AppleIntelI210Ethernet |
| MinKernel | String | 19.0.0 |
| MaxKernel | String | 20.4.0 |
| Replace | Data | `F3150000` |

* **Lưu ý số 1**: Nếu mainboard của bạn hông xài chip mạng Intel I225 thì đừng thêm mục này vô làm gì cho mất công nha.
* **Lưu ý số 2**: Ngoài những mục nêu trên, mấy khóa (key) còn lại bạn cứ để nguyên giá trị mặc định của nó là được.

:::

### Mục Quirks (Cài đặt chuyên sâu)

::: tip CHI TIẾT

Đây là những cài đặt quan trọng liên quan tới Kernel, anh em mình sẽ chỉnh mấy mục sau:

| Quirk (Cài đặt chuyên sâu) | Enabled (Có kích hoạt hay không) | Comment (Ghi chú) |
| :--- | :--- | :--- |
| AppleXcpmCfgLock | YES | Không cần thiết nếu bạn đã tắt tính năng `CFG-Lock` trong BIOS |
| DisableIoMapper | YES | Không cần thiết nếu bạn đã tắt tính năng `VT-D` trong BIOS |
| LapicKernelPanic | NO | Máy tính HP sẽ cần mở quirk này |
| PanicNoKextDump | YES | |
| PowerTimeoutKernelPanic | YES | |
| XhciPortLimit | YES | Tắt quirk này nếu bạn xài macOS 11.3+ |

:::

::: details Thông tin chuyên sâu hơn

* **AppleCpuPmCfgLock**: NO
  * Bạn cần mở nó lên nếu BIOS của bạn không cho tắt CFG-Lock
  * Chỉ áp dụng cho Ivy Bridge và đời cũ hơn
    * Lưu ý: Broadwell và cũ hơn cũng cần mở cài đặt này nếu cần cài bản 10.10 hoặc cũ hơn
* **AppleXcpmCfgLock**: YES
  * Bạn cần mở nó lên nếu BIOS của bạn không cho tắt CFG-Lock
  * Chỉ áp dụng cho Haswell và đời mới hơn
    * Lưu ý: Đời máy Ivy Bridge-E cũng phải mở mục này vì tụi nó cũng sử dụng cơ chế XCPM tương tự.
* **CustomSMBIOSGuid**: NO
  * Dành cho mấy máy cần vá GUID khi để chế độ UpdateSMBIOSMode là `Custom`. Bình thường chỉ có máy Dell mới cần sử dụng tính năng này.
  * Cài đặt quirk UpdateSMBIOSMode ở chế độ Custom có thể giúp hông "bơm" SMBIOS vào các OS hông phải Apple (VD: Windows), tức là thay vì bơm thông tin giả là một con Mac thiệt cho Windows thấy thì giờ đây bạn vẫn thấy thông tin của máy bạn, nhưng mình hông khuyến khích vì nó làm hư tính năng Bootcamp. Cân nhắc trước khi sử dụng nha!
* **DisableIoMapper**: YES
  * Sử dụng để "ép tắt" VT-D nếu trong BIOS không có cài đặt cho bạn tắt trong BIOS. Cách này ngon hơn xài lệnh `dart=0` nhiều vì bạn vẫn mở được SIP trên bản Catalina.
* **DisableIoMapperMapping**: NO
  * Chỉ cần mở nếu bạn bị lỗi Wi-Fi/Ethernet/Thunderbolt khi bật VT-D và máy có trên 16GB RAM. Mở cài đặt này yêu cầu bạn phải [có bảng DMAR đã được vá](https://dortania.github.io/Getting-Started-With-ACPI/Universal/dmar.html) với các vùng bộ nhớ dành riêng (Reserved Memory Regions) đã bị lọc ra.
  * Tụi mình khuyên bạn nên vô hiệu hóa VT-D, vì đa số trường hợp không ai cần mở cài đặt này
  * Không cần thiết trên bản 13.2.1 và cũ hơn
* **DisableLinkeditJettison**: YES
  * Giúp Lilu và mấy kext khác chạy ổn định hơn mà hông cần dùng tham số khởi động (boot-args) `keepsyms=1`
* **DisableRtcChecksum**: NO
  * Ngăn AppleRTC ghi đè lên checksum (0x58-0x59), dành cho bác nào bị lỗi reset BIOS hoặc máy tự nhảy vào Safe Mode sau khi khởi động lại.
* **ExtendBTFeatureFlags**: NO
 * Hỗ trợ mấy tính năng Continuity cho bạn nào xài card Wi-Fi hông phải của Apple hoặc Fenvi.
* **LapicKernelPanic**: NO
  * Ngăn chặn lỗi kernel panic liên quan tới lệnh ngắt LAPIC trên các nhân CPU phụ (bệnh nổi tiếng của mấy con hạnh phúc), là "thuốc đặc trị" cho mấy dòng máy HP (thường hay bị). Nếu bạn từng xài Clover thì nó chính là mục `Kernel LAPIC` đó. 
* **LegacyCommpage**: NO
  * Giải quyết yêu cầu tập lệnh SSSE3 cho CPU 64-bit (bằng cách giả lập), chủ yếu dành cho mấy con Pentium 4 (VD: đời Prescott).
* **PanicNoKextDump**: YES
  * Cho phép đọc log lỗi khi máy bị lỗi sập hệ thống (Kernel Panic).
* **PowerTimeoutKernelPanic**: YES
  * Sửa lỗi sập hệ thống liên quan tới driver âm thanh kỹ thuật số trên macOS Catalina, đặc biệt là với âm thanh kỹ thuật số.
* **SetApfsTrimTimeout**: `-1`
  * Thiết lập thời gian chờ lệnh TRIM cho ổ SSD. Chỉ áp dụng từ macOS 10.14 trở lên cho mấy cái SSD "dở chứng".
* **XhciPortLimit**: YES
  * Đây chính là bản vá giới hạn 15 cổng USB huyền thoại. Đừng quá tin tưởng nó mà chỉ nên sử dụng tạm thời, tốt nhất là sau khi cài xong bạn nên lập [sơ đồ USB](https://dortania.github.io/OpenCore-Post-Install/usb/) ngay khi có thể.
  * Với macOS 11.3+, [bản vá XhciPortLimit có thể không chạy chính xác](https://github.com/dortania/bugtracker/issues/162). Tụi mình khuyên bạn đọc bài viết này nên tắt ngay cái quirk này trước khi nâng cấp lên bản đó hoặc [lập sơ đồ trong Windows](https://github.com/USBToolBox/tool). Nếu không muốn thực hiện thì bạn chỉ nên cài đặt macOS 11.2.3 trở xuống.

:::

### Mục Scheme (Cấu hình cách nạp Kernel) 

Bạn cài đặt mục này nếu muốn boot các bản OS cũ (VD: 10.4-10.6), đa số anh em có thể bỏ qua nếu chạy hệ điều hành mới hơn, nhưng bạn đang muốn "hoài cổ" thì đọc thêm bên dưới:

::: details Thông tin chuyên sâu hơn

* **FuzzyMatch**: True
  * Bỏ qua kiểm tra checksum của kernelcache, thay vào đó chọn sử dụng bộ nhớ đệm mới nhất hiện có trong hệ điều hành, giúp máy boot nhanh hơn trên bản 10.6.
* **KernelArch**: x86_64
  * Chọn kiến trúc của Kernel (nhân hệ thống) sẽ khởi động, bạn có thể chọn giữa `Auto` (tự động chọn), `i386` (32-bit) và `x86_64` (64-bit).
  * Nếu bạn boot bản cũ cần Kernel 32-bit (VD như 10.4 và 10.5) mình khuyến khích bạn nên đặt giá trị là `Auto` và để macOS tự chọn tùy thuộc SMBIOS bạn đang sử dụng. Đọc bảng sau để biết các giá trị được hỗ trợ:
    * 10.4-10.5 — `x86_64`, `i386` hoặc `i386-user32`
      * `i386-user32` yêu cầu môi trường ứng dụng (userspace) 32-bit, vì vậy bạn sẽ chọn cái này cho CPU 32-bit (hoặc CPU thiếu tập lệnh SSSE3)
      * `x86_64` vẫn sử dụng môi trường hệ thống (kernelspace) 32-bit (do thiết kế của Apple trong giai đoạn này), tuy nhiên kernelspace sẽ sử dụng userspace 64-bit trong phiên bản 10.4/5
    * 10.6 — `i386`, `i386-user32`, hoặc `x86_64`
    * 10.7 — `i386` hoặc `x86_64`
    * 10.8 và mới hơn — `x86_64`
* Lưu ý về việc chọn Kernel: Bạn đừng quá lăn tăn việc chọn Kernel nào vì macOS thời điểm này là một hệ điều hành lai 32/64-bit cực kỳ linh hoạt, nó cho phép bạn chạy Kernel 32-bit nhưng có thể chạy app 64-bit bình thường.
  * Từ 10.4 đến 10.6: Dù Kernelspace có thể là 32-bit, nhưng hệ thống vẫn chạy app 64-bit bình thường. Tốt nhất bạn nên để Kernel tự quyết định (Auto) vì nhiều SMBIOS có CPU 64-bit Apple quy định chỉ được chạy Kernelspace 32-bit nhưng cho phép chạy Userspace 64-bit vì một số vấn đề kỹ thuật (cụ thể như driver đồ họa GMA có vấn đề trên Kernel 64-bit).
  * Từ bản 10.7: Tuy vẫn còn Kernel 32-bit cho một số máy, nhưng Apple đã chính thức "khai tử" Userspace 32-bit. Cái này nghĩa là hệ điều hành bắt buộc phải chạy trên CPU 64-bit, nên những dòng chip 32-bit thuần như Core Duo (kiến trúc Yonah) đành phải "dừng cuộc chơi" tại đây.
  * Từ bản 10.8: Hệ điều hành chính thức loại bỏ Kernel 32-bit, tuy nhiên vẫn hỗ trợ chạy app 32-bit cho tới 10.14. 

* **KernelCache**: Auto
  * Thiết lập loại bộ nhớ cache của kernel được sử dụng, chủ yếu hữu ích cho việc gỡ lỗi, vì vậy tụi mình khuyên dùng giá trị `Auto` để được hỗ trợ tốt nhất.

:::

## Phần Misc (Cài đặt cách OpenCore chạy theo ý muốn của bạn)

![Misc](../images/config/config-universal/misc.png)

### Mục Boot (Khởi động)

::: tip CHI TIẾT

| Quirk (Cài đặt chuyên sâu) | Enabled (Có kích hoạt hay không) | Comment (Ghi chú) |
| :--- | :--- | :--- |
| HideAuxiliary | YES | Nhấn phím dấu cách (Space) để hiện mục Recovery và các mục phụ khác |

:::

::: details Thông tin chuyên sâu hơn

* **HideAuxiliary**: YES
  * Cài đặt này sẽ giấu bớt mấy cái "râu ria" không liên quan đến ổ đĩa chứa hệ điều hành chính, chẳng hạn như mục để bạn vào chế độ Recovery của macOS hoặc các công cụ trong màn hình chọn của OpenCore. Cái hay của nó là giúp menu boot nhìn gọn đẹp hơn và cải thiện tốc độ khởi động trên các máy tính có nhiều ổ cứng. Bạn có thể nhấn phím dấu cách trong màn hình chọn để hiển thị các mục này.

:::

### Phần Debug (gỡ lỗi)

::: tip CHI TIẾT

Cực kỳ hữu ích khi máy bị treo lúc boot OpenCore (Mình sẽ mở hết *trừ cái* `DisplayDelay`):

| Quirk (Cài đặt chuyên sâu) | Enabled (Có kích hoạt hay không) |
| :--- | :--- |
| AppleDebug | YES |
| ApplePanic | YES |
| DisableWatchDog | YES |
| Target | 67 |

:::

::: details Thông tin chuyên sâu hơn

* **AppleDebug**: YES
  * Mở chức năng ghi lại log của boot.efi, rất hữu ích trong quá trình gỡ lỗi. Lưu ý rằng cài đặt này chỉ có tác dụng trên bản 10.15.4 và mới hơn
* **ApplePanic**: YES
  * Cố gắng ghi log lỗi Kernel Panic vào ổ cứng khi có thể
* **DisableWatchDog**: YES
  * Tắt tính năng "chó canh cổng" (bộ đếm thời gian điện tử) của UEFI, giúp vượt qua mấy lỗi treo lúc mới khởi động
* **DisplayLevel**: `2147483650`
  * Hiển thị nhiều thông tin chi tiết để gỡ lỗi (cần bản Debug của OpenCore để đạt hiệu quả cao nhất)
* **SysReport**: NO
  * Hữu ích cho việc gỡ lỗi, ví dụ như trích xuất bảng ACPI.
  * Ghi nhớ rằng tính năng này được giới hạn chỉ chạy trên phiên bản DEBUG của OpenCore
* **Target**: `67`
  * Hiển thị nhiều thông tin, báo cáo chi tiết để gỡ lỗi (cần bản Debug của OpenCore để đạt hiệu quả cao nhất)

Những giá trị này dựa trên những giá trị được tính toán sẵn trong trang [Gỡ lỗi OpenCore](../troubleshooting/debug.md)

:::

### Phần Security (bảo mật)

::: tip CHI TIẾT

Phần bảo mật là một trong những phần cực kỳ quan trọng, **cấm bỏ qua nha**. Mình sẽ chỉnh mấy mục sau:

| Quirk (Cài đặt chuyên sâu) | Enabled (Có kích hoạt hay không) | Comment (Ghi chú) |
| :--- | :--- | :--- |
| AllowSetDefault | YES | |
| BlacklistAppleUpdate | YES | |
| ScanPolicy | 0 | |
| SecureBootModel | Default | Cứ để giá trị là `Default` để OpenCore tự động thiết lập giá trị chính xác tương ứng với SMBIOS của bạn. Trang tiếp theo sẽ trình bày chi tiết hơn về cách thiết lập tính năng này |
| Vault | Optional | Đây là một cài đặt dạng "từ khóa", hông phải là "tùy chọn" muốn điền hay không điền cũng được đâu. Hông điền đúng `Optional` là hông boot được đâu đó, lưu ý rằng nó phân biệt chữ hoa chữ thường |

:::

::: details Thông tin chuyên sâu hơn

* **AllowSetDefault**: YES
  * Cho phép bạn nhấn tổ hợp phím `CTRL+Enter` hoặc `CTRL+Index` để chọn ổ cứng boot mặc định ngay màn hình chọn hệ điều hành.
* **ApECID**: 0
  * Chức năng này sử dụng để trích xuất mã định danh khởi động an toàn của riêng máy bạn, hiện tại không nên sử dụng do 1 lỗi bug có trong trình cài đặt macOS, vì vậy mình đặc biệt khuyến khích bạn nên để nguyên cài đặt mặc định.
* **AuthRestart**: NO
  * Cho phép khởi động lại FileVault 2 có sẵn xác thực, do đó bạn không cần nhập mật khẩu máy khi khởi động lại. Tính năng này có thể coi là một rủi ro bảo mật nên tùy theo bạn có muốn sử dụng hay không.
* **BlacklistAppleUpdate**: YES
  * Mở cài đặt này để ngăn chặn macOS cập nhật firmware (vi chương trình) trên máy tính không phải của Apple, như một lớp bảo vệ bổ sung vì macOS Big Sur không còn sử dụng biến `run-efi-updater` nữa. macOS có xu hướng cập nhật firmware của máy lên bản mới được đi kèm trong bộ cài, với máy tính không mang nhãn hiệu của Apple đây là 1 tính năng rất là tai hại, có thể gây lỗi trong quá trình cài đặt hoặc thậm chí biến máy thành cục gạch.

* **DmgLoading**: Signed
  * Bảo đảm chỉ có file DMG đã được ký số từ Apple mới được khởi động
* **ExposeSensitiveData**: `6`
  * Hiển thị nhiều thông tin, báo cáo chi tiết để gỡ lỗi (cần bản Debug của OpenCore để đạt hiệu quả cao nhất)
* **Vault**: `Optional`
  * Tạm thời chúng ta chưa cần sử dụng tính năng két sắt nên bỏ qua cài đặt này, **máy sẽ không boot được nếu bạn chưa thiết lập những thành phần cần thiết mà cài đặt giá trị là Secure**
  * Đây là một cài đặt dạng "từ khóa", hông phải là "tùy chọn" muốn điền hay không điền cũng được đâu. Hông điền đúng `Optional` là hông boot được đâu đó, lưu ý rằng nó phân biệt chữ hoa chữ thường
* **ScanPolicy**: `0`
  * Giá trị `0` cho phép hiện hình toàn bộ ổ đĩa có hệ điều hành, vui lòng tham khảo mục [Bảo mật](https://dortania.github.io/OpenCore-Post-Install/universal/security.html) để biết thêm chi tiết. **Bạn sẽ không boot được vào bộ cài USB nếu để cài đặt mặc định của file sample (là 1 giá trị khác)**
* **SecureBootModel**: Default
  * Quản lý tính năng Secure Boot (khởi động an toàn) của Apple trên macOS, vui lòng tham khảo mục [Bảo mật](https://dortania.github.io/OpenCore-Post-Install/universal/security.html) để biết thêm chi tiết. Lưu ý với bạn đọc đang xài card NVIDIA mà cần cài Web Driver để chạy được, bạn vui lòng thiết lập giá trị là Disabled để có thể cài đặt Web Driver nha. 
  * Lưu ý: Bạn đọc khi nâng cấp OpenCore lên phiên bản mới khi macOS đã được cài đặt, trong một số trường hợp hy hữu có thể dẫn tới lỗi khởi động sớm khi cài đặt trên đang được mở. Để khắc phục, bạn đọc tại đây: [Bị treo ở OCB: LoadImage failed - Security Violation (Lỗi bảo mật khi nạp file khởi động)](/troubleshooting/extended/kernel-issues.md#bi-treo-o-ocb-loadimage-failed-security-violation-loi-bao-mat-khi-nap-file-khoi-đong)

:::

### Mục Serial (Cấu hình cổng nối tiếp)

Sử dụng để gỡ lỗi qua cổng nối tiếp (Cứ để mặc định).

### Mục Tools (Bổ sung, quản lý những bộ công cụ riêng của OpenCore)

Bạn sẽ cài đặt mục này để có thể sử dụng mấy cái công cụ của OC để gỡ lỗi như Shell. Nếu bạn xài tính năng Snapshot của ProperTree, nó sẽ tự thêm mấy cái này vô cho bạn.

### Mục Entries (Bổ sung những đường dẫn khởi động ngoại lai)

Sử dụng để thêm thủ công mấy cái đường dẫn boot "lạ quẻ" mà OpenCore hông tự tìm thấy được. Thường thì mình hông cần đụng tới.

Sẽ không hướng dẫn chi tiết tại đây, bạn có nhu cầu vui lòng đọc mục 8.6 của tệp [Configuration.pdf](https://github.com/acidanthera/OpenCorePkg/blob/master/Docs/Configuration.pdf) để biết thêm chi tiết.

## Phần NVRAM (Chỉ định các cài đặt quan trọng để macOS có thể khởi động)

![NVRAM](../images/config/config-universal/nvram.png)

### Mục Add (Bổ sung thuộc tính NVRAM)

::: tip 4D1EDE05-38C7-4A6A-9CC6-4BCCA8B38C14

Xài cái này để chỉnh độ giãn nở giao diện (UI scaling) của OpenCore. Để mặc định là tốt rồi. Xem phần chi tiết bên dưới để biết thêm nha.

:::

::: details Thông tin chuyên sâu hơn

Đường dẫn Booter, bạn sẽ xài cái này để tùy biến giao diện lúc boot:

* **DefaultBackgroundColor**: Quyết định màu nền khởi động mà file boot.efi sẽ sử dụng.
  * `00000000`: Màu đen (mặc định)
  * `BFBFBF00`: Màu xám nhạt (giống những con Mac được sản xuất từ năm 2014 trở về trước)

:::

::: tip 4D1FDA02-38C7-4A6A-9CC6-4BCCA8B30102

Đây là mã GUID của NVRAM trong OpenCore, cái này sẽ quan trọng cho mấy bạn cần tới RTCMemoryFixup.

:::

::: details Thông tin chuyên sâu hơ

* **rtc-blacklist**: <>
  * Sử dụng kết hợp với kext RTCMemoryFixup, đọc tại đây để biết thêm thông tin: [Sửa lỗi RTC](https://dortania.github.io/OpenCore-Post-Install/misc/rtc.html#finding-our-bad-rtc-region)
  * Đa số anh em mình cứ ngó lơ phần này cũng hông sao

:::

::: tip 7C436110-AB2A-4BBB-A880-FE41995C9F82

Mã bitmask cho tính năng Bảo vệ toàn vẹn hệ thống (SIP)

* **Những cái tham số khởi động (boot-args) thông dụng**:

| boot-args (Tham số khởi động) | Description (Mô tả) |
| :--- | :--- |
| **-v** | Kích hoạt chế độ chi tiết (Verbose). Nó sẽ hiện mấy dòng chữ chạy "vèo vèo" thay vì cái logo Táo và thanh tiến trình. Đây là món "bảo bối" của dân Hackintosh để nhìn thấu bên trong quá trình boot, giúp bắt bệnh kext nào đang gây lỗi. |
| **debug=0x100** | Vô hiệu hóa tính năng "chó canh cổng" (watchdog) của macOS để máy hông tự khởi động lại khi bị sập (kernel panic). Nhờ vậy bạn có thể *vớt vát* được ít thông tin lỗi để tìm đường mà sửa. Lưu ý rằng nó khác với hệ thống watchdog của UEFI nha. |
| **keepsyms=1** | "Cặp bài trùng" với debug=0x100, lệnh cho hệ điều hành in luôn chi tiết lỗi khi sập máy (thay vì hiện những mã HEX vô nghĩa). Cái này giúp bạn soi kỹ hơn nguyên nhân gây hệ thống bị "đột tử". |
| **alcid=1** | Xài để thiết lập layout-id cho kext âm thanh AppleALC, đọc thêm tại [Những codec âm thanh được hỗ trợ](https://github.com/acidanthera/applealc/wiki/supported-codecs) để xem máy mình xài layout nào cho chuẩn nha. Thông tin chi tiết hơn về vấn đề này được đề cập trong phần sau. [Trang sau khi cài đặt OpenCore](https://dortania.github.io/OpenCore-Post-Install/) |

* **Tham số khởi động dành riêng cho card mạng cụ thể**:
| boot-args (Tham số khởi động) | Description (Mô tả) |
| :--- | :--- |
| **e1000=0** | Lệnh này giúp chặn driver `com.apple.DriverKit-AppleEthernetE1000` (driver kiểu mới DEXT của Apple) hông cho nó nhận diện con chip Intel I225-V trên các mainboard Comet Lake cao cấp. Thay vào đó, nó ép hệ thống phải load driver kext kiểu cũ để chạy.<br/>Lệnh này thường là tùy chọn (hông bắt buộc) vì đa số các mainboard đều chạy tốt với driver DEXT mới. 
Tuy nhiên, nó lại là bắt buộc đối với mainboard Gigabyte và một số hãng khác, vì driver DEXT trên mấy main này hay gây ra lỗi treo máy.<br/>Nếu mainboard của bạn hông xài chip I225-V thì hông cần thêm lệnh này vô làm gì nha.<br/><br/>Nếu bạn xài macOS 12.2.1 trở về trước, hãy dùng lệnh `dk.e1000=0` thay thế nha. |

* **Tham số khởi động dành riêng cho những dòng card màn hình cụ thể**:

| boot-args (Tham số khởi động) | Description (Mô tả) |
| :--- | :--- |
| **agdpmod=pikera** | Sử dụng để vô hiệu hóa việc kiểm tra ID bo mạch trên một số dòng card màn hình kiến trúc Navi của AMD (dòng RX 5000 & 6000), nếu bạn xài 1 trong 2 dòng card trên thì nên bổ sung nếu không máy tính sẽ bị lỗi đen màn hình sau khi khởi động. **Không sử dụng boot-args này nếu không phải card Navi** (VD: card màn hình kiến trúc Polaris hoặc Vega không cần xài) |
| **-radcodec** | Bạn xài tham số này để cho phép các GPU AMD không được hỗ trợ chính thức (phải bơm thông tin giả lập để có thể chạy) có khả năng sử dụng Bộ mã hóa video phần cứng (Hardware Video Encoder) |
| **radpg=15** | Xài cái này để vô hiệu hóa một số chế độ tiết kiệm điện không tương tích với macOS, cần thiết để khởi tạo thành công dòng card AMD dựa trên kiến ​​trúc Cape Verde. |
| **unfairgva=1** | Sử dụng để khắc phục sự cố DRM phần cứng trên các GPU AMD được hỗ trợ. |
| **nvda_drv_vrl=1** | Xài cái này để kích hoạt NVIDIA Web Drivers trên card màn hình kiến trúc Maxwell và Pascal của NVIDIA trong macOS Sierra và High Sierra |
| **-wegnoegpu** | Xài để vô hiệu hóa tất cả các card đồ họa rời và chỉ giữ lại card màn hình onboard tích hợp (Intel iGPU) của CPU. Lệnh này cực kỳ hữu ích cho những bạn muốn lên đời macOS cao hơn nhưng card rời (dGPU) lại hông được hỗ trợ. |

* **csr-active-config**: `00000000`
  * Thiết lập cho tính năng 'Bảo vệ toàn vẹn hệ thống' (SIP). Bình thường mình khuyên nên chỉnh cái này bằng lệnh `csrutil` trong chế độ Recovery của macOS thì hay hơn.
  * Giá trị mặc định của csr-active-config là `00000000`, có nghĩa là đang kích hoạt System Integrity Protection. Bạn có thể đổi giá trị khác nhưng mình khuyên nên để nguyên vậy cho nó bảo mật. Cần tắt thì đọc ở đây nha: [Vô hiệu hóa SIP](../troubleshooting/extended/post-issues.md#vo-hieu-hoa-sip)

* **run-efi-updater**: `No`
  * Ngăn Apple cài mấy bản cập nhật firmware "chỉ dành cho máy Mac thiệt" làm lỗi thứ tự khởi động. Cái này quan trọng vì mấy cái bản cập nhật đó chỉ dành cho máy Mac, máy mình cài vô không chừng đi "bán muối" luôn á.

* **prev-lang:kbd**: <>
  * Dùng cho bàn phím hông phải hệ chữ Latin, cài đặt theo định dạng `lang-COUNTRY:keyboard`, nên để trống nếu có thể, tuy nhiên bạn cũng có thể cài đặt loại bàn phím mặc định. (**Mặc định trong tệp Sample là tiếng Nga nên bạn cứ để trống cho lành**):
  * Bàn phím chuẩn Hoa Kỳ: `en-US:0`(tức là giá trị `656e2d55533a30` trong mã HEX)
  * Danh sách đầy đủ bạn có thể tìm thấy tại đây: [AppleKeyboardLayouts.txt](https://github.com/acidanthera/OpenCorePkg/blob/master/Utilities/AppleKeyboardLayouts/AppleKeyboardLayouts.txt)
  * Mẹo số 1: Bạn có thể đổi kiểu của `prev-lang:kbd` sang kiểu dữ liệu String (dữ liệu chuỗi) để có thể gõ trực tiếp `en-US:0` thay vì mắc công chuyển sang mã HEX
  * Mẹo số 2: Nếu bạn để trống mục `prev-lang:kbd` (VD: `<>`) macOS sẽ hiện cái bảng chọn ngôn ngữ ngay trong lần boot đầu tiên.

| Khóa (Key) | Loại (Type) | Mô tả (Description) |
| :--- | :--- | :--- |
| prev-lang:kbd | String | en-US:0 |

:::

### Mục Delete (loại trừ)

::: tip THÔNG TIN

Xài để ép hệ thống viết lại các biến NVRAM. Lưu ý là mục `Add` **sẽ hông ghi đè** lên những giá trị đã có sẵn, nên mấy thứ như `boot-args` bạn đừng đụng vô đây. Với tụi mình thì chỉ chỉnh cái này thôi:

| Quirk (Cài đặt chuyên sâu) | Enabled (Có kích hoạt hay không) |
| :--- | :--- |
| WriteFlash | YES |

:::

::: details Thông tin chuyên sâu hơn

* **LegacySchema**
  * Sử dụng để gán các biến NVRAM, đi kèm với `OpenVariableRuntimeDxe.efi`. Chỉ dành cho mấy máy hông có NVRAM tương tích (native).

* **WriteFlash**: YES
  * Cho phép ghi vào bộ nhớ flash cho tất cả các biến đã thêm.

:::

## Phần PlatformInfo (Bổ sung thông tin giả lập máy Mac, chọn SMBIOS phù hợp) 

![PlatformInfo](../images/config/config.plist/cometlake/smbios.png)

::: tip Info

Để thiết lập thông số SMBIOS, anh em mình sẽ xài một app của lập trình viên tài ba CorpNewt có tên là [GenSMBIOS](https://github.com/corpnewt/GenSMBIOS) application.

Lấy ví dụ cho đời Comet Lake mình sẽ chọn SMBIOS iMac20,1 SMBIOS - chọn vậy là để tối ưu tính tương thích đó. Có 2 loại SMBIOS chính cho phần cứng đời này nha:

| SMBIOS | Phần cứng |
| :--- | :--- |
| iMac20,1 | Dành cho chip i7-10700K trở xuống (nghĩa là các dòng CPU có 8 nhân trở xuống) |
| iMac20,2 | Dành cho chip i9-10850K trở lên (nghĩa là các dòng CPU có 10 nhân trở lên) |

Mở GenSMBIOS lên, chọn số 1 để tải MacSerial và số 3 để chọn SMBIOS. Bạn sẽ nhận được kết quả kiểu như vầy:

```sh
  #######################################################
 #               iMac20,1 SMBIOS Info                  #
#######################################################

Type:         iMac20,1
Serial:       C02XG0FDH7JY
Board Serial: C02839303QXH69FJA
SmUUID:       DBB364D6-44B2-4A02-B922-AB4396F16DA8
```

* **Lưu ý**: Hiện tại công cụ MacSerial hông có hỗ trợ hệ điều hành Linux. Vì vậy, bạn bắt buộc phải dùng máy chạy Windows hoặc macOS để tạo các giá trị định danh (như số Serial) cho máy mình nha.

Copy cái `Type` bỏ vô mục Generic -> SystemProductName.

Copy cái `Serial` bỏ vô mục Generic -> SystemSerialNumber.

Copy cái `Board Serial` bỏ vô mục Generic -> MLB.

Copy cái `SmUUID` bỏ vô mục Generic -> SystemUUID.

Với phần Generic -> ROM, bạn có thể lấy số ROM của máy Mac xịn, hoặc lấy địa chỉ MAC của card mạng máy mình, hay quất đại một dãy số ngẫu nhiên nào đó (miễn là 6 byte). Trong bài này mình sẽ sử dụng `11223300 0000`. Cài xong rồi thì qua trang [Sửa lỗi iServices](https://dortania.github.io/OpenCore-Post-Install/universal/iservices.html) để tìm địa chỉ MAC thật nha

**Nhớ kỹ: Bạn cần số Serial không hợp lệ! Nghĩa là khi gõ Serial vô trong [trang kiểm tra của Apple](https://checkcoverage.apple.com), nó phải báo là: "Unable to check coverage for this serial number." (Không thể kiểm tra thông tin bảo hành của số sê-ri này) thì mới chuẩn bài nha.**

**Automatic**: YES

* Nó sẽ tự tạo PlatformInfo dựa trên mục Generic thay vì mấy mục DataHub, NVRAM hay SMBIOS lẻ tẻ.

:::

### Mục Generic (Cài đặt cách giả lập máy Mac)

::: details Thông tin chuyên sâu hơn

* **AdviseFeatures**: NO
  * Bạn mở cài đặt này khi phân vùng EFI không phải là phân vùng đầu tiên trong ổ cứng (cài Windows rất hay bị)

* **MaxBIOSVersion**: NO
  * Đánh giả số phiên bản BIOS lên phiên bản mới nhất để né mấy bản update firmware khi cài đặt Big Sur+. Chỉ xài cài đặt này trên máy Mac thiệt.

* **ProcessorType**: `0`
  * Đặt giá trị là `0` để nó tự nhận diện loại CPU, tuy nhiên bạn cũng có thể độ chế tên CPU nếu đổi giá trị này. Đọc thêm [AppleSmBios.h](https://github.com/acidanthera/OpenCorePkg/blob/master/Include/Apple/IndustryStandard/AppleSmBios.h) để biết bạn có thể chọn những giá trị nào

* **SpoofVendor**: YES
  * Đổi tên hãng sản xuất thành Acidanthera. Đừng dại mà để là Apple nha, dễ lỗi lắm

* **SystemMemoryStatus**: Auto
  * Khai báo RAM là loại hàn chết hay có thể tháo rời. Cái này để cho đẹp thôi nên cứ để `Auto`

* **UpdateDataHub**: YES
  * Cho phép cập nhật trường thông tin Data Hub

* **UpdateNVRAM**: YES
  * Cho phép cập nhật trường thông tin NVRAM 

* **UpdateSMBIOS**: YES
  * Cho phép cập nhật trường thông tin SMBIOS 

* **UpdateSMBIOSMode**: Create
  * Thay thế các bảng thông tin bằng bộ nhớ EfiReservedMemoryType mới. Nếu bạn cần cài đặt `Custom` trên máy Dell thì nhớ là phải mở quirk `CustomSMBIOSGuid` nha
  * Lưu ý: Nếu để `Custom` cùng với quirk `CustomSMBIOSGuid` có thể chặn hông cho "bơm" SMBIOS vào các hệ điều hành hông phải của Apple, tuy nhiên tụi mình hông khuyến khích vì nó sẽ làm hư tính năng Bootcamp. Cân nhắc trước khi sử dụng nha!

:::

## Phần UEFI (quản lý các driver, bổ sung thêm tính năng hoặc điều chỉnh cần thiết liên quan tới firmware)

![UEFI](../images/config/config-universal/aptio-v-uefi.png)

**ConnectDrivers**: YES

* Cài đặt này dùng để ép hệ thống nạp các driver có đuôi .efi. Nếu bạn chuyển sang NO, OpenCore sẽ tự động kết nối các driver UEFI đã thêm vào. Việc này có thể giúp máy boot nhanh hơn một xíu, nhưng không phải driver nào cũng tự kết nối được. Ví dụ: một số driver định dạng ổ cứng (file system) có thể sẽ hông nạp được đâu nha.

### Mục Drivers (Quản lý, bổ sung driver của firmware)

Bạn hãy thêm các file driver .efi của mình vào đây.

Những driver trước tiên nên có ở đây là:

* HfsPlus.efi
* OpenRuntime.efi

::: details Thông tin chuyên sâu hơn

| Khóa (Key) | Loại (Type) | Mô tả (Description) |
| :--- | :--- | :--- |
| Path | String | Đường dẫn của file tính từ thư mục `OC/Drivers` |
| LoadEarly | Boolean | Nạp driver sớm trước khi thiết lập NVRAM. Chỉ nên kích hoạt cho `OpenRuntime.efi` và `OpenVariableRuntimeDxe.efi` nếu bạn đang xài NVRAM giả lập (legacy). |
| Arguments | String | Một số driver cho phép thêm các tham số phụ, bạn sẽ điền ở đây. |

:::

### Mục APFS (Cài đặt riêng cho ổ cứng APFS)

Mặc định, OpenCore chỉ nạp driver APFS từ bản macOS Big Sur trở lên. Nếu bạn đang boot macOS Catalina hoặc cũ hơn, bạn cần phải chỉ định phiên bản/ngày/tháng phát hành tối thiểu của APFS (Min version/date).
Nếu hông chỉnh cái này, OpenCore có thể không tìm thấy phân vùng bạn đã cài macOS đâu đó!

Với macOS Sierra và những hệ điều hành cũ hơn sử dụng HFS thay vì APFS. Bạn có thể bỏ qua phần này nếu định cài mấy bản macOS "đồ cổ" đó.

::: tip Các phiên bản APFS

Bạn cần phải điền cả 2 mục MinVersion và MinDate nếu bạn muốn thay đổi phiên bản tối thiểu.

| Phiên bản macOS | Min Version (Phiên bản tối thiểu) | Min Date (Ngày phát hành tối thiểu) |
| :------------ | :---------- | :------- |
| High Sierra (`10.13.6`) | `748077008000000` | `20180621` |
| Mojave (`10.14.6`) | `945275007000000` | `20190820` |
| Catalina (`10.15.4`) | `1412101001000000` | `20200306` |
| Không giới hạn | `-1` | `-1` |

Bạn cũng có thể cài đặt giá trị là -1 để OpenCore hiển thị tất cả ổ đĩa APFS mà không cần thông qua bước kiểm tra.
:::

### Mục Audio (Âm thanh khởi động)

Phần này liên quan đến thiết lập AudioDxe (âm thanh khởi động lúc mới mở máy giống như Mac thiệt), tụi mình sẽ tạm thời bỏ qua (cứ để mặc định). Lưu ý là cái này hông liên quan gì đến việc có âm thanh bên trong macOS đâu nha.

* Để tìm hiểu sâu hơn về cách sử dụng AudioDxe và phần Âm thanh, mời bạn đọc thêm trang Sau cài đặt: [Bổ sung GUI (giao diện OpenCore) và âm thanh khởi động](https://dortania.github.io/OpenCore-Post-Install/)

### Mục Input (Nhập liệu)

Phần này liên quan đến việc sửa lỗi "bắc cầu" bàn phím cho boot.efi để có thể sử dụng FileVault và các phím tắt, Cứ để mặc định hết đi bạn, vì tụi mình hông có nhu cầu dùng tới mấy cái tùy chọn lách lỗi (quirks) ở đây đâu. Xem thêm chi tiết tại đây nha: [Bảo mật và FileVault](https://dortania.github.io/OpenCore-Post-Install/)

### Mục Output (Xuất hình)

Liên quan đến cách OpenCore hiển thị hình ảnh. Cứ để mặc định hết đi bạn, vì tụi mình hông cần dùng tới mấy cái "cài đặt chuyên sâu" này đâu.

::: details Thông tin chuyên sâu hơn

| Output (Đầu ra) | Value (Giá trị) | Comment (Hướng dẫn) |
| :--- | :--- | :--- |
| UIScale | `0` | Giá trị `0` tự động nhận diện dựa trên độ phân giải.<br/>Giá trị `-1` giữ nguyên độ phân giải không đổi.<br/> Giá trị `1` cho tỉ lệ phóng to 1x cho màn hình thường.<br/>Giá trị `2` cho tỉ lệ phóng to 2x cho màn hình HiDPI |

:::

### Mục ProtocolOverrides (Ghi đè giao thức)

Phần này sẽ dành cho máy ảo, máy Mac đời cũ và những bạn có nhu cầu sử dụng FileVault. Xem thêm chi tiết tại đây: [Bảo mật và FileVault](https://dortania.github.io/OpenCore-Post-Install/)

### Mục Quirks (Cài đặt chuyên sâu)

::: tip CHI TIẾT

Phần này gồm các cài đặt chuyên sâu giúp xây dựng môi trường UEFI phù hợp với macOS. Với tụi mình thì sẽ chỉnh mấy mục sau:

| Quirk (Cài đặt chuyên sâu) | Enabled (Được kích hoạt hay không) | Comment (Ghi chú) |
| :--- | :--- | :--- |
| UnblockFsConnect | NO | Mở cài đặt này nếu máy bạn là máy HP |

:::

::: details Thông tin chuyên sâu hơn

* **DisableSecurityPolicy**: NO
  * Vô hiệu hóa chính sách bảo mật của nền tảng trong firmware. Khuyên dùng cho mấy cái firmware "dở chứng" mà dù đã tắt Secure Boot rồi vẫn hông cho nạp driver của bên thứ ba
  * Nếu bạn xài máy Microsoft Surface thì nên bật cái này lên nha

* **RequestBootVarRouting**: YES
  * Chuyển hướng AptioMemoryFix từ `EFI_GLOBAL_VARIABLE_GUID` sang `OC_VENDOR_VARIABLE_GUID`. Giúp ngăn firmware tự ý xóa các mục khởi động. Khuyên bạn nên mở cài đặt này trên mọi hệ thống Hackintosh để việc cài đặt cập nhật phần mềm hay bảng điều chỉnh Ổ đĩa khởi động (Startup Disk) chạy chính xác.

* **UnblockFsConnect**: NO
  * Một số firmware chặn các phân vùng bằng cách mở tụi nó ở chế độ "By Driver", khiến các giao thức File System của OpenCore phụ trách hông nạp được. Cài đặt này thường cần sử dụng cho máy HP khi hông thấy ổ cứng nào hiện ra trong danh sách.

:::

### Mục ReservedMemory (Bộ nhớ dự phòng)

Sử dụng để "cấm" hệ điều hành đụng vào một số vùng nhớ nhất định. Thường dành cho iGPU đời Sandy Bridge hoặc máy bị lỗi RAM. Cách sử dụng mục này hông nằm trong phạm vi hướng dẫn này nha.

## Tổng kết

Vậy là xong rồi đó! Giờ bạn có thể lưu file lại và chép nó vào thư mục EFI theo đường dẫn EFI/OC.

Với những bạn gặp lỗi lúc boot, nhớ đọc kỹ [phần Khắc phục sự cố](../troubleshooting/troubleshooting.md) trước tiên. Nếu vẫn chưa tìm được câu trả lời thì tụi mình còn rất nhiều nguồn hỗ trợ khác nè:

* [r/Hackintosh Subreddit](https://www.reddit.com/r/hackintosh/)
* [r/Hackintosh Discord](https://discord.gg/2QYd7ZT)

## Cài đặt BIOS chung cho nền tảng Intel 

* Lưu ý: Một số cài đặt có thể hông xuất hiện trong firmware máy bạn đâu. Mình khuyên bạn cứ tìm cái nào giống nhất thì chỉnh, đừng quá lo lắng nếu máy bạn thiếu nhiều mục trong đây nha.

### Vô hiệu hóa những tính năng sau

* Fast Boot (Khởi động nhanh)
* Secure Boot (Khởi động an toàn)
* Cổng Serial/COM (cổng nối tiếp)
* Cổng Parallel (cổng song song)
* VT-d (bạn có thể mở nó lại nếu đã cài đặt `DisableIoMapper` sang YES)
* Compatibility Support Module (CSM) (**Bạn cần phải tắt trong đa số trường hợp, Lỗi card màn hình giống như `gIO` rất hay xảy ra nếu mở cái này**)
* Thunderbolt (Nên TẮT trong quá trình cài đặt ban đầu, vì cổng này rất dễ gây lỗi nếu hông được vá chuẩn chỉnh ngay từ đầu)
* Intel SGX (Tính năng bảo mật của Intel)
* Intel Platform Trust (Tính năng bảo mật nhúng của Intel)
* CFG Lock (Chống ghi MSR 0xE2)(**Mục này BẮT BUỘC PHẢI TẮT. Nếu bạn tìm nát cái BIOS mà hông thấy tùy chọn này đâu, thì hãy cài đặt (YES) mục `AppleCpuPmCfgLock` trong phần Kernel -> Quirks. Lưu ý kỹ nha: máy Hack của bạn sẽ không thể nào boot được nếu cái CFG-Lock này còn đang mở đó!**)

### Kích hoạt những tính năng sau

* VT-x (Chính là tính năng mang khả năng ảo hóa)
* Above 4G Decoding (Cho phép các thiết bị sử dụng vùng nhớ trên 4GB, sẽ giải thích chi tiết hơn ở phần sửa KASLR)
* Lưu ý cho các dòng BIOS từ 2020 trở đi: Khi bạn mở chức năng Above 4G, tùy chọn Resizable BAR Support có thể sẽ xuất hiện trên một số dòng mainboard Z490 hoặc mới hơn. Nếu bạn chọn bật tính năng này, hãy nhớ đảm bảo là mục Booter -> Quirks -> ResizeAppleGpuBars trong file config của bạn đã được chỉnh thành `0` nha.
* Hyper-Threading (Tính năng siêu phân luồng)
* Execute Disable Bit (Tính năng bảo mật của CPU)
* EHCI/XHCI Hand-off (Cho phép chuyển giao quyền quản lý cổng USB từ BIOS sang hệ điều hành)
* OS type (lọai hệ điều hành): Windows 8.1/10 UEFI Mode (Một số bo mạch sẽ yêu cầu chọn "Other OS" là giải pháp thay thế)
* DVMT Pre-Allocated (cấp bộ nhớ cho card màn hình onboard): 64MB hoặc lớn hơn thì càng tốt
* SATA Mode (chế độ ổ cứng SATA): AHCI

# Xong xuôi hết rồi thì mình cần chỉnh thêm vài giá trị phụ nữa. Mời bạn qua [trang Khởi động An toàn của Apple](../config.plist/security.md)
