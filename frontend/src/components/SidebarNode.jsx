// SidebarNode.jsx

import {
  LogIn, Cpu, LogOut, FileText, Filter,
  GitMerge, ArrowLeftRight, ShieldCheck, Timer,
} from 'lucide-react';
import { NODE_CONFIGS } from '../nodeConfig';
import styles from '../styles/sidebar.module.css';

const ICONS = {
  customInput:  LogIn,
  llm:          Cpu,
  customOutput: LogOut,
  text:         FileText,
  filter:       Filter,
  merge:        GitMerge,
  dataMapper:   ArrowLeftRight,
  validator:    ShieldCheck,
  delay:        Timer,
};

export const SidebarNode = ({ type }) => {
  const config = NODE_CONFIGS[type];
  const Icon   = ICONS[type];
  if (!config || !Icon) return null;

  const onDragStart = (e) => {
    e.target.style.cursor = 'grabbing';
    e.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType: type })
    );
    e.dataTransfer.effectAllowed = 'move';
  };

  const onDragEnd = (e) => {
    e.target.style.cursor = 'grab';
  };

  return (
    <div
      className={styles.nodeRow}
      style={{
        '--node-bg':     config.bgColor,         // same pastel as canvas sticky note
        '--node-color':  config.pinColor,         // accent for dot and icon
        '--node-border': `${config.pinColor}28`,  // ~16 % opacity tint of accent
      }}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <span className={styles.nodeIcon}>
        <Icon size={15} strokeWidth={1.75} />
      </span>
      <span className={styles.nodeLabel}>{config.label}</span>
    </div>
  );
};
