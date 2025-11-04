# Check-in Page - Deployment Guide

## 📦 Tổng quan

Trang check-in đã được tích hợp vào project tại `/checkin`. Trang này cho phép nhân viên quét QR code vé và thực hiện check-in tự động.

## 🚀 Deployment Checklist

### 1. Dependencies đã cài đặt
✅ Tất cả dependencies đã được cài đặt:
```bash
npm install qr-scanner
```

### 2. Files đã tạo
✅ Các file sau đã được tạo:
- `/src/app/checkin/page.tsx` - Server component
- `/src/app/checkin/CheckinClient.tsx` - Client component chính
- `/src/app/checkin/README.md` - Documentation
- `/public/qr-scanner-worker.min.js` - QR Scanner worker file

### 3. Environment Variables
Đảm bảo các biến môi trường sau đã được thiết lập:

**.env.local** (Development):
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

**.env.production** (Production):
```env
NEXT_PUBLIC_API_BASE_URL=https://api.your-domain.com
```

### 4. Backend API Requirements
Trang check-in cần các API endpoints sau:

#### a. Authentication Endpoint
```
GET /auth/me
Headers: Authorization: Bearer <token>
Response: {
  role: string,
  // hoặc
  data: { role: string },
  // hoặc
  user: { role: string },
  // hoặc
  roles: [string]
}
```

#### b. Tickets Data Endpoint
```
GET /orders/event/{eventId}/items
Headers: Authorization: Bearer <token>
Response: {
  event_id: string,
  event_name: string,
  total_items: number,
  items: OrderItem[]
}
```

#### c. Check-in Verify Endpoint
```
POST /checkin/verify-qr
Headers: {
  Authorization: Bearer <token>,
  Content-Type: application/json
}
Body: {
  qrCode: string,
  checkedBy: string
}
Response: {
  success: boolean,
  message: string,
  data?: {
    verifiedBy: string,
    checkinTime: string
  }
}
```

#### d. Check-in Logs Endpoint (Optional)
```
GET /checkin/logs?eventId={eventId}
Headers: Authorization: Bearer <token>
Response: CheckinLog[]
```

### 5. Database Schema
Đảm bảo database có các tables và columns cần thiết:

**orders table:**
- id (string/uuid)
- status (string)
- created_at (timestamp)
- user_id (string/uuid)

**order_items table:**
- id (string/uuid)
- order_id (string/uuid)
- ticket_id (string/uuid)
- quantity (number)
- price (decimal/string)

**tickets table:**
- id (string/uuid)
- event_id (string/uuid)
- name (string)
- price (decimal/string)
- description (string)

**ticket_codes table:**
- id (string/uuid)
- code (string) - UNIQUE, INDEXED
- order_item_id (string/uuid)
- used (boolean)
- used_at (timestamp, nullable)
- created_at (timestamp)

**users table:**
- id (string/uuid)
- email (string)
- first_name (string)
- last_name (string)
- avatar_url (string, nullable)

**checkin_logs table:** (Optional, for logging)
- id (string/uuid)
- ticket_code (string)
- order_id (string/uuid)
- event_id (string/uuid)
- checkin_time (timestamp)
- verified_by (string)
- notes (text, nullable)

## 🔧 Configuration

### Event ID
Hiện tại hệ thống hardcode cho 1 event. Để thay đổi:

**File:** `/src/app/checkin/CheckinClient.tsx`
```typescript
// Thay đổi dòng này:
const [selectedEventId] = useState<string>("cmf4q6suw00m7l912jqq76aqb");

// Thành event ID của bạn:
const [selectedEventId] = useState<string>("YOUR_EVENT_ID_HERE");
```

### Để hỗ trợ multiple events:
Bạn có thể thêm dropdown cho phép user chọn event:
```typescript
const [selectedEventId, setSelectedEventId] = useState<string>("");
const [events, setEvents] = useState<Event[]>([]);

// Fetch events
useEffect(() => {
  // Gọi API GET /events
  // setEvents(response.data)
}, []);

// Render dropdown
<select value={selectedEventId} onChange={(e) => setSelectedEventId(e.target.value)}>
  {events.map(event => (
    <option key={event.id} value={event.id}>{event.title}</option>
  ))}
</select>
```

## 🔒 Security & Permissions

### Role-based Access Control
Trang check-in chỉ cho phép truy cập nếu user có role **khác "USER"**.

Các role được chấp nhận:
- SUPERADMIN
- OWNER_ORGANIZER
- STAFF
- CHECKER
- ADMIN
- (bất kỳ role nào khác "USER")

### Backend Role Check
Đảm bảo backend `/auth/me` endpoint trả về role chính xác:
```typescript
// Các format response được hỗ trợ:
{ role: "SUPERADMIN" }
// hoặc
{ data: { role: "SUPERADMIN" } }
// hoặc
{ user: { role: "SUPERADMIN" } }
// hoặc
{ roles: ["SUPERADMIN", "OWNER"] }
```

