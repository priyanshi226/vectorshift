// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => (
  <BaseNode
    title="LLM"
    color="#9C27B0"
    inputs={[{ id: `${id}-system` }, { id: `${id}-prompt` }]}
    outputs={[{ id: `${id}-response` }]}
  >
    <span>This is a LLM.</span>
  </BaseNode>
);
