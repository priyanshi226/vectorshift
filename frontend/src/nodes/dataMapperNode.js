// dataMapperNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DataMapperNode = ({ id, data }) => {
  const [fromKey, setFromKey] = useState(data?.fromKey || '');
  const [toKey, setToKey] = useState(data?.toKey || '');

  return (
    <BaseNode id={id} nodeType="dataMapper" inputs={[{ id: `${id}-in` }]} outputs={[{ id: `${id}-out` }]}>
      <label>
        From:
        <input type="text" placeholder="source key" value={fromKey} onChange={(e) => setFromKey(e.target.value)} />
      </label>
      <label>
        To:
        <input type="text" placeholder="target key" value={toKey} onChange={(e) => setToKey(e.target.value)} />
      </label>
    </BaseNode>
  );
};
