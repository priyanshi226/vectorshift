// dataMapperNode.js — remaps a field from the input to the output

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DataMapperNode = ({ id, data }) => {
  const [fromKey, setFromKey] = useState(data?.fromKey || '');
  const [toKey, setToKey] = useState(data?.toKey || '');

  return (
    <BaseNode
      title="Data Mapper"
      color="#795548"
      inputs={[{ id: `${id}-in` }]}
      outputs={[{ id: `${id}-out` }]}
    >
      <label>
        From:&nbsp;
        <input type="text" placeholder="source key" value={fromKey} onChange={(e) => setFromKey(e.target.value)} style={{ width: 80 }} />
      </label>
      <br />
      <label>
        To:&nbsp;&nbsp;&nbsp;
        <input type="text" placeholder="target key" value={toKey} onChange={(e) => setToKey(e.target.value)} style={{ width: 80 }} />
      </label>
    </BaseNode>
  );
};
