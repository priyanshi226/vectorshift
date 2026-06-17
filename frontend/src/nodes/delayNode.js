// delayNode.js — introduces a configurable time delay before forwarding data

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  const [delayMs, setDelayMs] = useState(data?.delayMs || 1000);

  return (
    <BaseNode
      title="Delay"
      color="#E91E63"
      inputs={[{ id: `${id}-in` }]}
      outputs={[{ id: `${id}-out` }]}
    >
      <label>
        Delay (ms):&nbsp;
        <input
          type="number"
          min={0}
          value={delayMs}
          onChange={(e) => setDelayMs(Number(e.target.value))}
          style={{ width: 70 }}
        />
      </label>
    </BaseNode>
  );
};
