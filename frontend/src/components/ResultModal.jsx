// ResultModal.jsx — displays pipeline analysis results from the backend.

import styles from '../styles/modal.module.css';

export const ResultModal = ({ result, error, onClose }) => {
  if (!result && !error) return null;

  return (
    <div className={styles.backdrop} onClick={onClose}>
      {/* Stop click propagation so clicking the card doesn't close it */}
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {error ? (
          <>
            <div className={styles.errorHeader}>
              <span>⚠️</span>
              <h2 className={styles.errorTitle}>Connection Failed</h2>
            </div>
            <p className={styles.errorBody}>
              Could not reach the backend. Make sure the FastAPI server is running
              on <code>http://localhost:8000</code>.
              <span className={styles.errorHighlight}>{error}</span>
            </p>
          </>
        ) : (
          <>
            <div className={styles.header}>
              <p className={styles.eyebrow}>Results</p>
              <h2 className={styles.title}>Pipeline Analysis</h2>
            </div>
            <ul className={styles.list}>
              <li className={styles.item}>
                <span className={styles.label}>Nodes</span>
                <span className={styles.value}>{result.num_nodes}</span>
              </li>
              <li className={styles.item}>
                <span className={styles.label}>Edges</span>
                <span className={styles.value}>{result.num_edges}</span>
              </li>
              <li className={styles.item}>
                <span className={styles.label}>Is a DAG?</span>
                <span className={styles.value}>
                  {result.is_dag ? 'Yes ✅' : 'No ❌'}
                </span>
              </li>
            </ul>
          </>
        )}
        <button className={styles.closeBtn} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};
