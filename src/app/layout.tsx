import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";
import Head from "next/head";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MY RUN 2026 - Cảm nhận sự sống trong từng bước chạy | TP.HCM",
    template: "%s | MY RUN 2026",
  },
  description:
    "Tham gia MY RUN 2026 - Sự kiện chạy bộ lớn nhất TP.HCM. 4 cự ly: 5KM, 10KM, 21KM, 42KM. Đăng ký ngay để nhận ưu đãi sớm! Ngày 15/06/2026 tại Trung tâm TP.HCM.",
  applicationName: "MY RUN 2026",
  generator: "Next.js",
  authors: [{ name: "MY RUN" }],
  openGraph: {
    title: "MY RUN 2026 - Feel Alive in Every Step",
    description:
      "Join the ultimate running experience in Ho Chi Minh City. 5K, 10K, Half Marathon, Full Marathon. Register now for early bird discount!",
    type: "website",
    url: "https://myrun2026.com",
    siteName: "MY RUN 2026",
    locale: "vi_VN",
    images: [
      {
        url: "/images/hero_backround_ss3_alt1.svg",
        width: 1200,
        height: 630,
        alt: "MY RUN 2026 - Running Event TP.HCM",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MY RUN 2026 - Sự kiện chạy bộ TP.HCM",
    description:
      "4 cự ly: 5KM, 10KM, 21KM, 42KM. Đăng ký sớm giảm giá! 15/06/2026 tại TP.HCM",
    images: ["/images/hero_backround_ss3_alt1.svg"],
    creator: "@myrun2026",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  keywords: [
    "MY RUN",
    "MY RUN 2026",
    "chạy bộ",
    "marathon",
    "running event",
    "TP.HCM",
    "Ho Chi Minh City",
    "5K",
    "10K",
    "21K",
    "42K",
    "half marathon",
    "full marathon",
    "sự kiện chạy bộ",
    "giải chạy",
    "runner",
    "running community",
    "thể thao",
    "fitness",
  ],
  category: "Sports & Fitness",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${geistSans.variable} ${geistMono.variable}`}>
      <Head>
        <meta property="fb:app_id" content="939758951681486" />
      </Head>
      <body className="antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}

