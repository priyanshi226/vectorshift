// nodeConfig.js
// Single source of truth for every node's visual identity.
// Used by Sidebar, StickyNode, and BaseNode — no duplication.

export const NODE_CONFIGS = {
  customInput: {
    label: 'Input',
    emoji: '🔵',
    pinColor: '#60A5FA',
    bgColor: '#E6F4FF',
    rotation: -2,
  },
  llm: {
    label: 'LLM',
    emoji: '🟣',
    pinColor: '#A78BFA',
    bgColor: '#EFE7FF',
    rotation: 2,
  },
  customOutput: {
    label: 'Output',
    emoji: '🟢',
    pinColor: '#34D399',
    bgColor: '#E8FFF1',
    rotation: -1,
  },
  text: {
    label: 'Text',
    emoji: '🟠',
    pinColor: '#FB923C',
    bgColor: '#FFEFD9',
    rotation: 1,
  },
  filter: {
    label: 'Filter',
    emoji: '🔴',
    pinColor: '#F87171',
    bgColor: '#FFE5E5',
    rotation: -3,
  },
  merge: {
    label: 'Merge',
    emoji: '🟡',
    pinColor: '#FBBF24',
    bgColor: '#FFF7D6',
    rotation: 2,
  },
  dataMapper: {
    label: 'Data Mapper',
    emoji: '🟦',
    pinColor: '#2DD4BF',
    bgColor: '#DDF8F3',
    rotation: -2,
  },
  validator: {
    label: 'Validator',
    emoji: '🟪',
    pinColor: '#C084FC',
    bgColor: '#F0E8FF',
    rotation: -1,
  },
  delay: {
    label: 'Delay',
    emoji: '⚫',
    pinColor: '#94A3B8',
    bgColor: '#E7F0FF',
    rotation: 1,
  },
};
