<template>
  <div class="panel-item">
    <h3 class="panel-title">{{ title }}</h3>
    <EchartsDemo :options="options" class="chart-container" />
  </div>
</template>

<script setup lang="ts">
import type { EChartsOption } from 'echarts'
import EchartsDemo from './EchartsDemo.vue'

interface Props {
  title: string
  options: EChartsOption
}

defineProps<Props>()
</script>

<style lang="scss" scoped>
.panel-item {
  flex: 1;
  background: rgba(0, 0, 0, 0.4);
  border: vw(1) solid rgba(0, 212, 255, 0.3);
  border-radius: vw(19);
  padding: vh(11) vw(19);
  backdrop-filter: blur(vw(10));
  min-height: vh(432);
  max-height: vh(486);
  display: flex;
  flex-direction: column;
}

.panel-title {
  font-size: responsive-font(27, 18px, 32px);
  margin: 0 0 vh(11) 0;
  color: #00d4ff;
  text-align: center;
  font-weight: bold;
}

.chart-container {
  flex: 1;
  height: 0;
  min-height: vh(270);
}
</style>
