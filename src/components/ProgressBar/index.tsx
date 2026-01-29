import styles from './ProgressBar.module.css'

interface ProgressBarProps {
  value: number
  max?: number
  showLabel?: boolean
  color?: string
  size?: 'small' | 'medium' | 'large'
}

export function ProgressBar({
  value,
  max = 100,
  showLabel,
  color,
  size = 'medium',
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

  return (
    <div className={`${styles.container} ${styles[size]}`}>
      <div className={styles.track}>
        <div
          className={styles.bar}
          style={{
            width: `${percentage}%`,
            backgroundColor: color || 'var(--primary-color)',
          }}
        />
      </div>
      {showLabel && (
        <span className={styles.label}>{Math.round(percentage)}%</span>
      )}
    </div>
  )
}
