import { useEffect, useRef } from "react";
import { useSnapshot } from "valtio";
import { TokenParser, type Token } from "./story/TokenParser";
import { StoryNavigator, type StoryNode } from "./story/StoryNavigator";
import { AnimationController } from "./story/AnimationController";
import SingleChoice from "./story/SingleChoice";
import { actions, store } from "./StoryStore";
import { storyManager } from "../store/storyManager";
import { HealthBar } from "./battle/HealthBar";
import { BattleEffects } from "./battle/BattleEffects";

export type { StoryNode };

interface UIEnhancements {
  statusBars?: Array<{
    id: string;
    label?: string;
    current: number;
    max: number;
    color: string;
    animate?: boolean;
  }>;
  effects?: string[];
}

interface EnhancedStoryNode extends StoryNode {
  uiEnhancements?: UIEnhancements;
}

interface ModularInteractiveStoryProps {
  story: EnhancedStoryNode;
  charSpeed?: number;
  wordSpeed?: number;
  optionSeparator?: string;
  className?: string;
  onChoice?: (choiceId: string, option: string) => void;
  onComplete?: () => void;
  onNodeTransition?: (nextNode: StoryNode) => void;
  isRestoringFromSave?: boolean;
}

const StoryEntry: React.FC<ModularInteractiveStoryProps> = (props) => {
  let snap;
  try {
    snap = useSnapshot(store);
  } catch (error) {
    console.error('Error getting snapshot:', error);
    // Provide a default snapshot
    snap = {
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
      }
    };
  }

  // Initialize modules - use refs to keep them stable
  const navigatorRef = useRef(new StoryNavigator(props.story));
  const animatorRef = useRef(
    new AnimationController(props.charSpeed || 30, props.wordSpeed || 120)
  );

  // Unified text position calculator that exactly matches TokenParser.tokensToText
  class TextPositionCalculator {
    private tokens: Token[];
    private choices: Map<string, string>;
    private fullText: string;
    private tokenPositions: Array<{ start: number; end: number; token: Token }> =
      [];

    constructor(tokens: Token[], choices: Map<string, string>) {
      this.tokens = tokens;
      this.choices = choices;
      this.fullText = TokenParser.tokensToText(tokens, choices);
      this.calculatePositions();
    }

    private calculatePositions() {
      let charCount = 0;

      for (let i = 0; i < this.tokens.length; i++) {
        const token = this.tokens[i];
        const start = charCount;
        let tokenText = "";

        if (token.type === "text") {
          tokenText = token.content;
        } else if (token.type === "jsx") {
          // JSX tokens don't contribute to text
          tokenText = "";
        } else {
          const value = this.choices.get(token.id);
          if (value) {
            // Choice made - show value and suffix
            tokenText = value;
            if (token.suffix) {
              if (token.suffix.startsWith("_")) {
                tokenText += " " + token.suffix.substring(1).replace(/_/g, " ");
              } else {
                tokenText += token.suffix.replace(/_/g, " ");
              }
            }
          } else {
            // Choice not made yet - show placeholder and suffix
            tokenText = `[${token.id}]`;
            if (token.suffix) {
              tokenText += token.suffix;
            }
          }
        }

        const end = start + tokenText.length;
        this.tokenPositions.push({ start, end, token });
        charCount = end;
      }
    }

    // Find the choice token at a specific character position
    findChoiceAtPosition(position: number): Token | null {
      for (const { start, end, token } of this.tokenPositions) {
        if (token.type === "choice" && !this.choices.get(token.id)) {
          // This is an unselected choice
          if (position >= start && position < end) {
            return token;
          }
        }
      }
      return null;
    }

    // Get the end position of a choice after it's been selected
    getChoiceEndPosition(choiceId: string, selectedValue: string): number {
      for (const { start, token } of this.tokenPositions) {
        if (token.type === "choice" && token.id === choiceId) {
          let length = selectedValue.length;
          if (token.suffix) {
            if (token.suffix.startsWith("_")) {
              length += 1 + token.suffix.substring(1).replace(/_/g, " ").length;
            } else {
              length += token.suffix.replace(/_/g, " ").length;
            }
          }
          return start + length;
        }
      }
      return 0;
    }

    getFullText(): string {
      return this.fullText;
    }

    getTokenPositions() {
      return this.tokenPositions;
    }
  }

  const shouldPauseForChoice = (index: number): boolean => {
    try {
      // Always get fresh choices and tokens to ensure accuracy
      const currentChoices = actions.story.getAllChoices();
      
      if (snap.story.editingChoiceId) {
        const calculator = new TextPositionCalculator(
          TokenParser.parse(props.story.text),
          currentChoices
        );
        const choiceToken = calculator.findChoiceAtPosition(index);
        
        if (choiceToken && choiceToken.id === snap.story.editingChoiceId) {
          return false;
        }
      }

      const tokens = TokenParser.parse(props.story.text);
      const calculator = new TextPositionCalculator(
        tokens,
        currentChoices
      );

      const choiceToken = calculator.findChoiceAtPosition(index);

      if (choiceToken) {
        if (snap.story.pendingChoiceId === choiceToken.id) {
          return false;
        }

        const options = navigatorRef.current.getChoicesForId(
          choiceToken.id,
          actions.story.getChoicesObject()
        );

        if (options) {
          const optionsList = Array.isArray(options) ? options : options.list;
          if (optionsList && optionsList.length > 0) {
            actions.story.setPendingChoiceId(choiceToken.id);
            return true;
          }
        }
      }

      return false;
    } catch (error) {
      console.error("Error in shouldPauseForChoice:", error);
      // Don't pause if there's an error
      return false;
    }
  };

  const getCurrentText = (): string => {
    const tokens = store.story.tokens;
    const choices = actions.story.getAllChoices();
    const text = TokenParser.tokensToText(tokens, choices);
    return text;
  };

  // Function to parse text formatting like **bold** and *italic*
  const parseFormattedText = (text: string, key: string): React.ReactNode[] => {
    const parts: React.ReactNode[] = [];
    let partIndex = 0;
    
    // Split by formatting markers while preserving them
    const tokens = text.split(/(\*\*.*?\*\*|\*.*?\*)/);
    
    tokens.forEach((token, index) => {
      if (!token) return;
      
      if (token.startsWith('**') && token.endsWith('**')) {
        // Bold text
        const content = token.slice(2, -2);
        parts.push(<strong key={`${key}-bold-${partIndex++}`}>{content}</strong>);
      } else if (token.startsWith('*') && token.endsWith('*') && !token.startsWith('**')) {
        // Italic text (but not bold)
        const content = token.slice(1, -1);
        parts.push(<em key={`${key}-italic-${partIndex++}`}>{content}</em>);
      } else {
        // Regular text
        if (token) {
          parts.push(<span key={`${key}-text-${partIndex++}`}>{token}</span>);
        }
      }
    });
    
    return parts.length > 0 ? parts : [<span key={`${key}-plain`}>{text}</span>];
  };

  // Animation handlers
  const handleAnimationProgress = (index: number) => {
    try {
      // Update storyManager's animation progress
      storyManager.state.animationProgress = index;
      // Update the store with the current animation position
      actions.story.setDisplayLength(index);
      // Also update the animator's internal index
      if (animatorRef.current) {
        animatorRef.current.setPosition(index);
      }
    } catch (error) {
      console.error("Error in handleAnimationProgress:", error);
    }
  };

  const handleAnimationComplete = () => {
    try {
    // Check if there are any unresolved choices in the current tokens
    const currentTokens = store.story.tokens;
    const choices = actions.story.getAllChoices();
    const choicesObj = actions.story.getChoicesObject();
    const currentNode = navigatorRef.current.getCurrentNode();
    
    const hasUnresolvedChoices = currentTokens.some((token) => {
      if (token.type === "choice" && !choices.has(token.id)) {
        // Check if this choice has options available
        const options = navigatorRef.current.getChoicesForId(
          token.id,
          choicesObj
        );
        if (!options) return false;
        const optionsList = Array.isArray(options) ? options : options.list;
        return optionsList && optionsList.length > 0;
      }
      return false;
    });

    if (hasUnresolvedChoices) {
      // Don't advance, there are still choices to be made

      // Find the first unresolved choice and set it as pending
      for (const token of currentTokens) {
        if (token.type === "choice" && !choices.has(token.id)) {
          const options = navigatorRef.current.getChoicesForId(
            token.id,
            choicesObj
          );
          if (options) {
            const optionsList = Array.isArray(options) ? options : options.list;
            if (optionsList && optionsList.length > 0) {
              actions.story.setPendingChoiceId(token.id);
              break;
            }
          }
        }
      }

      return;
    }

    // Animation is complete for current node
    actions.story.setAnimationComplete(true);
    console.log("Animation complete for node:", currentNode.id, "has choices:", !!currentNode.choices);
    
    // Check if all choices for current node are made
    let canAdvance = false;
    if (!currentNode.choices) {
      canAdvance = true;  // No choices means we can advance
    } else {
      const allMade = Object.keys(currentNode.choices).every(
        (id) => choices.has(id)
      );
      canAdvance = allMade;
    }
    
    if (canAdvance) {
      // Check if current node has a next function (don't advance yet)
      if (currentNode.next) {
        console.log("Next node available from:", currentNode.id);
        // Show continue button to proceed to next node
        actions.story.setShowContinueButton(true);
      } else {
        console.log("No next node, story complete");
        // No next node, story is complete
        props.onComplete?.();
      }
    } else {
      // Still waiting for choices to be made
      console.log("Cannot advance yet, choices pending");
    }
    } catch (error) {
      console.error("Error in handleAnimationComplete:", error);
      // Fallback: just show continue button or complete
      actions.story.setShowContinueButton(true);
    }
  };

  const handleContinue = () => {
    console.log("handleContinue called");
    
    // Reset button states immediately
    actions.story.setShowContinueButton(false);
    
    // Get the current node and advance
    const currentNode = navigatorRef.current.getCurrentNode();
    console.log("handleContinue - current node:", currentNode.id);
    
    const nextNode = navigatorRef.current.tryAdvance(
      actions.story.getChoicesObject()
    );
    console.log("handleContinue - next node:", nextNode?.id);
    
    if (!nextNode) {
      props.onComplete?.();
      return;
    }

    // For ALL transitions, delegate to parent wrapper to avoid state conflicts
    console.log("Transition to:", nextNode.id, "fx:", nextNode.fx || "none", "- delegating to wrapper");
    
    if (props.onNodeTransition) {
      props.onNodeTransition(nextNode);
    } else {
      // Fallback: call onComplete if no transition handler
      props.onComplete?.();
    }
  };

  const handleChoice = (choiceId: string, option: string) => {
    console.log('handleChoice called:', choiceId, '=', option);
    actions.story.setPendingChoiceId(null);
    
    const isEditing = snap.story.editingChoiceId === choiceId;

    if (isEditing) {
      actions.story.setPendingChoiceId(null);
      actions.story.setEditingChoiceId(null);
      // Hide continue button when re-picking a choice
      actions.story.setShowContinueButton(false);
      
      actions.story.resetFromChoice(choiceId, option);
      
      // Also update storyManager for the edited choice
      storyManager.makeChoice(choiceId, option);
      
      // Don't navigate or rebuild - just update the choice and resume
      const choices = actions.story.getAllChoices();
      const currentTokens = snap.story.tokens;
      let resumePosition = 0;

      for (let i = 0; i < currentTokens.length; i++) {
        const token = currentTokens[i];

        if (token.type === "choice" && token.id === choiceId) {
          const choiceValue = choices.get(token.id);
          if (choiceValue) {
            resumePosition = TokenParser.getCharCountUpToToken(
              currentTokens as Token[],
              i,
              choices
            );
            resumePosition += choiceValue.length;
          }
          break;
        }
      }

      console.log('Resuming from position:', resumePosition);
      actions.story.setDisplayLength(resumePosition);
      animatorRef.current.setPosition(resumePosition);
      
      actions.story.setEditingChoiceId(null);
      
      setTimeout(() => {
        console.log('Starting resume animation from:', animatorRef.current.getPosition());
        animatorRef.current.resume(
          getCurrentText,
          handleAnimationProgress,
          handleAnimationComplete,
          shouldPauseForChoice
        );
      }, 0);
    } else {
      actions.story.makeChoice(choiceId, option);
      
      // Also update storyManager so it's saved correctly
      storyManager.makeChoice(choiceId, option);

      // Use the unified calculator to get the correct end position
      // Use the same token source as shouldPauseForChoice
      const tokens = TokenParser.parse(props.story.text);
      const calculator = new TextPositionCalculator(
        tokens,
        actions.story.getAllChoices()
      );

      const choiceEndPos = calculator.getChoiceEndPosition(choiceId, option);
      
      actions.story.setDisplayLength(choiceEndPos);
      animatorRef.current.setPosition(choiceEndPos);
      
    }

    props.onChoice?.(choiceId, option);

    // Don't rebuild text - just continue animating the current node's text
    // The animation completion handler will detect when to advance
    
    // Resume animation
    animatorRef.current.resume(
      getCurrentText,
      handleAnimationProgress,
      handleAnimationComplete,
      shouldPauseForChoice
    );
  };

  const handleChoiceEdit = (choiceId: string) => {
    animatorRef.current.pause();
    actions.story.setEditingChoiceId(choiceId);
    // Hide continue button when editing a choice
    actions.story.setShowContinueButton(false);
  };

  const renderStory = () => {
    const currentTokens = snap.story.tokens;
    const currentDisplayLength = snap.story.displayLength;
    const elements: React.ReactElement[] = [];
    let charPosition = 0;
    
    // Get the current node to access jsx elements
    const currentNode = navigatorRef.current.getCurrentNode();

    for (let i = 0; i < currentTokens.length; i++) {
      const token = currentTokens[i];

      if (token.type === "text") {
        const tokenText = token.content || "";
        const endPos = charPosition + tokenText.length;

        if (charPosition < currentDisplayLength) {
          const visiblePart = tokenText?.substring(
            0,
            Math.min(
              tokenText?.length || 0,
              currentDisplayLength - charPosition
            )
          );
          if (visiblePart) {
            // Convert newlines to <br> tags and parse formatting
            const textWithBreaks = visiblePart.split('\n').map((line: string, index: number, array: string[]) => {
              const formattedLine = parseFormattedText(line, `line-${i}-${index}`);
              return (
                <span key={`line-${i}-${index}`}>
                  {formattedLine}
                  {index < array.length - 1 && <br />}
                </span>
              );
            });
            elements.push(<span key={`text-${i}`}>{textWithBreaks}</span>);
          }
        }

        charPosition = endPos;
      } else if (token.type === "jsx" && token.id) {
        // JSX tokens are rendered immediately without animation
        // First check the stored jsx elements (collected from all nodes)
        const jsxElement = snap.story.jsxElements[token.id] || 
                          (currentNode.jsx && currentNode.jsx[token.id]);
        if (jsxElement) {
          elements.push(
            <span key={`jsx-${token.id}-${i}`}>
              {jsxElement as React.ReactNode}
            </span>
          );
        }
        // JSX tokens don't contribute to character position
      } else if (token.type === "choice" && token.id) {
        const choiceValue = actions.story.getAllChoices().get(token.id);

        if (choiceValue) {
          let choiceText = choiceValue;
          let fullText = choiceText;

          // Add suffix if present
          if (token.suffix) {
            if (token.suffix.startsWith("_")) {
              // Underscore format: _fighting_style -> " fighting style"
              fullText += " " + token.suffix.substring(1).replace(/_/g, " ");
            } else {
              // Direct format: fighting_style. -> "fighting style."
              fullText += token.suffix.replace(/_/g, " ");
            }
          }

          const endPos = charPosition + fullText.length;

          if (charPosition < currentDisplayLength) {
            const isEditing = snap.story.editingChoiceId === token.id;

            if (isEditing) {
              const options = navigatorRef.current.getChoicesForId(
                token.id,
                actions.story.getChoicesObject()
              );
              const separator = props.optionSeparator ?? " ";

              if (options) {
                const optionsList = Array.isArray(options)
                  ? options
                  : options.list;
                // Add space before the first choice option when editing
                elements.push(<span key={`edit-space-${token.id}`}> </span>);
                
                optionsList.forEach((option: string, index: number) => {
                  if (index > 0) {
                    elements.push(
                      <span key={`sep-${token.id}-${index}`}>{separator}</span>
                    );
                  }

                  elements.push(
                    <span
                      key={`choice-${token.id}-${option}`}
                      onClick={() => handleChoice(token.id, option)}
                      className="cursor-pointer whitespace-nowrap border-b-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black transition-colors duration-200"
                      style={{ padding: "0 2px" }}
                    >
                      {option}
                    </span>
                  );
                });
              }

              // Add suffix after choices if present
              if (token.suffix) {
                const suffixText = token.suffix.startsWith("_")
                  ? " " + token.suffix.substring(1).replace(/_/g, " ")
                  : token.suffix.replace(/_/g, " ");
                elements.push(
                  <span key={`suffix-${token.id}`}>{suffixText}</span>
                );
              }
            } else {
              if (currentDisplayLength >= charPosition) {
                elements.push(
                  <SingleChoice
                    key={`stable-${token.id}`}
                    choiceId={token.id}
                    choiceText={choiceText}
                    onEdit={handleChoiceEdit}
                  />
                );

                // Add suffix after choice if present
                if (token.suffix) {
                  const suffixText = token.suffix.startsWith("_")
                    ? " " + token.suffix.substring(1).replace(/_/g, " ")
                    : token.suffix.replace(/_/g, " ");
                  elements.push(
                    <span key={`suffix-${token.id}`}>{suffixText}</span>
                  );
                }
              }
            }
          }

          charPosition = endPos;
        } else if (token.id) {
          // Render unselected choice placeholders with suffix
          const markerText = `[${token.id}]`;
          const processedSuffix = token.suffix
            ? token.suffix.startsWith("_")
              ? " " + token.suffix.substring(1).replace(/_/g, " ")
              : token.suffix.replace(/_/g, " ")
            : "";
          const fullText = markerText + processedSuffix;
          const endPos = charPosition + fullText.length;

          if (charPosition < currentDisplayLength) {
            // Don't render placeholder if this choice is currently pending (choices are being shown)
            const isPending = snap.story.pendingChoiceId === token.id;
            if (!isPending) {
              const visiblePart = fullText.substring(
                0,
                Math.min(fullText.length, currentDisplayLength - charPosition)
              );
              if (visiblePart) {
                elements.push(
                  <span key={`placeholder-${token.id}`}>{visiblePart}</span>
                );
              }
            }
          }

          charPosition = endPos;
        }
      }

      if (charPosition >= currentDisplayLength) {
        break;
      }
    }

    // Handle pending choice
    if (snap.story.pendingChoiceId) {
      const options = navigatorRef.current.getChoicesForId(
        snap.story.pendingChoiceId!,
        actions.story.getChoicesObject()
      );
      const separator = props.optionSeparator ?? " ";

      if (options) {
        const optionsList = Array.isArray(options) ? options : options.list;
        // Add space before the first choice option
        elements.push(<span key={`pending-space`}> </span>);
        
        optionsList.forEach((option: string, index: number) => {
          if (index > 0) {
            elements.push(
              <span key={`pending-sep-${index}`}>{separator}</span>
            );
          }

          elements.push(
            <span
              key={`pending-${option}`}
              onClick={() => handleChoice(snap.story.pendingChoiceId!, option)}
              className="cursor-pointer whitespace-nowrap border-b-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-black transition-colors duration-200"
              style={{ padding: "0 2px" }}
            >
              {option}
            </span>
          );
        });
      }

      // Find the pending choice token to get its suffix
      const pendingToken = snap.story.tokens.find(
        (t) => t.type === "choice" && t.id === snap.story.pendingChoiceId
      );

      if (pendingToken && pendingToken.suffix) {
        const suffixText = pendingToken.suffix.startsWith("_")
          ? " " + pendingToken.suffix.substring(1).replace(/_/g, " ")
          : pendingToken.suffix.replace(/_/g, " ");
        elements.push(<span key={`pending-suffix`}>{suffixText}</span>);
      }
    }

    // Add continue button if animation is complete and there's a next node
    if (snap.story.showContinueButton) {
      elements.push(
        <span key="continue-wrapper">
          <br/><br/>
          <span
            key="continue-button"
            onClick={handleContinue}
            className="cursor-pointer inline-block px-3 py-1 mt-2 border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black transition-colors duration-200"
            style={{ marginTop: "8px" }}
          >
            Continue →
          </span>
        </span>
      );
    }

    return <>{elements}</>;
  };

  useEffect(() => {
    // Use the prop passed from StoryWrapper to determine if restoring
    const isRestoringFromSave = props.isRestoringFromSave === true;
    const hasExistingChoices = store.story.choices.size > 0;
    
    console.log('StoryEntry useEffect - isRestoringFromSave:', isRestoringFromSave, 'hasChoices:', hasExistingChoices, 'story:', props.story.id);
    
    // Reset or restore animation state based on whether we're restoring from save
    const savedAnimationProgress = isRestoringFromSave ? storyManager.state.animationProgress : 0;
    actions.story.setDisplayLength(savedAnimationProgress);
    actions.story.setPaused(false);
    actions.story.setPendingChoiceId(null);
    actions.story.setEditingChoiceId(null);
    actions.story.setAnimationComplete(false);
    actions.story.setShowContinueButton(false);
    
    // NEVER clear choices here - they should be managed elsewhere
    // Choices are cleared when transitioning to new story nodes via StoryWrapper

    // Update navigator with the new story node as root
    navigatorRef.current = new StoryNavigator(props.story);
    
    // If we're restoring from save and have choices, navigate to the correct node
    let currentNode = props.story;
    if (isRestoringFromSave && hasExistingChoices) {
      // Convert Map to object for navigator
      const choicesObj = actions.story.getChoicesObject();
      // Navigate to the saved position
      currentNode = navigatorRef.current.navigateToNode(choicesObj);
      console.log('Restored to node:', currentNode.id, 'from saved state');
    }
    
    // Set current node ID
    actions.story.setCurrentNodeId(currentNode.id);
    
    // Also ensure storyManager knows about the current node
    if (!storyManager.state.currentNodeId || storyManager.state.currentNodeId !== currentNode.id) {
      console.log('Syncing storyManager with current node:', currentNode.id);
      storyManager.state.currentNodeId = currentNode.id;
      storyManager.state.currentStory = currentNode;
    }

    // Build the initial text
    const initialTokens = TokenParser.parse(currentNode.text);
    actions.story.setTokens(initialTokens);
    
    // Set JSX elements from the current node
    if (currentNode.jsx) {
      actions.story.setJsxElements(currentNode.jsx);
    } else {
      actions.story.setJsxElements({});
    }

    // Create a local text getter for the animation
    const localGetText = () => {
      return TokenParser.tokensToText(
        initialTokens,
        actions.story.getAllChoices()
      );
    };

    // If we restored from saved state, show full text immediately
    if (isRestoringFromSave) {
      console.log('Restoring from save - skipping animation');
      const fullText = localGetText();
      actions.story.setDisplayLength(fullText.length);
      actions.story.setAnimationComplete(true);
      
      // Check if we need to show continue button
      if (currentNode.next) {
        const allChoicesMade = !currentNode.choices || 
          Object.keys(currentNode.choices).every(id => store.story.choices.has(id));
        if (allChoicesMade) {
          actions.story.setShowContinueButton(true);
        }
      }
      
      // Don't try to use animator when restoring
    } else {
      console.log('Starting animation for story, initial position:', savedAnimationProgress);
      // Start animation for new story
      try {
        // Set the initial position if we have saved progress
        if (savedAnimationProgress > 0) {
          animatorRef.current.setPosition(savedAnimationProgress);
          // Use resume instead of start to continue from saved position
          animatorRef.current.resume(
            localGetText,
            handleAnimationProgress,
            handleAnimationComplete,
            shouldPauseForChoice
          );
        } else {
          animatorRef.current.start(
            localGetText,
            handleAnimationProgress,
            handleAnimationComplete,
            shouldPauseForChoice
          );
        }
      } catch (error) {
        console.error('Failed to start animation:', error);
        // Fallback: show full text
        const fullText = localGetText();
        actions.story.setDisplayLength(fullText.length);
        actions.story.setAnimationComplete(true);
      }
    }

    // No cleanup for now to avoid the error
    return () => {
      // Skip cleanup to debug the issue
    };
  }, [props.story]);

  return (
    <div
      className={`inline-block ${props.className || ""}`}
      style={{ minHeight: "1.5em" }}
    >
      {/* Battle effects overlay */}
      {props.story.uiEnhancements?.effects && (
        <BattleEffects effects={props.story.uiEnhancements.effects} />
      )}
      
      {/* Status bars for battle */}
      {props.story.uiEnhancements?.statusBars && (
        <div className="mb-4 space-y-2">
          {props.story.uiEnhancements.statusBars.map((bar) => (
            <HealthBar
              key={bar.id}
              id={bar.id}
              label={bar.label}
              current={bar.current}
              max={bar.max}
              color={bar.color as 'red' | 'green' | 'blue' | 'yellow'}
              animate={bar.animate}
            />
          ))}
        </div>
      )}
      
      {/* Story text */}
      {snap.story.tokens.length > 0 ? (
        renderStory()
      ) : (
        <span>Loading story...</span>
      )}
    </div>
  );
};

export default StoryEntry;
