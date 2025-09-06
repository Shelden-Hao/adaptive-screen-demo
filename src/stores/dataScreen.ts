/**
 * 数据大屏状态管理
 */

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import {
  formatCurrentTime,
  formatUpdateTime,
  createTimer,
  clearTimer,
} from '@/lib/utils/formatters'

export const useDataScreenStore = defineStore('dataScreen', () => {
  // 响应式数据
  const currentTime = ref('')
  const todaySales = ref(1234567)
  const totalOrders = ref(8956)
  const userVisits = ref(45678)
  const onlineUsers = ref(1234)
  const lastUpdate = ref('')

  // 定时器
  let timeTimer: number | null = null

  // 计算属性
  const formattedTodaySales = computed(() => todaySales.value.toLocaleString())
  const formattedTotalOrders = computed(() => totalOrders.value.toLocaleString())
  const formattedUserVisits = computed(() => userVisits.value.toLocaleString())
  const formattedOnlineUsers = computed(() => onlineUsers.value.toLocaleString())

  // 更新时间
  const updateTime = () => {
    currentTime.value = formatCurrentTime()
    lastUpdate.value = formatUpdateTime()
  }

  // 启动定时器
  const startTimer = () => {
    timeTimer = createTimer(updateTime, 1000)
  }

  // 停止定时器
  const stopTimer = () => {
    clearTimer(timeTimer)
    timeTimer = null
  }

  // 更新销售数据
  const updateSalesData = (sales: number) => {
    todaySales.value = sales
  }

  // 更新订单数据
  const updateOrdersData = (orders: number) => {
    totalOrders.value = orders
  }

  // 更新访问数据
  const updateVisitsData = (visits: number) => {
    userVisits.value = visits
  }

  // 更新在线用户数据
  const updateOnlineUsersData = (users: number) => {
    onlineUsers.value = users
  }

  // 批量更新数据
  const updateAllData = (data: {
    sales?: number
    orders?: number
    visits?: number
    onlineUsers?: number
  }) => {
    if (data.sales !== undefined) todaySales.value = data.sales
    if (data.orders !== undefined) totalOrders.value = data.orders
    if (data.visits !== undefined) userVisits.value = data.visits
    if (data.onlineUsers !== undefined) onlineUsers.value = data.onlineUsers
  }

  return {
    // 状态
    currentTime,
    todaySales,
    totalOrders,
    userVisits,
    onlineUsers,
    lastUpdate,

    // 计算属性
    formattedTodaySales,
    formattedTotalOrders,
    formattedUserVisits,
    formattedOnlineUsers,

    // 方法
    updateTime,
    startTimer,
    stopTimer,
    updateSalesData,
    updateOrdersData,
    updateVisitsData,
    updateOnlineUsersData,
    updateAllData,
  }
})
