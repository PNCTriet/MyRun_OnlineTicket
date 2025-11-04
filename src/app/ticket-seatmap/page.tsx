"use client";
import { useState, useEffect } from "react";
import SimpleHeader from "../components/SimpleHeader";
import EventInfoCard from "../components/ticket/EventInfoCard";
import TicketSelectionCard from "../components/ticket/TicketSelectionCard";
import OrderSummaryCard from "../components/ticket/OrderSummaryCard";
import StageMapCard from "../components/ticket/StageMapCard";
import ZoneConfirmationModal from "../components/ticket/ZoneConfirmationModal";
import Footer from "../components/Footer";
import { EVENT_INFO } from "../constants/ticket";
import { TicketType } from "../types/ticket";
import { useRouter } from 'next/navigation';
import { useAuth } from "@/components/AuthProvider";
import { createClient } from "@/lib/supabase";

// Function to generate random colors for tickets
const getRandomColor = () => {
  const colors = ['#56F482', '#31E4EC', '#F06185', '#F2D31F', '#A780F4', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
  return colors[Math.floor(Math.random() * colors.length)];
};

// Interface for API response
interface ApiTicketType {
  id: string;
  event_id: string;
  name: string;
  description: string;
  price: string;
  total_qty: number;
  sold_qty: number;
  sale_start: string;
  sale_end: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export default function TicketSeatmapPage() {
  const { user, loading, signOut } = useAuth();
  const [selectedTickets, setSelectedTickets] = useState<(TicketType & { quantity: number; availableQty: number })[]>([]);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [lang, setLang] = useState<"vi" | "en">("vi");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingZone, setPendingZone] = useState<TicketType | null>(null);
  const [showNoTicketsError, setShowNoTicketsError] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    // Check if we came from checkout without tickets
    const urlParams = new URLSearchParams(window.location.search);
    const noTickets = urlParams.get('noTickets');
    if (noTickets === 'true') {
      setShowNoTicketsError(true);
    }

    // Fetch tickets from API
    fetchTickets();
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth/login?redirectTo=/ticket-seatmap");
    }
  }, [user, loading, router]);

  // Xác thực user với backend khi đã đăng nhập
  useEffect(() => {
    const checkBackendAuth = async () => {
      if (user) {
        const supabase = createClient();
        const { data: { session } } = await supabase.auth.getSession();
        const accessToken = session?.access_token;
        const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
        if (accessToken && API_BASE_URL) {
          try {
            const res = await fetch(`${API_BASE_URL}/auth/me`, {
              method: "GET",
              headers: {
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json",
              },
            });
            if (!res.ok) {
              window.alert("Phiên đăng nhập không hợp lệ hoặc đã hết hạn. Vui lòng đăng nhập lại!");
              await signOut();
              router.replace("/auth/login?redirectTo=/ticket-seatmap");
            }
          } catch {
            window.alert("Không thể xác thực tài khoản với hệ thống backend! Vui lòng đăng nhập lại.");
            await signOut();
            router.replace("/auth/login?redirectTo=/ticket-seatmap");
          }
        }
      }
    };
    checkBackendAuth();
  }, [user, signOut, router]);

  const fetchTickets = async () => {
    try {
      setError(null);
      const response = await fetch('https://api.otcayxe.com/tickets/event/cme2nmcv600a4o50wuhs1d9x2', {
        method: 'GET',
        headers: {
          'accept': '*/*',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ApiTicketType[] = await response.json();
      console.log('API ticket data:', data);
      console.log('API ticket names:', data.map(t => t.name));
      console.log('API ticket prices:', data.map(t => t.price));
      
      // Transform API data to match our TicketType interface
      const transformedTickets = data.map(ticket => ({
        id: ticket.id,
        name: ticket.name,
        price: parseInt(ticket.price),
        color: getRandomColor(), // Generate random color for each ticket
        quantity: 0, // Initialize quantity to 0
        sold: ticket.sold_qty,
        label: ticket.description,
        status: ticket.status as 'INACTIVE' | 'ACTIVE' | 'SOLD_OUT',
        availableQty: ticket.total_qty - ticket.sold_qty, // Calculate available quantity
      }));

      console.log('Transformed tickets:', transformedTickets);
      console.log('Transformed ticket names:', transformedTickets.map(t => t.name));
      console.log('Transformed ticket prices:', transformedTickets.map(t => t.price));
      setSelectedTickets(transformedTickets);
    } catch (err) {
      console.error('Error fetching tickets:', err);
      setError('Không thể tải thông tin vé. Vui lòng thử lại sau.');
    }
  };

  const handleQuantityChange = (ticketId: string, change: number) => {
    setShowNoTicketsError(false); // Clear error when user selects tickets
    setSelectedTickets(prev =>
      prev.map(ticket => {
        if (ticket.id === ticketId) {
          const newQuantity = ticket.quantity + change;
          // Prevent negative quantities
          if (newQuantity < 0) return ticket;
          // Calculate max limit: min of 10 or available quantity
          const maxLimit = Math.min(10, ticket.availableQty);
          if (newQuantity > maxLimit) return ticket;
          return { ...ticket, quantity: newQuantity };
        }
        return ticket;
      })
    );
  };

  const totalAmount = selectedTickets.reduce(
    (sum, ticket) => sum + ticket.price * ticket.quantity,
    0
  );

  // Shared function to find ticket by VIP tier (used by both handleZoneSelect and SeatMap)
  const findTicketByVIP = (vipTier: string) => {
    if (!selectedTickets || selectedTickets.length === 0) return null;
    
    // Fix mapping to match TicketsSection order: VIP 3, VIP 2, VIP 1
    const vipNumber = vipTier.replace('vip', '');
    let vipIndex: number;
    
    // Map VIP 1,2,3 to correct indices based on TicketsSection order
    switch (vipNumber) {
      case '1': vipIndex = 2; break; // VIP 1 → index 2
      case '2': vipIndex = 1; break; // VIP 2 → index 1  
      case '3': vipIndex = 0; break; // VIP 3 → index 0
      default: vipIndex = parseInt(vipNumber) - 1;
    }
    
    if (vipIndex >= 0 && vipIndex < selectedTickets.length) {
      const ticket = selectedTickets[vipIndex];
      console.log(`Page mapping ${vipTier} to index ${vipIndex}:`, ticket);
      return ticket;
    }
    
    console.log(`Page no ticket found for ${vipTier}`);
    return null;
  };

  const handleZoneSelect = (sectionId: string) => {
    console.log('handleZoneSelect called with sectionId:', sectionId);
    
    const correspondingTicket = findTicketByVIP(sectionId);
    
    if (!correspondingTicket) {
      console.log('No ticket found for sectionId:', sectionId);
      return;
    }
    
    console.log('Found ticket:', correspondingTicket);
    setPendingZone(correspondingTicket);
    setIsModalOpen(true);
  };

  const handleConfirmZone = () => {
    if (pendingZone) {
      // Map ticket back to section ID
      const ticketToSectionMap: { [key: string]: string } = {
        'vip1': 'vip1',
        'vip2': 'vip2',
        'vip3': 'vip3'
      };
      
      const sectionId = Object.keys(ticketToSectionMap).find(key => 
        pendingZone.name.toLowerCase().includes(key)
      ) || null;
      
      setSelectedZone(sectionId);
      
      // Add 1 ticket when confirmed
      const ticketWithAvailableQty = selectedTickets.find(t => t.id === pendingZone.id);
      if (ticketWithAvailableQty) {
        const maxLimit = Math.min(10, ticketWithAvailableQty.availableQty);
        if (ticketWithAvailableQty.quantity < maxLimit) {
          setSelectedTickets(prevTickets =>
            prevTickets.map(ticket => {
              if (ticket.id === pendingZone.id) {
                return { ...ticket, quantity: ticket.quantity + 1 };
              }
              return ticket;
            })
          );
        }
      }
    }
    setIsModalOpen(false);
    setPendingZone(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setPendingZone(null);
  };

  const handleContinue = () => {
    const ticketsToBuy = selectedTickets.filter(t => t.quantity > 0);
    if (ticketsToBuy.length === 0) {
      setShowNoTicketsError(true);
      return;
    }

    try {
      const ticketsJson = JSON.stringify(ticketsToBuy);
      const encodedTickets = encodeURIComponent(ticketsJson);
      router.push(`/checkout?tickets=${encodedTickets}`);
    } catch (error) {
      console.error('Error encoding tickets for checkout:', error);
      // Fallback: redirect without tickets
      router.push('/checkout');
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">Đang tải...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen relative">
        <div 
          className="fixed inset-0 z-0"
          style={{
            backgroundImage: 'url(/images/hero_backround_ss3_alt1.svg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.8
          }}
        />
        <div className="relative z-10">
          <SimpleHeader lang={lang} setLang={setLang} />
          <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-8 pt-24 sm:pt-28 md:pt-32">
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-6 max-w-md mx-auto">
                  <p className="text-red-500 mb-4">{error}</p>
                  <button 
                    onClick={fetchTickets}
                    className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    Thử lại
                  </button>
                </div>
              </div>
            </div>
          </main>
          <Footer variant="transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative">
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url(/images/hero_backround_ss3_alt1.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.8
        }}
      />
      <div className="relative z-10">
        <SimpleHeader lang={lang} setLang={setLang} />
        <main className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 py-8 pt-24 sm:pt-28 md:pt-32">
          {showNoTicketsError && (
            <div className="mb-6 bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-red-500">
              <p className="text-center">Vui lòng chọn ít nhất một vé để tiếp tục.</p>
            </div>
          )}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6 flex flex-col h-full">
              <StageMapCard
                selectedZoneId={selectedZone}
                onZoneSelect={handleZoneSelect}
                tickets={selectedTickets}
                onQuantityChange={handleQuantityChange}
              />
            </div>

            <div className="lg:col-span-1">
              <div className="bg-zinc-900/30 rounded-xl p-6 shadow-lg backdrop-blur-sm">
                <div className="space-y-6">
                  <EventInfoCard event={EVENT_INFO} />
                  <TicketSelectionCard 
                    tickets={selectedTickets} 
                    onQuantityChange={handleQuantityChange}
                    selectedZoneId={selectedZone}
                  />
                  <OrderSummaryCard 
                    totalAmount={totalAmount} 
                    onContinue={handleContinue}
                    hasTickets={selectedTickets.some(ticket => ticket.quantity > 0)}
                    selectedTickets={selectedTickets}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>

      <ZoneConfirmationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onConfirm={handleConfirmZone}
        zone={pendingZone}
      />
    </div>
  );
} 