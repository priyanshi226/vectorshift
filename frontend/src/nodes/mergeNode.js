// mergeNode.js — combines two inputs into a single output

import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => (
  <BaseNode
    title="Merge"
    color="#00BCD4"
    inputs={[{ id: `${id}-in1` }, { id: `${id}-in2` }]}
    outputs={[{ id: `${id}-out` }]}
  >
    <span>Combines two inputs into one.</span>
  </BaseNode>
);