## 📱 Browser Compatibility

### Yêu cầu trình duyệt:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14.1+
- ✅ Mobile Safari (iOS 14.5+)
- ✅ Chrome Mobile (Android 90+)

### WebRTC Support
Camera scanning yêu cầu WebRTC, được hỗ trợ trên:
- Desktop: Tất cả trình duyệt modern
- Mobile: iOS 11+ và Android 5+

### HTTPS Requirement
⚠️ **Quan trọng:** Camera chỉ hoạt động trên:
- `https://` (production)
- `localhost` (development)

Không hoạt động trên HTTP thường trên domain khác localhost.

## 🚀 Build & Deploy

### 1. Development
```bash
npm run dev
```
Truy cập: http://localhost:3000/checkin

### 2. Production Build
```bash
npm run build
npm start
```

### 3. Vercel Deploy
```bash
vercel --prod
```

**Environment Variables trên Vercel:**
1. Vào Project Settings
2. Chọn Environment Variables
3. Thêm: `NEXT_PUBLIC_API_BASE_URL`

### 4. Docker Deploy (nếu dùng)
Đảm bảo `public/qr-scanner-worker.min.js` được copy vào container:
```dockerfile
COPY public /app/public
```

## ✅ Testing

### Manual Testing Checklist
- [ ] Login với admin account
- [ ] Truy cập /checkin
- [ ] Bật camera, cấp quyền
- [ ] Quét QR code hợp lệ → Success
- [ ] Quét cùng QR code lại → Warning (đã check-in)
- [ ] Quét QR code không hợp lệ → Error
- [ ] Test trên mobile device
- [ ] Test trên tablet
- [ ] Test offline scenario

### Test với QR Code mẫu
Tạo QR code test với ticket code:
```javascript
// Sử dụng qrcode.react hoặc online QR generator
const testTicketCode = "TKT-123456789";
```

### Debug Mode
Mở DevTools Console để xem logs:
```typescript
console.log("API Response:", { status: res.status, body, success: body?.success });
```

## 🐛 Troubleshooting

### Issue 1: Camera không bật
**Triệu chứng:** Nút "Bật camera" không hoạt động

**Solutions:**
1. Kiểm tra HTTPS (production) hoặc localhost (dev)
2. Kiểm tra quyền camera trong browser settings
3. Kiểm tra file `/public/qr-scanner-worker.min.js` tồn tại
4. Check console errors

### Issue 2: "Thiếu cấu hình API"
**Triệu chứng:** Báo lỗi thiếu NEXT_PUBLIC_API_BASE_URL

**Solutions:**
1. Kiểm tra file `.env.local` có biến này
2. Restart dev server sau khi thêm env var
3. Kiểm tra typo trong tên biến

### Issue 3: "Bạn không có quyền truy cập"
**Triệu chứng:** User bị redirect về home

**Solutions:**
1. Kiểm tra role của user trong database
2. Kiểm tra backend `/auth/me` trả về role đúng
3. Đảm bảo role không phải "USER"

### Issue 4: QR scan không nhận diện
**Triệu chứng:** Camera bật nhưng không quét được

**Solutions:**
1. Đảm bảo QR code rõ nét
2. Kiểm tra ánh sáng đủ
3. Thử điều chỉnh khoảng cách
4. Test với QR code khác
5. Kiểm tra format QR code có đúng không

### Issue 5: API calls fail
**Triệu chứng:** Lỗi network hoặc 401/403

**Solutions:**
1. Kiểm tra token còn hạn
2. Kiểm tra CORS settings trên backend
3. Verify API endpoint URLs
4. Check network tab trong DevTools

## 📊 Monitoring & Analytics

### Metrics to Track
- Check-in success rate
- Average scan time
- Camera errors frequency
- API response times
- Duplicate scan attempts

### Logging
Thêm logging cho production:
```typescript
// Trong CheckinClient.tsx
const logCheckIn = async (data: any) => {
  // Send to analytics service
  // e.g., Google Analytics, Mixpanel, etc.
};
```

## 🔄 Future Enhancements

### Planned Features
- [ ] Multi-event support với dropdown
- [ ] Check-in statistics dashboard
- [ ] Offline mode với sync
- [ ] Manual ticket code input
- [ ] Export check-in logs
- [ ] Bulk check-in
- [ ] Sound feedback
- [ ] PWA support

### Scalability Considerations
- Implement pagination for large events (10k+ tickets)
- Add Redis caching for ticket data
- WebSocket for real-time stats updates
- Service Worker for offline capability

## 📞 Support

Nếu gặp vấn đề:
1. Check documentation: `/src/app/checkin/README.md`
2. Check architecture: `/Document/checkin/CHECKIN_ARCHITECTURE.md`
3. Review this deployment guide
4. Check console logs
5. Contact dev team

---

**Deployed by:** Development Team  
**Last Updated:** October 2025  
**Version:** 1.0.0

