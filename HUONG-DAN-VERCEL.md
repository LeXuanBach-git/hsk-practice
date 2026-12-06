# Đưa Luyện Thi HSK lên Vercel (tên miền riêng, có phần Nói)

Dự án này là một trang web tĩnh. Không cần Node, không cần máy chủ.

```
vercel-site/
  public/index.html     Trang web hoàn chỉnh, đây là thứ Vercel phát hành
  src/                  Mã nguồn: giao diện (tpl.html), đề và từ vựng (data/), công cụ dựng và kiểm tra
  vercel.json           Cấu hình Vercel (thư mục phát hành, quyền micro)
```

## 1. Chuẩn bị
- Tài khoản Vercel (gói Hobby miễn phí là đủ): vercel.com/signup
- Tài khoản GitHub (cách 1 bên dưới, nên dùng vì cập nhật rất tiện)
- Một tên miền bạn đã mua, và quyền sửa DNS của nó ở nhà đăng ký tên miền

## 2. Deploy

### Cách 1: qua GitHub (khuyên dùng, để cập nhật sau này chỉ cần đẩy code)
1. Tạo repo mới trên GitHub (ví dụ `luyen-thi-hsk`), để Private hoặc Public đều được.
2. Tải toàn bộ nội dung thư mục `vercel-site` lên repo (kéo thả file trên giao diện GitHub, hoặc dùng git). Giữ nguyên cấu trúc thư mục.
3. Vào vercel.com/new, chọn Import repo vừa tạo.
4. Ở màn hình cấu hình:
   - Framework Preset: **Other**
   - Build Command: để trống
   - Output Directory: `public` (đã có sẵn trong `vercel.json`)
5. Bấm **Deploy**. Sau vài chục giây bạn có địa chỉ dạng `ten-du-an.vercel.app`.

### Cách 2: dùng dòng lệnh
```bash
npm i -g vercel
cd vercel-site
vercel login
vercel --prod
```
Trả lời các câu hỏi: không đổi cài đặt, giữ Output Directory là `public`.

## 3. Gắn tên miền riêng
1. Trong Vercel, mở project, vào **Settings > Domains > Add**.
2. Nhập tên miền, ví dụ `hsk.tenmiencuaban.com` (tên miền phụ) hoặc `tenmiencuaban.com` (tên miền gốc).
3. Vercel hiện một thẻ cho tên miền đó, ghi rõ bản ghi DNS cần thêm. Làm đúng theo giá trị trên thẻ. Thông thường:

| Loại | Tên | Giá trị |
|---|---|---|
| A | `@` (tên miền gốc) | `76.76.21.21` hoặc giá trị Vercel hiển thị |
| CNAME | `www` hoặc tên miền phụ (ví dụ `hsk`) | giá trị CNAME Vercel hiển thị (ví dụ `cname.vercel-dns.com` hoặc dạng `...vercel-dns-017.com`) |

4. Vào trang quản lý DNS của nhà đăng ký tên miền, thêm bản ghi như trên. Xóa các bản ghi A hoặc CNAME cũ của cùng tên, nếu không Vercel sẽ không xác minh được.
5. Quay lại Vercel, chờ trạng thái chuyển sang **Valid Configuration**. DNS có thể mất vài phút đến vài giờ. HTTPS được cấp tự động.
6. Nếu thêm cả tên miền gốc và `www`, chọn một cái làm chính và để cái còn lại chuyển hướng về nó (Vercel gợi ý ngay trong Domains).

Nếu bạn dùng DNS của Vercel (đổi nameserver sang Vercel), Vercel sẽ tự thêm các bản ghi cần thiết.

