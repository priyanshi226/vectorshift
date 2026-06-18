// textUtils.js
// Shared utilities for the Text node.

/**
 * Extract unique, valid JS identifiers from {{variable}} syntax.
 * - Only matches names that are legal JS identifiers.
 * - Deduplicates via Set while preserving first-seen order.
 *
 * @param {string} text
 * @returns {string[]} ordered, deduplicated variable names
 */
export const extractVariables = (text) => {
  const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
  const seen = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    seen.add(match[1]);
  }
  return [...seen];
};

/**
 * Compute a node pixel width that fits the longest line of text.
 * Clamped to a sensible min/max so the node never looks broken.
 *
 * @param {string} text
 * @returns {number} width in px
 */
export const computeNodeWidth = (text) => {
  const maxLen = text
    .split('\n')
    .reduce((max, line) => Math.max(max, line.length), 10);
  // ~7px per character at 11px font-size, plus 80px for padding/borders
  return Math.min(480, Math.max(200, maxLen * 7 + 80));
};
