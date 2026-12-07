# Squishy Dumpling – Demo mockup

Bản demo tương tác của game **Squishy Dumpling** (streamer mua blind box, mở hộp squishy trên live và tương tác).
Chạy hoàn toàn bằng HTML/JS tĩnh, không cần tài khoản hay máy chủ.

## Các màn
| Trang | Nội dung |
|---|---|
| `index.html` | Sảnh (Home) |
| `live.html` | Đi chợ → thanh toán → live mở hộp, troll tool, sự kiện |
| `clean.html` | Dọn squishy cũ (9 bước) |
| `trade.html` | Trao đổi với Mai |
| `auction.html` | Đấu giá |
| `lab.html` | Bộ sưu tập / Phòng thử chất liệu |
| `sort.html` | Xếp bánh (Vô thời hạn / Có thời hạn) |
| `materials.html` | Bảng trình bày 5 chất liệu |

## Chạy thử trên máy
Mở `index.html` bằng trình duyệt, hoặc:
```
python3 -m http.server 8000
```
rồi vào http://localhost:8000

## Đưa lên GitHub Pages
1. Tạo repo mới trên GitHub, đẩy toàn bộ thư mục này lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment**, chọn *Deploy from a branch*, nhánh `main`, thư mục `/ (root)`.
3. Sau 1–2 phút, game chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Cấu trúc
- `assets/preact.min.umd.js` – thư viện Preact (MIT).
- `assets/dc-lite.js` – trình chạy nhỏ, đọc template của từng màn và vẽ bằng Preact.
- Mỗi trang `.html` chứa template giao diện + logic của màn đó.
