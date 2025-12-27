# 快速开始指南

## 📦 安装

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd next-todo-demo
```

### 2. 安装依赖

推荐使用 pnpm:

```bash
pnpm install
```

或使用 npm/yarn:

```bash
npm install
# 或
yarn install
```

### 3. 配置环境变量

复制环境变量模板:

```bash
cp .env.example .env.local
```

编辑 `.env.local` (可选，使用默认值即可运行):

```bash
NEXT_PUBLIC_APP_NAME="Next.js TODO App"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_ENABLE_DEBUG="true"
```

### 4. 启动开发服务器

```bash
pnpm dev
```

访问 http://localhost:3000 查看应用

## 🧪 运行测试

```bash
# 运行所有测试
pnpm test

# 监听模式
pnpm test:watch
```

## 🏗️ 构建生产版本

```bash
# 构建
pnpm build

# 启动生产服务器
pnpm start
```

## 📚 学习路径

### 第一天: 基础概念
1. 阅读 [README.md](./README.md) 的核心知识点 (第1-8章)
2. 理解 App Router 文件约定
3. 区分 Server Component 和 Client Component

**实践**: 查看 `app/(dashboard)/todos/page.tsx` 的代码

### 第二天: Server Actions
1. 学习 Server Actions (第3章)
2. 了解 useActionState 和 useFormStatus
3. 实践表单提交

**实践**: 查看 `app/actions/todo.ts` 和 `app/components/TodoForm.tsx`

### 第三天: 乐观更新
1. 学习 useOptimistic (第4.3章)
2. 理解乐观更新的流程

**实践**: 查看 `app/components/TodoList.tsx` 的实现

### 第四天: 进阶特性
1. 学习路由导航 (第9章)
2. 了解环境变量管理 (第12章)
3. 掌握 Suspense 和 Streaming (第13章)

### 第五天: 开发工具
1. 学习常用工具库 (第17章)
2. 了解开发工作流 (第19章)
3. 查看学习路径建议 (第20章)

## 🔍 项目结构速览

```
next-todo-demo/
├── app/                      # App Router
│   ├── (dashboard)/          # 路由组(带侧边栏)
│   │   ├── dashboard/        # 仪表盘页面
│   │   ├── todos/            # 待办列表
│   │   └── categories/       # 分类页面
│   ├── actions/              # Server Actions
│   ├── components/           # React 组件
│   └── layout.tsx            # 根布局
├── lib/                      # 工具库
│   ├── utils.ts              # cn()等工具函数
│   ├── env.ts                # 环境变量管理
│   ├── constants.ts          # 常量配置
│   └── validations/          # Zod Schema
├── types/                    # TypeScript 类型
├── middleware.ts             # 中间件
├── .env.example              # 环境变量模板
└── README.md                 # 完整文档
```

## 🎯 核心文件说明

| 文件 | 说明 | 关键知识点 |
|------|------|-----------|
| `app/(dashboard)/layout.tsx` | 侧边栏布局 | Route Groups、嵌套布局 |
| `app/(dashboard)/todos/page.tsx` | 待办列表页 | Server Component、数据获取 |
| `app/components/TodoList.tsx` | 列表组件 | useOptimistic、乐观更新 |
| `app/components/TodoForm.tsx` | 表单组件 | useActionState、表单处理 |
| `app/actions/todo.ts` | Server Actions | 服务端数据变更、revalidatePath |
| `lib/utils.ts` | 工具函数 | cn()、日期格式化 |
| `lib/validations/todo.ts` | 验证Schema | Zod验证 |
| `middleware.ts` | 中间件 | 请求拦截、响应头设置 |

## 💡 常见问题

### Q: 为什么有些组件有 'use client'，有些没有？

A: Next.js 默认组件是 Server Component，如果需要使用 Hooks、事件处理或浏览器 API，需要添加 'use client' 标记为 Client Component。

详见: [第2章 - Server Components vs Client Components](./README.md#2-server-components-vs-client-components)

### Q: Server Actions 和 API Routes 有什么区别？

A: Server Actions 是一种更简单的方式处理服务端逻辑，无需手动创建 API 路由。适合表单提交、数据变更等场景。

详见: [第3章 - Server Actions](./README.md#3-server-actions)

### Q: 什么时候使用 revalidatePath？

A: 在 Server Action 中修改数据后，使用 revalidatePath 刷新页面缓存，触发 Server Component 重新渲染。

详见: [第5.2章 - revalidatePath 缓存刷新](./README.md#52-revalidatepath-缓存刷新)

### Q: 如何查看完整的学习路径？

A: 查看 [第20章 - 学习路径建议](./README.md#20-学习路径建议)，包含从基础到高级的4个阶段。

## 🚀 下一步

1. **完成基础学习**: 跟随 README.md 第1-8章
2. **实践代码**: 修改现有功能，添加新特性
3. **深入进阶**: 学习第9-20章的补充知识点
4. **扩展功能**: 集成数据库、认证等

## 📖 参考资源

- [完整文档](./README.md) - 2000+ 行详细教程
- [更新日志](./CHANGELOG.md) - 项目更新记录
- [Next.js 官方文档](https://nextjs.org/docs)
- [React 19 文档](https://react.dev)

Happy Coding! 🎉

