// validatorNode.js — routes data to valid or invalid output based on a rule

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ValidatorNode = ({ id, data }) => {
  const [rule, setRule] = useState(data?.rule || '');

  return (
    <BaseNode
      title="Validator"
      color="#607D8B"
      inputs={[{ id: `${id}-in` }]}
      outputs={[{ id: `${id}-valid` }, { id: `${id}-invalid` }]}
    >
      <label>
        Rule:&nbsp;
        <input
          type="text"
          placeholder="e.g. required"
          value={rule}
          onChange={(e) => setRule(e.target.value)}
          style={{ width: 110 }}
        />
      </label>
      <div style={{ marginTop: 4, fontSize: 10, color: '#888' }}>
        Top → valid &nbsp;|&nbsp; Bottom → invalid
      </div>
    </BaseNode>
  );
};
