import { player, InventoryItem, validateStatEnhancements, addTemporaryEnhancement } from '../../store/player';
import { persistence } from '../../store/persistence';

export class InventoryManager {
  // Add item to inventory
  static addItem(item: InventoryItem): boolean {
    // Check if inventory is full
    if (player.inventory.length >= player.maxInventorySlots) {
      return false;
    }
    
    // Validate stat enhancements before adding
    const validatedItem = validateStatEnhancements(item);
    
    // Check if item already exists (stackable)
    const existingItem = player.inventory.find(i => i.id === validatedItem.id);
    
    if (existingItem) {
      existingItem.quantity += validatedItem.quantity;
    } else {
      player.inventory.push(validatedItem);
    }
    
    persistence.save();
    return true;
  }
  
  // Remove item from inventory
  static removeItem(itemId: string, quantity: number = 1): boolean {
    const item = player.inventory.find(i => i.id === itemId);
    
    if (!item || item.quantity < quantity) {
      return false;
    }
    
    item.quantity -= quantity;
    
    if (item.quantity <= 0) {
      player.inventory = player.inventory.filter(i => i.id !== itemId);
    }
    
    persistence.save();
    return true;
  }
  
  // Equip item
  static equipItem(itemId: string): boolean {
    const item = player.inventory.find(i => i.id === itemId);
    
    if (!item) return false;
    
    // Determine slot based on item type
    let slot: 'weapon' | 'armor' | 'accessory' | 'blessing' | null = null;
    
    switch (item.type) {
      case 'weapon':
        slot = 'weapon';
        break;
      case 'armor':
        slot = 'armor';
        break;
      case 'blessing':
        slot = 'blessing';
        break;
      default:
        // Accessories and some other items
        if (item.type === 'misc' && item.usable) {
          slot = 'accessory';
        }
        break;
    }
    
    if (!slot) return false;
    
    // Unequip current item if any
    const currentEquipped = player.equippedItems[slot];
    if (currentEquipped) {
      this.unequipItem(slot);
    }
    
    // Validate stat enhancements before equipping
    const validatedItem = validateStatEnhancements(item);
    
    // Equip new item
    player.equippedItems[slot] = validatedItem;
    
    // Remove from inventory
    this.removeItem(itemId, 1);
    
    persistence.save();
    return true;
  }
  
  // Unequip item
  static unequipItem(slot: 'weapon' | 'armor' | 'accessory' | 'blessing'): boolean {
    const item = player.equippedItems[slot];
    
    if (!item) return false;
    
    // Check if inventory has space
    if (player.inventory.length >= player.maxInventorySlots) {
      return false;
    }
    
    // Add back to inventory
    this.addItem({ ...item, quantity: 1 });
    
    // Remove from equipped
    player.equippedItems[slot] = null;
    
    persistence.save();
    return true;
  }
  
  // Use consumable item
  static useItem(itemId: string): boolean {
    const item = player.inventory.find(i => i.id === itemId);
    
    if (!item || item.type !== 'consumable' || !item.usable) {
      return false;
    }
    
    // Apply item effects
    if (item.effects) {
      Object.entries(item.effects).forEach(([stat, value]) => {
        switch (stat) {
          case 'hp':
            player.bar.hp = Math.min(player.bar.hp + value, 100);
            break;
          case 'mp':
            player.bar.mp = Math.min(player.bar.mp + value, 50);
            break;
          default:
            // For stat enhancements, check if they should be temporary
            if (stat in player.stats) {
              if (item.temporaryEffects && item.temporaryEffects.type !== 'permanent') {
                // Don't apply permanent stat changes for temporary effects
                // The temporary enhancement system will handle this
              } else {
                // Apply permanent stat change
                (player.stats as any)[stat] += value;
              }
            }
            break;
        }
      });
    }
    
    // Add temporary enhancement if applicable
    if (item.temporaryEffects && item.temporaryEffects.type !== 'permanent') {
      addTemporaryEnhancement(item);
    }
    
    // Remove one item
    this.removeItem(itemId, 1);
    
    persistence.save();
    return true;
  }
  
  // Get total stat bonuses from equipment
  static getEquipmentBonuses(): Partial<typeof player.stats> {
    const bonuses: Partial<typeof player.stats> = {};
    
    Object.values(player.equippedItems).forEach(item => {
      if (item?.effects) {
        Object.entries(item.effects).forEach(([stat, value]) => {
          if (stat in player.stats) {
            bonuses[stat as keyof typeof player.stats] = 
              (bonuses[stat as keyof typeof player.stats] || 0) + value;
          }
        });
      }
    });
    
    return bonuses;
  }
  
  // Create sample items for testing
  static createSampleItems() {
    const sampleItems: InventoryItem[] = [
      {
        id: 'rusty_sword',
        name: 'Rusty Sword',
        description: 'A worn blade that has seen better days',
        quantity: 1,
        type: 'weapon',
        rarity: 'common',
        effects: { str: 2 },
        usable: false
      },
      {
        id: 'leather_armor',
        name: 'Leather Armor',
        description: 'Basic protection made from tanned hide',
        quantity: 1,
        type: 'armor',
        rarity: 'common',
        effects: { vit: 1, agi: 1 },
        usable: false
      },
      {
        id: 'health_potion',
        name: 'Health Potion',
        description: 'Restores 30 HP when consumed',
        quantity: 3,
        type: 'consumable',
        rarity: 'common',
        effects: { hp: 30 },
        usable: true
      },
      {
        id: 'mana_potion',
        name: 'Mana Potion',
        description: 'Restores 20 MP when consumed',
        quantity: 2,
        type: 'consumable',
        rarity: 'common',
        effects: { mp: 20 },
        usable: true
      },
      {
        id: 'lucky_charm',
        name: 'Lucky Charm',
        description: 'A small trinket that brings good fortune',
        quantity: 1,
        type: 'misc',
        rarity: 'uncommon',
        effects: { luck: 3 },
        usable: true
      }
    ];
    
    return sampleItems;
  }
}