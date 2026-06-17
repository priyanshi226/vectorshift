// BaseNode.js
// Shared foundation for all pipeline nodes.

import { Handle, Position } from 'reactflow';

/**
 * BaseNode — renders the standard node shell used by every node type.
 *
 * @param {string}   title        - Label shown in the node header.
 * @param {Array}    inputs       - Target handles rendered on the left.
 *                                  Each entry: { id: string, style?: object }
 * @param {Array}    outputs      - Source handles rendered on the right.
 *                                  Each entry: { id: string, style?: object }
 * @param {ReactNode} children   - Content rendered in the body of the node.
 * @param {string}   color       - Accent color for the title bar (CSS color string).
 * @param {object}   style       - Optional extra styles for the outer wrapper div.
 */
export const BaseNode = ({ title, inputs = [], outputs = [], children, color = '#1C2536', style = {} }) => {
  const autoTop = (list, i) => ({ top: `${((i + 1) / (list.length + 1)) * 100}%` });

  return (
    <div style={{ width: 220, border: '1px solid #ccc', borderRadius: 8, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', ...style }}>
      {inputs.map((handle, i) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{ ...autoTop(inputs, i), ...handle.style }}
        />
      ))}

      <div style={{ background: color, color: '#fff', padding: '6px 10px', borderRadius: '7px 7px 0 0', fontWeight: 600, fontSize: 13 }}>
        {title}
      </div>

      <div style={{ padding: '8px 10px', fontSize: 12 }}>
        {children}
      </div>

      {outputs.map((handle, i) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={{ ...autoTop(outputs, i), ...handle.style }}
        />
      ))}
    </div>
  );
};
