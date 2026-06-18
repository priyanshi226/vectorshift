// Sidebar.jsx

import { useState } from 'react';
import { Search } from 'lucide-react';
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
            <svg viewBox="-11.5 -10.232 23 20.463" width="18" height="18" xmlns="http://www.w3.org/2000/svg">
              <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
              <g stroke="#61dafb" strokeWidth="1" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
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
