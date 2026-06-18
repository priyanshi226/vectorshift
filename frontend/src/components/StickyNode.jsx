// StickyNode.jsx — outer sticky-note shell wrapping every canvas node

import { NODE_CONFIGS } from '../nodeConfig';
import { Pin } from './Pin';
import styles from '../styles/node.module.css';

export const StickyNode = ({ nodeType, nodeNumber, children, style }) => {
  const config = NODE_CONFIGS[nodeType] ?? {
    pinColor: '#94A3B8',
    bgColor: '#F1F5F9',
    rotation: 0,
  };

  return (
    <div
      className={styles.stickyNode}
      style={{
        '--rotation': `${config.rotation}deg`,
        '--pin-color': config.pinColor,
        '--pin-glow': `${config.pinColor}55`,
        '--bg-color': config.bgColor,
        ...style,
      }}
    >
      <Pin color={config.pinColor} />

      <div className={styles.innerCard}>
        <div className={styles.nodeNumber}>{nodeNumber}</div>
        <div className={styles.nodeTitle}>{config.label}</div>
        <div className={styles.nodeBody}>{children}</div>
      </div>
    </div>
  );
};
