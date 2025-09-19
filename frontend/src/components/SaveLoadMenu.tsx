import React from 'react';
import { persistence } from '../store/persistence';
import { cn } from '../utils/cn';

export const SaveLoadMenu: React.FC = () => {
  const handleReset = () => {
    if (confirm('Are you sure you want to reset the game? This will erase all your progress.')) {
      console.log('Resetting game...');
      
      try {
        // Set a flag to prevent saving during reset
        sessionStorage.setItem('game_resetting', 'true');
        
        // Clear all localStorage
        persistence.clear();
        
        // Double-check by manually clearing the specific keys
        localStorage.removeItem('monoadv_player_state');
        localStorage.removeItem('monoadv_story_state');
        
        // Clear all monoadv_ keys explicitly
        const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith('monoadv_'));
        keysToRemove.forEach(key => localStorage.removeItem(key));
        
        // Verify localStorage is cleared
        console.log('After clear, remaining localStorage keys:', Object.keys(localStorage).filter(k => k.startsWith('monoadv_')));
        console.log('After clear, hasSaveData:', persistence.hasSaveData());
        
        // Remove all event listeners to prevent save on unload
        window.removeEventListener("beforeunload", () => {});
        document.removeEventListener("visibilitychange", () => {});
        
        // Force a hard reload (bypasses cache)
        window.location.href = window.location.origin + window.location.pathname + '?reset=' + Date.now();
      } catch (error) {
        console.error('Error during reset:', error);
        // Fallback to simple reload
        window.location.reload();
      }
    }
  };
  
  return (
    <button
      onClick={handleReset}
      className={cn(
        "bg-gray-800/50 hover:bg-gray-700/50",
        "text-gray-400/50 hover:text-gray-300",
        "text-sm",
        "transition-colors rounded-lg"
      )}
    >
      Reset Game
    </button>
  );
};