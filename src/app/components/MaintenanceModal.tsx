"use client";
import { useState } from "react";

interface MaintenanceModalProps {
  pageName?: string;
}

export default function MaintenanceModal({ pageName = "Website" }: MaintenanceModalProps) {
  const [isEnglish, setIsEnglish] = useState(false);

  const toggleLanguage = () => {
    setIsEnglish(!isEnglish);
  };

  // Vietnamese content
  const viContent = {
    title: "🚧 Opps!",
    message: `${pageName} hiện đang được bảo trì để cải thiện trải nghiệm người dùng trên thiết bị di động.`,
    subMessage: "Truy cập từ máy tính để có trải nghiệm tốt nhất.",
    deviceInfo: "Thiết bị di động được phát hiện",
    contactLabel: "Liên hệ hỗ trợ:",
    contactInfo: "Facebook: Quyech Official",
    languageButton: "EN"
  };

  // English content
  const enContent = {
    title: "🚧 Oops!",
    message: `${pageName} is currently under maintenance to improve user experience on mobile devices.`,
    subMessage: "Please access from a computer for the best experience.",
    deviceInfo: "Mobile device detected",
    contactLabel: "Contact support:",
    contactInfo: "Facebook: Quyech Official",
    languageButton: "VI"
  };

  const content = isEnglish ? enContent : viContent;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Image - giống như launch page */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url(/images/hero_backround_ss4_alt1.svg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      
      {/* Overlay để làm mờ background */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      
      {/* Modal Content */}
      <div className="relative bg-zinc-900/95 border border-red-500/30 rounded-2xl p-8 max-w-md mx-auto text-center shadow-2xl backdrop-blur-sm">
        {/* Language Toggle Button */}
        <div className="absolute top-4 right-4">
          <button
            onClick={toggleLanguage}
            className="bg-zinc-800/80 hover:bg-zinc-700/80 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200 backdrop-blur-sm border border-zinc-600/50"
          >
            {content.languageButton}
          </button>
        </div>

        {/* Maintenance Icon */}
        <div className="w-20 h-20 mx-auto mb-6 bg-red-500/20 rounded-full flex items-center justify-center">
          <svg 
            className="w-12 h-12 text-red-400" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
            />
          </svg>
        </div>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-4">
          {content.title}
        </h2>
        
        {/* Message */}
        <div className="text-gray-300 space-y-3 mb-6">
          <p>
            {content.message}
          </p>
          <p className="text-sm text-gray-400">
            {content.subMessage}
          </p>
        </div>
        
        {/* Device Info */}
        <div className="bg-zinc-800/80 rounded-lg p-4 mb-6 backdrop-blur-sm">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <span>{content.deviceInfo}</span>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="text-sm text-gray-400">
          <p>{content.contactLabel}</p>
          <p className="text-blue-400 font-medium">{content.contactInfo}</p>
        </div>
      </div>
    </div>
  );
}
