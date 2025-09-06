<template>
  <footer class="screen-footer">
    <div class="status-item">
      <span class="status-label">系统状态:</span>
      <span class="status-value online">{{ systemStatus }}</span>
    </div>
    <div class="status-item">
      <span class="status-label">数据更新:</span>
      <span class="status-value">{{ lastUpdate }}</span>
    </div>
    <div class="status-item">
      <span class="status-label">在线用户:</span>
      <span class="status-value">{{ formattedOnlineUsers }}</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  systemStatus?: string
  lastUpdate: string
  onlineUsers: number
}

const props = withDefaults(defineProps<Props>(), {
  systemStatus: '正常运行',
})

const formattedOnlineUsers = computed(() => {
  return props.onlineUsers.toLocaleString()
})
</script>

<style lang="scss" scoped>
.screen-footer {
  height: vh(65);
  display: flex;
  justify-content: space-around;
  align-items: center;
  background: rgba(0, 0, 0, 0.3);
  border-top: vw(1) solid rgba(0, 212, 255, 0.3);
  padding: 0 vw(38);
}

.status-item {
  display: flex;
  align-items: center;
  gap: vw(10);
}

.status-label {
  font-size: responsive-font(21, 14px, 26px);
  color: #ccc;
}

.status-value {
  font-size: responsive-font(21, 14px, 26px);
  font-weight: bold;
  color: #00d4ff;
}

.status-value.online {
  color: #4caf50;
}

/* 响应式调整 */
@media (max-width: $breakpoint-mobile) {
  .screen-footer {
    flex-direction: column;
    height: auto;
    padding: vh(11) vw(38);
    gap: vh(5);
  }

  .status-label,
  .status-value {
    font-size: responsive-font(48, 16px, 52px);
  }
}
</style>
