# template-ui

基于 Vue 3 + Vite + Element Plus 的最小可维护脚手架，用于快速对接后端 API（内置通用 API 测试页、axios 封装与开发代理）。

## 快速开始

1) 安装依赖

```bash
pnpm i   # 或 npm i / yarn
```

2) 本地开发

```bash
pnpm dev
```

默认在 `vite.config.js` 中把 `/api` 代理到 `http://localhost:2120`。根据你的后端修改代理目标，或使用环境变量 `VITE_API_BASE_URL` 直连后端。

3) 构建与预览

```bash
pnpm build
pnpm preview
```

## 配置说明

- `src/services/api.js`: axios 实例与通用 `request` 方法，支持 `baseURL` 通过 `VITE_API_BASE_URL` 配置；若走 Vite 代理可留空。
- `src/components/ApiRequest.vue`: 简单请求表单（方法/URL/Headers/Body），用于快速联调。
- `src/components/ResponseDisplay.vue`: 统一响应展示（状态、Headers、Body）。
- `vite.config.js`: 开发代理 `/api -> 后端`，可按需增删。

## 约定

- 推荐：开发期使用 Vite 代理（统一前缀 `/api`），生产期通过 Nginx 或网关做转发；或直接设置运行时的 `VITE_API_BASE_URL`。
- 如需更完善目录（路由、状态管理、API 模块化、鉴权等），我可以在此基础上继续扩展。
