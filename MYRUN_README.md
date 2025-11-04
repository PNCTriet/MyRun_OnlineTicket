# 🏃‍♂️ MY RUN 2026 - Landing Page

## 📋 Overview

A dynamic, cinematic landing page for MY RUN 2026 running event, built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Features 3D backgrounds, smooth animations, and a modern gradient design system.

## 🎨 Design System

### Color Palette
- **Primary**: Neon Green `#9EFF00` - CTAs, buttons, accent text
- **Secondary**: Charcoal `#1B1B1B`, Black `#0C0C0C` - Main backgrounds
- **Accent**: Electric Blue `#00C4FF` - Hover effects
- **Gradient**: Red → Orange → Yellow - Cinematic motion backgrounds

### Typography
- **Headlines**: Poppins ExtraBold (64-72px, uppercase)
- **Body**: Inter Regular (16-18px, line-height 1.6)

## 🚀 Access the Page

Visit: **`/myrun`**

Example: `http://localhost:3000/myrun`

## 📦 Tech Stack

| Component | Library | Purpose |
|-----------|---------|---------|
| **Framework** | Next.js 15 + TypeScript | App router, server components |
| **Styling** | TailwindCSS | Utility-first CSS |
| **Animation** | Framer Motion | Smooth scroll animations |
| **3D Graphics** | @react-three/fiber + drei | 3D background effects |
| **Icons** | lucide-react | Modern, lightweight icons |
| **Smooth Scroll** | @studio-freight/lenis | Butter-smooth scrolling |

## 🧩 Page Structure

### 1. Hero Section (`Hero.tsx`)
- Full-screen hero with 3D animated sphere background
- Motion blur light streaks
- Animated text reveal with gradient colors
- Dual CTA buttons (Register + Watch Video)
- Live statistics counter
- Scroll indicator

### 2. About Section (`About.tsx`)
- Fade-in animations from left
- 4 feature cards with hover effects:
  - Speed & Energy ⚡
  - Community Spirit 👥
  - Official Recognition 🏆
  - Health & Wellness ❤️
- Inspirational quote with accent border

### 3. Race Info Section (`RaceInfo.tsx`)
- 4 distance categories: 5K, 10K, 21K, 42K
- Hover zoom animations
- Popular badge for 10K
- Price, time, and participant info
- Feature lists per category
- Individual register buttons

### 4. Gallery Section (`Gallery.tsx`)
- Masonry-style grid layout
- Hover scale and overlay effects
- Motion blur on hover
- Statistics bar with event metrics
- "View Full Gallery" CTA

### 5. Register CTA Section (`RegisterCTA.tsx`)
- Dark background with animated gradient orbs
- Large impact headline
- Event info cards (date, location, participants)
- Dual CTA buttons with glow effects
- Live countdown timer
- Trust indicators

### 6. Footer (`MyRunFooter.tsx`)
- 4-column layout: Brand, Event, Info, Support
- Social media links with hover animations
- Contact information
- Newsletter subscription form
- Copyright and credits

## 🎯 Key Features

### Animations
- **Blur-in effects**: Text fades in from blur
- **Glow animations**: Pulsing neon glow on CTAs
- **Float animations**: Subtle vertical movement
- **Scroll-triggered**: Elements animate on viewport entry
- **Hover effects**: Scale, glow, and color transitions

### 3D Elements
- Animated distorted sphere in hero section
- Auto-rotating with OrbitControls
- Ambient and directional lighting
- Optimized with Suspense boundaries

### Smooth Scroll
- Lenis integration for butter-smooth scrolling
- Custom easing function
- Touch-friendly with multipliers
- No layout shift

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Grid adjusts for mobile, tablet, desktop
- Touch-optimized interactions

## 🛠️ Customization

### Update Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  myrun: {
    neon: '#9EFF00',
    orange: '#FFC86F',
    'red-hot': '#E13A00',
    // ...
  }
}
```

### Update Event Info
Edit each component's data:
- **Race distances**: `RaceInfo.tsx` → `distances` array
- **Features**: `About.tsx` → `features` array
- **Gallery images**: `Gallery.tsx` → `galleryImages` array
- **Footer links**: `MyRunFooter.tsx` → `footerLinks` object

### Modify Animations
Adjust Framer Motion props:
```typescript
initial={{ opacity: 0, y: 50 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6, delay: 0.2 }}
```

## 📱 Navigation

Fixed header with smooth anchor scroll:
- About → `#about`
- Distances → `#race`
- Gallery → `#gallery`
- Register → `#register`

Floating action button (bottom-right) for quick registration access.

## 🌐 SEO Optimization

Configured in `layout.tsx`:
- Meta title and description
- Open Graph tags for social sharing
- Twitter card metadata
- Keywords for running events
- Responsive OG image

## ⚡ Performance

- **Bundle size**: ~251 KB (including 3D libraries)
- **First Load JS**: 399 KB
- **Code splitting**: Automatic with Next.js
- **Image optimization**: Using next/image
- **Lazy loading**: Suspense boundaries for 3D
- **Prefetch**: Navigation routes prefetched

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel deploy
```

### Environment Variables
No environment variables required for static content.

## 📝 Future Enhancements

- [ ] Add mobile hamburger menu functionality
- [ ] Integrate real registration form with backend
- [ ] Add race route map visualization
- [ ] Implement real-time countdown timer
- [ ] Add training tips blog section
- [ ] Multi-language support (EN/VN)
- [ ] Dark/Light mode toggle
- [ ] Photo gallery with lightbox
- [ ] Video testimonials section
- [ ] Live race tracker integration

## 🎨 Component Tree

```
/myrun
├── layout.tsx (fonts + metadata)
└── page.tsx (main page)
    ├── Navigation (fixed header)
    ├── Hero (3D + CTAs)
    ├── About (features + quote)
    ├── RaceInfo (distance cards)
    ├── Gallery (image grid)
    ├── RegisterCTA (final push)
    └── MyRunFooter (links + newsletter)
```

## 📚 File Structure

```
src/app/
├── myrun/
│   ├── page.tsx          # Main page component
│   └── layout.tsx        # Layout with fonts + SEO
└── components/
    └── myrun/
        ├── Hero.tsx          # Hero section
        ├── About.tsx         # About section
        ├── RaceInfo.tsx      # Race categories
        ├── Gallery.tsx       # Image gallery
        ├── RegisterCTA.tsx   # Final CTA
        └── MyRunFooter.tsx   # Footer
```

## 🎯 Brand Guidelines

### Tone of Voice
- **Confident**: Dứt khoát, không phô trương
- **Energetic**: Năng lượng, trẻ trung
- **Action-oriented**: Move · Run · Challenge · Win

### Visual Style
- **Motion-centric**: Dynamic, cinematic feel
- **Hi-tech**: Neon accents, gradients, glow effects
- **Sporty**: Bold typography, impact design
- **Community**: Inclusive, celebratory

## 💡 Tips

1. **Test animations**: Scroll slowly to see all effects
2. **Mobile testing**: Check on real devices for touch interactions
3. **Performance**: Monitor bundle size if adding more 3D elements
4. **Accessibility**: Add ARIA labels for screen readers
5. **Loading states**: Add skeleton loaders for slower connections

## 🤝 Credits

- **Design**: Based on brief_v041125.md specifications
- **Development**: Built with Next.js + Framer Motion
- **Powered by**: TroubleMakers × OnlineTicketing

---

**Version**: 1.0  
**Last Updated**: November 4, 2025  
**License**: Proprietary

