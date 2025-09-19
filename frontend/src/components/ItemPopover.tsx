import React, { useState, useRef, useEffect } from "react";
import { cn } from "../utils/cn";

interface ItemPopoverProps {
  item: {
    name: string;
    description?: string;
    quantity?: number;
    type?: string;
    rarity?: string;
    effects?: Record<string, number>;
    usable?: boolean;
  };
  children: React.ReactNode;
}

export const ItemPopover: React.FC<ItemPopoverProps> = ({ item, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isVisible && triggerRef.current && popoverRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const popoverRect = popoverRef.current.getBoundingClientRect();
      
      let top = rect.bottom + 8;
      let left = rect.left + rect.width / 2 - popoverRect.width / 2;
      
      // Adjust if popover goes off screen
      if (left < 10) left = 10;
      if (left + popoverRect.width > window.innerWidth - 10) {
        left = window.innerWidth - popoverRect.width - 10;
      }
      if (top + popoverRect.height > window.innerHeight - 10) {
        top = rect.top - popoverRect.height - 8;
      }
      
      setPosition({ top, left });
    }
  }, [isVisible]);

  const getRarityColor = (rarity?: string) => {
    switch(rarity) {
      case "common": return "text-gray-400";
      case "uncommon": return "text-green-400";
      case "rare": return "text-blue-400";
      case "epic": return "text-purple-400";
      case "legendary": return "text-orange-400";
      default: return "text-gray-400";
    }
  };

  const getStatColor = (stat: string) => {
    const colors: Record<string, string> = {
      vit: "text-red-400",
      str: "text-orange-400",
      agi: "text-green-400",
      int: "text-blue-400",
      luck: "text-yellow-400",
      charm: "text-pink-400",
      hp: "text-red-500",
      mp: "text-blue-500"
    };
    return colors[stat] || "text-gray-400";
  };

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="relative inline-block"
      >
        {children}
      </div>
      
      {isVisible && (
        <div
          ref={popoverRef}
          className="fixed z-50 pointer-events-none"
          style={{ top: position.top, left: position.left }}
        >
          <div className="bg-gray-900 border border-gray-600 rounded-lg p-3 shadow-xl min-w-[200px] max-w-[300px]">
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h3 className={cn("font-bold", getRarityColor(item.rarity))}>
                  {item.name}
                </h3>
                {item.quantity && item.quantity > 1 && (
                  <span className="text-xs text-gray-400">x{item.quantity}</span>
                )}
              </div>
              
              {item.type && (
                <div className="text-xs text-gray-500 capitalize">
                  {item.type}
                </div>
              )}
              
              {item.description && (
                <p className="text-xs text-gray-300">{item.description}</p>
              )}
              
              {item.effects && Object.keys(item.effects).length > 0 && (
                <div className="border-t border-gray-700 pt-2">
                  <div className="text-xs space-y-1">
                    {Object.entries(item.effects).map(([stat, value]) => (
                      <div key={stat} className="flex justify-between">
                        <span className={getStatColor(stat)}>
                          {stat.toUpperCase()}
                        </span>
                        <span className="text-green-400">+{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {item.usable && (
                <div className="text-xs text-yellow-400 italic">
                  Click to use
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};