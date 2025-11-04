"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import CountdownLaunch from "../components/CountdownLaunch";
import { LAUNCH_CONFIG } from "../../config/launch";

export default function LaunchPage() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    document.documentElement.classList.add("dark");
    
    // Check if site is already launched
    const currentTime = new Date();
    const launchTime = new Date(LAUNCH_CONFIG.LAUNCH_TIME);
    const isLaunched = currentTime >= launchTime;
    
    if (isLaunched) {
      // Set launch cookie (expires in 1 day)
      Cookies.set('launch', '1', { expires: 1 });
      // Redirect to home page
      router.push('/');
    }
  }, [router]);

  // Use launch date from config
  const launchDate = new Date(LAUNCH_CONFIG.LAUNCH_TIME);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans text-white flex flex-col relative">
      {/* Background layers: desktop + mobile */}
      <div className="absolute inset-0 z-0">
        {/* Desktop background */}
        <div
          className="hidden sm:block w-full h-full"
          style={{
            backgroundImage: "url(/images/hero_backround_ss4_alt1.svg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        />
        {/* Mobile background */}
        <div
          className="block sm:hidden w-full h-full"
          style={{
            backgroundImage: "url(/images/hero_backround_ss4_alt1.svg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            width: "100%",
            height: "100%",
            position: "absolute",
            inset: 0,
          }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-4 relative z-10">
        <CountdownLaunch 
          targetDate={launchDate}
          onComplete={() => {
            // When countdown completes, set cookie and redirect
            Cookies.set('launch', '1', { expires: 1 });
            router.push('/');
          }}
        />
      </div>
    </div>
  );
} 