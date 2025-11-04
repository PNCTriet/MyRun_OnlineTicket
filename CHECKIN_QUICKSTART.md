# Check-in Page - Quick Start Guide 🚀

## 🎯 Tóm tắt

Trang check-in đã được tạo hoàn chỉnh tại `/checkin` với đầy đủ tính năng quét QR code và check-in tự động.

## ⚡ Quick Start (5 phút)

### 1. Cài đặt (nếu chưa)
```bash
cd /Users/trietnguyenpham/Documents/Howls_studio/Quyech_OnlineTicket
npm install
```

### 2. Thiết lập Environment Variable
Tạo/cập nhật file `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

### 3. (Optional) Thay đổi Event ID
Mở file `src/app/checkin/CheckinClient.tsx`, tìm dòng 84:
```typescript
const [selectedEventId] = useState<string>("cmf4q6suw00m7l912jqq76aqb");
//                                         ↑ Thay đổi ID này
```

### 4. Chạy Development Server
```bash
npm run dev
```

### 5. Truy cập trang Check-in
```
http://localhost:3000/checkin
```

### 6. Đăng nhập
- Đăng nhập với tài khoản có role **không phải USER**
- Ví dụ: SUPERADMIN, OWNER_ORGANIZER, STAFF

### 7. Quét QR Code
1. Click "Bật camera"
2. Cho phép quyền camera
3. Quét QR code vé
4. Hệ thống tự động check-in!

## 📋 Files đã tạo

```
✅ src/app/checkin/page.tsx          # Page component
✅ src/app/checkin/CheckinClient.tsx  # Main logic
✅ src/app/checkin/README.md         # Documentation
✅ public/qr-scanner-worker.min.js   # QR Scanner worker
✅ CHECKIN_DEPLOYMENT_GUIDE.md       # Full deployment guide
✅ CHECKIN_SUMMARY.md                # Implementation summary
```

## 🔑 Required API Endpoints

Backend cần có các endpoints sau:

```
GET  /auth/me                        # Xác thực user & role
GET  /orders/event/{eventId}/items   # Lấy danh sách vé
POST /checkin/verify-qr              # Check-in vé
GET  /checkin/logs?eventId={id}      # [Optional] Lịch sử check-in
```

## 🎨 Features

- ✅ Real-time QR scanning
- ✅ Auto check-in
- ✅ Role-based access
- ✅ Mobile responsive
- ✅ Beautiful UI với modal
- ✅ Error handling
- ✅ Duplicate detection
- ✅ Live clock
- ✅ Status indicators

## 🐛 Troubleshooting

### Camera không bật?
- ✅ Đảm bảo đang dùng HTTPS hoặc localhost
- ✅ Cho phép quyền camera trong browser
- ✅ Check console logs (F12)

### Không vào được trang?
- ✅ Đảm bảo đã đăng nhập
- ✅ Check role không phải "USER"
- ✅ Verify `NEXT_PUBLIC_API_BASE_URL` đã set

### QR không quét được?
- ✅ Đảm bảo QR code rõ nét
- ✅ Đủ ánh sáng
- ✅ Điều chỉnh khoảng cách

## 📚 Đọc thêm

- **Usage Guide**: `src/app/checkin/README.md`
- **Architecture**: `Document/checkin/CHECKIN_ARCHITECTURE.md`
- **Deployment**: `CHECKIN_DEPLOYMENT_GUIDE.md`
- **Full Summary**: `CHECKIN_SUMMARY.md`

## 🚀 Production Deploy

```bash
# Build
npm run build

# Deploy to Vercel
vercel --prod

# Hoặc deploy khác theo hướng dẫn trong CHECKIN_DEPLOYMENT_GUIDE.md
```

Nhớ set `NEXT_PUBLIC_API_BASE_URL` trong production environment!

## ✅ Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Environment variables set
- [ ] Backend API endpoints ready
- [ ] Event ID configured
- [ ] Test với admin account
- [ ] Camera permissions granted
- [ ] QR codes prepared
- [ ] Production build & deploy

## 💡 Tips

1. **Test trên mobile** - UI được optimize cho mobile
2. **Dùng back camera** - Quét tốt hơn front camera
3. **Đủ ánh sáng** - Camera cần đủ sáng để quét
4. **Giữ QR ổn định** - Không rung lắc khi quét
5. **Check console** - Mở DevTools để debug

---

**That's it!** 🎉 Trang check-in đã sẵn sàng để sử dụng!

Need help? Check the documentation files listed above.

