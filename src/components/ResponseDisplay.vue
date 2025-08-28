<template>
  <el-card shadow="hover">
    <template #header>
      <div style="display:flex;align-items:center;gap:8px;">
        <el-icon><document /></el-icon>
        <span>响应结果</span>
      </div>
    </template>

    <div v-if="loading" style="display:flex;align-items:center;gap:8px;">
      <el-icon class="is-loading"><loading /></el-icon>
      <span>请求中...</span>
    </div>

    <div v-else-if="response">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="状态">
          {{ response.status }} {{ response.statusText || '' }}
          <template v-if="response.duration">
            <el-tag size="small" type="info" style="margin-left:6px;">{{ response.duration }}ms</el-tag>
          </template>
        </el-descriptions-item>
        <el-descriptions-item label="Headers">
          <pre class="code">{{ pretty(response.headers) }}</pre>
        </el-descriptions-item>
        <el-descriptions-item label="Body">
          <pre class="code">{{ pretty(response.data) }}</pre>
        </el-descriptions-item>
        <el-descriptions-item v-if="response.error" label="Error">
          <el-text type="danger">{{ response.message }}</el-text>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <el-empty description="尚无请求" v-else />
  </el-card>
</template>

<script setup>
import { Document, Loading } from '@element-plus/icons-vue'

defineProps({
  response: { type: Object, default: null },
  loading: { type: Boolean, default: false }
})

const pretty = (v) => {
  try {
    return typeof v === 'string' ? v : JSON.stringify(v, null, 2)
  } catch {
    return String(v)
  }
}
</script>

<style scoped>
.code {
  background: #0f172a;
  color: #e2e8f0;
  padding: 12px;
  border-radius: 6px;
  overflow: auto;
}
</style>

