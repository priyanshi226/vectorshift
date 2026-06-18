// Sidebar.jsx

import { useState } from 'react';
import { Search, Workflow } from 'lucide-react';
import { NODE_CONFIGS } from '../nodeConfig';
import { SidebarNode } from './SidebarNode';
import { ResultModal } from './ResultModal';
import { useSubmit } from '../submit';
import styles from '../styles/sidebar.module.css';

const ALL_TYPES = Object.keys(NODE_CONFIGS);

export const Sidebar = () => {
  const [query, setQuery] = useState('');
  const { onSubmit, result, loading, error, clearResult } = useSubmit();

  const filtered = query.trim()
    ? ALL_TYPES.filter((t) =>
        NODE_CONFIGS[t].label.toLowerCase().includes(query.toLowerCase())
      )
    : ALL_TYPES;

  return (
    <aside className={styles.sidebar}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerMeta}>
          <span className={styles.headerIcon}>
            <Workflow size={16} strokeWidth={2} color="#0f172a" />
          </span>
          <h1 className={styles.headerTitle}>Workflow Builder</h1>
        </div>
        <p className={styles.headerSub}>Build AI pipelines visually</p>
      </div>

      <div className={styles.divider} />

      {/* Search */}
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>
          <Search size={13} strokeWidth={2} />
        </span>
        <input
          className={styles.search}
          type="text"
          placeholder="Search nodes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          spellCheck={false}
        />
      </div>

      {/* Node list */}
      <div className={styles.sectionLabel}>Nodes</div>

      <div className={styles.nodeList}>
        {filtered.length > 0 ? (
          filtered.map((type) => <SidebarNode key={type} type={type} />)
        ) : (
          <p className={styles.emptyState}>No results for "{query}"</p>
        )}
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <button
          className={styles.submitBtn}
          onClick={onSubmit}
          disabled={loading}
        >
          {loading ? 'Analysing…' : 'Submit'}
        </button>
      </div>

      {/* Result / error modal */}
      <ResultModal result={result} error={error} onClose={clearResult} />
    </aside>
  );
};
