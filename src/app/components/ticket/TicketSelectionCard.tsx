import { TicketType } from "../../types/ticket";
import { useRef, useMemo } from "react";

type TicketSelectionCardProps = {
  tickets: (TicketType & { quantity: number; availableQty?: number })[];
  onQuantityChange: (ticketId: string, change: number) => void;
  selectedZoneId?: string | null;
};

export default function TicketSelectionCard({ tickets, onQuantityChange }: TicketSelectionCardProps) {
  const ticketRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Sort tickets by price in ascending order (cheapest first)
  const sortedTickets = useMemo(() => {
    return [...tickets].sort((a, b) => a.price - b.price);
  }, [tickets]);

  return (
    <div className="bg-zinc-800/50 rounded-lg p-6 flex flex-col h-[300px]">
      <h3 className="text-lg font-semibold text-white mb-4">Chọn vé</h3>
      <div className="flex-1 overflow-y-auto hide-scrollbar space-y-4">
        {sortedTickets.map(ticket => (
          <div 
            key={ticket.id} 
            ref={el => { ticketRefs.current[ticket.id] = el; }}
            className={`bg-zinc-900/50 rounded-lg p-4 transition-all duration-300 ${
              ticket.quantity > 0 ? "border-2 border-[#2A6FB0]" : ""}`}
          >
            <div className="flex justify-between items-center mb-2">
              <div>
                <span className="font-medium text-white">{ticket.name}</span>
                {/* <span className="ml-2 text-sm text-zinc-400">[{ticket.label || "Vé tiêu chuẩn"}]</span> */}
                <div className="flex items-center gap-2 mt-1">
                  {ticket.status === 'ACTIVE' && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30">
                      Còn vé
                    </span>
                  )}
                  {ticket.status === 'INACTIVE' && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                      Chưa mở bán
                    </span>
                  )}
                  {ticket.status === 'SOLD_OUT' && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30">
                      Hết vé
                    </span>
                  )}
                </div>
                {ticket.quantity > 0 && (
                  <span className="ml-2 text-sm text-[#2A6FB0]">({ticket.quantity} vé)</span>
                )}
              </div>
              <span className="text-zinc-400">{ticket.price.toLocaleString()}đ</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => onQuantityChange(ticket.id, -1)}
                  disabled={
                    ticket.quantity === 0 || 
                    ticket.status === 'INACTIVE' || 
                    ticket.status === 'SOLD_OUT'
                  }
                  className="w-10 h-10 rounded-full bg-zinc-700 text-white disabled:opacity-50 hover:bg-zinc-600 transition-colors flex items-center justify-center text-xl"
                >
                  -
                </button>
                <span className="text-white w-8 text-center text-lg">{ticket.quantity}</span>
                <button
                  onClick={() => onQuantityChange(ticket.id, 1)}
                  disabled={
                    ticket.quantity >= Math.min(10, ticket.availableQty || 0) ||
                    ticket.status === 'SOLD_OUT' || 
                    ticket.status === 'INACTIVE'
                  }
                  className="w-10 h-10 rounded-full bg-zinc-700 text-white disabled:opacity-50 hover:bg-zinc-600 transition-colors flex items-center justify-center text-xl"
                >
                  +
                </button>
              </div>
              <span className={`${ticket.quantity > 0 ? "text-[#2A6FB0]" : "text-zinc-400"}`}>
                {(ticket.quantity * ticket.price).toLocaleString()}đ
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 