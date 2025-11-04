## TODO: Chuyển đăng nhập qua Auth Gateway (zero‑downtime)

- [x] Cập nhật Gateway domain sang: `https://auth.howlstudio.tech`
- [ ] Đảm bảo giữ nguyên fallback (revert 1 commit) để quay lại Supabase OAuth trực tiếp
- [ ] Thay đổi tối thiểu, scoped; kèm tests và playbook deploy/rollback

### TODO 1) Thay đổi mã nguồn (tối thiểu)
- [x] `src/components/AuthProvider.tsx`
  - [x] Thay phần thân `signInWithGoogle` để NGỪNG gọi `supabase.auth.signInWithOAuth(...)`
  - [x] Redirect browser tới Gateway với cấu trúc:
    - Client inject URL: `${window.location.origin}/inject?post_login_redirect=<encoded path>&tickets=<encoded?>`
    - Gateway URL: `https://auth.howlstudio.tech/auth/callback?redirect_to=<encodeURIComponent(clientInjectUrl)>`
  - [x] Giữ nguyên chữ ký hàm để call site hiện tại không phải sửa
  - Note: Đã cập nhật trong `src/components/AuthProvider.tsx`

  Ví dụ thay thế phần thân hàm:
  ```tsx
  export function signInWithGoogle(redirectTo?: string, tickets?: string) {
    const clientRedirect = redirectTo || window.location.pathname || '/';
    const encodedClientRedirect = encodeURIComponent(clientRedirect);
    const ticketsParam = tickets ? `&tickets=${encodeURIComponent(tickets)}` : '';

    const clientInjectUrl = `${window.location.origin}/inject?post_login_redirect=${encodedClientRedirect}${ticketsParam}`;
    const gatewayUrl = `https://auth.howlstudio.tech/auth/callback?redirect_to=${encodeURIComponent(clientInjectUrl)}`;

    window.location.href = gatewayUrl; // Hard redirect (same tab)
  }
  ```

- [x] `src/app/inject/page.tsx`
  - [x] Đọc các query: `token`, `refresh_token`, `user_id` (nếu có), `tickets` (nếu cần), `post_login_redirect`
  - [x] Gọi `supabase.auth.setSession({ access_token: token, refresh_token })`
  - [x] Nếu thành công → redirect về `post_login_redirect` (mặc định `/`), giữ `tickets` nếu flow yêu cầu
  - [x] Nếu lỗi → hiển thị thông báo gọn và điều hướng `/auth/auth-code-error` (có thể kèm message)
  - Note: Đã cập nhật trong `src/app/inject/page.tsx`

- [x] `src/app/auth/login/page.tsx`
  - [x] Không đổi chữ ký gọi; xác nhận vẫn `signInWithGoogle(redirectTo, tickets)` như cũ
  - Note: Không cần chỉnh sửa file này

- [ ] `src/app/auth/callback/route.ts`
  - [ ] Giữ nguyên (legacy) hoặc chuyển thành no-op + log
  - [ ] Thêm comment rõ: "Legacy callback. Có thể gỡ sau 48h ổn định"
  - Note: Hiện đang để nguyên như cũ (chưa thêm comment/no-op)

- [ ] (Tùy chọn/khuyến nghị) Thêm helper nhỏ `src/lib/auth-redirect.ts`
  - [ ] `buildClientInjectUrl({ origin, redirectTo, tickets })`
  - [ ] `buildGatewayUrl({ clientInjectUrl })`
  - [ ] `parseInjectParams(searchParams)`
  - [ ] Viết unit test cho các helper trên

### TODO 2) Cấu hình/Secrets/Policy cần kiểm tra
- [ ] Vercel env (Preview/Prod): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Supabase Dashboard (cho dự án dùng chung 2 domain):
  - [ ] Gateway `auth.howlstudio.tech` được cấu hình OAuth Redirect URL hợp lệ
  - [ ] CORS/Allowed Origins cho `quyech.com` và `auth.howlstudio.tech` (nếu bật kiểm soát)
- [ ] Đảm bảo tất cả domain dùng HTTPS (token qua query → bắt buộc HTTPS)

### TODO 3) Tests
- [ ] Unit tests (nhẹ nhưng hữu ích)
  - [ ] Build URL: encode đúng `post_login_redirect` và `tickets`
  - [ ] Parse params tại `inject`: `token`, `refresh_token`, `user_id`, `post_login_redirect`
- [ ] Manual E2E checklist (staging + production):
  - [ ] Từ `/auth/login`, click login → browser chuyển đến `https://auth.howlstudio.tech/auth/callback?...redirect_to=<encoded inject url>`
  - [ ] Gateway xong → redirect về `/inject?token=...&refresh_token=...&user_id=...&post_login_redirect=...&tickets=...`
  - [ ] `inject` → `supabase.auth.setSession` thành công, cookie được đặt
  - [ ] User được chuyển đến `post_login_redirect`
  - [ ] Trường hợp token/refresh lỗi → điều hướng `/auth/auth-code-error`
  - [ ] Middleware `/checkout` vẫn chặn guest; flow login từ `/checkout` giữ đúng `tickets`
  - [ ] Logout → login lại, flow vẫn đúng

### TODO 4) Playbook triển khai (staging → production)
- [ ] Trước khi deploy
  - [ ] Kiểm tra cấu hình Gateway `auth.howlstudio.tech` (OAuth với Supabase; redirect về client `inject` giữ đủ params)
  - [ ] Kiểm tra Supabase CORS/Domain whitelist
  - [ ] Rà soát Vercel env cho Preview/Production
- [ ] Staging/Preview
  - [ ] Deploy Preview → chạy toàn bộ E2E checklist trên preview domain
  - [ ] Kiểm tra cookies/session và lỗi `inject`
- [ ] Production rollout
  - [ ] Merge PR → auto deploy
  - [ ] Kiểm tra live login (giờ ít tải), các case chính: `/`, `/checkout?tickets=...`
  - [ ] Giám sát error logs (Vercel, Sentry/console) trong 24–48h

### TODO 5) Rollback (1 bước)
- [ ] Revert commit: `chore(auth): route OAuth through Gateway auth.howlstudio.tech` và redeploy → quay lại gọi `supabase.auth.signInWithOAuth`

### Ghi chú/Rủi ro
- [ ] Token validity: access token TTL ngắn → Gateway cần trả `refresh_token` để client tạo session bền
- [ ] Chỉ chấp nhận đường dẫn local cho `post_login_redirect` (bắt đầu bằng `/`) để tránh open‑redirect
- [ ] Giữ `src/app/auth/callback/route.ts` trong 48h sau khi triển khai ổn định trước khi cân nhắc gỡ
