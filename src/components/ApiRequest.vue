<template>
  <el-card shadow="hover">
    <template #header>
      <div style="display:flex;align-items:center;gap:8px;">
        <el-icon><setting /></el-icon>
        <span>请求配置</span>
      </div>
    </template>

    <el-form label-width="90px" @submit.prevent>
      <el-form-item label="Method">
        <el-select v-model="form.method" style="width:120px">
          <el-option v-for="m in methods" :key="m" :label="m" :value="m" />
        </el-select>
      </el-form-item>

      <el-form-item label="URL">
        <el-input v-model="form.url" placeholder="/api/health 或 /users" />
      </el-form-item>

      <el-form-item label="Headers">
        <el-input
          v-model="form.headersText"
          type="textarea"
          :rows="4"
          placeholder='{"Authorization":"Bearer ..."}'
        />
      </el-form-item>

      <el-form-item label="Body" v-if="showBody">
        <el-input
          v-model="form.bodyText"
          type="textarea"
          :rows="6"
          placeholder='{"name":"Tom"}'
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="emitRequest">发送</el-button>
        <el-button @click="reset">重置</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { Setting } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const emit = defineEmits(['request'])

const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
const form = reactive({
  method: 'GET',
  url: '/api/health',
  headersText: '{}',
  bodyText: ''
})

const showBody = computed(() => ['POST','PUT','PATCH'].includes(form.method))

const emitRequest = () => {
  let headers = {}
  let body = undefined
  try {
    headers = form.headersText?.trim() ? JSON.parse(form.headersText) : {}
  } catch {
    return ElMessage.error('Headers 需为合法 JSON')
  }
  try {
    body = form.bodyText?.trim() ? JSON.parse(form.bodyText) : undefined
  } catch {
    return ElMessage.error('Body 需为合法 JSON')
  }
  emit('request', { method: form.method, url: form.url, headers, data: body })
}

const reset = () => {
  form.method = 'GET'
  form.url = '/api/health'
  form.headersText = '{}'
  form.bodyText = ''
}
</script>
