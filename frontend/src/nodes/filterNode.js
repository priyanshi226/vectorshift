// filterNode.js — passes data only when a condition is met

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');

  return (
    <BaseNode
      title="Filter"
      color="#F44336"
      inputs={[{ id: `${id}-in` }]}
      outputs={[{ id: `${id}-out` }]}
    >
      <label>
        Condition:&nbsp;
        <input
          type="text"
          placeholder="e.g. value > 10"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          style={{ width: 120 }}
        />
      </label>
    </BaseNode>
  );
};
