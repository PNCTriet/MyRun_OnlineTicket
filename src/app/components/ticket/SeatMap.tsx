"use client";

import React, { useCallback, useMemo } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { TicketType } from "../../types/ticket";

type TicketInfo = TicketType & { quantity: number; availableQty: number };

type SeatMapProps = {
  selectedZoneId: string | null;
  onZoneSelect: (zoneId: string) => void;
  tickets?: TicketInfo[];
  onQuantityChange?: (ticketId: string, change: number) => void;
};

// === Constants ===
// Layout mới: Stage trên cùng, VIP 1 gần sân khấu, VIP 2 giữa, VIP 3 cuối
const VIP_SECTIONS = [
  { id: "vip1", label: "VE2 - SUON NUI", x: 100, y: 250, width: 300, height: 80, color: "#FACC15", ticketTypeId: "vip1" },
  { id: "vip2", label: "VE3 - CHAN DOI", x: 100, y: 350, width: 300, height: 80, color: "#4ADE80", ticketTypeId: "vip2" },
  { id: "vip3", label: "VE1 - DAU MAY", x: 100, y: 150, width: 300, height: 80, color: "#FF6B6B", ticketTypeId: "vip3" }
];

const STAGE_CONFIG = { x: 100, y: 50, width: 300, height: 80 };

export default function SeatMap({ selectedZoneId, tickets, onQuantityChange }: SeatMapProps) {
  // Calculate SVG viewBox dynamically
  const { minX, minY, viewBoxWidth, viewBoxHeight } = useMemo(() => {
    const minX = Math.min(STAGE_CONFIG.x, ...VIP_SECTIONS.map(s => s.x));
    const minY = Math.min(STAGE_CONFIG.y, ...VIP_SECTIONS.map(s => s.y));
    const maxX = Math.max(STAGE_CONFIG.x + STAGE_CONFIG.width, ...VIP_SECTIONS.map(s => s.x + s.width));
    const maxY = Math.max(STAGE_CONFIG.y + STAGE_CONFIG.height, ...VIP_SECTIONS.map(s => s.y + s.height));
    return { minX, minY, viewBoxWidth: maxX - minX + 100, viewBoxHeight: maxY - minY + 100 };
  }, []);

  // Map VIP tier to ticket info
  const findTicketByVIP = useCallback(
    (vipTier: string) => {
      if (!tickets?.length) return null;
      const vipNumber = vipTier.replace("vip", "");
      const indexMap: Record<string, number> = { "1": 0, "2": 1, "3": 2 };
      const vipIndex = indexMap[vipNumber] ?? parseInt(vipNumber) - 1;
      return tickets[vipIndex] ?? null;
    },
    [tickets]
  );

  // Handle clicking on a zone
  const handleZoneClick = useCallback(
    (sectionId: string, ticketInfo: TicketInfo | null) => {
      if (!ticketInfo || ticketInfo.status !== "ACTIVE") return;

      const maxLimit = Math.min(10, ticketInfo.availableQty);
      if (ticketInfo.quantity >= maxLimit) return;

      onQuantityChange?.(ticketInfo.id, 1);

      const zoneElement = document.querySelector(`[data-zone-id="${sectionId}"]`);
      if (zoneElement) {
        zoneElement.classList.add("ring-4", "ring-green-400");
        setTimeout(() => zoneElement.classList.remove("ring-4", "ring-green-400"), 500);
      }
    },
    [onQuantityChange]
  );

  return (
    <div className="w-full h-full min-h-[400px] bg-zinc-900 rounded-lg overflow-hidden flex items-center justify-center relative">
      <TransformWrapper initialScale={1} minScale={0.5} maxScale={5} limitToBounds={false} centerOnInit wheel={{ step: 0.1 }}>
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
                         {/* Zoom Controls */}
             <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2">
               <button 
                 onClick={() => zoomIn()} 
                 className="p-2 rounded-full bg-zinc-700 text-white hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                 </svg>
               </button>
               <button 
                 onClick={() => zoomOut()} 
                 className="p-2 rounded-full bg-zinc-700 text-white hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
                 </svg>
               </button>
               <button 
                 onClick={() => resetTransform()} 
                 className="p-2 rounded-full bg-zinc-700 text-white hover:bg-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500"
               >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                   <path fillRule="evenodd" d="M4 2a1 1 0 011-1h10a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V2zm2 2h8v8H6V4z" clipRule="evenodd" />
                 </svg>
               </button>
             </div>

            {/* Seat Map SVG */}
            <TransformComponent contentStyle={{ width: viewBoxWidth, height: viewBoxHeight }} wrapperStyle={{ width: "100%", height: "100%" }}>
              <svg width="100%" height="100%" viewBox={`${minX} ${minY} ${viewBoxWidth} ${viewBoxHeight}`} className="select-none">
                {/* Stage */}
                <rect {...STAGE_CONFIG} fill="black" rx="5" ry="5" />
                <text
                  x={STAGE_CONFIG.x + STAGE_CONFIG.width / 2}
                  y={STAGE_CONFIG.y + STAGE_CONFIG.height / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="16"
                  fontWeight="800"
                >
                  STAGE
                </text>

                {/* VIP Sections */}
                {VIP_SECTIONS.map(section => {
                  const ticketInfo = findTicketByVIP(section.ticketTypeId);
                  const isAvailable = ticketInfo?.status === "ACTIVE";
                  const hasSelectedTickets = !!ticketInfo?.quantity;
                  const tooltip = ticketInfo ? `${ticketInfo.name} - ${ticketInfo.price.toLocaleString()}đ` : `Khu vực ${section.label}`;

                  let color = section.color;
                  let opacity = "0.1";
                  if (isAvailable) {
                    if (hasSelectedTickets) {
                      color = "#2A6FB0";
                      opacity = "0.4";
                    } 
                  }

                  return (
                    <React.Fragment key={section.id}>
                      <rect
                        x={section.x}
                        y={section.y}
                        width={section.width}
                        height={section.height}
                        fill={color}
                        opacity={opacity}
                        rx="5"
                        ry="5"
                        data-zone-id={section.id}
                        className={`cursor-pointer transition-all duration-300 ${
                          selectedZoneId === section.id ? "ring-2 ring-white" : ""
                        } ${!isAvailable ? "cursor-not-allowed" : "hover:opacity-60"}`}
                        onClick={() => handleZoneClick(section.id, ticketInfo)}
                      >
                        <title>{tooltip}</title>
                      </rect>

                      {/* Label */}
                      <text
                        x={section.x + section.width / 2}
                        y={section.y + section.height / 2 - 10}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="white"
                        fontSize="18"
                        fontWeight="800"
                      >
                        {section.label}
                      </text>

                      {/* Price */}
                      {ticketInfo && (
                        <text
                          x={section.x + section.width / 2}
                          y={section.y + section.height / 2 + 15}
                          textAnchor="middle"
                          fill={isAvailable ? "white" : "gray"}
                          fontSize="12"
                          fontWeight="600"
                        >
                          {ticketInfo.price.toLocaleString()}đ
                        </text>
                      )}

                      {/* Selected Quantity */}
                      {hasSelectedTickets && (
                        <text
                          x={section.x + section.width / 2}
                          y={section.y + section.height / 2 + 30}
                          textAnchor="middle"
                          fill="#2A6FB0"
                          fontSize="14"
                          fontWeight="700"
                        >
                          {ticketInfo.quantity} vé
                        </text>
                      )}
                    </React.Fragment>
                  );
                })}
              </svg>
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
