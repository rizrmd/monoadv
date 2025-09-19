import React, { useState, useEffect, Fragment } from "react";
import { useSnapshot } from "valtio";
import { player } from "../store/player";
import { StatsInfo } from "./StatsInfo";
import { cn } from "../utils/cn";
import { ItemPopover } from "./ItemPopover";
import { StatPopover } from "./StatPopover";
import { SimpleTooltip } from "./SimpleTooltip";

interface BarProps {
  current: number;
  max: number;
  color: string;
  label: string;
}

const StatusBar: React.FC<BarProps> = ({ current, max, color, label }) => {
  const percentage = max > 0 ? (current / max) * 100 : 0;

  return (
    <div className="space-y-1 flex-1">
      <div className="flex justify-between ">
        <StatPopover stat={label.toLowerCase()}>
          <span className="text-gray-400">{label}</span>
        </StatPopover>
        <span className="text-white">
          {current}/{max}
        </span>
      </div>
      <div className="w-full bg-black rounded-full h-2 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export const PlayerStatusBar: React.FC = () => {
  const snap = useSnapshot(player);

  // Calculate equipment bonuses for VIT
  let vitBonus = 0;
  Object.values(snap.equippedItems).forEach((item) => {
    if (item?.effects?.vit) {
      vitBonus += item.effects.vit;
    }
  });

  const maxHp = 100 + vitBonus * 5; // 5 HP per VIT from equipment
  const maxMp = 50;
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const useItem = (item: any, index: number) => {
    if (!item.usable) return;

    // Apply item effects
    if (item.effects) {
      if (item.effects.hp) {
        player.bar.hp = Math.min(player.bar.hp + item.effects.hp, maxHp);
      }
      if (item.effects.mp) {
        player.bar.mp = Math.min(player.bar.mp + item.effects.mp, maxMp);
      }
      // Apply stat effects if any
      Object.entries(item.effects).forEach(([stat, value]) => {
        if (stat !== "hp" && stat !== "mp" && stat in player.stats) {
          (player.stats as any)[stat] += value;
        }
      });
    }

    // Reduce quantity or remove item (modify the actual player store, not the snapshot)
    const inventoryItem = player.inventory[index];
    if (inventoryItem.quantity && inventoryItem.quantity > 1) {
      inventoryItem.quantity -= 1;
    } else {
      player.inventory.splice(index, 1);
    }
  };

  const getEquipmentTypeName = (item: any) => {
    const itemName = item.name?.toLowerCase() || "";
    
    // Weapons
    if (itemName.includes("sword") || itemName.includes("blade") || itemName.includes("scimitar")) return "sword";
    if (itemName.includes("axe") || itemName.includes("pick")) return "axe";
    if (itemName.includes("cutlass") || itemName.includes("sabre")) return "cutlass";
    if (itemName.includes("staff") || itemName.includes("tome")) return "staff";
    if (itemName.includes("bow")) return "bow";
    if (itemName.includes("hammer") || itemName.includes("mace")) return "hammer";
    if (itemName.includes("chains") || itemName.includes("chain")) return "chains";
    if (itemName.includes("stool")) return "stool";
    
    // Armor
    if (itemName.includes("shield")) return "shield";
    if (itemName.includes("chainmail") || itemName.includes("mail")) return "chainmail";
    if (itemName.includes("armor") || itemName.includes("vest")) return "armor";
    if (itemName.includes("cloak") || itemName.includes("robe") || itemName.includes("coat")) return "cloak";
    if (itemName.includes("wrapping") || itemName.includes("rags")) return "wrappings";
    if (itemName.includes("apron")) return "apron";
    if (itemName.includes("hide")) return "hide armor";
    if (itemName.includes("helm") || itemName.includes("helmet")) return "helmet";
    if (itemName.includes("boots")) return "boots";
    if (itemName.includes("gloves")) return "gloves";
    
    // Accessories
    if (itemName.includes("ring")) return "ring";
    if (itemName.includes("amulet") || itemName.includes("necklace")) return "amulet";
    if (itemName.includes("bracelet")) return "bracelet";
    
    // Default by type
    if (item.type === "weapon") return "weapon";
    if (item.type === "armor") return "armor";
    if (item.type === "accessory") return "accessory";
    
    return item.type || "equipment";
  };

  const getItemIcon = (item: any) => {
    // Generate icon based on item type and name
    const itemName = item.name?.toLowerCase() || "";
    const itemType = item.type?.toLowerCase() || "";

    // Specific consumables
    if (itemName.includes("health potion")) return "❤️‍🩹";
    if (itemName.includes("mana potion")) return "💙";
    if (itemName.includes("bread")) return "🍞";
    if (itemName.includes("water") || itemName.includes("flask")) return "💧";
    if (itemName.includes("dried meat") || itemName.includes("meat")) return "🥓";
    if (itemName.includes("herb")) return "🌿";
    if (itemName.includes("cheese")) return "🧀";
    if (itemName.includes("berries") || itemName.includes("berry")) return "🫐";
    if (itemName.includes("mushroom") || itemName.includes("glowshroom")) return "🍄";
    if (itemName.includes("ale") || itemName.includes("beer")) return "🍺";
    if (itemName.includes("cactus")) return "🌵";
    if (itemName.includes("dust") || itemName.includes("powder")) return "✨";
    if (itemName.includes("petal") || itemName.includes("flower")) return "🌸";
    if (itemName.includes("vial")) return "🧪";
    if (itemName.includes("coin") || itemName.includes("gold")) return "🪙";
    if (itemName.includes("shard")) return "💎";
    if (itemName.includes("kit")) return "🎒";
    if (itemName.includes("rope")) return "🪢";
    if (itemName.includes("elixir")) return "⚗️";

    // Weapons
    if (itemName.includes("sword") || itemName.includes("blade") || itemName.includes("scimitar")) return "⚔️";
    if (itemName.includes("axe") || itemName.includes("pick")) return "⛏️";
    if (itemName.includes("cutlass") || itemName.includes("sabre")) return "🗡️";
    if (itemName.includes("staff") || itemName.includes("tome")) return "📖";
    if (itemName.includes("bow")) return "🏹";
    if (itemName.includes("hammer") || itemName.includes("mace")) return "🔨";
    if (itemName.includes("chains") || itemName.includes("chain")) return "⛓️";
    if (itemName.includes("stool")) return "🪑";

    // Armor
    if (itemName.includes("shield")) return "🛡️";
    if (itemName.includes("chainmail") || itemName.includes("mail")) return "🦺";
    if (itemName.includes("armor") || itemName.includes("vest")) return "🎽";
    if (itemName.includes("cloak") || itemName.includes("robe") || itemName.includes("coat")) return "🧥";
    if (itemName.includes("wrapping") || itemName.includes("rags")) return "🩹";
    if (itemName.includes("apron")) return "👔";
    if (itemName.includes("hide")) return "🦌";
    if (itemName.includes("helm") || itemName.includes("helmet")) return "⛑️";
    if (itemName.includes("boots")) return "🥾";
    if (itemName.includes("gloves")) return "🧤";

    // Accessories
    if (itemName.includes("ring")) return "💍";
    if (itemName.includes("amulet") || itemName.includes("necklace"))
      return "📿";
    if (itemName.includes("bracelet")) return "⌚";

    // Materials
    if (itemName.includes("ore") || itemName.includes("metal")) return "🪨";
    if (itemName.includes("gem")) return "💠";
    if (itemName.includes("wood")) return "🪵";
    if (itemName.includes("leather")) return "🟫";

    // Mystery/Special
    if (itemName.includes("mystery")) return "❓";
    if (itemName.includes("key")) return "🗝️";
    if (itemName.includes("scroll")) return "📜";
    if (itemName.includes("book")) return "📕";

    // Default by type
    if (itemType === "consumable") return "🧪";
    if (itemType === "weapon") return "⚔️";
    if (itemType === "armor") return "🛡️";
    if (itemType === "accessory") return "💍";

    // Default fallback
    return "📦";
  };

  return (
    <div className="font-mono bg-gray-900 border border-gray-700 rounded-lg p-4 space-y-3">
      {snap.gender && snap.race && (
        <div className="flex justify-between items-center pb-1 text-xs">
          <h3 className="text-white font-bold font-title">
            {`${
              snap.gender.replace("a ", "").charAt(0).toUpperCase() +
              snap.gender.replace("a ", "").slice(1)
            } ${snap.race.charAt(0).toUpperCase() + snap.race.slice(1)}`}
          </h3>
          <span className="text-[10px]">{formatTime(elapsedTime)}</span>
        </div>
      )}
      {snap.introComplete && (
        <div className="text-[11px] flex flex-col items-stretch space-y-2 -mx-4  bg-white/10 ">
          <div className="flex px-2 gap-4 pt-3 pb-1">
            <StatusBar
              current={snap.bar.hp}
              max={maxHp}
              color="bg-red-500"
              label="HP"
            />

            <StatusBar
              current={snap.bar.mp}
              max={maxMp}
              color="bg-blue-500"
              label="MP"
            />
          </div>

          <StatsInfo className="border-t border-t-amber-500/10 p-2" />
        </div>
      )}
      <div className="flex flex-col">
        {snap.location && (
          <div className="">
            <span className="text-xs text-gray-400">Location: </span>
            <span className="text-xs text-white capitalize">
              {snap.location.replace(/\_/gi, " ")}
            </span>
          </div>
        )}

        {snap.gold > 0 && (
          <div className="">
            <span className="text-xs text-gray-400">Gold: </span>
            <span className="text-xs text-amber-400">{snap.gold}</span>
          </div>
        )}

        {/* Show equipped items with their bonuses */}
        {(snap.equippedItems.weapon ||
          snap.equippedItems.armor ||
          snap.equippedItems.accessory) &&
          [
            { item: snap.equippedItems.weapon, slot: "weapon" },
            { item: snap.equippedItems.armor, slot: "armor" },
            { item: snap.equippedItems.accessory, slot: "accessory" },
          ]
            .filter((e) => e.item)
            .map(({ item, slot }) => {
              return (
                <Fragment key={slot}>
                  <div className="mt-1 mb-2 flex flex-wrap justify-between gap-1 items-center border border-gray-50/50 rounded-sm">
                    <SimpleTooltip text={getEquipmentTypeName(item)}>
                      <span className="text-gray-400 capitalize px-2 cursor-help">
                        {getItemIcon(item)}
                      </span>
                    </SimpleTooltip>
                    {item && (
                      <div className="text-gray-300 text-[10px] flex-1 flex flex-wrap gap-1 p-1 px-2 rounded-sm bg-white/20 border-white/10 border items-center rounded-l-none">
                        <div className="text-[12px] font-title">
                          {item.name}
                        </div>
                        {item.effects && (
                          <div className=" flex gap-2 flex-wrap">
                            {Object.entries(item.effects).map(
                              ([stat, val], key) => {
                                let color = "bg-gray-600";
                                if (stat === "vit") {
                                  color = "bg-red-600";
                                } else if (stat === "str") {
                                  color = "bg-orange-600";
                                } else if (stat === "agi") {
                                  color = "bg-green-600";
                                } else if (stat === "int") {
                                  color = "bg-blue-600";
                                } else if (stat === "luck") {
                                  color = "bg-yellow-600";
                                } else if (stat === "charm") {
                                  color = "bg-pink-600";
                                } else if (stat === "hp") {
                                  color = "bg-red-500";
                                } else if (stat === "mp") {
                                  color = "bg-blue-500";
                                }
                                return (
                                  <div
                                    key={key}
                                    className={cn(
                                      "text-[9px] rounded-xs text-white px-1",
                                      color
                                    )}
                                  >
                                    {stat.toUpperCase()} +{val}
                                  </div>
                                );
                              }
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Fragment>
              );
            })}

        {/* Inventory Items */}
        {snap.inventory && snap.inventory.length > 0 && (
          <div className="mt-0">
            <div className="flex flex-wrap gap-1">
              {snap.inventory.map((item, index) => (
                <ItemPopover key={index} item={item}>
                  <div
                    className="relative group cursor-pointer"
                    onClick={() => useItem(item, index)}
                  >
                    <div
                      className={cn(
                        "w-8 h-8 bg-gray-800 border border-gray-600 rounded flex items-center justify-center text-lg transition-colors",
                        item.usable
                          ? "hover:bg-green-900 hover:border-green-600"
                          : "hover:bg-gray-700 hover:border-gray-500"
                      )}
                    >
                      {getItemIcon(item)}
                    </div>
                    {item.quantity && item.quantity > 1 && (
                      <span className="absolute -bottom-1 -right-1 text-[9px] bg-gray-900 border border-gray-600 rounded-full w-4 h-4 flex items-center justify-center text-white font-bold">
                        {item.quantity}
                      </span>
                    )}
                  </div>
                </ItemPopover>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
