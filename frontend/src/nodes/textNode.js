// textNode.js

import { useState, useRef, useEffect, useMemo } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './BaseNode';
import { extractVariables, computeNodeWidth } from '../utils/textUtils';
import styles from '../styles/node.module.css';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const updateNodeInternals = useUpdateNodeInternals();

  // Derive variables and width from text — recomputed only when text changes
  const variables = useMemo(() => extractVariables(currText), [currText]);
  const nodeWidth = useMemo(() => computeNodeWidth(currText), [currText]);

  // Auto-resize textarea height to fit content
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${ta.scrollHeight}px`;
  }, [currText]);

  // Tell ReactFlow to re-measure handles whenever the variable list changes
  useEffect(() => {
    updateNodeInternals(id);
  }, [variables.length, id, updateNodeInternals]);

  const varHandles = variables.map((v) => ({ id: `${id}-${v}`, label: v }));

  return (
    <BaseNode
      id={id}
      nodeType="text"
      inputs={varHandles}
      outputs={[{ id: `${id}-output` }]}
      style={{ width: nodeWidth }}
    >
      <textarea
        ref={textareaRef}
        className={`${styles.textArea} nowheel`}
        value={currText}
        rows={1}
        onChange={(e) => setCurrText(e.target.value)}
        spellCheck={false}
      />

      {variables.length > 0 && (
        <div className={styles.varBadges}>
          {variables.map((v) => (
            <span key={v} className={styles.varBadge}>{`{{${v}}}`}</span>
          ))}
        </div>
      )}
    </BaseNode>
  );
};
