/**
 * 格式化工具函数
 */

/**
 * 格式化当前时间
 * @returns 格式化后的时间字符串
 */
export const formatCurrentTime = (): string => {
  const now = new Date()
  return now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

/**
 * 格式化更新时间
 * @returns 格式化后的更新时间字符串
 */
export const formatUpdateTime = (): string => {
  const now = new Date()
  return now.toLocaleTimeString('zh-CN')
}

/**
 * 格式化数字为本地化字符串
 * @param num 要格式化的数字
 * @returns 格式化后的字符串
 */
export const formatNumber = (num: number): string => {
  return num.toLocaleString()
}

/**
 * 创建定时器更新函数
 * @param callback 回调函数
 * @param interval 间隔时间（毫秒）
 * @returns 定时器ID
 */
export const createTimer = (callback: () => void, interval: number = 1000): number => {
  callback() // 立即执行一次
  return setInterval(callback, interval)
}

/**
 * 清除定时器
 * @param timerId 定时器ID
 */
export const clearTimer = (timerId: number | null): void => {
  if (timerId) {
    clearInterval(timerId)
  }
}
