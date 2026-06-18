// textUtils.js — shared utilities for the Text node.

export const extractVariables = (text) => {
  const regex = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;
  const seen = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    seen.add(match[1]);
  }
  return [...seen];
};

export const computeNodeWidth = (text) => {
  const maxLen = text
    .split('\n')
    .reduce((max, line) => Math.max(max, line.length), 10);
  // ~7px per character at 11px font-size, plus 80px for padding/borders
  return Math.min(480, Math.max(200, maxLen * 7 + 80));
};
