import React, { useState, useRef, useEffect } from "react";

interface StatPopoverProps {
  stat: string;
  children: React.ReactNode;
}

const getStatInfo = (stat: string) => {
  const statData: Record<string, { name: string; description: string; color: string }> = {
    str: {
      name: "Strength",
      description: "Physical power and combat damage. Affects weapon damage in battles. Higher STR means more powerful physical attacks.",
      color: "text-red-300"
    },
    agi: {
      name: "Agility", 
      description: "Speed and dexterity. Affects turn order in combat. Higher AGI means faster actions and better dodge chance.",
      color: "text-green-300"
    },
    int: {
      name: "Intelligence",
      description: "Mental power and magic. Affects magical damage and spell effectiveness. Higher INT means stronger magical abilities.",
      color: "text-blue-300"
    },
    vit: {
      name: "Vitality",
      description: "Health and endurance. Each point of VIT adds +5 maximum HP (base 100 HP + VIT×5). Higher VIT means more survivability in combat.",
      color: "text-orange-300"
    },
    luck: {
      name: "Luck",
      description: "Fortune and chance. Affects critical hit rates and random event outcomes. Higher LUCK means better chances for positive random events.",
      color: "text-purple-300"
    },
    charm: {
      name: "Charm",
      description: "Social influence and charisma. Affects NPC interactions and dialogue options. Higher CHARM means better prices and social outcomes.",
      color: "text-pink-300"
    },
    hp: {
      name: "Health Points",
      description: "Your life force. Base: 100 + (VIT × 5). When it reaches 0, you're defeated.",
      color: "text-red-400"
    },
    mp: {
      name: "Mana Points", 
      description: "Magical energy. Base: 50 (currently not affected by stats). Used for casting spells and magical abilities.",
      color: "text-blue-400"
    }
  };
  
  return statData[stat.toLowerCase()] || { 
    name: stat.toUpperCase(), 
    description: "Unknown stat", 
    color: "text-gray-300" 
  };
};

export const StatPopover: React.FC<StatPopoverProps> = ({ stat, children }) => {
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

  const statInfo = getStatInfo(stat);

  return (
    <>
      <div
        ref={triggerRef}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        className="relative inline-block cursor-help"
      >
        {children}
      </div>
      
      {isVisible && (
        <div
          ref={popoverRef}
          className="fixed z-50 pointer-events-none"
          style={{ top: position.top, left: position.left }}
        >
          <div className="bg-gray-900 border border-gray-600 rounded-lg p-3 shadow-xl min-w-[250px] max-w-[350px]">
            <div className="space-y-2">
              <h3 className={`font-bold ${statInfo.color}`}>
                {statInfo.name}
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                {statInfo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};