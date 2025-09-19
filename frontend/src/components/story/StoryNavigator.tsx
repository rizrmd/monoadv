export interface ChoiceConfig {
  variant?: "text" | "button";
  list: string[];
}

export type NextNode = (choices: Record<string, string>) => StoryNode | null;
export interface StoryNode {
  id: string;
  text: string;
  jsx?: Record<string, React.ReactNode>;
  choices?: Record<
    string,
    | string[]
    | ChoiceConfig
    | ((existingChoices: Record<string, string>) => string[] | ChoiceConfig)
  >;
  next?: NextNode;
  fx?: "clear";
}

/**
 * Story navigator
 * Responsible ONLY for navigating through story nodes
 */
export class StoryNavigator {
  private currentNode: StoryNode;
  private rootNode: StoryNode;

  constructor(rootNode: StoryNode) {
    this.rootNode = rootNode;
    this.currentNode = rootNode;
  }

  /**
   * Get current node
   */
  getCurrentNode(): StoryNode {
    return this.currentNode || this.rootNode;
  }

  /**
   * Try to advance to next node based on choices
   */
  tryAdvance(choices: Record<string, string>): StoryNode | null {
    const node = this.getCurrentNode();

    // If node has no choices but has a next function, advance immediately
    if (!node.choices && node.next) {
      const nextNode = node.next(choices);
      if (nextNode) {
        this.currentNode = nextNode;
        return nextNode;
      }
    }
    
    // Check if all required choices for current node are made
    if (node.choices) {
      const allMade = Object.keys(node.choices).every(
        (id) => choices[id] !== undefined
      );

      if (allMade && node.next) {
        const nextNode = node.next(choices);
        if (nextNode) {
          this.currentNode = nextNode;
          return nextNode;
        }
      }
    }

    return null;
  }

  /**
   * Navigate to the correct node based on choices made
   */
  navigateToNode(choices: Record<string, string>): StoryNode {
    let node = this.rootNode;
    this.currentNode = node;

    // Keep advancing as long as we can
    while (node.next && node.choices) {
      const allMade = Object.keys(node.choices).every(
        (id) => choices[id] !== undefined
      );

      if (allMade) {
        const nextNode = node.next(choices);
        if (nextNode) {
          node = nextNode;
          this.currentNode = node;
        } else {
          break;
        }
      } else {
        break;
      }
    }

    return node;
  }

  /**
   * Get choices available at a specific node in the story path
   */
  getChoicesForId(
    choiceId: string,
    choices: Record<string, string>
  ): string[] | ChoiceConfig | null {
    // Check current node first
    if (this.currentNode.choices && this.currentNode.choices[choiceId]) {
      const choice = this.currentNode.choices[choiceId];
      return typeof choice === "function" ? choice(choices) : choice;
    }

    // Start from root and navigate to find the node with this choice
    let node = this.rootNode;

    // Check root node
    if (node.choices && node.choices[choiceId]) {
      const choice = node.choices[choiceId];
      return typeof choice === "function" ? choice(choices) : choice;
    }

    // Navigate through story following choices
    while (node.next && node.choices) {
      const allMade = Object.keys(node.choices).every(
        (id) => choices[id] !== undefined
      );

      if (allMade) {
        const nextNode = node.next(choices);
        if (nextNode) {
          if (nextNode.choices && nextNode.choices[choiceId]) {
            const choice = nextNode.choices[choiceId];
            return typeof choice === "function" ? choice(choices) : choice;
          }
          node = nextNode;
        } else {
          break;
        }
      } else {
        break;
      }
    }

    return null;
  }

  /**
   * Set current node
   */
  setCurrentNode(node: StoryNode) {
    this.currentNode = node;
  }

  /**
   * Reset to root node
   */
  reset() {
    this.currentNode = this.rootNode;
  }
}
