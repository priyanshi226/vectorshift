// delayNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  const [delayMs, setDelayMs] = useState(data?.delayMs || 1000);

  return (
    <BaseNode id={id} nodeType="delay" inputs={[{ id: `${id}-in` }]} outputs={[{ id: `${id}-out` }]}>
      <label>
        Delay (ms):
        <input
          type="number"
          min={0}
          value={delayMs}
          onChange={(e) => setDelayMs(Number(e.target.value))}
        />
      </label>
    </BaseNode>
  );
};
