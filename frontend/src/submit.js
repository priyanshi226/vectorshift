// submit.js — pipeline submission hook
// Reads nodes/edges from the shared store and POSTs to the backend.

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const API_BASE = 'http://localhost:8000';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const useSubmit = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const onSubmit = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/pipelines/parse`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ nodes, edges }),
      });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      setResult(await res.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const clearResult = () => { setResult(null); setError(null); };

  return { onSubmit, result, loading, error, clearResult };
};
