# Check-in Validation Flow - Chi tiết Logic

## 🎯 Tổng quan

Logic validation code vé trong trang check-in hoạt động qua **6 bước chính** với nhiều lớp kiểm tra để đảm bảo tính chính xác và bảo mật.

---

## 📊 Flow Diagram Chi tiết

```
┌─────────────────────────────────────────────────────────────────┐
│                    VALIDATION FLOW                              │
└─────────────────────────────────────────────────────────────────┘

BƯỚC 0: INITIALIZATION (Khi trang load)
═══════════════════════════════════════
┌──────────────────────┐
│ Page Load            │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ useEffect triggered  │
│ fetchTicketData()    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ API Call:                            │
│ GET /orders/event/{eventId}/items    │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Response: {                          │
│   items: [                           │
│     {                                │
│       order: {...},                  │
│       ticket: {...},                 │
│       codes: [                       │
│         { code: "TKT-001",           │
│           used: false,               │
│           used_at: null }            │
│       ]                              │
│     }                                │
│   ]                                  │
│ }                                    │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Build Ticket Map (O(1) lookup)      │
│ Map<string, TicketData>              │
│                                      │
│ ticketMap.set("TKT-001", {           │
│   id: "...",                         │
│   code: "TKT-001",                   │
│   used: false,                       │
│   used_at: null,                     │
│   orderItem: {...}                   │
│ })                                   │
└──────────┬───────────────────────────┘
           │
           ▼
       ✅ READY


═══════════════════════════════════════
BƯỚC 1: QR CODE DETECTION
═══════════════════════════════════════

User quét QR code
       │
       ▼
┌──────────────────────┐
│ QrScanner detects    │
│ result.data = text   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ handleQRCodeDetected(text)           │
│                                      │
│ Checks:                              │
│ 1. showModal || verifying? → BLOCK  │
│ 2. text empty? → SKIP                │
│ 3. Duplicate? (1.5s debounce)        │
│    - Same code?                      │
│    - Within 1500ms?                  │
│    → If YES: SKIP                    │
└──────────┬───────────────────────────┘
           │ PASS
           ▼
┌──────────────────────┐
│ Save to ref:         │
│ lastScannedCodeRef   │
│ lastScanTimeRef      │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Haptic feedback      │
│ navigator.vibrate(50)│
└──────────┬───────────┘
           │
           ▼
    handleVerify(text) ◄──── AUTO TRIGGER


═══════════════════════════════════════
BƯỚC 2: INITIAL VALIDATION
═══════════════════════════════════════

┌──────────────────────────────────────┐
│ handleVerify(rawCode)                │
│                                      │
│ const codeToVerify = rawCode.trim() │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Pre-checks:                          │
│ 1. codeToVerify empty? → RETURN      │
│ 2. API_BASE_URL exists? → RETURN     │
│ 3. selectedEventId exists? → RETURN  │
│ 4. showModal === true? → RETURN      │
└──────────┬───────────────────────────┘
           │ ALL PASS
           ▼
┌──────────────────────┐
│ setVerifying(true)   │
│ setNotif(null)       │
└──────────┬───────────┘
           │
           ▼
    LOCAL VALIDATION


═══════════════════════════════════════
BƯỚC 3: LOCAL TICKET MAP VALIDATION
═══════════════════════════════════════

┌──────────────────────────────────────┐
│ Step 3.1: Direct Lookup              │
│ ticketData = ticketMap.get(code)     │
└──────────┬───────────────────────────┘
           │
      ┌────┴────┐
   FOUND      NOT FOUND
      │            │
      │            ▼
      │    ┌──────────────────────────┐
      │    │ Step 3.2: Prefix Extract │
      │    │ prefix = code.split('_')[0]│
      │    └──────────┬───────────────┘
      │               │
      │               ▼
      │    ┌──────────────────────────┐
      │    │ ticketData = get(prefix) │
      │    │ actualCode = prefix      │
      │    └──────────┬───────────────┘
      │               │
      │          ┌────┴────┐
      │       FOUND    NOT FOUND
      │          │          │
      └──────────┤          │
                 │          ▼
                 │    ┌─────────────────┐
                 │    │ ❌ VALIDATION    │
                 │    │    FAILED        │
                 │    │                  │
                 │    │ setNotif({       │
                 │    │   type: "error", │
                 │    │   message: "Mã vé│
                 │    │   không hợp lệ"  │
                 │    │ })               │
                 │    │ setShowModal()   │
                 │    │ RETURN           │
                 │    └─────────────────┘
                 │
                 ▼
         ✅ TICKET FOUND
         Continue to Step 4


═══════════════════════════════════════
BƯỚC 4: DUPLICATE CHECK (USED STATUS)
═══════════════════════════════════════

┌──────────────────────┐
│ ticketData.used?     │
└──────────┬───────────┘
           │
      ┌────┴────┐
     YES       NO
      │         │
      │         └──► Continue to Step 5 (API Call)
      │
      ▼
┌──────────────────────────────────────┐
│ ⚠️  ALREADY USED - Fetch History     │
│                                      │
│ API Call (optional):                 │
│ GET /checkin/logs?eventId={id}       │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Find matching log by order_id        │
│                                      │
│ IF found:                            │
│   setLastCheckinInfo({               │
│     verifiedBy: log.verified_by,     │
│     checkinTime: log.checkin_time    │
│   })                                 │
│                                      │
│ ELSE:                                │
│   setLastCheckinInfo({               │
│     verifiedBy: "system",            │
│     checkinTime: ticketData.used_at  │
│   })                                 │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ ⚠️  Show Warning Modal               │
│                                      │
│ setNotif({                           │
│   type: "warning",                   │
│   message: "Vé đã được check-in"     │
│ })                                   │
│                                      │
│ setLastTicketData(ticketData)        │
│ setShowModal(true)                   │
│ RETURN                               │
└──────────────────────────────────────┘


═══════════════════════════════════════
BƯỚC 5: BACKEND API VERIFICATION
═══════════════════════════════════════

┌──────────────────────────────────────┐
│ Get Auth Token                       │
│                                      │
│ const supabase = createClient()      │
│ const session = await getSession()   │
│ const accessToken = session?.token   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ API Call:                            │
│ POST /checkin/verify-qr              │
│                                      │
│ Headers: {                           │
│   Authorization: Bearer {token}      │
│   Content-Type: application/json     │
│ }                                    │
│                                      │
│ Body: {                              │
│   qrCode: actualCode,                │
│   checkedBy: user.email              │
│ }                                    │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ API Response Handling                │
└──────────┬───────────────────────────┘
           │
      ┌────┴─────┐
   SUCCESS    FAIL
      │          │
      │          ▼
      │    ┌─────────────────────────┐
      │    │ ❌ API ERROR             │
      │    │                          │
      │    │ Extract error message:   │
      │    │ - body?.message          │
      │    │ - 404: "Không tìm thấy"  │
      │    │ - Default: "Thất bại"    │
      │    │                          │
      │    │ setNotif({               │
      │    │   type: "error",         │
      │    │   message: errorMsg      │
      │    │ })                       │
      │    │ setShowModal(true)       │
      │    │ RETURN                   │
      │    └─────────────────────────┘
      │
      ▼
  Continue to Step 6


═══════════════════════════════════════
BƯỚC 6: SUCCESS - UPDATE & DISPLAY
═══════════════════════════════════════

┌──────────────────────────────────────┐
│ Parse API Response:                  │
│                                      │
│ const success = !!body?.success      │
│ const message = body?.message        │
│ const verifiedBy = body?.data?...    │
│ const checkinTime = body?.data?...   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Update Local State:                  │
│                                      │
│ setLastTicketData(ticketData)        │
│ setLastCheckinInfo({                 │
│   verifiedBy,                        │
│   checkinTime                        │
│ })                                   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ Update Ticket Map (Local Cache):     │
│                                      │
│ const updatedTicket = {              │
│   ...ticketData,                     │
│   used: true,                        │
│   used_at: new Date().toISOString()  │
│ }                                    │
│                                      │
│ ticketMap.set(actualCode, updated)   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│ ✅ Show Success Modal                │
│                                      │
│ setNotif({                           │
│   type: "success",                   │
│   message: "Check-in thành công"     │
│ })                                   │
│                                      │
│ setShowModal(true)                   │
└──────────┬───────────────────────────┘
           │
           ▼
┌──────────────────────┐
│ setVerifying(false)  │
└──────────────────────┘
           │
           ▼
       ✅ DONE
    (Wait for modal close
     to resume scanning)
```

