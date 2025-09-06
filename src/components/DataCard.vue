<template>
  <div class="data-card">
    <div class="card-title">{{ title }}</div>
    <div class="card-value">{{ formattedValue }}</div>
    <div class="card-trend" :class="trendClass">{{ trendText }}</div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title: string
  value: number | string
  trend?: {
    value: number
    type: 'up' | 'down'
  }
  prefix?: string
}

const props = withDefaults(defineProps<Props>(), {
  prefix: '',
})

// 格式化数值
const formattedValue = computed(() => {
  if (typeof props.value === 'string') {
    return props.value
  }
  return props.prefix + props.value.toLocaleString()
})

// 趋势样式类
const trendClass = computed(() => {
  if (!props.trend) return ''
  return props.trend.type
})

// 趋势文本
const trendText = computed(() => {
  if (!props.trend) return ''
  const symbol = props.trend.type === 'up' ? '↗' : '↘'
  const sign = props.trend.type === 'up' ? '+' : ''
  return `${symbol} ${sign}${props.trend.value}%`
})
</script>

<style lang="scss" scoped>
.data-card {
  flex: 1;
  background: rgba(0, 0, 0, 0.6);
  border: vw(1) solid rgba(0, 212, 255, 0.3);
  border-radius: vw(19);
  padding: vh(11) vw(19);
  text-align: center;
  backdrop-filter: blur(vw(10));
  position: relative;
  overflow: hidden;
}

.data-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: vw(3);
  background: linear-gradient(90deg, #00d4ff, #0066cc);
}

.card-title {
  font-size: responsive-font(23, 14px, 28px);
  color: #ccc;
  margin-bottom: vh(11);
}

.card-value {
  font-size: responsive-font(48, 24px, 60px);
  font-weight: bold;
  color: #00d4ff;
  margin-bottom: vh(5);
  text-shadow: 0 0 vw(10) rgba(0, 212, 255, 0.5);
}

.card-trend {
  font-size: responsive-font(19, 12px, 24px);
  font-weight: bold;
}

.card-trend.up {
  color: #4caf50;
}

.card-trend.down {
  color: #f44336;
}
</style>
