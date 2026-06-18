import styles from "../styles/node.module.css";

export const Pin = ({ color = "#ff6b6b" }) => {
  return (
    <div
      className={styles.pinWrapper}
      style={{
        "--pin-color": color,
      }}
    >
      <div className={styles.pinShadow} />
      <div className={styles.pinHead}>
        <div className={styles.pinHighlight} />
      </div>
    </div>
  );
};