---

## 🔍 Chi tiết từng bước

### BƯỚC 0: INITIALIZATION (O(1) Lookup Setup)

**Mục đích:** Tải tất cả vé của event vào memory để lookup nhanh

**Code:**
```typescript
useEffect(() => {
  const fetchTicketData = async () => {
    // Fetch tất cả tickets cho event
    const res = await fetch(`${API_BASE_URL}/orders/event/${selectedEventId}/items`);
    const data = await res.json();
    
    // Build Map với code là key
    const newTicketMap = new Map<string, TicketData>();
    data.items?.forEach((item: OrderItem) => {
      item.codes?.forEach((code) => {
        newTicketMap.set(code.code, {
          id: code.id,
          code: code.code,
          used: code.used,
          used_at: code.used_at,
          created_at: code.created_at,
          orderItem: item
        });
      });
    });
    
    setTicketMap(newTicketMap);
    setTicketsReady(true);
  };
  
  fetchTicketData();
}, [selectedEventId]);
```

**Performance:** O(1) lookup thay vì O(n) array search

---

### BƯỚC 1: QR CODE DETECTION

**Mục đích:** Detect QR code và prevent duplicate scans

**Code:**
```typescript
const handleQRCodeDetected = (text: string) => {
  // Block nếu đang xử lý
  if (showModal || verifying) return;
  
  // Debounce check (1.5 giây)
  const now = Date.now();
  const isDup = lastScannedCodeRef.current === text && 
                now - lastScanTimeRef.current < 1500;
  
  if (!text || isDup) return;
  
  // Save state
  lastScannedCodeRef.current = text;
  lastScanTimeRef.current = now;
  setScannedCode(text);
  
  // Auto trigger verification
  handleVerify(text);
  
  // Haptic feedback
  if (navigator?.vibrate) navigator.vibrate(50);
};
```

