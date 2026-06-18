// BaseNode.js — manages handles and delegates visual rendering to StickyNode.

import { Handle, Position } from 'reactflow';
import { StickyNode } from '../components/StickyNode';

export const BaseNode = ({ id, nodeType, inputs = [], outputs = [], children, style }) => {
  const nodeNumber = id
    ? String(id.split('-').pop()).padStart(2, '0')
    : '01';

  const handleTop = (list, i) => ({
    top: `${((i + 1) / (list.length + 1)) * 100}%`,
  });

  return (
    <StickyNode nodeType={nodeType} nodeNumber={nodeNumber} style={style}>
      {inputs.map((h, i) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{ ...handleTop(inputs, i), ...h.style }}
        />
      ))}

      {children}

      {outputs.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{ ...handleTop(outputs, i), ...h.style }}
        />
      ))}
    </StickyNode>
  );
};
