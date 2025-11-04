# Trang Check-in

## 📋 Tổng quan

Trang check-in cho phép nhân viên quét QR code trên vé và thực hiện check-in khách hàng tự động.

## 🔑 Quyền truy cập

Chỉ những người dùng có role **không phải USER** (ví dụ: SUPERADMIN, OWNER_ORGANIZER, STAFF) mới có thể truy cập trang này.

Nếu người dùng chưa đăng nhập hoặc không có quyền:
- Sẽ được chuyển hướng đến trang đăng nhập
- Hiển thị thông báo không có quyền truy cập

## 🚀 Cách sử dụng

### 1. Truy cập trang
```
https://your-domain.com/checkin
```

### 2. Đăng nhập
- Đảm bảo đã đăng nhập với tài khoản có quyền
- Hệ thống sẽ tự động kiểm tra quyền với backend

### 3. Quét QR Code
1. Nhấn nút **"Bật camera"**
2. Cấp quyền truy cập camera cho trình duyệt
3. Hướng camera vào mã QR trên vé
4. Hệ thống sẽ tự động:
   - Quét và nhận diện mã QR
   - Xác thực với backend
   - Hiển thị thông tin vé
   - Thực hiện check-in

### 4. Xem kết quả
- **Thành công** (màu xanh): Vé hợp lệ, check-in thành công
- **Cảnh báo** (màu vàng): Vé đã được check-in trước đó
- **Lỗi** (màu đỏ): Mã vé không hợp lệ hoặc có lỗi xảy ra

## 🎯 Tính năng

### ✅ Đã triển khai
- [x] Xác thực người dùng với backend
- [x] Kiểm tra quyền truy cập (role-based)
- [x] Quét QR code realtime
- [x] Tự động check-in khi quét được mã
- [x] Hiển thị thông tin vé chi tiết
- [x] Phát hiện vé đã check-in
- [x] Debounce để tránh quét trùng
- [x] Modal thông báo với thông tin đầy đủ
- [x] Đồng hồ thời gian thực
- [x] Status indicators (sẵn sàng quét, đang xác thực, v.v.)
- [x] Responsive design (mobile & desktop)

### 📊 Thông tin hiển thị
Khi quét QR code thành công, hệ thống hiển thị:
- Loại vé
- Giá vé
- Thông tin khách hàng (email)
- Trạng thái check-in
- Thời gian check-in (nếu đã check-in)
- Người thực hiện check-in

## ⚙️ Cấu hình

### Environment Variables
Đảm bảo đã thiết lập:
```env
NEXT_PUBLIC_API_BASE_URL=https://your-api-domain.com
```

### Event ID
Hiện tại hệ thống hardcode cho 1 event cụ thể:
```typescript
const [selectedEventId] = useState<string>("cmf4q6suw00m7l912jqq76aqb");
```

Để thay đổi event, cập nhật giá trị này trong file `CheckinClient.tsx`.

## 🔒 Bảo mật

### Authentication Flow
1. Kiểm tra session với Supabase
2. Gọi API `/auth/me` để xác thực token
3. Kiểm tra role từ response
4. Chặn nếu role là "USER" hoặc không hợp lệ

### API Endpoints sử dụng
- `GET /auth/me` - Xác thực user và lấy role
- `GET /orders/event/{eventId}/items` - Lấy danh sách vé
- `POST /checkin/verify-qr` - Xác thực và check-in vé
- `GET /checkin/logs?eventId={eventId}` - Lấy lịch sử check-in

## 📱 Camera

### Yêu cầu
- Thiết bị có camera (back camera ưu tiên)
- Trình duyệt hỗ trợ WebRTC
- Cấp quyền truy cập camera

### Xử lý lỗi camera
- **NotAllowedError**: Người dùng từ chối quyền camera
- **NotFoundError**: Thiết bị không có camera
- **NotReadableError**: Camera đang được sử dụng bởi app khác

## 🎨 UI Components

### Structure
```
CheckinPage (Server Component)
  └─ CheckinClient (Client Component)
       ├─ SimpleHeader
       ├─ Status Header (Ready/Loading/User/Time)
       ├─ Camera Section
       │    ├─ Video Preview
       │    ├─ QR Scanner Overlay
       │    └─ Control Buttons
       └─ Result Modal
            ├─ Icon + Status
            ├─ Message
            ├─ Ticket Info
            └─ Action Button
```

## 🔧 Troubleshooting

### Camera không khởi động
1. Kiểm tra quyền camera trong browser settings
2. Đảm bảo không có app khác đang dùng camera
3. Thử refresh trang hoặc restart browser

### Quét không nhận diện QR
1. Đảm bảo QR code rõ nét, không bị mờ
2. Điều chỉnh khoảng cách camera với QR
3. Kiểm tra ánh sáng đủ sáng
4. Thử tắt và bật lại camera

### Lỗi xác thực
1. Kiểm tra kết nối internet
2. Đảm bảo đã đăng nhập
3. Kiểm tra `NEXT_PUBLIC_API_BASE_URL` đã được thiết lập
4. Xem console log để debug

## 📚 Dependencies

- `qr-scanner`: QR code scanning library
- `@/lib/supabase`: Supabase client
- `@/components/AuthProvider`: Authentication context
- `SimpleHeader`: Header component

## 🏗️ Architecture

Chi tiết về kiến trúc và flow, xem file:
`/Document/checkin/CHECKIN_ARCHITECTURE.md`

## 📝 Notes

- Hệ thống sử dụng Map cho O(1) lookup performance
- Debounce 1.5 giây để tránh quét trùng
- Modal tự động block scanning khi đang hiển thị
- Camera preview có mirror effect (scaleX(-1))
- Hỗ trợ vibration feedback trên mobile (nếu có)

---

**Version**: 1.0.0  
**Last Updated**: October 2025

