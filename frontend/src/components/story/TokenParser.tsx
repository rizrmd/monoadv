/**
 * Token-based text parser
 * Responsible ONLY for parsing text into tokens
 */

export type TextToken = {
  type: "text";
  content: string;
};

export type ChoiceToken = {
  type: "choice";
  id: string;
  prefix?: string; // Text before the choice (for display only)
  suffix?: string; // Text after the choice (for display only)
};

export type JSXToken = {
  type: "jsx";
  id: string;
};

export type Token = TextToken | ChoiceToken | JSXToken;

export class TokenParser {
  /**
   * Parse text into tokens
   * Handles [jsx:id], [choiceId], [choiceId]_suffix, prefix[choiceId], and prefix[choiceId]_suffix patterns
   */
  static parse(text: string): Token[] {
    const tokens: Token[] = [];
    const regex = /([^\s]*)\[([^\]]+)\]([^\s]*)/g;
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const fullMatch = match[0];
      const prefix = match[1] || undefined;
      const field = match[2];
      const rawSuffix = match[3] || undefined;
      const suffix = rawSuffix && rawSuffix.length > 0 ? rawSuffix : undefined;
      
      // Calculate where the actual choice starts (after prefix)
      const prefixLength = prefix ? prefix.length : 0;
      const choiceStart = match.index + prefixLength;

      // Add text before the prefix (if any)
      if (match.index > lastIndex) {
        tokens.push({
          type: "text",
          content: text.substring(lastIndex, match.index),
        });
      }

      // Check if it's a JSX token
      if (field.startsWith("jsx:")) {
        // Add prefix as text if it exists
        if (prefix) {
          tokens.push({
            type: "text",
            content: prefix,
          });
        }

        // It's a JSX element
        tokens.push({
          type: "jsx",
          id: field.substring(4), // Remove "jsx:" prefix
        });

        // Add suffix as text if it exists
        if (suffix) {
          tokens.push({
            type: "text",
            content: suffix,
          });
        }
      } else {
        // Add prefix as text if it exists
        if (prefix) {
          tokens.push({
            type: "text",
            content: prefix,
          });
        }

        // It's a choice - keep suffix with the choice for proper display
        tokens.push({
          type: "choice",
          id: field,
          suffix,
        });
      }

      lastIndex = match.index + fullMatch.length;
    }

    // Add remaining text
    if (lastIndex < text.length) {
      tokens.push({
        type: "text",
        content: text.substring(lastIndex),
      });
    }

    return tokens;
  }

  /**
   * Convert tokens back to text with choices replaced
   */
  static tokensToText(tokens: Token[], choices: Map<string, string>): string {
    return tokens
      .map((token) => {
        if (token.type === "text") {
          return token.content;
        } else if (token.type === "jsx") {
          // JSX tokens don't contribute to text length during animation
          return "";
        } else {
          const value = choices.get(token.id);
          if (value) {
            // Choice made - show value and suffix
            let result = value;
            if (token.suffix) {
              if (token.suffix.startsWith('_')) {
                // Underscore format: _fighting_style -> " fighting style"
                result += " " + token.suffix.substring(1).replace(/_/g, " ");
              } else {
                // Direct format: fighting_style. -> "fighting style."
                result += token.suffix.replace(/_/g, " ");
              }
            }
            return result;
          }
          // Choice not made yet, show placeholder and suffix
          let result = `[${token.id}]`;
          if (token.suffix) {
            result += token.suffix;
          }
          return result;
        }
      })
      .join("");
  }

  /**
   * Get character count up to a specific token
   */
  static getCharCountUpToToken(
    tokens: Token[],
    tokenIndex: number,
    choices: Map<string, string>
  ): number {
    let count = 0;
    for (let i = 0; i < tokenIndex && i < tokens.length; i++) {
      const token = tokens[i];
      if (token.type === "text") {
        count += token.content.length;
      } else if (token.type === "jsx") {
        // JSX tokens don't contribute to character count
        // They are rendered immediately, not animated
      } else {
        const value = choices.get(token.id);
        if (value) {
          count += value.length;
          if (token.suffix) {
            if (token.suffix.startsWith('_')) {
              count += 1 + token.suffix.substring(1).replace(/_/g, " ").length; // +1 for space
            } else {
              count += token.suffix.replace(/_/g, " ").length;
            }
          }
        } else {
          // Include the marker length and suffix
          count += `[${token.id}]`.length;
          if (token.suffix) {
            count += token.suffix.length;
          }
        }
      }
    }
    return count;
  }
}
