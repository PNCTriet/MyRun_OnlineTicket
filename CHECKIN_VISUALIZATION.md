# Check-in System - Visual Overview 📊

## 🎨 System Architecture Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│                     QUYECH CHECK-IN SYSTEM                      │
└─────────────────────────────────────────────────────────────────┘

┌───────────────┐         ┌──────────────┐         ┌──────────────┐
│   FRONTEND    │◄────────│    BACKEND   │◄────────│   DATABASE   │
│   (Next.js)   │  Auth   │  API Server  │  Query  │  (Supabase)  │
│               │  Token  │              │  Data   │              │
└───────────────┘         └──────────────┘         └──────────────┘
        │
        │ Components
        ▼
┌─────────────────────────────────────────────────────────────────┐
│                        PAGE STRUCTURE                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   /checkin (Server Component)                                   │
│      └─ CheckinClient (Client Component)                        │
│           ├─ SimpleHeader                                       │
│           ├─ Status Header (Ready/User/Time)                    │
│           ├─ Camera Section                                     │
│           │    ├─ Video Preview                                 │
│           │    ├─ QR Scanner                                    │
│           │    └─ Controls                                      │
│           └─ Result Modal                                       │
│                ├─ Success/Error/Warning                         │
│                ├─ Ticket Info                                   │
│                └─ Action Button                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 User Flow Diagram

```
┌──────────┐
│  START   │
└────┬─────┘
     │
     ▼
┌─────────────────┐
│ User navigates  │
│  to /checkin    │
└────┬────────────┘
     │
     ▼
┌─────────────────┐      NO      ┌──────────────┐
│ Authenticated?  │─────────────►│ Redirect to  │
└────┬────────────┘              │    /login    │
     │ YES                       └──────────────┘
     ▼
┌─────────────────┐      USER    ┌──────────────┐
│ Check Role      │─────────────►│ Show Error & │
└────┬────────────┘              │ Redirect Home│
     │ ADMIN/STAFF               └──────────────┘
     ▼
┌─────────────────┐
│ Fetch Tickets   │
│   for Event     │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Show Ready UI   │
│ + Camera Button │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ User Clicks     │
│ "Bật Camera"    │
└────┬────────────┘
     │
     ▼
┌─────────────────┐      DENIED   ┌──────────────┐
│ Request Camera  │──────────────►│ Show Error   │
│   Permission    │               │ Message      │
└────┬────────────┘               └──────────────┘
     │ GRANTED
     ▼
┌─────────────────┐
│ Initialize      │
│  QR Scanner     │
└────┬────────────┘
     │
     ▼
┌─────────────────┐
│ Scanning...     │◄──┐
│ (Live Camera)   │   │
└────┬────────────┘   │
     │                │
     │ QR Detected    │
     ▼                │
┌─────────────────┐   │
│ Debounce Check  │   │
└────┬────────────┘   │
     │ Not Duplicate  │
     ▼                │
┌─────────────────┐   │
│ Find Ticket in  │   │
│   Local Map     │   │
└────┬────────────┘   │
     │                │
     ├─ NOT FOUND ───►│ Show Error Modal ──┐
     │                │                    │
     ├─ ALREADY USED ►│ Show Warning Modal─┤
     │                │                    │
     │ VALID & UNUSED │                    │
     ▼                │                    │
┌─────────────────┐   │                    │
│ Call API        │   │                    │
│ POST /verify-qr │   │                    │
└────┬────────────┘   │                    │
     │                │                    │
     ├─ API FAIL ────►│ Show Error Modal ──┤
     │                │                    │
     │ SUCCESS        │                    │
     ▼                │                    │
┌─────────────────┐   │                    │
│ Update Local    │   │                    │
│   Ticket Map    │   │                    │
└────┬────────────┘   │                    │
     │                │                    │
     ▼                │                    │
┌─────────────────┐   │                    │
│ Show Success    │───┘                    │
│     Modal       │                        │
└────┬────────────┘                        │
     │                                     │
     ▼                                     │
┌─────────────────┐                        │
│ User Closes     │◄───────────────────────┘
│     Modal       │
└────┬────────────┘
     │
     └──► Resume Scanning
```

---

## 📂 File Dependency Graph

