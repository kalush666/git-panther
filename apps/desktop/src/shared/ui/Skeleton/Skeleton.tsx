import styles from './Skeleton.module.css';

interface SkeletonProps {
  /** What is loading, for screen readers, e.g. "Loading commits". */
  label: string;
  rows?: number;
}

/** Placeholder rows shown while a view's data loads, shaped like the rows that will replace them. */
export function Skeleton({ label, rows = 6 }: SkeletonProps) {
  return (
    <div className={styles.skeleton} role="status" aria-label={label}>
      {Array.from({ length: rows }, (_, row) => (
        <span key={row} className={styles.row} />
      ))}
    </div>
  );
}