**Security:**
- Debounce 1.5s prevent spam
- Modal blocking prevent concurrent processing
- Ref-based tracking (không trigger re-render)

---

### BƯỚC 2: INITIAL VALIDATION

**Mục đích:** Validate preconditions trước khi xử lý

**Code:**
```typescript
const handleVerify = async (rawCode?: string) => {
  const codeToVerify = (rawCode ?? scannedCode).trim();
  
  // Pre-checks
  if (!codeToVerify || !API_BASE_URL || !selectedEventId) return;
  if (showModal) return; // Block if modal showing
  
  setVerifying(true);
  setNotif(null);
  
  // Continue to local validation...
};
```

**Checks:**
1. Code not empty
2. API URL configured
3. Event selected
4. Not already processing (modal not showing)

---

### BƯỚC 3: LOCAL TICKET MAP VALIDATION

**Mục đích:** Validate vé tồn tại trong local cache (O(1))

**Code:**
```typescript
try {
  // Step 3.1: Direct lookup
  let ticketData = ticketMap.get(codeToVerify);
  let actualCode = codeToVerify;
  
  // Step 3.2: Prefix extraction (support QR with suffix)
  if (!ticketData) {
    const prefix = codeToVerify.split('_')[0];
    if (prefix && prefix !== codeToVerify) {
      ticketData = ticketMap.get(prefix);
      actualCode = prefix;
    }
  }
  
  // Step 3.3: Not found error
  if (!ticketData) {
    setLastTicketData(null);
    setNotif({ 
      type: "error", 
      message: "Mã vé không hợp lệ hoặc không tìm thấy." 
    });
    setShowModal(true);
    return;
  }
  
  // Found! Continue...
}
```

**Features:**
- **O(1) Map lookup** (fast)
- **Prefix support**: `TKT-001_SUFFIX` → lookup `TKT-001`
- **Immediate feedback** (không cần API call để biết invalid)

---

### BƯỚC 4: DUPLICATE CHECK (USED STATUS)

**Mục đích:** Detect vé đã check-in, fetch history

**Code:**
```typescript
// Check if already used
if (ticketData.used) {
  setLastTicketData(ticketData);
  
  // Fetch check-in history (optional)
  try {
    const logRes = await fetch(
      `${API_BASE_URL}/checkin/logs?eventId=${selectedEventId}`
    );
    
    if (logRes.ok) {
      const logs = await logRes.json();
      const ticketLog = logs.find(
        (log) => log.order_id === ticketData.orderItem.order_id
      );
      
      if (ticketLog) {
        setLastCheckinInfo({
          verifiedBy: ticketLog.verified_by,
          checkinTime: ticketLog.checkin_time
        });
      }
    }
  } catch {
    // Fallback to local data
    setLastCheckinInfo({
      verifiedBy: "system",
      checkinTime: ticketData.used_at || undefined
    });
  }
  
  // Show warning
  setNotif({ 
    type: "warning", 
    message: "Vé đã được check-in trước đó." 
  });
  setShowModal(true);
  return; // Stop here
}
```

**Features:**
- Detect từ local cache (fast)
- Fetch history để show "ai check-in, khi nào"
- Graceful fallback nếu API fail

---

### BƯỚC 5: BACKEND API VERIFICATION

**Mục đích:** Verify với backend và thực hiện check-in

**Code:**
```typescript
// Get auth token
const supabase = createClient();
const { data: { session } } = await supabase.auth.getSession();
const accessToken = session?.access_token;

if (!accessToken) {
  router.replace("/auth/login?redirectTo=/checkin");
  return;
}

// Call API
const res = await fetch(`${API_BASE_URL}/checkin/verify-qr`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    qrCode: actualCode,
    checkedBy: user?.email || "system",
  }),
});

const body = await res.json().catch(() => ({}));

// Handle errors
if (!res.ok) {
  const message = body?.message || 
    (res.status === 404 ? "Mã vé không hợp lệ." : "Xác thực thất bại.");
  
  setNotif({ type: "error", message });
  setShowModal(true);
  return;
}

// Success! Continue to Step 6...
```

