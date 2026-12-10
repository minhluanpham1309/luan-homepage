# Hướng dẫn sử dụng academic homepage

Site viết bằng Jekyll, host miễn phí trên GitHub Pages. Mọi nội dung nằm trong thư mục `_data/`
và được sửa qua trang quản trị **`/admin`**.

## 1. Bật GitHub Pages (làm một lần)

1. Repo phải tên là `TÊN-TÀI-KHOẢN.github.io` để có địa chỉ `https://TÊN-TÀI-KHOẢN.github.io`.
2. Repo cần ở chế độ **Public** (GitHub Pages miễn phí chỉ chạy với repo public):
   *Settings → General → Danger Zone → Change visibility → Public*.
3. *Settings → Pages → Build and deployment*: Source = **Deploy from a branch**, Branch = **main**, thư mục **/ (root)** → Save.
4. Đợi 1–2 phút, mở `https://TÊN-TÀI-KHOẢN.github.io`.

## 2. Đăng nhập trang admin

1. Mở `https://TÊN-TÀI-KHOẢN.github.io/admin/`.
2. Bấm **Sign In with Token**. Hộp thoại có link tới trang tạo token của GitHub.
3. Tạo **Fine-grained personal access token**:
   - *Repository access*: Only select repositories → chọn repo `TÊN-TÀI-KHOẢN.github.io`.
   - *Permissions → Repository permissions → Contents*: **Read and write**.
   - Đặt hạn dùng (ví dụ 1 năm), bấm Generate, copy token.
4. Dán token vào ô đăng nhập. Trình duyệt sẽ nhớ token, lần sau không cần nhập lại.

> Token tương đương mật khẩu ghi vào repo: không gửi cho ai, chỉ đăng nhập trên máy của mình.

## 3. Cập nhật nội dung

Trong admin có 5 mục:

| Mục | Sửa gì | File |
|---|---|---|
| Hồ sơ cá nhân | tên, chức danh, cơ quan, ảnh, bio, hướng nghiên cứu, link Scholar/ORCID, file CV PDF | `_data/profile.yml` |
| Bài báo | thêm/sửa/xoá bài, tick **Selected** để hiện ở trang chủ, đính kèm PDF, DOI, BibTeX | `_data/publications.yml` |
| Dự án nghiên cứu | tên, thời gian, vai trò, tài trợ, mô tả, ảnh | `_data/projects.yml` |
| Tin tức | ngày + nội dung ngắn | `_data/news.yml` |
| CV học thuật | học vấn, kinh nghiệm, giải thưởng, phản biện, kỹ năng | `_data/cv.yml` |

Bấm **Save** là CMS tự commit vào nhánh `main`; GitHub Pages build lại trong khoảng 1 phút.

Mẹo: trường *Tên in đậm trong danh sách tác giả* phải viết **giống hệt** cách tên bạn xuất hiện trong
ô *Tác giả* của bài báo (ví dụ `L. M. Pham`) thì tên mới được in đậm.

## 4. Chạy thử trên máy (không bắt buộc)

```bash
bundle install
bundle exec jekyll serve
# mở http://localhost:4000
```

## 5. Đổi màu / giao diện

- Màu chủ đạo: biến `--accent` trong `assets/css/main.css`.
- Menu: `_includes/header.html`.
- Trang: `index.html`, `publications.html`, `projects.html`, `cv.html`, `news.html`.

---
Live: https://luan-homepage.vercel.app · Admin: https://luan-homepage.vercel.app/admin/ (deploy tự động bằng Vercel khi có commit vào `main`)