```
┌──────────────────────────────────────────────┐
│           Application Entry Point            │
└──────────────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        ▼                         ▼
┌──────────────┐          ┌──────────────┐
│  page.tsx    │          │ layout.tsx   │
└──────┬───────┘          └──────────────┘
       │
       │ imports
       ▼
┌──────────────────────┐
│  CheckinClient.tsx   │
└──────────────────────┘
       │
       │ imports
       ├─────────────────────────────────┐
       │                                 │
       ▼                                 ▼
┌───────────────────┐          ┌─────────────────┐
│  SimpleHeader.tsx │          │ AuthProvider.tsx│
│  (Component)      │          │  (Context)      │
└───────────────────┘          └─────────────────┘
       │                                 │
       │                                 │
       ▼                                 ▼
┌───────────────────┐          ┌─────────────────┐
│ Image Assets      │          │  Supabase       │
│ (/images/...)     │          │  Client         │
└───────────────────┘          └─────────────────┘

┌──────────────────────┐
│  External Libs       │
├──────────────────────┤
│ qr-scanner           │
│  └─ worker.min.js    │◄──── Loaded from /public/
│ @supabase/ssr        │
│ next/navigation      │
│ react hooks          │
└──────────────────────┘
```

---

## 🗺️ Data Flow Diagram

```
┌─────────────────┐
│   PAGE LOAD     │
└────────┬────────┘
         │
         ▼
    ┌────────────────────┐
    │  Authentication    │
    │  Check (useAuth)   │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │  Backend Verify    │
    │  GET /auth/me      │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │  Fetch Tickets     │
    │  GET /orders/...   │
    └────────┬───────────┘
             │
             ▼
    ┌────────────────────┐
    │  Build Ticket Map  │
    │  (Map<code, data>) │
    └────────┬───────────┘
             │
             ▼
         UI READY
             │
    ┌────────┴───────────┐
    │                    │
    ▼                    ▼
CAMERA ON          CAMERA OFF
    │
    ▼
┌───────────────────┐
│  QR Scanner Init  │
└────────┬──────────┘
         │
         ▼
    ┌────────┐
    │ SCAN   │
    └───┬────┘
        │
        ▼
   QR DETECTED
        │
        ▼
┌────────────────────┐
│  Check Local Map   │
│  O(1) Lookup       │
└────────┬───────────┘
         │
    ┌────┴────┐
    │         │
 FOUND    NOT FOUND
    │         │
    ▼         ▼
┌────────┐ ┌──────┐
│ Valid? │ │ Error│
└───┬────┘ └──────┘
    │
 ┌──┴───┐
YES    USED
 │      │
 ▼      ▼
API   WARNING
 │
 ▼
┌────────────────────┐
│ POST /verify-qr    │
└────────┬───────────┘
         │
    ┌────┴────┐
 SUCCESS   FAIL
    │        │
    ▼        ▼
 ┌──────┐ ┌──────┐
 │Update│ │Error │
 │ Map  │ │Modal │
 └──┬───┘ └──────┘
    │
    ▼
┌──────────┐
│ Success  │
│  Modal   │
└──────────┘
```

---

## 🎯 State Management Flow

```
┌──────────────────────────────────────────────┐
│            COMPONENT STATE                   │
├──────────────────────────────────────────────┤
│                                              │
│  Authentication States:                      │
│  ├─ user (from AuthProvider)                 │
│  ├─ loading                                  │
│  ├─ checkingAuth                             │
│  └─ authError                                │
│                                              │
│  UI States:                                  │
│  ├─ lang ("vi" | "en")                       │
│  ├─ showModal                                │
│  ├─ notif (success/error/warning)            │
│  └─ verifying                                │
│                                              │
│  Data States:                                │
│  ├─ selectedEventId                          │
│  ├─ ticketMap (Map<string, TicketData>)      │
│  ├─ lastTicketData                           │
│  ├─ lastCheckinInfo                          │
│  ├─ ticketsReady                             │
│  └─ nowTime                                  │
│                                              │
│  Camera States:                              │
│  ├─ isScanning                               │
│  ├─ videoReady                               │
│  ├─ cameraError                              │
│  ├─ hasCamera                                │
│  └─ scannedCode                              │
│                                              │
│  Refs:                                       │
│  ├─ videoRef                                 │
│  ├─ qrScannerRef                             │
│  ├─ lastScannedCodeRef                       │
│  └─ lastScanTimeRef                          │
│                                              │
└──────────────────────────────────────────────┘

        Effects (useEffect):
        
        ┌──────────────────┐
        │ Redirect Check   │ [user, loading]
        └──────────────────┘
        
        ┌──────────────────┐
        │ Backend Auth     │ [user]
        └──────────────────┘
        
        ┌──────────────────┐
        │ Fetch Tickets    │ [selectedEventId]
        └──────────────────┘
        
        ┌──────────────────┐
        │ Camera Check     │ [] (on mount)
        └──────────────────┘
        
        ┌──────────────────┐
        │ Cleanup Scanner  │ [] (on unmount)
        └──────────────────┘
        
        ┌──────────────────┐
        │ Live Clock       │ [] (interval)
        └──────────────────┘
```

---

## 🎨 UI Component Tree

