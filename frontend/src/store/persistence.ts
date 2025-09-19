import { player } from './player';
import { store as storyStore } from '../components/StoryStore';
import { storyManager } from './storyManager';

const STORAGE_KEYS = {
  PLAYER: 'monoadv_player_state',
  STORY: 'monoadv_story_state',
} as const;

interface SaveData {
  player: typeof player;
  story: {
    currentNodeId: string | null;
    choices: Record<string, string>;
    choiceHistory: Array<{ id: string; value: string }>;
    storyPath?: string[];
  };
  timestamp: number;
  version: string;
}

export const persistence = {
  save(): void {
    // Don't save if we're in the middle of resetting
    if (sessionStorage.getItem('game_resetting') === 'true') {
      console.log('Skipping save during reset');
      return;
    }
    
    try {
      const playerData = {
        gender: player.gender,
        race: player.race,
        location: player.location,
        equipment: [...player.equipment],
        introComplete: player.introComplete,
        bar: { ...player.bar },
        stats: { ...player.stats },
        npcRelationships: { ...player.npcRelationships },
        activeQuests: [...player.activeQuests],
        completedQuests: [...player.completedQuests],
        gold: player.gold,
      };

      // Get story data from storyManager (the source of truth)
      const storyManagerData = storyManager.getSaveData();
      
      // Log for debugging
      console.log('StoryManager choices:', storyManagerData.choices);
      console.log('StoryManager nodeId:', storyManagerData.nodeId);
      
      // Use storyManager data consistently
      const storyData = {
        currentNodeId: storyManagerData.nodeId,
        nodeId: storyManagerData.nodeId, // Include both for compatibility
        choices: storyManagerData.choices,
        choiceHistory: storyManagerData.choiceHistory,
        storyPath: storyManagerData.storyPath,
      };
      
      console.log('Saving story data:', JSON.stringify(storyData, null, 2));

      const saveData: SaveData = {
        player: playerData as typeof player,
        story: storyData,
        timestamp: Date.now(),
        version: '1.0.0',
      };

      const saveString = JSON.stringify(saveData);
      localStorage.setItem(STORAGE_KEYS.PLAYER, saveString);
      
      // Verify it was saved
      const verified = localStorage.getItem(STORAGE_KEYS.PLAYER);
      console.log('Saved to localStorage, verified:', verified === saveString);
      
      // Dispatch custom event for UI updates
      window.dispatchEvent(new CustomEvent('game-saved'));
      
      console.log('Game progress saved');
    } catch (error) {
      console.error('Failed to save game progress:', error);
    }
  },

  load(): boolean {
    try {
      const savedDataStr = localStorage.getItem(STORAGE_KEYS.PLAYER);
      if (!savedDataStr) return false;

      const saveData: SaveData = JSON.parse(savedDataStr);
      console.log('Loading save data:', JSON.stringify(saveData.story, null, 2));

      // Restore player state
      Object.assign(player, {
        gender: saveData.player.gender,
        race: saveData.player.race,
        location: saveData.player.location,
        equipment: saveData.player.equipment || [],
        introComplete: saveData.player.introComplete,
        bar: saveData.player.bar || { hp: 0, mp: 0 },
        stats: saveData.player.stats || {
          int: 0,
          agi: 0,
          str: 0,
          luck: 0,
          charm: 0,
          vit: 0,
        },
        npcRelationships: saveData.player.npcRelationships || {},
        activeQuests: saveData.player.activeQuests || [],
        completedQuests: saveData.player.completedQuests || [],
        gold: saveData.player.gold || 0,
      });

      // Restore story state using story manager
      if (saveData.story) {
        const restored = storyManager.restore(saveData.story);
        if (!restored) {
          console.warn('Could not fully restore story state');
        }
        
        // Also sync with old story store for compatibility
        storyStore.story.currentNodeId = saveData.story.currentNodeId;
        storyStore.story.choices.clear();
        Object.entries(saveData.story.choices).forEach(([key, value]) => {
          storyStore.story.choices.set(key, value);
        });
        storyStore.story.choiceHistory = saveData.story.choiceHistory || [];
      }

      console.log('Game progress loaded from save');
      return true;
    } catch (error) {
      console.error('Failed to load game progress:', error);
      return false;
    }
  },

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.PLAYER);
      localStorage.removeItem(STORAGE_KEYS.STORY);
      // Clear all game-related localStorage items
      Object.keys(localStorage).forEach(key => {
        if (key.startsWith('monoadv_')) {
          localStorage.removeItem(key);
        }
      });
      console.log('Save data cleared');
    } catch (error) {
      console.error('Failed to clear save data:', error);
    }
  },

  hasSaveData(): boolean {
    return !!localStorage.getItem(STORAGE_KEYS.PLAYER);
  },

  getSaveInfo(): { timestamp: number; version: string } | null {
    try {
      const savedDataStr = localStorage.getItem(STORAGE_KEYS.PLAYER);
      if (!savedDataStr) return null;
      
      const saveData: SaveData = JSON.parse(savedDataStr);
      return {
        timestamp: saveData.timestamp,
        version: saveData.version,
      };
    } catch {
      return null;
    }
  },

  autoSave(): void {
    this.save();
  },

  setupAutoSave(intervalMs: number = 60000): () => void {
    const intervalId = setInterval(() => {
      this.autoSave();
    }, intervalMs);

    return () => clearInterval(intervalId);
  }
};