import { proxy } from 'valtio';
import type { Token } from './story/TokenParser';

// Story state interface
interface StoryState {
  tokens: Token[];
  displayLength: number;
  isPaused: boolean;
  pendingChoiceId: string | null;
  editingChoiceId: string | null;
  choices: Map<string, string>;
  choiceHistory: Array<{ id: string; value: string }>;
  isAnimationComplete: boolean;
  showContinueButton: boolean;
  jsxElements: Record<string, React.ReactNode>;
  currentNodeId: string | null;
}

// Create the store proxy
export const store = proxy<{
  story: StoryState;
}>({
  story: {
    tokens: [],
    displayLength: 0,
    isPaused: false,
    pendingChoiceId: null,
    editingChoiceId: null,
    choices: new Map(),
    choiceHistory: [],
    isAnimationComplete: false,
    showContinueButton: false,
    jsxElements: {},
    currentNodeId: null,
  },
});

// Story actions
export const actions = {
  story: {
    setTokens: (tokens: Token[]) => {
      store.story.tokens = tokens;
    },
    
    setDisplayLength: (length: number) => {
      store.story.displayLength = length;
    },
    
    setPaused: (paused: boolean) => {
      store.story.isPaused = paused;
    },
    
    setPendingChoiceId: (id: string | null) => {
      store.story.pendingChoiceId = id;
    },
    
    setEditingChoiceId: (id: string | null) => {
      store.story.editingChoiceId = id;
    },
    
    getChoicesObject: () => {
      const obj: Record<string, string> = {};
      store.story.choices.forEach((value: string, key: string) => {
        obj[key] = value;
      });
      return obj;
    },
    
    getAllChoices: () => {
      return store.story.choices;
    },
    
    makeChoice: (choiceId: string, option: string) => {
      console.log('Making choice:', choiceId, '=', option);
      store.story.choices.set(choiceId, option);
      store.story.choiceHistory.push({ id: choiceId, value: option });
      
      // Trigger save after choice (import at runtime to avoid circular dep)
      import('../store/persistence').then(({ persistence }) => {
        console.log('Saving after choice...');
        persistence.save();
      });
    },
    
    resetFromChoice: (choiceId: string, newOption: string) => {
      // Find the choice in history and reset everything after it
      const choiceIndex = store.story.choiceHistory.findIndex((choice) => choice.id === choiceId);
      if (choiceIndex !== -1) {
        // Remove choices after this one
        const choicesToRemove = store.story.choiceHistory.slice(choiceIndex + 1);
        store.story.choiceHistory = store.story.choiceHistory.slice(0, choiceIndex + 1);
        
        // Remove from choices map
        choicesToRemove.forEach((choice) => {
          store.story.choices.delete(choice.id);
        });
        
        // Update the choice with new value
        store.story.choices.set(choiceId, newOption);
        store.story.choiceHistory[choiceIndex] = { id: choiceId, value: newOption };
      }
    },
    
    setAnimationComplete: (complete: boolean) => {
      store.story.isAnimationComplete = complete;
    },
    
    setShowContinueButton: (show: boolean) => {
      store.story.showContinueButton = show;
    },
    
    setJsxElements: (jsx: Record<string, React.ReactNode>) => {
      store.story.jsxElements = jsx;
    },
    
    setCurrentNodeId: (nodeId: string | null) => {
      store.story.currentNodeId = nodeId;
    }
  }
};