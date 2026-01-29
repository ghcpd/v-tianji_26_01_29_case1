export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (password.length < 8) {
    errors.push('Password must be at least 8 characters')
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number')
  }

  return { valid: errors.length === 0, errors }
}

export function validateRequired(value: any, fieldName: string): string | null {
  if (value === null || value === undefined || value === '') {
    return `${fieldName} is required`
  }
  return null
}

export function validateMinLength(value: string, min: number, fieldName: string): string | null {
  if (value.length < min) {
    return `${fieldName} must be at least ${min} characters`
  }
  return null
}

export function validateMaxLength(value: string, max: number, fieldName: string): string | null {
  if (value.length > max) {
    return `${fieldName} must be no more than ${max} characters`
  }
  return null
}

interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
}

export function validateTaskForm(data: {
  title: string
  description?: string
  projectId?: string
}): ValidationResult {
  const errors: Record<string, string> = {}

  const titleError = validateRequired(data.title, 'Title')
  if (titleError) errors.title = titleError

  const titleLengthError = validateMaxLength(data.title || '', 100, 'Title')
  if (titleLengthError && !errors.title) errors.title = titleLengthError

  if (data.description) {
    const descError = validateMaxLength(data.description, 500, 'Description')
    if (descError) errors.description = descError
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export function validateProjectForm(data: {
  name: string
  description?: string
}): ValidationResult {
  const errors: Record<string, string> = {}

  const nameError = validateRequired(data.name, 'Name')
  if (nameError) errors.name = nameError

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
