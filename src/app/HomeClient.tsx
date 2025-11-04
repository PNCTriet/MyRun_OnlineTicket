"use client";
import { useState, Suspense, lazy } from "react";
import MainHeader from "./components/MainHeader";
import HeroSection from "./components/HeroSection";
// import MaintenanceModal from "./components/MaintenanceModal";

// Lazy load heavy components
const TicketsSection = lazy(() => import("./components/TicketsSection"));
const FAQSection = lazy(() => import("./components/FAQSection"));
const Footer = lazy(() => import("./components/Footer"));

export default function HomeClient() {
  const [lang, setLang] = useState<"vi" | "en">("vi");
  // const [isMobile, setIsMobile] = useState(false);
  // const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);

  // useEffect(() => {
  //   // Detect mobile device first, before adding dark class
  //   const checkMobile = () => {
  //     const userAgent = navigator.userAgent || navigator.vendor || "";
  //     const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());
  //     const isMobileViewport = window.innerWidth <= 768;
      
  //     return isMobileDevice || isMobileViewport;
  //   };
    
  //   const mobile = checkMobile();
  //   setIsMobile(mobile);
    
  //   if (mobile) {
  //     //setShowMaintenanceModal(true);
  //     //return; // Don't add dark class or continue if mobile
  //   }
    
  //   // Only add dark class if not mobile
  //   document.documentElement.classList.add("dark");
  // }, []);

  // If mobile, show maintenance modal and prevent access to main content
  // if (isMobile && showMaintenanceModal) {
  //   return <MaintenanceModal pageName="Website" />;
  // }

  // Don't render anything if mobile
  // if (isMobile) {
  //   return null;
  // }

  return (
    <div className="bg-black min-h-screen font-sans text-white">
      <MainHeader lang={lang} setLang={setLang} />
      <main className="flex flex-col">
        <HeroSection />
        {/* <LineupSection lang={lang} /> */}
        
        {/* Lazy load heavy sections with Suspense */}
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        }>
          <TicketsSection lang={lang} />
        </Suspense>
        
        <Suspense fallback={
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          </div>
        }>
          <FAQSection lang={lang} />
        </Suspense>
      </main>
      
      <Suspense fallback={
        <div className="bg-zinc-900 py-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        </div>
      }>
        <Footer />
      </Suspense>
    </div>
  );
} 