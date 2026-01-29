const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const simulateNetworkDelay = () => delay(Math.random() * 500 + 200)

export const simulateError = (errorRate: number = 0.05): boolean => {
  return Math.random() < errorRate
}

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 15)
}

export const cloneData = <T>(data: T): T => {
  return JSON.parse(JSON.stringify(data))
}
