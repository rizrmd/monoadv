import type { StoryNode } from "../../components/story/StoryNavigator";
import { player } from "../../store/player";
import { getRaceInteraction } from "./raceInteractions";

export const statStory: () => StoryNode = () => {
  const race = player.race || "human";

  // Return the race-specific interaction first
  // This will chain into stat assignment and specialization
  return { ...getRaceInteraction(race), fx: "clear" };
};

// Re-export modules for external use if needed
export { getLocationModifiers } from "./locationModifiers";
export { getRevivalScenario } from "./revivalScenarios";
export { getRaceInteraction } from "./raceInteractions";
