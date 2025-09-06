<template>
  <div class="data-screen">
    <!-- 头部标题区域 -->
    <header class="screen-header">
      <h1 class="screen-title">智慧数据大屏监控系统</h1>
      <div class="screen-time">{{ dataStore.currentTime }}</div>
    </header>

    <!-- 主要内容区域 -->
    <main class="screen-main">
      <!-- 左侧区域 -->
      <section class="left-panel">
        <ChartPanel title="实时销售数据" :options="salesChartOptions" />
        <ChartPanel title="地区分布" :options="regionChartOptions" />
      </section>

      <!-- 中间区域 -->
      <section class="center-panel">
        <div class="center-top">
          <DataCard
            title="今日销售额"
            :value="dataStore.todaySales"
            prefix="¥"
            :trend="{ value: 12.5, type: 'up' }"
          />
          <DataCard
            title="订单总数"
            :value="dataStore.totalOrders"
            :trend="{ value: 8.3, type: 'up' }"
          />
          <DataCard
            title="用户访问"
            :value="dataStore.userVisits"
            :trend="{ value: 2.1, type: 'down' }"
          />
        </div>
        <div class="center-main">
          <h3 class="panel-title">销售趋势分析</h3>
          <EchartsDemo :options="trendChartOptions" class="main-chart" />
        </div>
      </section>

      <!-- 右侧区域 -->
      <section class="right-panel">
        <ChartPanel title="产品销量排行" :options="rankingChartOptions" />
        <ChartPanel title="用户来源分析" :options="sourceChartOptions" />
      </section>
    </main>

    <!-- 底部状态栏 -->
    <StatusBar :last-update="dataStore.lastUpdate" :online-users="dataStore.onlineUsers" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useDataScreenStore } from '@/stores/dataScreen'
import {
  createSalesChartOptions,
  createRegionChartOptions,
  createTrendChartOptions,
  createRankingChartOptions,
  createSourceChartOptions,
} from '@/lib/charts/chartConfigs'
import EchartsDemo from '@/components/EchartsDemo.vue'
import DataCard from '@/components/DataCard.vue'
import ChartPanel from '@/components/ChartPanel.vue'
import StatusBar from '@/components/StatusBar.vue'

// 使用数据存储
const dataStore = useDataScreenStore()

// 图表配置
const salesChartOptions = createSalesChartOptions()
const regionChartOptions = createRegionChartOptions()
const trendChartOptions = createTrendChartOptions()
const rankingChartOptions = createRankingChartOptions()
const sourceChartOptions = createSourceChartOptions()

onMounted(() => {
  dataStore.startTimer()
})

onUnmounted(() => {
  dataStore.stopTimer()
})
</script>

<style lang="scss" scoped>
.data-screen {
  width: 100vw;
  height: 100vh;
  background: linear-gradient(135deg, #0c1e35 0%, #1a2a4a 100%);
  color: $text-color;
  font-family: 'Microsoft YaHei', sans-serif;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* 头部样式 */
.screen-header {
  height: vh(86);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 vw(38);
  background: rgba(0, 0, 0, 0.3);
  border-bottom: vw(2) solid $primary-color;
}

.screen-title {
  font-size: responsive-font(48, 24px, 60px);
  font-weight: bold;
  margin: 0;
  @include gradient-text;
  @include glow-effect;
}

.screen-time {
  font-size: responsive-font(27, 16px, 32px);
  color: $primary-color;
  font-weight: bold;
}

/* 主要内容区域 */
.screen-main {
  flex: 1;
  display: flex;
  gap: vw(19);
  padding: vh(11) vw(19);
}

/* 左右面板样式 */
.left-panel,
.right-panel {
  width: vw(480);
  display: flex;
  flex-direction: column;
  gap: vh(11);
}

.center-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: vh(11);
}

/* 中间区域样式 */
.center-top {
  height: vh(162);
  display: flex;
  gap: vw(19);
}

.center-main {
  flex: 1;
  @include glass-effect;
  padding: vh(11) vw(19);
}

.panel-title {
  font-size: responsive-font(27, 18px, 32px);
  margin: 0 0 vh(11) 0;
  color: $primary-color;
  text-align: center;
  font-weight: bold;
}

.main-chart {
  height: calc(100% - vh(43));
  min-height: vh(378);
  max-height: vh(486);
}

/* 响应式调整 */
@media (max-width: $breakpoint-tablet) {
  .screen-main {
    flex-direction: column;
    gap: vh(22);
  }

  .left-panel,
  .right-panel {
    width: 100%;
    flex-direction: row;
    height: auto;
  }

  .center-top {
    flex-direction: column;
    height: auto;
    gap: vh(11);
  }

  .screen-title {
    font-size: responsive-font(77, 32px, 80px);
  }
}

@media (max-width: $breakpoint-mobile) {
  .screen-header {
    flex-direction: column;
    height: auto;
    padding: vh(11) vw(38);
    gap: vh(11);
  }

  .screen-title {
    font-size: responsive-font(115, 24px, 120px);
  }

  .screen-time {
    font-size: responsive-font(58, 18px, 64px);
  }

  .screen-main {
    padding: vh(11) vw(38);
  }

  .left-panel,
  .right-panel {
    flex-direction: column;
  }

  .center-top {
    height: auto;
  }
}

/* 超宽屏优化 */
@media (min-width: $breakpoint-ultra) {
  .screen-title {
    font-size: responsive-font(29, 20px, 40px);
  }
}

/* 确保图表在所有尺寸下都能正确显示 */
@media (orientation: portrait) {
  .screen-main {
    flex-direction: column;
  }

  .left-panel,
  .right-panel {
    width: 100%;
    height: auto;
  }
}
</style>
