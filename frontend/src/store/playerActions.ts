import { player } from './player';
import { persistence } from './persistence';

export const playerActions = {
  updateStats(updates: Partial<typeof player.stats>) {
    Object.assign(player.stats, updates);
    persistence.save();
  },

  updateBar(updates: Partial<typeof player.bar>) {
    Object.assign(player.bar, updates);
    persistence.save();
  },

  setGender(gender: string) {
    player.gender = gender;
    persistence.save();
  },

  setRace(race: string) {
    player.race = race;
    persistence.save();
  },

  setLocation(location: string) {
    player.location = location;
    persistence.save();
  },

  addEquipment(item: string) {
    if (!player.equipment.includes(item)) {
      player.equipment.push(item);
      persistence.save();
    }
  },

  removeEquipment(item: string) {
    const index = player.equipment.indexOf(item);
    if (index > -1) {
      player.equipment.splice(index, 1);
      persistence.save();
    }
  },

  updateGold(amount: number) {
    player.gold += amount;
    persistence.save();
  },

  setGold(amount: number) {
    player.gold = amount;
    persistence.save();
  },

  updateNpcRelationship(npcId: string, change: number) {
    if (!player.npcRelationships[npcId]) {
      player.npcRelationships[npcId] = 0;
    }
    player.npcRelationships[npcId] = Math.max(-100, Math.min(100, player.npcRelationships[npcId] + change));
    persistence.save();
  },

  addActiveQuest(questId: string) {
    if (!player.activeQuests.includes(questId)) {
      player.activeQuests.push(questId);
      persistence.save();
    }
  },

  completeQuest(questId: string) {
    const index = player.activeQuests.indexOf(questId);
    if (index > -1) {
      player.activeQuests.splice(index, 1);
      if (!player.completedQuests.includes(questId)) {
        player.completedQuests.push(questId);
      }
      persistence.save();
    }
  },

  setIntroComplete(complete: boolean) {
    player.introComplete = complete;
    persistence.save();
  }
};