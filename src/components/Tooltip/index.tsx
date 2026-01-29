import styles from './Tooltip.module.css'

interface TooltipProps {
  content: string
  children: React.ReactNode
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export function Tooltip({ content, children, position = 'top' }: TooltipProps) {
  return (
    <div className={styles.wrapper}>
      {children}
      <div className={`${styles.tooltip} ${styles[position]}`}>
        {content}
      </div>
    </div>
  )
}
