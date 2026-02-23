# 📋 项目上下文文件（Project Context）

> **使用方法**：复制这个模板，按你的项目情况填写，保存为 `PROJECT_CONTEXT.md` 放在项目根目录。
> 每次和 AI 对话时，把这个文件拖进输入框或用 `@PROJECT_CONTEXT.md` 引用。
> AI 就能像一个了解你项目的"老同事"一样帮你写代码。

---

## 项目基本信息

- **项目名称**：[填写，例如：我的个人博客]
- **一句话描述**：[填写，例如：一个支持 Markdown 写作的个人博客系统]
- **项目阶段**：[从零开始 / 早期开发 / 已上线维护中]
- **我的技术水平**：[纯小白 / 有一点基础 / 中级开发者]

## 技术栈

- **前端**：[例如：React + TypeScript + Tailwind CSS]
- **后端**：[例如：Node.js + Express / Python + FastAPI / 无后端]
- **数据库**：[例如：PostgreSQL / MongoDB / SQLite / 无]
- **部署方式**：[例如：Vercel / 自己的服务器 / 还没想好]
- **包管理器**：[例如：npm / pnpm / yarn / pip]

## 项目结构

> 提示：可以在终端运行 `tree -L 2 -I node_modules` 或 `ls -la` 把结果粘贴在这里

```
粘贴你的项目目录结构
```

## 代码规范和偏好

- **语言偏好**：[中文注释 / 英文注释]
- **命名风格**：[camelCase / snake_case / 随意]
- **代码风格**：[简洁优先 / 详细注释优先 / 跟着项目已有风格]
- **组件风格**（前端）：[函数组件 / 类组件 / 不知道]
- **CSS 方案**：[Tailwind / CSS Modules / styled-components / 普通 CSS]

## 重要约定

> 列出项目里一些 AI 需要知道的"潜规则"，例如：

- [例如：所有 API 请求都通过 `src/utils/request.ts` 发送]
- [例如：环境变量统一放在 `.env.local` 文件中]
- [例如：数据库 migration 用 Prisma 管理]
- [例如：不要用 any 类型]

## 已知问题和技术债

> AI 了解这些可以避免踩坑

- [例如：用户认证模块还没做，相关接口先用 mock 数据]
- [例如：有些旧代码还是 JavaScript，新代码统一用 TypeScript]
- [例如：目前没有单元测试]

## 第三方服务和 API

- [例如：使用了 Supabase 作为 BaaS]
- [例如：用了 OpenAI API，key 存在环境变量 OPENAI_API_KEY 中]
- [例如：支付用的 Stripe]

---

> 💡 **小贴士**：这个文件不需要一次填完。先填你知道的，随着项目发展慢慢补充。
> 即使只填了项目名称和技术栈，AI 的回答质量也会明显提升。
