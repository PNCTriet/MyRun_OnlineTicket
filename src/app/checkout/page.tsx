"use client";
import React, { useState, useEffect, Suspense, useCallback } from "react";
import SimpleHeader from "../components/SimpleHeader";
import EventInfoCard from "../components/ticket/EventInfoCard";
import { EVENT_INFO } from "../constants/ticket";
import TicketSummaryTable from "../components/checkout/TicketSummaryTable";
import UserInfoForm from "../components/checkout/UserInfoForm";
import CountdownTimer from "../components/checkout/CountdownTimer";
import PolicyCheckbox from "../components/checkout/PolicyCheckbox";
import PaymentModal from "../components/checkout/PaymentModal";
// import MaintenanceModal from "../components/MaintenanceModal";

import Footer from "../components/Footer";

type OrderInfo = {
  id: string;
  total_amount: number;
  status: string;
  order_items?: Array<{
    id: string;
    ticket_id: string;
    quantity: number;
    price: number;
  }>;
};

import SessionExpiryModal from "../components/checkout/SessionExpiryModal";
import { useSearchParams, useRouter } from "next/navigation";
import { Ticket } from "../types/ticket";
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading, signOut } = useAuth();
  const [userInfo, setUserInfo] = useState({
    fullName: "",
    email: "",
    phone: "",
    facebook: "",
  });
  const [agreedToPolicies, setAgreedToPolicies] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSessionExpiryModalOpen, setIsSessionExpiryModalOpen] =
    useState(false);
  const [orderInfo, setOrderInfo] = useState<OrderInfo | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  // const [isMobile, setIsMobile] = useState(false);
  // const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);

  // New: Shared countdown state for the entire checkout process
  const initialCheckoutSeconds = 600; // 10 minutes for checkout
  const [checkoutCountdown, setCheckoutCountdown] = useState(initialCheckoutSeconds);
  const [paymentStatus, setPaymentStatus] = useState<"pending" | "success" | "error">("pending");
  
  // Validation state
  const [validationErrors, setValidationErrors] = useState({
    phone: "",
    name: "",
    policies: "",
    facebook: "" // Facebook is now optional
  });

  // State to track if component has mounted on client
  const [mounted, setMounted] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Parse tickets from URL (only id and quantity)
  const ticketsParam = searchParams?.get("tickets");
  
  // Callbacks for countdown timer (shared)
  const handleCountdownExpire = useCallback(() => {
    // Defer state update to avoid "update parent while rendering child" warning
    setTimeout(() => setIsSessionExpiryModalOpen(true), 0);
  }, []);
  
  // Parse safe tickets from URL (id, quantity, name, price) - simplified
  const selectedTickets: Ticket[] = (() => {
    if (!ticketsParam) {
      return [];
    }
    
    try {
      const decoded = decodeURIComponent(ticketsParam);
      const parsed = JSON.parse(decoded);
      
      // Validate parsed data structure
      if (!Array.isArray(parsed)) {
        return [];
      }
      
      // Validate each ticket object - cần id, quantity, name, price
      const validTickets = parsed.filter(ticket => {
        const isValid = ticket 
          && typeof ticket === 'object'
          && typeof ticket.id === 'string'
          && typeof ticket.quantity === 'number'
          && typeof ticket.name === 'string'
          && typeof ticket.price === 'number'
          && ticket.quantity > 0;
        return isValid;
      });
      
      // Transform to Ticket interface
      const transformedTickets = validTickets.map(ticket => ({
        id: ticket.id,
        name: ticket.name,
        price: ticket.price,
        color: '#2A6FB0', // Default color
        sold: 0, // Default value
        label: '', // Default value
        status: 'ACTIVE' as const, // Default status
        quantity: ticket.quantity
      }));
      
      return transformedTickets;
    } catch {
      return [];
    }
  })();

  // Check if there are valid tickets (simplified)
  const hasValidTickets = selectedTickets.length > 0 && selectedTickets.some(ticket => ticket.quantity > 0);

  useEffect(() => {
    setMounted(true);
  }, []); // Only run once on mount

  // Auto-fill user info when user is logged in
  useEffect(() => {
    if (user && !loading) {
      setUserInfo({
        fullName: user.user_metadata?.full_name || user.user_metadata?.name || "",
        email: user.email || "",
        phone: user.user_metadata?.phone || "",
        facebook: user.user_metadata?.facebook || "",
      });
    }
  }, [user, loading]);

  // Timer logic for checkoutCountdown - simplified like OCX
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (checkoutCountdown > 0 && !isSessionExpiryModalOpen && hasValidTickets) {
      timer = setInterval(() => {
        setCheckoutCountdown(prev => prev - 1);
      }, 1000);
    } else if (checkoutCountdown <= 0 && !isSessionExpiryModalOpen && hasValidTickets) {
      // Countdown expired, show session expiry modal and set payment status to error
      setIsSessionExpiryModalOpen(true);
      setIsPaymentModalOpen(false); // Close payment modal if open
      setPaymentStatus("error"); // Set payment status to error when time runs out
    }

    return () => clearInterval(timer);
  }, [checkoutCountdown, isSessionExpiryModalOpen, hasValidTickets]);

  // Update payment status when checkoutCountdown changes
  useEffect(() => {
    if (checkoutCountdown <= 0 && paymentStatus !== "error" && hasValidTickets) {
      setPaymentStatus("error");
    } else if (checkoutCountdown > 0 && paymentStatus === "error" && hasValidTickets) {
        setPaymentStatus("pending"); // Reset to pending if time somehow reset
    }
  }, [checkoutCountdown, paymentStatus, hasValidTickets]);

  // Simplified redirect logic like OCX
  useEffect(() => {
    // Only redirect if we have no tickets AND component is mounted
    if (selectedTickets.length === 0 && mounted && !isRedirecting) {
      setIsRedirecting(true);
      router.replace('/ticket?noTickets=true');
    }
  }, [selectedTickets, mounted, isRedirecting, router]);

  // Cleanup order when component unmounts or user leaves
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (orderInfo?.id) {
        // Cancel order when user leaves page
        const cancelOrder = async () => {
          try {
            const supabase = createClient();
            const { data: { session } } = await supabase.auth.getSession();
            const accessToken = session?.access_token;
            const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
            
            if (accessToken && API_BASE_URL) {
              await fetch(`${API_BASE_URL}/orders/${orderInfo.id}/cancel`, {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${accessToken}`,
                  "Content-Type": "application/json",
                },
              });
            }
          } catch {
            // Silent fail
          }
        };
        cancelOrder();
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [orderInfo?.id]);

  const handleUserInfoChange = (field: string, value: string) => {
    setUserInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePayment = async () => {
    // Prevent spam clicking
    if (isProcessingPayment) {
      return;
    }

    // Simplified validation like OCX
    const isPhoneValid = /^\d{10,}$/.test(userInfo.phone);
    const isNameValid = userInfo.fullName.trim() !== "";
    // Facebook is optional, so no validation needed
    
    // Set validation errors
    const newErrors = {
      phone: !isPhoneValid ? "Vui lòng nhập số điện thoại hợp lệ" : "",
      name: !isNameValid ? "Vui lòng nhập họ và tên" : "",
      policies: !agreedToPolicies ? "Vui lòng đồng ý với điều khoản" : "",
      facebook: "" // Facebook is optional, no error
    };
    setValidationErrors(newErrors);
    
    if (!isPhoneValid || !isNameValid || !agreedToPolicies) {
      return;
    }
    if (!user) {
      alert("Vui lòng đăng nhập!");
      return;
    }
    if (!hasValidTickets) {
      alert("Vui lòng chọn vé!");
      return;
    }

    // Set loading state
    setIsProcessingPayment(true);

    try {
      // Kiểm tra lại tồn kho trước khi tạo order
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;
      const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
      
      if (!accessToken || !API_BASE_URL) {
        alert("Không xác thực được tài khoản!");
        setIsProcessingPayment(false);
        return;
      }

      // Kiểm tra tồn kho cho từng loại vé
      const stockCheckPromises = selectedTickets
        .filter(t => t.quantity > 0)
        .map(async (ticket) => {
          const res = await fetch(`${API_BASE_URL}/tickets/${ticket.id}`, {
            headers: {
              "Authorization": `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
          });
          
          if (res.ok) {
            const ticketData = await res.json();
            const availableQty = ticketData.total_qty - ticketData.sold_qty;
            return {
              ticketId: ticket.id,
              ticketName: ticket.name,
              requestedQty: ticket.quantity,
              availableQty: availableQty,
              isAvailable: availableQty >= ticket.quantity
            };
          }
          return null;
        });

      const stockResults = await Promise.all(stockCheckPromises);
      const unavailableTickets = stockResults.filter(result => result && !result.isAvailable);
      const partiallyAvailableTickets = stockResults.filter(result => 
        result && result.isAvailable && result.availableQty < result.requestedQty
      );

      // Xử lý trường hợp hết vé hoặc thiếu vé
      if (unavailableTickets.length > 0 || partiallyAvailableTickets.length > 0) {
        let message = "Rất tiếc, tình trạng vé đã thay đổi:\n\n";
        
        unavailableTickets.forEach(ticket => {
          if (ticket) {
            message += `• ${ticket.ticketName}: Hết vé\n`;
          }
        });
        
        partiallyAvailableTickets.forEach(ticket => {
          if (ticket) {
            message += `• ${ticket.ticketName}: Chỉ còn ${ticket.availableQty} vé (bạn yêu cầu ${ticket.requestedQty})\n`;
          }
        });
        
        message += "\nVui lòng quay lại trang chọn vé để cập nhật.";
        
        if (confirm(message + "\n\nBạn có muốn quay lại trang chọn vé không?")) {
          router.push('/ticket');
        }
        setIsProcessingPayment(false);
        return;
      }

      // Chuẩn bị dữ liệu order
      const event_id = "cmf4q7a8e00m9l912qdo8u7gt";
      const organization_id = "cmf4pxbbh00m4l912i7m4pcs7"; 
      const items = selectedTickets
        .filter(t => t.quantity > 0)
        .map(t => ({
          ticket_id: t.id,
          quantity: t.quantity,
        }));

      // Tạo order
      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          organization_id,
          event_id,
          items,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        alert("Tạo đơn hàng thất bại: " + (err.message || "Lỗi không xác định"));
        setIsProcessingPayment(false);
        return;
      }

      const order = await res.json();
      setOrderInfo(order);
      
      // Update user phone and facebook if order creation was successful
      if (order && order.user_id && (userInfo.phone || userInfo.facebook)) {
        try {
          const updateData: { phone?: string; fb?: string } = {};
          if (userInfo.phone) updateData.phone = userInfo.phone;
          // Always update Facebook - use default if empty
          updateData.fb = userInfo.facebook.trim() || "https://www.facebook.com/quyech.official";
          
          const updateUserRes = await fetch(`${API_BASE_URL}/users/${order.user_id}`, {
            method: "PATCH",
            headers: {
              "Authorization": `Bearer ${accessToken}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify(updateData),
          });
          
          if (updateUserRes.ok) {
            // Silent success
          } else {
            // Silent fail
          }
        } catch {
          // Silent fail
        }
      }
      
      setIsPaymentModalOpen(true);
      setIsProcessingPayment(false);
    } catch {
      alert("Lỗi khi tạo đơn hàng!");
      setIsProcessingPayment(false);
    }
  };

  // Tính tổng tiền dựa trên price * quantity
  const totalAmount = selectedTickets.reduce(
    (sum, ticket) => sum + (Number(ticket.price) || 0) * ticket.quantity,
    0
  );

  // MOBILE MAINTENANCE DISABLED FOR DEV TESTING
  // If mobile, show maintenance modal and prevent access to main content
  // if (isMobile && showMaintenanceModal) {
  //   return <MaintenanceModal pageName="Trang thanh toán" />;
  // }

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Đang tải...</div>
      </div>
    );
  }

  // Show login required if no user
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="text-white text-xl mb-4">Vui lòng đăng nhập để tiếp tục</div>
          {/* Nút đăng nhập hoặc redirect sẽ được xử lý ở nơi khác */}
        </div>
      </div>
    );
  }

  // Show error if no valid tickets - simplified like OCX
  if (!hasValidTickets && mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="text-white text-xl mb-4">Không có vé được chọn</div>
          <div className="text-white text-sm">Đang chuyển hướng...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url(/images/hero_backround_ss3_alt2.svg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          opacity: 0.8,
        }}
      />
      <div className="relative z-10">
        {mounted && <SimpleHeader lang={"vi"} setLang={() => {}} />}
        
        {/* User Info Bar */}
        <div className="bg-zinc-900/50 backdrop-blur-sm border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-[#2A6FB0] flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {user?.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">
                    {user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email}
                  </p>
                  <p className="text-zinc-400 text-xs">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={signOut}
                className="text-zinc-400 hover:text-white text-sm transition-colors"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24 sm:pt-28 md:pt-32">
          <h1 className="text-3xl font-bold text-white text-center mb-8">
            Thanh Toán
          </h1>
          
          {/* Mobile Layout - Single Column */}
          <div className="lg:hidden space-y-6">
            {/* CountdownTimer at top for mobile */}
            <CountdownTimer
              seconds={checkoutCountdown}
              onExpire={handleCountdownExpire}
            />
            
            {/* Event Info */}
            <div className="max-h-[300px] overflow-hidden">
              <EventInfoCard event={EVENT_INFO} showBackButton={true} />
            </div>
            
            {/* Ticket Summary */}
            <TicketSummaryTable
              selectedTickets={selectedTickets}
              totalAmount={totalAmount}
            />
            
            {/* User Info Form */}
            <UserInfoForm
              userInfo={userInfo}
              onUserInfoChange={handleUserInfoChange}
              validationErrors={validationErrors}
            />
            
            {/* Policy and Payment Button at bottom for mobile */}
            <div className="bg-zinc-900/30 rounded-xl p-6 shadow-lg backdrop-blur-sm">
              <PolicyCheckbox
                agreedToPolicies={agreedToPolicies}
                onAgreementChange={setAgreedToPolicies}
              />
              <button
                onClick={handlePayment}
                disabled={!agreedToPolicies || isProcessingPayment}
                className="w-full py-3 px-4 bg-[#2A6FB0] text-white rounded-lg font-medium hover:bg-[#1F5A90] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isProcessingPayment ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Đang xử lý...
                  </>
                ) : (
                  "Thanh toán"
                )}
              </button>
            </div>
          </div>

          {/* Desktop Layout - Two Columns */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <div className="max-h-[300px] overflow-hidden">
                <EventInfoCard event={EVENT_INFO} showBackButton={true} />
              </div>
              <TicketSummaryTable
                selectedTickets={selectedTickets}
                totalAmount={totalAmount}
              />
              <div className="bg-zinc-900/30 rounded-xl p-6 shadow-lg backdrop-blur-sm">
                <PolicyCheckbox
                  agreedToPolicies={agreedToPolicies}
                  onAgreementChange={setAgreedToPolicies}
                />
                <button
                  onClick={handlePayment}
                  disabled={!agreedToPolicies || isProcessingPayment}
                  className="w-full py-3 px-4 bg-[#2A6FB0] text-white rounded-lg font-medium hover:bg-[#1F5A90] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Thanh toán
                </button>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <CountdownTimer
                seconds={checkoutCountdown}
                onExpire={handleCountdownExpire}
              />
              <UserInfoForm
                userInfo={userInfo}
                onUserInfoChange={handleUserInfoChange}
                validationErrors={validationErrors}
              />
            </div>
          </div>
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

      {mounted && isPaymentModalOpen && orderInfo && (
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={async () => {
            // Cancel order when modal is closed
            try {
              const supabase = createClient();
              const { data: { session } } = await supabase.auth.getSession();
              const accessToken = session?.access_token;
              const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
              
              if (accessToken && API_BASE_URL && orderInfo.id) {
                await fetch(`${API_BASE_URL}/orders/${orderInfo.id}/cancel`, {
                  method: "POST",
                  headers: {
                    "Authorization": `Bearer ${accessToken}`,
                    "Content-Type": "application/json",
                  },
                });
              }
            } catch {
              // Silent fail
            }
            
            setIsPaymentModalOpen(false);
            setOrderInfo(null);
          }}
          orderInfo={orderInfo}
          countdownSeconds={checkoutCountdown}
          selectedTickets={selectedTickets}
        />
      )}

      <SessionExpiryModal
        isOpen={isSessionExpiryModalOpen}
      />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
