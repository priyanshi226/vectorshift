// outputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  return (
    <BaseNode
      title="Output"
      color="#2196F3"
      inputs={[{ id: `${id}-value` }]}
    >
      <label>
        Name:&nbsp;
        <input type="text" value={currName} onChange={(e) => setCurrName(e.target.value)} />
      </label>
      <br />
      <label>
        Type:&nbsp;
        <select value={outputType} onChange={(e) => setOutputType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
