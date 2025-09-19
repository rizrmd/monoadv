import { proxy } from 'valtio';
import { StoryNode } from '../components/story/StoryNavigator';
import { introStory } from '../stories/intro/intro';
import { persistence } from './persistence';

export interface StoryState {
  currentNodeId: string | null;
  currentStory: StoryNode | null;
  choices: Map<string, string>;
  choiceHistory: Array<{ id: string; value: string }>;
  storyPath: string[]; // Track the path of story nodes we've visited
  animationProgress: number; // Track how far the animation has progressed
}

// Create a centralized story manager
class StoryManager {
  state = proxy<StoryState>({
    currentNodeId: null,
    currentStory: null,
    choices: new Map(),
    choiceHistory: [],
    storyPath: [],
    animationProgress: 0,
  });

  // Initialize with intro story
  initialize() {
    this.state.currentStory = introStory;
    this.state.currentNodeId = introStory.id;
    this.state.storyPath = [introStory.id];
  }

  // Make a choice
  makeChoice(choiceId: string, value: string) {
    this.state.choices.set(choiceId, value);
    this.state.choiceHistory.push({ id: choiceId, value });
    persistence.save(); // Auto-save after each choice
  }

  // Navigate to next story node
  navigateToNext(nextNode: StoryNode) {
    console.log('StoryManager.navigateToNext:', nextNode.id);
    console.log('Current choices before navigation:', Array.from(this.state.choices.entries()));
    
    this.state.currentStory = nextNode;
    this.state.currentNodeId = nextNode.id;
    this.state.storyPath.push(nextNode.id);
    
    // Reset animation progress for new node
    this.state.animationProgress = 0;
    
    // Don't clear choices immediately - they're needed for save/restore
    // The choices will be cleared when the new StoryEntry component initializes
    
    persistence.save(); // Auto-save after navigation
    console.log('Saved after navigation to:', nextNode.id);
  }
  
  // Get all choices including from current node
  getAllChoices(): Record<string, string> {
    const allChoices: Record<string, string> = {};
    this.state.choices.forEach((value, key) => {
      allChoices[key] = value;
    });
    return allChoices;
  }

  // Restore from saved state
  restore(savedData: {
    nodeId: string | null;
    choices: Record<string, string>;
    choiceHistory: Array<{ id: string; value: string }>;
    storyPath?: string[];
    animationProgress?: number;
  }): boolean {
    try {
      // Restore choices
      this.state.choices.clear();
      Object.entries(savedData.choices).forEach(([key, value]) => {
        this.state.choices.set(key, value);
      });
      this.state.choiceHistory = savedData.choiceHistory || [];
      this.state.storyPath = savedData.storyPath || [];
      this.state.animationProgress = savedData.animationProgress || 0;

      // Try to reconstruct the story position
      let currentStory: StoryNode = introStory;
      const choicesObj = savedData.choices;

      // Navigate through the story using saved choices
      let attempts = 0;
      const maxAttempts = 20;
      
      while (currentStory && attempts < maxAttempts) {
        // Check if this is our target node
        if (currentStory.id === savedData.nodeId) {
          this.state.currentStory = currentStory;
          this.state.currentNodeId = currentStory.id;
          return true;
        }

        // Check if we can navigate to next
        if (currentStory.next && currentStory.choices) {
          const hasAllChoices = Object.keys(currentStory.choices).every(
            id => choicesObj[id] !== undefined
          );

          if (hasAllChoices) {
            const nextNode = currentStory.next(choicesObj);
            if (nextNode) {
              currentStory = nextNode;
            } else {
              break;
            }
          } else {
            // Partial choices - stay at current node
            this.state.currentStory = currentStory;
            this.state.currentNodeId = currentStory.id;
            return true;
          }
        } else if (currentStory.next && !currentStory.choices) {
          // Node with no choices but has next
          const nextNode = currentStory.next(choicesObj);
          if (nextNode) {
            currentStory = nextNode;
          } else {
            break;
          }
        } else {
          break;
        }
        
        attempts++;
      }

      // If we couldn't find the exact node, use what we have
      this.state.currentStory = currentStory;
      this.state.currentNodeId = currentStory.id;
      return true;
    } catch (error) {
      console.error('Failed to restore story state:', error);
      this.initialize(); // Fall back to intro
      return false;
    }
  }

  // Get save data
  getSaveData() {
    const choicesObj: Record<string, string> = {};
    this.state.choices.forEach((value, key) => {
      choicesObj[key] = value;
    });

    return {
      nodeId: this.state.currentNodeId,
      choices: choicesObj,
      choiceHistory: this.state.choiceHistory,
      storyPath: this.state.storyPath,
      animationProgress: this.state.animationProgress,
    };
  }

  // Reset the story
  reset() {
    this.state.currentNodeId = null;
    this.state.currentStory = null;
    this.state.choices.clear();
    this.state.choiceHistory = [];
    this.state.storyPath = [];
    this.state.animationProgress = 0;
    this.initialize();
  }
}

export const storyManager = new StoryManager();