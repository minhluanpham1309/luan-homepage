# Hướng dẫn sử dụng academic homepage

Site viết bằng Astro, deploy trên Vercel. Mọi nội dung nằm trong thư mục `src/data/`
và được sửa qua trang quản trị **`/admin`**.

## 1. Đăng nhập trang admin

1. Mở `https://luan-homepage.vercel.app/admin/`.
2. Bấm **Sign In with Token**. Hộp thoại có link tới trang tạo token của GitHub.
3. Tạo **Fine-grained personal access token**:
   - *Repository access*: Only select repositories → chọn repo `luan-homepage`.
   - *Permissions → Repository permissions → Contents*: **Read and write**.
   - Đặt hạn dùng (ví dụ 1 năm), bấm Generate, copy token.
4. Dán token vào ô đăng nhập. Trình duyệt sẽ nhớ token, lần sau không cần nhập lại.

> Token tương đương mật khẩu ghi vào repo: không gửi cho ai, chỉ đăng nhập trên máy của mình.

## 2. Cập nhật nội dung

Trong admin có 5 mục:

| Mục | Sửa gì | File |
|---|---|---|
| Hồ sơ cá nhân | tên, chức danh, cơ quan, ảnh, bio, hướng nghiên cứu, link Scholar/ORCID, file CV PDF | `src/data/profile.yml` |
| Bài báo | thêm/sửa/xoá bài, tick **Selected** để hiện ở trang chủ, đính kèm PDF, DOI, BibTeX | `src/data/publications.yml` |
| Dự án nghiên cứu | tên, thời gian, vai trò, tài trợ, mô tả, ảnh | `src/data/projects.yml` |
| Tin tức | ngày + nội dung ngắn | `src/data/news.yml` |
| CV học thuật | học vấn, kinh nghiệm, giải thưởng, phản biện, kỹ năng | `src/data/cv.yml` |

Bấm **Save** là CMS tự commit vào nhánh `main`; Vercel build lại trong khoảng 1 phút.

Mẹo: trường *Tên in đậm trong danh sách tác giả* phải viết **giống hệt** cách tên bạn xuất hiện trong
ô *Tác giả* của bài báo (ví dụ `L. M. Pham`) thì tên mới được in đậm.

## 3. Chạy thử trên máy (không bắt buộc)

```bash
npm install
npm run dev      # mở http://localhost:4321
npm run build    # build thử, kết quả nằm trong dist/
```

## 4. Đổi màu / giao diện

- Màu chủ đạo: biến `--accent` trong `src/styles/main.css`.
- Menu: `src/lib/nav.ts`.
- Tiêu đề, mô tả, ngôn ngữ mặc định, mã Search Console: `src/config.ts`.
- Trang: các file `.astro` trong `src/pages/`; các khối dùng lại nằm trong `src/components/`.
