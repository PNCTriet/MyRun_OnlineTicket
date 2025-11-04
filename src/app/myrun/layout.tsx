import { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MY RUN 2026 - Feel Alive in Every Step",
  description: "Join the ultimate running experience in TP.HCM. Choose from 5K, 10K, 21K, or 42K distances. Register now for MY RUN 2026.",
  keywords: ["running", "marathon", "MY RUN", "TP.HCM", "running event", "5K", "10K", "half marathon", "full marathon"],
  openGraph: {
    title: "MY RUN 2026 - Feel Alive in Every Step",
    description: "Join thousands of runners in the most electrifying race of 2026",
    type: "website",
    images: [
      {
        url: "/images/hero_backround_ss3_alt1.svg",
        width: 1200,
        height: 630,
        alt: "MY RUN 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MY RUN 2026 - Feel Alive in Every Step",
    description: "Join thousands of runners in the most electrifying race of 2026",
  },
};

export default function MyRunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-inter antialiased">{children}</body>
    </html>
  );
}

