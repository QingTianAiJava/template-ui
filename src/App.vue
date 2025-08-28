<template>
  <div id="app">
    <el-container style="height: 100vh;">
      <el-header style="background-color: #545c64; color: white; display: flex; align-items: center; justify-content: space-between;">
        <h2>Account API Tester</h2>
        <el-tag type="info">Vue 3 + Vite + Element Plus</el-tag>
      </el-header>
      <el-main>
        <div style="padding: 20px;">
          <el-row :gutter="20">
            <el-col :span="12">
              <ApiRequest @request="handleRequest" />
            </el-col>
            <el-col :span="12">
              <ResponseDisplay :response="response" :loading="loading" />
            </el-col>
          </el-row>
        </div>
      </el-main>
    </el-container>
  </div>
  
</template>

<script setup>
import { ref } from 'vue'
import ApiRequest from './components/ApiRequest.vue'
import ResponseDisplay from './components/ResponseDisplay.vue'
import { request } from './services/api'

const response = ref(null)
const loading = ref(false)

const handleRequest = async (req) => {
  loading.value = true
  response.value = null
  try {
    const start = Date.now()
    const res = await request(req)
    const duration = Date.now() - start
    response.value = {
      status: res.status,
      statusText: res.statusText,
      headers: res.headers,
      data: res.data,
      duration
    }
  } catch (err) {
    response.value = {
      error: true,
      message: err?.message || 'Request failed',
      status: err?.response?.status || 0,
      data: err?.response?.data || null
    }
  } finally {
    loading.value = false
  }
}
</script>

<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
#app { font-family: 'Avenir', Helvetica, Arial, sans-serif; }
</style>

