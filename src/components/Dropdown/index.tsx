import { useState } from 'react'
import styles from './Dropdown.module.css'

interface DropdownOption {
  value: string
  label: string
  icon?: string
}

interface DropdownProps {
  options: DropdownOption[]
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
}

export function Dropdown({ options, value, onChange, placeholder, disabled }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  const selectedOption = options.find((opt) => opt.value === value)

  const handleSelect = (optionValue: string) => {
    onChange(optionValue)
    setIsOpen(false)
  }

  return (
    <div className={styles.dropdown}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
      >
        {selectedOption ? (
          <>
            {selectedOption.icon && <span>{selectedOption.icon}</span>}
            <span>{selectedOption.label}</span>
          </>
        ) : (
          <span className={styles.placeholder}>{placeholder || 'Select...'}</span>
        )}
        <span className={styles.arrow}>▼</span>
      </button>

      {isOpen && (
        <div className={styles.menu}>
          {options.map((option) => (
            <button
              key={option.value}
              className={`${styles.option} ${option.value === value ? styles.selected : ''}`}
              onClick={() => handleSelect(option.value)}
            >
              {option.icon && <span>{option.icon}</span>}
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
