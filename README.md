# Brain_hub - OpenClaw 配置文件分享平台

一个专为 OpenClaw 用户设计的配置文件分享与协作平台，帮助用户快速上手、分享经验和优化配置。

## 项目概述

Brain_hub 是一个社区驱动的平台，专注于 OpenClaw 配置文件的分享与管理。通过该平台，用户可以：

- 🚀 **快速入门**: 新手可直接使用成熟配置快速上手
- 🔄 **经验分享**: 资深用户分享最佳实践和优化配置
- 🔍 **质量保证**: 内置安全扫描和验证机制
- 👥 **社区协作**: 评分、评论和反馈系统
- 📊 **版本管理**: 完整的配置版本控制

## 核心特性

### 🔐 安全第一
- 配置文件安全扫描，检测敏感信息
- 沙箱环境验证配置安全性
- 严格的内容审核机制

### 📋 多样化配置支持
- USER.md - 用户配置文件
- SOUL.md - 行为准则文件
- MEMORY.md - 长期记忆文件
- AGENTS.md - 代理配置文件
- TOOLS.md - 工具配置文件
- openclaw.json - 主配置文件

### 🌐 社区功能
- 配置分享与收藏
- 评分与评论系统
- 用户贡献排行榜
- 配置使用统计

### ⚡ 高性能架构
- 响应式前端设计
- 异步任务处理
- 智能缓存策略
- 水平扩展支持

## 技术架构

### 前端
- **框架**: React 18 + TypeScript
- **样式**: Tailwind CSS + Headless UI
- **状态管理**: Zustand + React Query
- **UI组件**: Radix UI + Shadcn/ui

### 后端
- **运行时**: Node.js 18+
- **框架**: Express + Koa
- **数据库**: PostgreSQL + Redis
- **ORM**: Prisma
- **队列**: BullMQ

### 部署
- **容器化**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **监控**: Prometheus + Grafana

## 快速开始

### 环境要求
- Node.js 18+
- Docker 20.10+
- Docker Compose 2.0+

### 本地开发

#### 1. 克隆项目
```bash
git clone https://github.com/your-org/brain-hub.git
cd brain-hub
```

#### 2. 安装依赖
```bash
# 前端
cd frontend
npm install

# 后端
cd ../backend
npm install
```

#### 3. 配置环境
```bash
# 复制环境变量文件
cp .env.example .env

# 编辑环境变量
vim .env
```

#### 4. 启动服务
```bash
# 使用 Docker Compose (推荐)
docker-compose up -d

# 或分别启动
# 前端
cd frontend
npm run dev

# 后端
cd backend
npm run dev
```

### 生产部署

#### 1. 部署脚本
```bash
# 部署到服务器
./scripts/deploy.sh production
```

#### 2. 使用 Docker Compose
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## API 文档

完整的 API 文档请参见 [API_DEFINITION.md](./api/API_DEFINITION.md)

### 基础路径
```
https://api.brainhub.com/api/v1
```

### 认证
所有 API 端点需要 Bearer Token 认证：
```
Authorization: Bearer {token}
```

## 贡献指南

我们欢迎各种形式的贡献！

### 开发流程
1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

### 代码规范
- 使用 TypeScript 编写
- 遵循 ESLint 和 Prettier 规范
- 编写单元测试
- 提交前运行测试

## 安全

我们非常重视安全问题。如果您发现安全漏洞，请通过 security@brainhub.com 联系我们。

安全政策请参见 [SECURITY.md](./docs/SECURITY.md)

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](./LICENSE) 文件

## 支持

- 📧 邮件: support@brainhub.com
- 💬 Discord: [加入讨论](https://discord.gg/brainhub)
- 🐛 Issues: [报告问题](https://github.com/your-org/brain-hub/issues)

## 致谢

感谢所有为 Brain_hub 项目做出贡献的人们！

特别感谢 OpenClaw 社区的支持和反馈。

---

<div align="center">

**Made with ❤️ for the OpenClaw Community**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/Docker-%20-blue)](https://www.docker.com/)

</div>