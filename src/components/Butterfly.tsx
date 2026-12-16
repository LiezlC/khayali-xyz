import styles from "./Butterfly.module.css";
export default function Butterfly({ low = false }: { low?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={styles.sky + " " + (low ? styles.low : "")}
    >
      <span className={styles.flight}>
        <span className={styles.body}>
          <i />
          <i />
        </span>
      </span>
    </span>
  );
}
