# 🚀 Performance Optimization Guide

## 📋 Tổng quan
Hướng dẫn tối ưu hóa performance cho website Quyech Online Ticket, áp dụng các kỹ thuật hiện đại để cải thiện tốc độ tải trang và trải nghiệm người dùng.

## 🎯 Mục tiêu
- **Page Size**: < 1MB
- **Requests**: < 30
- **Load Time**: < 500ms
- **Lighthouse Score**: > 90

## 🔧 Các kỹ thuật đã áp dụng

### 1. **Lazy Loading Components**
```typescript
// Lazy load heavy components
const TicketsSection = lazy(() => import("./components/TicketsSection"));
const FAQSection = lazy(() => import("./components/FAQSection"));
const Footer = lazy(() => import("./components/Footer"));

// Wrap with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <TicketsSection lang={lang} />
</Suspense>
```

### 2. **Image Optimization**
- **Lazy Loading**: `loading="lazy"` cho images
- **Async Decoding**: `decoding="async"` để không block main thread
- **WebP/AVIF Support**: Tự động convert sang format hiện đại

### 3. **Caching Strategy**
```json
// vercel.json
{
  "headers": [
    {
      "source": "/images/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }]
    }
  ]
}
```

### 4. **Code Splitting**
- Components được chia nhỏ và load theo nhu cầu
- Route-based code splitting với Next.js
- Dynamic imports cho heavy features

## 🛠️ Cách sử dụng

### **Chạy tối ưu hóa hình ảnh:**
```bash
# Cài đặt ImageMagick trước
# macOS
brew install imagemagick

# Ubuntu
sudo apt-get install imagemagick

# Chạy script
npm run optimize-images
```

### **Kiểm tra performance:**
```bash
# Build và analyze bundle
npm run analyze

# Test performance với Lighthouse
npm run performance-test
```

## 📊 Monitoring Performance

### **Chrome DevTools:**
1. **Network Tab**: Kiểm tra kích thước file và thời gian tải
2. **Performance Tab**: Analyze rendering performance
3. **Lighthouse**: Generate performance report

### **Vercel Analytics:**
- Core Web Vitals
- Real User Metrics
- Performance insights

## 🎨 Best Practices

### **Images:**
- Sử dụng `next/image` component khi có thể
- Implement lazy loading cho images below the fold
- Optimize background images với CSS
- Use WebP/AVIF formats

### **Components:**
- Lazy load heavy components
- Implement proper loading states
- Use React.memo() cho components không thay đổi thường xuyên

### **CSS/JS:**
- Minify và compress assets
- Remove unused CSS/JS
- Implement critical CSS inlining
- Use modern CSS features (Grid, Flexbox)

## 🔍 Troubleshooting

### **Common Issues:**
1. **Images not loading**: Kiểm tra lazy loading implementation
2. **Slow initial load**: Verify code splitting và lazy loading
3. **Large bundle size**: Analyze với `npm run analyze`

### **Performance Bottlenecks:**
1. **Large images**: Run image optimization script
2. **Heavy components**: Implement lazy loading
3. **Unused code**: Remove dead code và dependencies

## 📈 Metrics to Track

### **Core Web Vitals:**
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1

### **Additional Metrics:**
- **TTFB (Time to First Byte)**: < 600ms
- **FCP (First Contentful Paint)**: < 1.8s
- **Bundle Size**: < 250KB gzipped

## 🚀 Deployment Checklist

- [ ] Run image optimization script
- [ ] Test lazy loading functionality
- [ ] Verify caching headers
- [ ] Check bundle size
- [ ] Run Lighthouse audit
- [ ] Test on mobile devices
- [ ] Monitor Core Web Vitals

## 📚 Resources

- [Next.js Performance](https://nextjs.org/docs/advanced-features/measuring-performance)
- [Web.dev Performance](https://web.dev/performance/)
- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)
- [Image Optimization](https://web.dev/fast/#optimize-your-images)

## 🤝 Support

Nếu gặp vấn đề về performance, hãy:
1. Kiểm tra console errors
2. Run Lighthouse audit
3. Analyze bundle size
4. Contact development team

---

**Lưu ý**: Performance optimization là quá trình liên tục. Hãy monitor và cải thiện thường xuyên!
