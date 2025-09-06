/**
 * ECharts 图表配置
 */

import type { EChartsOption } from 'echarts'

/**
 * 销售数据图表配置
 */
export const createSalesChartOptions = (): EChartsOption => ({
  title: {
    text: '月度销售',
    textStyle: { color: '#fff', fontSize: '1.2vw' },
  },
  tooltip: {
    trigger: 'axis',
  },
  xAxis: {
    type: 'category',
    data: ['1月', '2月', '3月', '4月', '5月', '6月'],
    axisLabel: { color: '#fff', fontSize: '1vw' },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#fff', fontSize: '1vw' },
  },
  series: [
    {
      data: [120, 200, 150, 80, 70, 110],
      type: 'bar',
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: '#00d4ff' },
            { offset: 1, color: '#0066cc' },
          ],
        },
      },
    },
  ],
})

/**
 * 地区分布图表配置
 */
export const createRegionChartOptions = (): EChartsOption => ({
  title: {
    text: '地区分布',
    textStyle: { color: '#fff', fontSize: '1.2vw' },
  },
  tooltip: {
    trigger: 'item',
  },
  series: [
    {
      type: 'pie',
      radius: ['40%', '70%'],
      data: [
        { value: 335, name: '华东' },
        { value: 310, name: '华南' },
        { value: 234, name: '华北' },
        { value: 135, name: '西南' },
        { value: 148, name: '其他' },
      ],
      itemStyle: {
        borderRadius: 5,
        borderColor: '#fff',
        borderWidth: 2,
      },
      label: {
        color: '#fff',
        fontSize: '1vw',
      },
    },
  ],
})

/**
 * 趋势分析图表配置
 */
export const createTrendChartOptions = (): EChartsOption => ({
  title: {
    text: '销售趋势',
    textStyle: { color: '#fff', fontSize: '1.4vw' },
  },
  tooltip: {
    trigger: 'axis',
  },
  legend: {
    data: ['销售额', '订单量'],
    textStyle: { color: '#fff', fontSize: '1vw' },
  },
  xAxis: {
    type: 'category',
    data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    axisLabel: { color: '#fff', fontSize: '1vw' },
  },
  yAxis: {
    type: 'value',
    axisLabel: { color: '#fff', fontSize: '1vw' },
  },
  series: [
    {
      name: '销售额',
      type: 'line',
      data: [820, 932, 901, 934, 1290, 1330],
      smooth: true,
      itemStyle: { color: '#00d4ff' },
    },
    {
      name: '订单量',
      type: 'line',
      data: [620, 732, 701, 734, 1090, 1130],
      smooth: true,
      itemStyle: { color: '#ff6b6b' },
    },
  ],
})

/**
 * 产品排行图表配置
 */
export const createRankingChartOptions = (): EChartsOption => ({
  title: {
    text: '产品排行',
    textStyle: { color: '#fff', fontSize: '1.2vw' },
  },
  tooltip: {
    trigger: 'axis',
  },
  xAxis: {
    type: 'value',
    axisLabel: { color: '#fff', fontSize: '1vw' },
  },
  yAxis: {
    type: 'category',
    data: ['产品E', '产品D', '产品C', '产品B', '产品A'],
    axisLabel: { color: '#fff', fontSize: '1vw' },
  },
  series: [
    {
      type: 'bar',
      data: [50, 80, 120, 150, 200],
      itemStyle: {
        color: {
          type: 'linear',
          x: 0,
          y: 0,
          x2: 1,
          y2: 0,
          colorStops: [
            { offset: 0, color: '#ff6b6b' },
            { offset: 1, color: '#ffa500' },
          ],
        },
      },
    },
  ],
})

/**
 * 用户来源图表配置
 */
export const createSourceChartOptions = (): EChartsOption => ({
  title: {
    text: '用户来源',
    textStyle: { color: '#fff', fontSize: '1.2vw' },
  },
  tooltip: {
    trigger: 'item',
  },
  series: [
    {
      type: 'pie',
      radius: '70%',
      data: [
        { value: 40, name: '直接访问' },
        { value: 30, name: '搜索引擎' },
        { value: 20, name: '社交媒体' },
        { value: 10, name: '其他' },
      ],
      label: {
        color: '#fff',
        fontSize: '1vw',
      },
    },
  ],
})
