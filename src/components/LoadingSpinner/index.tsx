import styles from './LoadingSpinner.module.css'

interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large'
  fullScreen?: boolean
}

export function LoadingSpinner({ size = 'medium', fullScreen }: LoadingSpinnerProps) {
  const sizeMap = {
    small: 16,
    medium: 32,
    large: 48,
  }

  const spinner = (
    <div
      className={styles.spinner}
      style={{ width: sizeMap[size], height: sizeMap[size] }}
    />
  )

  if (fullScreen) {
    return <div className={styles.fullScreen}>{spinner}</div>
  }

  return spinner
}
