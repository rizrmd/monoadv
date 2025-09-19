import React, { useState, useCallback, useRef, useEffect } from 'react';
import StoryEntry, { StoryNode } from './StoryEntry';
import { persistence } from '../store/persistence';
import { store as storyStore } from './StoryStore';
import { storyManager } from '../store/storyManager';

interface StoryWrapperProps {
  initialStory: StoryNode;
  charSpeed?: number;
  wordSpeed?: number;
  optionSeparator?: string;
  className?: string;
  onChoice?: (choiceId: string, option: string) => void;
  onComplete?: () => void;
}

const StoryWrapper: React.FC<StoryWrapperProps> = (props) => {
  const [currentStory, setCurrentStory] = useState(props.initialStory);
  const [key, setKey] = useState(0);
  
  // For now, never restore from save to avoid animation issues
  const [isRestoringFromSave, setIsRestoringFromSave] = useState(false);

  const handleNodeTransition = useCallback((nextNode: StoryNode) => {
    console.log("StoryWrapper: transitioning to node:", nextNode.id, "- clear transition (default)");
    
    // Update story manager state
    storyManager.navigateToNext(nextNode);
    
    // All transitions are clear - completely fresh start
    setCurrentStory(nextNode);
    setKey(prev => prev + 1);
    setIsRestoringFromSave(false); // After first transition, no longer restoring
    
    // Save is already done in storyManager.navigateToNext()
  }, []);

  return (
    <StoryEntry
      key={key}
      story={currentStory}
      charSpeed={props.charSpeed}
      wordSpeed={props.wordSpeed}
      optionSeparator={props.optionSeparator}
      className={props.className}
      onChoice={props.onChoice}
      onComplete={props.onComplete}
      onNodeTransition={handleNodeTransition}
      isRestoringFromSave={isRestoringFromSave}
    />
  );
};

export default StoryWrapper;