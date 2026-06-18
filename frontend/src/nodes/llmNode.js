// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id }) => (
  <BaseNode
    id={id}
    nodeType="llm"
    inputs={[{ id: `${id}-system` }, { id: `${id}-prompt` }]}
    outputs={[{ id: `${id}-response` }]}
    style={{ width: 210 }}
  >
    <span>Connect a system prompt and user prompt to generate a response.</span>
  </BaseNode>
);