## 4. Phần Nói (micro) hoạt động thế nào
- Trang dùng chức năng nhận giọng nói có sẵn của trình duyệt. Lần đầu bấm **Bấm để nói**, trình duyệt hỏi quyền dùng micro; bấm **Cho phép**.
- Cần mở bằng **HTTPS** (Vercel và tên miền riêng đều có sẵn). Mở file trực tiếp từ máy (file://) sẽ không dùng được micro ổn định.
- Hoạt động trên Chrome, Edge và Safari bản mới. **Firefox chưa hỗ trợ**, người dùng Firefox sẽ thấy thông báo và gõ câu trả lời bằng chữ Hán.
- Nếu lỡ bấm Chặn: bấm biểu tượng ổ khóa cạnh thanh địa chỉ > Microphone > Cho phép, rồi tải lại trang.
- Chrome gửi âm thanh tới dịch vụ nhận giọng nói của Google để chuyển thành chữ. Trang này không tự ghi âm hay lưu âm thanh. Nếu bạn muốn thông báo điều này cho người dùng, thêm một dòng vào trang giới thiệu của bạn.
- Trang chấm điểm phần Nói bằng cách so khớp chữ đã nhận với câu mẫu và từ khóa, không chấm phát âm hay thanh điệu.
- `vercel.json` đã bật `Permissions-Policy: microphone=(self)` để trang được phép dùng micro.

## 5. Cập nhật sau khi đã deploy
1. Sửa trong `src/` (đề trong `src/data/`, giao diện trong `src/tpl.html`).
2. Dựng lại trang:
   ```bash
   cd src
   python3 build_site.py
   ```
   Lệnh này ghi đè `public/index.html`.
3. Đưa lên:
   - Cách 1: commit và push lên nhánh `main`, Vercel tự deploy bản mới sau khoảng một phút.
   - Cách 2: chạy `vercel --prod` ở thư mục `vercel-site`.
4. Nếu bản mới có lỗi: trong Vercel vào **Deployments**, chọn bản trước đó và **Promote to Production** để quay lại.

Thêm đề mới: tạo `src/data/s3_12.js` (HSK 3) hoặc `src/data/s4_12.js` (HSK 4) theo cùng định dạng các file đề đang có, kiểm tra bằng
```bash
node src/validate.js src/data/s3_12.js 3
```
rồi dựng lại. Trang tự đưa đề mới vào vòng xoay ngẫu nhiên.

## 5b. Bật tính năng "Hội thoại AI"
Tính năng này gọi AI (Claude) qua hàm máy chủ `api/chat.js`. Khóa API được giữ ở Vercel, không lộ ra trình duyệt. **Không có khóa thì các phần khác vẫn chạy bình thường**, riêng Hội thoại AI sẽ báo "Chưa cấu hình khóa AI".
1. Vào console.anthropic.com, đăng nhập, mở **API Keys**, bấm **Create Key** và sao chép khóa (bắt đầu bằng `sk-ant-`). Nạp một ít tiền trong mục **Billing** (tính phí theo lượng dùng, tách biệt với gói Claude trên claude.ai).
2. Trong Vercel, mở dự án, vào **Settings**, rồi **Environment Variables**. Thêm biến:
   - Key: `ANTHROPIC_API_KEY`, Value: khóa vừa tạo, Environments: Production (và Preview nếu cần).
3. Vào **Deployments**, mở bản mới nhất, bấm **Redeploy** để biến mới có hiệu lực.
4. Biến tùy chọn:
   - `HSK_AI_MODEL`: mặc định `claude-haiku-5-5` (nhanh, rẻ). Đổi sang `claude-sonnet-5-5` nếu muốn AI thông minh hơn nhưng chậm và tốn hơn.
   - `HSK_AI_DAILY_CAP`: số lượt gọi AI tối đa mỗi ngày (mặc định 400) để tránh hết tiền khi có nhiều người dùng.
   - `HSK_ALLOWED_ORIGINS`: ví dụ `https://tenmien.vn,https://www.tenmien.vn`, chỉ cho phép các trang này gọi AI.
5. Mẹo kiểm soát chi phí: đặt giới hạn chi tiêu hàng tháng trong console.anthropic.com. Mỗi người dùng bị giới hạn khoảng 40 lượt mỗi 10 phút. Giới hạn này tính theo từng máy chủ nên chỉ mang tính tương đối.
6. Quyền riêng tư: nội dung hội thoại (chữ) được gửi tới máy chủ của bạn và Anthropic để tạo câu trả lời; trang không lưu hội thoại. Lịch sử điểm chỉ lưu trong trình duyệt của người dùng.

## 6. Cần biết
- Lịch sử làm bài và tiến độ từ vựng lưu trong trình duyệt của từng người, theo từng tên miền. Đổi tên miền sẽ làm mất lịch sử cũ, nên chọn tên miền chính thức trước khi mời nhiều người dùng.
- Trang cần có mạng để tải font (Google Fonts) và thư viện pinyin (cdn.jsdelivr.net).
- Đề và từ vựng do mình soạn, chưa được người dạy tiếng Trung kiểm duyệt. Danh sách từ vựng chỉ là bản rút gọn so với danh sách chính thức; bạn có thể nhập thêm từ trong phần Từ vựng của trang.