```
CheckinClient
│
├─ Background (hero_backround_ss3_alt1.svg)
│
├─ SimpleHeader
│   ├─ Logo
│   ├─ Language Toggle
│   └─ User Menu
│
└─ Main Content
    │
    ├─ Container Card
    │   │
    │   ├─ Title ("Check-in")
    │   │
    │   ├─ Status Header
    │   │   ├─ Ready Indicator
    │   │   ├─ User Email
    │   │   └─ Live Clock
    │   │
    │   ├─ Loading Message (conditional)
    │   │
    │   └─ Camera Section
    │       │
    │       ├─ Camera Controls
    │       │   ├─ "Bật camera" Button
    │       │   └─ "Tắt camera" Button
    │       │
    │       ├─ Error Display (conditional)
    │       │
    │       ├─ Video Container
    │       │   ├─ Video Element (mirrored)
    │       │   ├─ Loading Spinner (conditional)
    │       │   └─ Status Overlay (conditional)
    │       │       ├─ Border (green/yellow)
    │       │       └─ Status Badge
    │       │
    │       └─ Verifying Message (conditional)
    │
    └─ Result Modal (conditional)
        │
        ├─ Backdrop (click to close)
        │
        └─ Modal Content
            ├─ Icon Circle (color by type)
            │   └─ SVG Icon
            │
            ├─ Title
            │
            ├─ Message
            │
            ├─ Ticket Info Card (conditional)
            │   ├─ Ticket Type
            │   ├─ Price
            │   ├─ Check-in Time (if used)
            │   ├─ Check-in By (if used)
            │   └─ Customer Email
            │
            └─ Close Button
```

---

## 📊 Performance Metrics

```
┌─────────────────────────────────────────┐
│         PERFORMANCE TARGETS             │
├─────────────────────────────────────────┤
│                                         │
│  Initial Load:        < 2s              │
│  Camera Start:        < 1s              │
│  QR Detection:        < 0.5s            │
│  API Response:        < 1s              │
│  Total Check-in:      < 3s              │
│                                         │
│  Ticket Lookup:       O(1) - Map        │
│  Memory Usage:        ~50MB             │
│  Bundle Size:         ~200KB (gzip)     │
│                                         │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│         OPTIMIZATION STRATEGIES         │
├─────────────────────────────────────────┤
│                                         │
│  ✅ Map for O(1) lookups                │
│  ✅ Debouncing (1.5s)                   │
│  ✅ useMemo for API URL                 │
│  ✅ useRef for DOM & Scanner            │
│  ✅ Conditional rendering               │
│  ✅ Modal blocking                      │
│  ✅ Cleanup on unmount                  │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🔐 Security Layer Diagram

```
┌─────────────────────────────────────────┐
│           SECURITY LAYERS               │
└─────────────────────────────────────────┘

Layer 1: Frontend Route Protection
┌─────────────────────────────────────────┐
│  - Check user session (Supabase Auth)   │
│  - Redirect if not logged in            │
└─────────────────────────────────────────┘
              │
              ▼
Layer 2: Backend Role Verification
┌─────────────────────────────────────────┐
│  - GET /auth/me with Bearer token       │
│  - Verify role != "USER"                │
│  - Block if unauthorized                │
└─────────────────────────────────────────┘
              │
              ▼
Layer 3: API Request Authentication
┌─────────────────────────────────────────┐
│  - All API calls include Bearer token   │
│  - Token validated by backend           │
│  - 401/403 handled gracefully           │
└─────────────────────────────────────────┘
              │
              ▼
Layer 4: Data Validation
┌─────────────────────────────────────────┐
│  - QR code format check                 │
│  - Ticket existence verification        │
│  - Duplicate check-in prevention        │
│  - Sanitize error messages              │
└─────────────────────────────────────────┘
```

---

## 📱 Responsive Breakpoint Map

```
Mobile (0-639px)
┌──────────────────┐
│  Logo (centered) │
│                  │
│ Status (stacked) │
│                  │
│   Camera (1:1)   │
│                  │
│   Full Width     │
└──────────────────┘

Tablet (640-1023px)
┌────────────────────────┐
│  Logo + Menu           │
│                        │
│ Status (3-col grid)    │
│                        │
│   Camera (larger)      │
│                        │
│   Centered Layout      │
└────────────────────────┘

Desktop (1024px+)
┌──────────────────────────────┐
│  Logo        Language + User │
│                              │
│    Status (3-col grid)       │
│                              │
│      Camera (max-width)      │
│                              │
│     Max-width Container      │
└──────────────────────────────┘
```

---

**This visualization provides a complete overview of the Check-in System architecture, flows, and structure!** 📊

*Generated: October 16, 2025*

