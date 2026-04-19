#!/usr/bin/env sh

# Dừng chạy nếu gặp lỗi
set -e

# Lệnh build ra file tĩnh (HTML)
npm run build

# Truy cập vào thư mục vừa build xong
cd docs/.vuepress/dist

# Khởi tạo git tạm thời cho thư mục này
git init
git add -A
git commit -m 'deploy'

# Đẩy code lên nhánh gh-pages
# Thay <USERNAME> bằng baokhanhwithfriends
# Thay <REPO> bằng Huong-dan-cai-dat-OpenCore
git push -f https://github.com/baokhanhwithfriends/Huong-dan-cai-dat-OpenCore.git master:gh-pages

cd -