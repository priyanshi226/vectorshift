// nodeConfig.js — single source of truth for every node's visual identity.

export const NODE_CONFIGS = {
  customInput: {
    label: 'Input',
    pinColor: '#60A5FA',
    bgColor: '#E6F4FF',
    rotation: -2,
  },
  llm: {
    label: 'LLM',
    pinColor: '#A78BFA',
    bgColor: '#EFE7FF',
    rotation: 2,
  },
  customOutput: {
    label: 'Output',
    pinColor: '#34D399',
    bgColor: '#E8FFF1',
    rotation: -1,
  },
  text: {
    label: 'Text',
    pinColor: '#FB923C',
    bgColor: '#FFEFD9',
    rotation: 1,
  },
  filter: {
    label: 'Filter',
    pinColor: '#F87171',
    bgColor: '#FFE5E5',
    rotation: -3,
  },
  merge: {
    label: 'Merge',
    pinColor: '#FBBF24',
    bgColor: '#FFF7D6',
    rotation: 2,
  },
  dataMapper: {
    label: 'Data Mapper',
    pinColor: '#2DD4BF',
    bgColor: '#DDF8F3',
    rotation: -2,
  },
  validator: {
    label: 'Validator',
    pinColor: '#C084FC',
    bgColor: '#F0E8FF',
    rotation: -1,
  },
  delay: {
    label: 'Delay',
    pinColor: '#94A3B8',
    bgColor: '#E7F0FF',
    rotation: 1,
  },
};
