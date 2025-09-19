import { StoryNode } from "../components/story/StoryNavigator";
import { introStory } from "./intro/intro";
import { getRaceInteraction } from "./intro/raceInteractions";

// Story registry to help with save/load
export const getStoryNode = (nodeId: string | null): StoryNode | null => {
  if (!nodeId) return null;
  
  // Check intro stories
  const introIds = [
    "cave", "forest", "tavern", "desert", "ship", 
    "mountain", "swamp", "ruins", "dungeon", "battlefield", "library"
  ];
  
  if (introIds.includes(nodeId)) {
    return introStory;
  }
  
  // Check race interaction stories
  const raceInteractionIds = [
    "orc-interaction", "goblin-interaction", "elf-interaction",
    "human-interaction", "dwarf-interaction", "halfling-interaction",
    "gnome-interaction", "troll-interaction", "kobold-interaction",
    "half-orc-interaction", "lizardfolk-interaction", "dragonborn-interaction",
    "tiefling-interaction", "merfolk-interaction", "triton-interaction",
    "goliath-interaction", "yeti-interaction", "bullywug-interaction",
    "witch-kin-interaction", "swamp-kin-interaction", "warforged-interaction",
    "changeling-interaction"
  ];
  
  if (raceInteractionIds.includes(nodeId)) {
    const race = nodeId.replace("-interaction", "");
    return getRaceInteraction(race);
  }
  
  // Note: Revival scenarios are handled differently in stats.ts
  // They return strings, not StoryNodes, so we can't handle them here
  
  // For other story nodes, we'll need to handle them case by case
  // This is a limitation of the dynamic story system
  return null;
};

// Function to reconstruct story path from saved choices
export const reconstructStoryFromSave = (
  choices: Map<string, string>,
  currentNodeId: string | null
): StoryNode => {
  // Start from intro story
  let currentStory: StoryNode = introStory;
  
  // Convert choices map to object
  const choicesObj: Record<string, string> = {};
  choices.forEach((value, key) => {
    choicesObj[key] = value;
  });
  
  // If we don't have all choices for the intro, stay at intro
  if (currentStory.choices) {
    const introChoicesMade = Object.keys(currentStory.choices).every(
      id => choicesObj[id] !== undefined
    );
    if (!introChoicesMade) {
      // Still at intro, with partial choices
      return introStory;
    }
  }
  
  // Try to navigate through the story using saved choices
  let attempts = 0;
  const maxAttempts = 20; // Prevent infinite loops
  
  while (currentStory.next && attempts < maxAttempts) {
    // Check if all required choices for current node are made
    const hasAllChoices = !currentStory.choices || 
      Object.keys(currentStory.choices).every(id => choicesObj[id] !== undefined);
    
    if (hasAllChoices) {
      const nextNode = currentStory.next(choicesObj);
      if (nextNode) {
        // Check if this is the node we're looking for
        if (nextNode.id === currentNodeId) {
          return nextNode;
        }
        
        // Move to next node
        currentStory = nextNode;
      } else {
        break; // No next node
      }
    } else {
      break; // Missing choices for current node
    }
    attempts++;
  }
  
  return currentStory;
};