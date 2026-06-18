// validatorNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ValidatorNode = ({ id, data }) => {
  const [rule, setRule] = useState(data?.rule || '');

  return (
    <BaseNode
      id={id}
      nodeType="validator"
      inputs={[{ id: `${id}-in` }]}
      outputs={[{ id: `${id}-valid` }, { id: `${id}-invalid` }]}
    >
      <label>
        Rule:
        <input
          type="text"
          placeholder="e.g. required"
          value={rule}
          onChange={(e) => setRule(e.target.value)}
        />
      </label>
      <span className="hint">Top → valid · Bottom → invalid</span>
    </BaseNode>
  );
};
