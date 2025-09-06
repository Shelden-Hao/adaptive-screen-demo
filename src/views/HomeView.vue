<template>
  <div class="home-content">
    <h1 class="home-title">欢迎使用Vue + ECharts Demo</h1>
    <p class="home-description">
      这是一个Vue 3 + TypeScript + Vite + ECharts的演示项目。<br />
      你可以查看ECharts图表示例，或者访问数据大屏体验vw/vh适配方案。
    </p>

    <div class="chart-demo">
      <h3 class="chart-title">ECharts 入门示例</h3>
      <EchartsDemo :options="options7" class="h-right-three-chart" />
    </div>
  </div>
</template>

<script setup lang="ts">
import EchartsDemo from '../components/EchartsDemo.vue'

const options7 = {
  title: {
    text: 'ECharts 入门示例',
  },
  tooltip: {},
  xAxis: {
    data: ['衬衫', '羊毛衫', '雪纺衫', '裤子', '高跟鞋', '袜子'],
  },
  yAxis: {},
  series: [
    {
      name: '销量',
      type: 'bar',
      data: [5, 20, 36, 10, 10, 20],
    },
  ],
}
</script>

<style scoped>
/* 组件特定样式已在App.vue中定义 */
</style>
