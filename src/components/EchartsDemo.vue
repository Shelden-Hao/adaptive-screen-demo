<template>
  <div ref="chartRef" class="my-chart"></div>
</template>

<script setup lang="ts">
import { defineProps, onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
import echarts from '../lib/echarts'

const props = defineProps(['options'])
const chartRef = ref<HTMLDivElement>()
let chart: echarts.ECharts | null = null
let resizeObserver: ResizeObserver | null = null

// 防抖函数
const debounce = (func: Function, wait: number) => {
  let timeout: number
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = window.setTimeout(later, wait)
  }
}

// 响应式处理函数
const handleResize = debounce(() => {
  if (chart && chartRef.value) {
    // 确保容器有尺寸
    const rect = chartRef.value.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      chart.resize()
    }
  }
}, 100)

// 初始化图表
const initChart = async () => {
  if (!chartRef.value) return

  // 等待DOM更新完成
  await nextTick()

  // 确保容器有尺寸
  const rect = chartRef.value.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) {
    // 如果容器还没有尺寸，延迟初始化
    setTimeout(initChart, 50)
    return
  }

  try {
    // 销毁旧图表
    if (chart) {
      chart.dispose()
    }

    // 创建新图表
    chart = echarts.init(chartRef.value)
    chart.setOption(props.options, true)

    // 设置ResizeObserver监听容器大小变化
    if (window.ResizeObserver) {
      resizeObserver = new ResizeObserver(handleResize)
      resizeObserver.observe(chartRef.value)
    }
  } catch (error) {
    console.error('ECharts initialization failed:', error)
  }
}

// 监听options变化，重新设置图表
watch(
  () => props.options,
  (newOptions) => {
    if (chart && newOptions) {
      chart.setOption(newOptions, true)
    }
  },
  { deep: true },
)

onMounted(() => {
  // 延迟初始化，确保DOM完全渲染
  setTimeout(initChart, 100)

  // 添加窗口resize监听作为备用
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  // 清理资源
  if (resizeObserver) {
    resizeObserver.disconnect()
    resizeObserver = null
  }

  window.removeEventListener('resize', handleResize)

  if (chart) {
    chart.dispose()
    chart = null
  }
})
</script>

<style lang="scss" scoped>
.my-chart {
  width: 100%;
  height: 100%;
  min-height: 200px;
  max-height: 500px;
  aspect-ratio: 16/9;
  object-fit: contain;
}

/* 确保图表在容器中居中显示 */
.my-chart > div {
  margin: 0 auto;
}
</style>