**Security:**
- JWT Bearer token authentication
- Logged user info (checkedBy)
- Proper error handling
- Auto redirect nếu session expired

---

### BƯỚC 6: SUCCESS - UPDATE & DISPLAY

**Mục đích:** Update local cache và hiển thị kết quả

**Code:**
```typescript
const success = !!body?.success;
const msg = body?.message || "Check-in thành công";

// Store ticket và check-in info
setLastTicketData(ticketData);
setLastCheckinInfo({
  verifiedBy: body?.data?.verifiedBy || user?.email || "system",
  checkinTime: body?.data?.checkinTime || new Date().toISOString()
});

// Update local ticket map
if (success) {
  const updatedTicketMap = new Map(ticketMap);
  const updatedTicket = { 
    ...ticketData, 
    used: true, 
    used_at: new Date().toISOString() 
  };
  updatedTicketMap.set(actualCode, updatedTicket);
  setTicketMap(updatedTicketMap);
}

// Show success modal
setNotif({ type: "success", message: msg });
setShowModal(true);
```

**Features:**
- Update local cache ngay lập tức
- Prevent duplicate check-in trong cùng session
- Show chi tiết check-in info
- Modal blocking prevent scan during display

---

## 🔒 Security Features

### 1. Multi-layer Validation
```
Frontend Local → Backend API → Database
```

### 2. Duplicate Prevention
- **Debounce (1.5s):** Same code within 1.5s = blocked
- **Modal blocking:** Can't scan while modal showing
- **Local cache:** Immediate duplicate detection
- **Backend check:** Final validation

### 3. Authentication
- JWT token required
- Session validation
- Auto redirect if expired

### 4. Error Handling
```typescript
try {
  // Validation logic
} catch {
  // Graceful error handling
  setNotif({ type: "error", message: "Có lỗi xảy ra..." });
  setShowModal(true);
} finally {
  setVerifying(false); // Always cleanup
}
```

---

## ⚡ Performance Optimizations

### 1. O(1) Lookup
```typescript
// Map lookup: O(1)
ticketMap.get(code) // Instant

// VS Array search: O(n)
tickets.find(t => t.code === code) // Slow for large datasets
```

### 2. Local Cache
- Load all tickets once at initialization
- No API call needed to check validity
- Only call API for actual check-in

### 3. Debouncing
- Prevent unnecessary processing
- Reduce API calls
- Better UX (no duplicate modals)

---

## 📊 Example Scenarios

### Scenario 1: Valid Ticket (First Check-in)
```
QR: "TKT-12345"
→ Detect (50ms)
→ Debounce check (Pass)
→ Local map lookup (Found, unused)
→ API call (Success)
→ Update cache
→ Show success modal
Total: ~1-2 seconds
```

### Scenario 2: Already Used Ticket
```
QR: "TKT-12345"
→ Detect (50ms)
→ Local map lookup (Found, USED)
→ Fetch history (optional)
→ Show warning modal
Total: ~500ms (no API check-in call needed!)
```

### Scenario 3: Invalid Ticket
```
QR: "INVALID-CODE"
→ Detect (50ms)
→ Local map lookup (Not found)
→ Try prefix extraction (Not found)
→ Show error modal
Total: ~100ms (instant feedback!)
```

### Scenario 4: Duplicate Scan (Spam Prevention)
```
QR: "TKT-12345"
→ Detect (50ms)
→ Debounce check (BLOCKED - same code within 1.5s)
→ Ignore
Total: ~50ms (prevented unnecessary processing)
```

---

## 🎯 Summary

### Validation Layers:
1. ✅ **Debounce** - Prevent spam (1.5s)
2. ✅ **Modal Block** - Prevent concurrent
3. ✅ **Local Map** - O(1) validity check
4. ✅ **Prefix Support** - QR with suffix
5. ✅ **Used Check** - Duplicate detection
6. ✅ **Backend API** - Final verification
7. ✅ **Cache Update** - Instant consistency

### Performance:
- **Valid ticket**: 1-2s (with API)
- **Used ticket**: 0.5s (no API needed)
- **Invalid ticket**: 0.1s (instant)
- **Duplicate scan**: 0.05s (blocked)

### Security:
- Multi-layer validation
- JWT authentication
- Duplicate prevention
- Error sanitization

---

**Trang check-in sử dụng architecture tối ưu cho performance và security!** 🚀🔒

