// mergeNode.js

import { BaseNode } from './BaseNode';

export const MergeNode = ({ id }) => (
  <BaseNode
    id={id}
    nodeType="merge"
    inputs={[{ id: `${id}-in1` }, { id: `${id}-in2` }]}
    outputs={[{ id: `${id}-out` }]}
    style={{ width: 210 }}
  >
    <span>Combines two upstream inputs into one output stream.</span>
  </BaseNode>
);
