# Next.js 15 学习指南 - TODO 应用实战

> 通过一个完整的待办事项应用，快速掌握 Next.js 15 + React 19 的核心概念和最佳实践

## 📚 目录

### 基础部分

- [项目概述](#项目概述)
- [技术栈](#技术栈)
- [快速开始](#快速开始)

### 核心知识点

- [1. App Router 路由系统](#1-app-router-路由系统)
  - [1.1 基础路由](#11-基础路由)
  - [1.2 动态路由](#12-动态路由)
  - [1.3 Route Groups](#13-route-groups路由组)
- [2. Server Components vs Client Components](#2-server-components-vs-client-components)
  - [2.1 Server Components](#21-server-components默认)
  - [2.2 Client Components](#22-client-components)
  - [2.3 组件选择原则](#23-组件选择原则)
- [3. Server Actions](#3-server-actions)
  - [3.1 定义 Server Action](#31-定义-server-action)
  - [3.2 在表单中使用](#32-在表单中使用)
- [4. React 19 新特性](#4-react-19-新特性)
  - [4.1 useActionState](#41-useactionstate)
  - [4.2 useFormStatus](#42-useformstatus)
  - [4.3 useOptimistic](#43-useoptimistic乐观更新)
- [5. 数据获取与缓存](#5-数据获取与缓存)
  - [5.1 服务端数据获取](#51-服务端数据获取)
  - [5.2 revalidatePath 缓存刷新](#52-revalidatepath-缓存刷新)
- [6. 加载与错误处理](#6-加载与错误处理)
  - [6.1 loading.tsx](#61-loadingtsx加载状态)
  - [6.2 error.tsx](#62-errortsx错误边界)
  - [6.3 not-found.tsx](#63-not-foundtsx404-页面)
- [7. 布局系统](#7-布局系统)
  - [7.1 根布局](#71-根布局必需)
  - [7.2 嵌套布局](#72-嵌套布局)
- [8. 元数据 API](#8-元数据-api)
  - [8.1 静态元数据](#81-静态元数据)
  - [8.2 动态元数据](#82-动态元数据)

### 项目实战

- [项目结构](#项目结构)
- [代码示例详解](#代码示例详解)

### 补充知识点 - 开发必备

- [9. next/link 和 next/navigation (导航系统)](#9-nextlink-和-nextnavigation-导航系统)
  - [9.1 Link 组件](#91-link-组件---声明式导航)
  - [9.2 useRouter](#92-userouter---编程式导航-client-component)
  - [9.3 usePathname](#93-usepathname---获取当前路径)
  - [9.4 useSearchParams](#94-usesearchparams---获取-url-参数)
  - [9.5 redirect](#95-redirect---服务端重定向)
- [10. 路径别名配置 (@/)](#10-路径别名配置-)
  - [10.1 配置 tsconfig.json](#101-配置-tsconfigjson)
  - [10.2 使用示例](#102-使用示例)
- [11. TypeScript 最佳实践](#11-typescript-最佳实践)
  - [11.1 类型定义组织](#111-类型定义组织)
  - [11.2 类型工具函数](#112-类型工具函数)
- [12. 环境变量管理](#12-环境变量管理)
  - [12.1 环境文件优先级](#121-环境文件优先级)
  - [12.2 环境变量规则](#122-环境变量规则)
  - [12.3 统一管理环境变量](#123-统一管理环境变量)
- [13. Suspense 和 Streaming](#13-suspense-和-streaming)
  - [13.1 loading.tsx 的局限](#131-loadingtsx-的局限)
  - [13.2 Suspense 的优势](#132-suspense-的优势)
  - [13.3 嵌套 Suspense](#133-嵌套-suspense)
- [14. generateStaticParams (静态生成)](#14-generatestaticparams-静态生成)
  - [14.1 预生成动态路由](#141-预生成动态路由)
  - [14.2 多层动态路由](#142-多层动态路由)
  - [14.3 动态参数配置](#143-动态参数配置)
- [15. 表单验证 (Zod)](#15-表单验证-zod)
  - [15.1 安装 Zod](#151-安装-zod)
  - [15.2 定义验证 Schema](#152-定义验证-schema)
  - [15.3 在 Server Action 中验证](#153-在-server-action-中验证)
  - [15.4 客户端显示错误](#154-客户端显示错误)
- [16. Middleware (中间件)](#16-middleware-中间件)
  - [16.1 创建中间件](#161-创建中间件)
  - [16.2 常见使用场景](#162-常见使用场景)
- [17. 常用工具库集成](#17-常用工具库集成)
  - [17.1 clsx + tailwind-merge](#171-clsx--tailwind-merge-classname-管理)
  - [17.2 Zod (表单验证)](#172-zod-表单验证)
  - [17.3 Sonner (Toast 通知)](#173-sonner-toast-通知)
  - [17.4 Lucide React (图标库)](#174-lucide-react-图标库)
  - [17.5 Date-fns (日期处理)](#175-date-fns-日期处理)
- [18. 项目技术栈总结](#18-项目技术栈总结)
- [19. 开发工作流最佳实践](#19-开发工作流最佳实践)
  - [19.1 文件组织规范](#191-文件组织规范)
  - [19.2 命名约定](#192-命名约定)
  - [19.3 导入顺序规范](#193-导入顺序规范)
  - [19.4 组件设计原则](#194-组件设计原则)
  - [19.5 性能优化 Checklist](#195-性能优化-checklist)
  - [19.6 调试技巧](#196-调试技巧)
  - [19.7 常见错误和解决方案](#197-常见错误和解决方案)
- [20. 学习路径建议](#20-学习路径建议)

### 进阶实战 - 生产级应用

- [21. 数据库集成 (Drizzle ORM + PostgreSQL)](#21-数据库集成-drizzle-orm--postgresql)
  - [21.1 为什么选择 Drizzle ORM](#211-为什么选择-drizzle-orm)
  - [21.2 安装和配置](#212-安装和配置)
  - [21.3 定义 Schema](#213-定义-schema)
  - [21.4 数据库迁移](#214-数据库迁移)
  - [21.5 创建数据库客户端](#215-创建数据库客户端)
- [22. 认证授权 (Auth.js v5)](#22-认证授权-authjs-v5--nextauthjs)
  - [22.1 Auth.js v5 简介](#221-authjs-v5-简介)
  - [22.2 安装和配置](#222-安装和配置)
  - [22.3 配置 Auth.js](#223-配置-authjs)
  - [22.4 创建 API 路由处理器](#224-创建-api-路由处理器)
  - [22.5 创建登录页面](#225-创建登录页面)
  - [22.6 认证 Server Action](#226-认证-server-action)
  - [22.7 保护路由和页面](#227-保护路由和页面)
  - [22.8 在 Client Component 中使用 Session](#228-在-client-component-中使用-session)
  - [22.9 完整的 CRUD 示例（含认证）](#229-完整的-crud-示例含认证)
  - [22.10 注册新用户](#2210-注册新用户)
  - [22.11 快速上手清单](#2211-快速上手清单)

### 总结与资源

- [总结](#总结)
- [学习建议](#学习建议)
- [参考资源](#参考资源)

---

## 项目概述

这是一个功能完整的待办事项管理应用，涵盖了 Next.js 15 的主要特性：

- ✅ 添加、编辑、删除待办事项
- ✅ 标记完成状态（乐观更新）
- ✅ 分类筛选（工作/个人/学习/其他）
- ✅ 优先级管理（高/中/低）
- ✅ 统计仪表盘
- ✅ 响应式侧边栏布局

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Next.js | 15.1.0 | React 全栈框架 |
| React | 19.0.0 | UI 库 |
| TypeScript | 5.7.2 | 类型安全 |
| Tailwind CSS | 3.4.17 | 样式框架 |
| Drizzle ORM | latest | TypeScript ORM（可选） |
| PostgreSQL | latest | 关系型数据库（可选） |
| Auth.js | v5 beta | 认证授权（可选） |
| Zod | latest | 表单验证 |
| Vitest | 2.1.8 | 单元测试 |

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 运行测试
pnpm test
```

访问 http://localhost:3000 查看应用

---

## 核心知识点

### 1. App Router 路由系统

Next.js 13+ 引入的 App Router 是基于文件系统的路由方案，相比 Pages Router 更加灵活强大。

#### 1.1 基础路由

```
app/
├── page.tsx          → /
├── dashboard/
│   └── page.tsx      → /dashboard
└── todos/
    ├── page.tsx      → /todos
    └── [id]/
        └── page.tsx  → /todos/:id (动态路由)
```

**关键文件约定：**
- `page.tsx` - 路由页面（必须）
- `layout.tsx` - 共享布局
- `loading.tsx` - 加载状态
- `error.tsx` - 错误边界
- `not-found.tsx` - 404 页面

#### 1.2 动态路由

📁 **文件位置**: `app/(dashboard)/todos/[id]/page.tsx`

```tsx
// [id] 文件夹语法定义动态路由段
// 访问 /todos/abc-123 → params.id = "abc-123"

export default async function TodoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;  // Next.js 15: params 是 Promise
}) {
  const { id } = await params;  // 需要 await 获取
  const todo = await getTodoById(id);

  if (!todo) {
    notFound();  // 触发 not-found.tsx
  }

  return <div>{todo.title}</div>;
}
```

#### 1.3 Route Groups（路由组）

使用 `(folderName)` 语法创建路由组，**不影响 URL 路径**，用于组织相关页面共享布局。

```
app/
└── (dashboard)/           ← 路由组，不出现在 URL 中
    ├── layout.tsx         ← 共享侧边栏布局
    ├── dashboard/
    │   └── page.tsx       → /dashboard
    ├── todos/
    │   └── page.tsx       → /todos
    └── categories/
        └── [category]/
            └── page.tsx   → /categories/:category
```

📁 **文件位置**: `app/(dashboard)/layout.tsx`

```tsx
// 为 (dashboard) 组内所有页面提供侧边栏布局
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64">
        <Sidebar />
      </aside>
      <main className="flex-1">
        {children}  {/* 页面内容 */}
      </main>
    </div>
  );
}
```

---

### 2. Server Components vs Client Components

这是 Next.js 15 最重要的概念之一。

#### 2.1 Server Components（默认）

**特点：**
- 在服务端渲染，不发送 JavaScript 到客户端
- 可以直接访问数据库、文件系统
- 不能使用 React Hooks、事件处理器

📁 **文件位置**: `app/(dashboard)/todos/page.tsx`

```tsx
// 默认就是 Server Component，无需任何指令
import { getTodos } from '@/lib/todo-store';

export default async function TodosPage() {
  // 直接在服务端获取数据
  const todos = await getTodos();

  return (
    <div>
      <h1>待办事项 ({todos.length})</h1>
      <TodoList initialTodos={todos} />
    </div>
  );
}
```

#### 2.2 Client Components

**使用场景：**
- 需要事件处理（onClick、onChange）
- 需要 React Hooks（useState、useEffect）
- 需要浏览器 API

📁 **文件位置**: `app/components/TodoItem.tsx`

```tsx
'use client';  // 必须在文件顶部声明

import { useState } from 'react';

export function TodoItem({ todo, onToggle, onDelete }) {
  // 可以使用 Hooks
  const [isHovered, setIsHovered] = useState(false);

  return (
    <li
      onMouseEnter={() => setIsHovered(true)}  // 可以添加事件
      onMouseLeave={() => setIsHovered(false)}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}  // 事件处理
      />
      <span>{todo.title}</span>
      <button onClick={() => onDelete(todo.id)}>删除</button>
    </li>
  );
}
```

#### 2.3 组件选择原则

| 场景 | 选择 | 原因 |
|------|------|------|
| 纯展示数据 | Server Component | 减少客户端 JS |
| 用户交互 | Client Component | 需要事件处理 |
| 使用 Hooks | Client Component | Hooks 只能在客户端 |
| 访问数据库 | Server Component | 安全，无需 API |

---

### 3. Server Actions

Server Actions 允许在服务端直接处理表单提交和数据变更，无需手动创建 API 路由。

#### 3.1 定义 Server Action

📁 **文件位置**: `app/actions/todo.ts`

```tsx
'use server';  // 标记为 Server Action

import { revalidatePath } from 'next/cache';
import { createTodo } from '@/lib/todo-store';

// Server Action 函数
export async function addTodo(
  prevState: ActionResult,  // 上一次调用的返回值
  formData: FormData        // 表单数据
): Promise<ActionResult> {
  const title = formData.get('title') as string;

  // 验证
  if (!title?.trim()) {
    return {
      success: false,
      message: '标题不能为空',
      errors: { title: ['请输入标题'] },
    };
  }

  try {
    // 直接调用数据层（服务端执行）
    const newTodo = await createTodo({ title });

    // 刷新缓存，触发页面重新渲染
    revalidatePath('/todos');

    return { success: true, message: '添加成功' };
  } catch (error) {
    return { success: false, message: '添加失败' };
  }
}
```

#### 3.2 在表单中使用

📁 **文件位置**: `app/components/TodoForm.tsx`

```tsx
'use client';

import { useActionState } from 'react';
import { addTodo } from '@/app/actions/todo';

export function TodoForm() {
  // useActionState 管理表单与 Server Action 的交互
  const [state, formAction, isPending] = useActionState(addTodo, {
    success: false,
    message: '',
  });

  return (
    <form action={formAction}>
      <input
        name="title"
        disabled={isPending}
        placeholder="输入待办事项..."
      />
      {state.errors?.title && (
        <p className="text-red-500">{state.errors.title[0]}</p>
      )}
      <button type="submit" disabled={isPending}>
        {isPending ? '添加中...' : '添加'}
      </button>
    </form>
  );
}
```

---

### 4. React 19 新特性

#### 4.1 useActionState

管理表单与 Server Action 的交互状态。

```tsx
const [state, formAction, isPending] = useActionState(action, initialState);

// state: Server Action 的返回值
// formAction: 包装后的 action，用于 form 的 action 属性
// isPending: 表单是否正在提交
```

#### 4.2 useFormStatus

获取父级表单的提交状态，用于显示加载状态。

📁 **文件位置**: `app/components/SubmitButton.tsx`

```tsx
'use client';

import { useFormStatus } from 'react-dom';

export function SubmitButton() {
  // 自动追踪最近父级 <form> 的提交状态
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? '处理中...' : '提交'}
    </button>
  );
}
```

#### 4.3 useOptimistic（乐观更新）

在 Server Action 完成前立即更新 UI，提供更流畅的用户体验。

📁 **文件位置**: `app/components/TodoList.tsx`

```tsx
'use client';

import { useOptimistic, useTransition } from 'react';
import { toggleTodo, deleteTodo } from '@/app/actions/todo';

export function TodoList({ initialTodos }) {
  // 乐观更新 reducer
  const [optimisticTodos, addOptimistic] = useOptimistic(
    initialTodos,
    (state, action) => {
      switch (action.type) {
        case 'toggle':
          return state.map(todo =>
            todo.id === action.id
              ? { ...todo, completed: !todo.completed }
              : todo
          );
        case 'delete':
          return state.filter(todo => todo.id !== action.id);
        default:
          return state;
      }
    }
  );

  const [, startTransition] = useTransition();

  const handleToggle = (id: string) => {
    startTransition(async () => {
      // 1. 立即更新 UI（乐观）
      addOptimistic({ type: 'toggle', id });
      // 2. 后台执行 Server Action
      await toggleTodo(id);
      // 3. 成功则保持，失败则自动回滚
    });
  };

  return (
    <ul>
      {optimisticTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={handleToggle}
        />
      ))}
    </ul>
  );
}
```

**乐观更新流程：**
```
用户点击 → 立即更新 UI → 后台发送请求 → 成功保持 / 失败回滚
```

---

### 5. 数据获取与缓存

#### 5.1 服务端数据获取

在 Server Components 中直接使用 async/await：

```tsx
// 无需 useEffect，无需 loading state
export default async function DashboardPage() {
  const stats = await getStats();  // 服务端执行

  return <StatsCard stats={stats} />;
}
```

#### 5.2 revalidatePath 缓存刷新

数据变更后，使用 `revalidatePath` 刷新页面缓存：

```tsx
'use server';

import { revalidatePath } from 'next/cache';

export async function deleteTodo(id: string) {
  await removeTodo(id);

  // 刷新相关页面的缓存
  revalidatePath('/todos');
  revalidatePath('/dashboard');
  revalidatePath(`/todos/${id}`);
}
```

---

### 6. 加载与错误处理

#### 6.1 loading.tsx（加载状态）

📁 **文件位置**: `app/(dashboard)/todos/loading.tsx`

```tsx
// Next.js 自动将此组件包裹在 Suspense 中
export default function TodosLoading() {
  return (
    <div>
      <h1>📝 待办事项</h1>
      {/* 骨架屏 */}
      <div className="animate-pulse space-y-3">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-16 bg-gray-200 rounded" />
        ))}
      </div>
    </div>
  );
}
```

#### 6.2 error.tsx（错误边界）

📁 **文件位置**: `app/error.tsx`

```tsx
'use client';  // 必须是 Client Component

export default function GlobalError({
  error,
  reset,  // 重试函数
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>出错了！</h2>
      <p>{error.message}</p>
      <button onClick={reset}>重试</button>
    </div>
  );
}
```

#### 6.3 not-found.tsx（404 页面）

📁 **文件位置**: `app/(dashboard)/todos/[id]/not-found.tsx`

```tsx
import Link from 'next/link';

export default function TodoNotFound() {
  return (
    <div>
      <h2>待办事项不存在</h2>
      <Link href="/todos">返回列表</Link>
    </div>
  );
}
```

**触发方式：**
```tsx
import { notFound } from 'next/navigation';

if (!todo) {
  notFound();  // 渲染最近的 not-found.tsx
}
```

---

### 7. 布局系统

#### 7.1 根布局（必需）

📁 **文件位置**: `app/layout.tsx`

```tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
```

#### 7.2 嵌套布局

布局可以嵌套，子布局包裹在父布局中：

```
访问 /todos 时的组件树：

<RootLayout>           ← app/layout.tsx
  <DashboardLayout>    ← app/(dashboard)/layout.tsx
    <TodosPage />      ← app/(dashboard)/todos/page.tsx
  </DashboardLayout>
</RootLayout>
```

**布局持久化特性：**
- 导航时布局不会重新渲染
- 只有 `children` 会更新
- 布局中的状态会被保留

---

### 8. 元数据 API

#### 8.1 静态元数据

📁 **文件位置**: `app/layout.tsx`

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TODO App',
  description: '基于 Next.js 15 的待办事项应用',
  keywords: ['Next.js', 'React', 'TODO'],
};
```

#### 8.2 动态元数据

📁 **文件位置**: `app/(dashboard)/todos/[id]/page.tsx`

```tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const todo = await getTodoById(id);

  return {
    title: todo ? `编辑: ${todo.title}` : '待办事项不存在',
    description: todo?.description,
  };
}
```

---

## 项目结构

```
nextjs-todo-app/
├── app/                          # App Router 根目录
│   ├── layout.tsx                # 根布局
│   ├── page.tsx                  # 首页（重定向到 /dashboard）
│   ├── error.tsx                 # 全局错误边界
│   ├── globals.css               # 全局样式
│   │
│   ├── (dashboard)/              # 路由组（带侧边栏布局）
│   │   ├── layout.tsx            # 侧边栏布局
│   │   ├── dashboard/
│   │   │   ├── page.tsx          # 仪表盘页面
│   │   │   └── loading.tsx       # 加载状态
│   │   ├── todos/
│   │   │   ├── page.tsx          # 待办列表
│   │   │   ├── loading.tsx       # 加载状态
│   │   │   └── [id]/             # 动态路由
│   │   │       ├── page.tsx      # 详情/编辑页
│   │   │       ├── loading.tsx   # 加载状态
│   │   │       └── not-found.tsx # 404 页面
│   │   └── categories/
│   │       └── [category]/
│   │           ├── page.tsx      # 分类筛选页
│   │           └── not-found.tsx # 404 页面
│   │
│   ├── actions/                  # Server Actions
│   │   └── todo.ts               # 待办事项操作
│   │
│   └── components/               # 组件目录
│       ├── TodoForm.tsx          # 添加表单（Client）
│       ├── TodoList.tsx          # 列表组件（Client，乐观更新）
│       ├── TodoItem.tsx          # 列表项（Client）
│       ├── TodoEditForm.tsx      # 编辑表单（Client）
│       ├── SubmitButton.tsx      # 提交按钮（Client）
│       ├── Sidebar.tsx           # 侧边栏（Client）
│       └── skeletons/            # 骨架屏组件
│
├── lib/                          # 工具库
│   ├── todo-store.ts             # 数据访问层
│   └── constants.ts              # 常量配置
│
├── types/                        # TypeScript 类型
│   └── todo.ts                   # 待办事项类型定义
│
├── data/                         # 数据存储
│   └── todos.json                # JSON 文件存储
│
└── __tests__/                    # 测试文件
    ├── actions/
    ├── components/
    └── lib/
```

---

## 代码示例详解

### 完整的 CRUD 流程

```
1. 添加待办
   TodoForm (Client)
   → useActionState
   → addTodo (Server Action)
   → createTodo (数据层)
   → revalidatePath
   → 页面刷新

2. 切换状态（乐观更新）
   TodoItem.onClick
   → TodoList.handleToggle
   → addOptimistic (立即更新 UI)
   → toggleTodo (Server Action)
   → 成功保持 / 失败回滚

3. 删除待办
   TodoItem.onDelete
   → addOptimistic (立即移除)
   → deleteTodo (Server Action)
   → removeTodo (数据层)
   → revalidatePath

4. 编辑待办
   TodoEditForm (Client)
   → useActionState
   → updateTodo (Server Action)
   → updateTodoInStore (数据层)
   → redirect('/todos')
```

### 数据流向图

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                               │
├─────────────────────────────────────────────────────────────┤
│  Client Components          │  Server Components            │
│  ┌─────────────────┐       │  ┌─────────────────┐          │
│  │ TodoForm        │       │  │ TodosPage       │          │
│  │ TodoList        │       │  │ DashboardPage   │          │
│  │ TodoItem        │       │  │ CategoryPage    │          │
│  └────────┬────────┘       │  └────────┬────────┘          │
│           │                │           │                    │
│           │ formAction     │           │ await              │
│           ▼                │           ▼                    │
├───────────────────────────────────────────────────────────┤
│                     Server Actions                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ addTodo / toggleTodo / deleteTodo / updateTodo      │   │
│  └────────────────────────┬────────────────────────────┘   │
│                           │                                 │
│                           ▼                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Data Layer (todo-store.ts)              │   │
│  │  getTodos / createTodo / updateTodo / removeTodo     │   │
│  └────────────────────────┬────────────────────────────┘   │
│                           │                                 │
│                           ▼                                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              File System (todos.json)                │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 学习建议

1. **从路由开始** - 理解 App Router 的文件约定
2. **区分组件类型** - 明确何时用 Server/Client Component
3. **掌握 Server Actions** - 这是 Next.js 15 的核心特性
4. **实践乐观更新** - 提升用户体验的关键技术
5. **善用特殊文件** - loading.tsx、error.tsx、not-found.tsx

## 参考资源

- [Next.js 官方文档](https://nextjs.org/docs)
- [React 19 文档](https://react.dev)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

---

## 补充知识点 - 开发必备

### 9. next/link 和 next/navigation (导航系统)

#### 9.1 Link 组件 - 声明式导航

`Link` 组件是 Next.js 的核心导航组件,提供客户端路由和自动预加载功能。

```tsx
import Link from 'next/link';

// ✅ 基础用法
<Link href="/todos">待办列表</Link>

// ✅ 动态路由
<Link href={`/todos/${todo.id}`}>查看详情</Link>

// ✅ 带查询参数
<Link href={{ pathname: '/todos', query: { filter: 'completed' } }}>
  已完成
</Link>

// ✅ 禁用预加载(默认预加载视口内的链接)
<Link href="/todos" prefetch={false}>不预加载</Link>

// ✅ 替换历史记录(不可返回)
<Link href="/todos" replace>替换当前页</Link>

// ✅ 滚动到顶部(默认 true)
<Link href="/todos" scroll={false}>保持滚动位置</Link>
```

**Link vs \<a\>：**
| 特性 | Link | \<a\> |
|------|------|-------|
| 客户端导航 | ✅ | ❌ (刷新页面) |
| 预加载 | ✅ | ❌ |
| SEO友好 | ✅ | ✅ |
| 使用场景 | 应用内导航 | 外部链接 |

#### 9.2 useRouter - 编程式导航 (Client Component)

```tsx
'use client';

import { useRouter } from 'next/navigation';

export function MyComponent() {
  const router = useRouter();

  // ✅ 导航到新页面
  router.push('/todos/new');

  // ✅ 替换当前页面(不可返回)
  router.replace('/todos');

  // ✅ 后退
  router.back();

  // ✅ 前进
  router.forward();

  // ✅ 刷新当前页面(重新获取服务端数据)
  router.refresh();

  // ✅ 预加载路由
  router.prefetch('/todos');

  return (
    <button onClick={() => router.push('/todos')}>
      前往待办列表
    </button>
  );
}
```

#### 9.3 usePathname - 获取当前路径

```tsx
'use client';

import { usePathname } from 'next/navigation';

export function Navigation() {
  const pathname = usePathname(); // "/todos" | "/dashboard" | ...

  return (
    <nav>
      <Link
        href="/todos"
        className={pathname === '/todos' ? 'active' : ''}
      >
        待办事项
      </Link>
    </nav>
  );
}
```

#### 9.4 useSearchParams - 获取 URL 参数

```tsx
'use client';

import { useSearchParams } from 'next/navigation';

export function TodoFilter() {
  const searchParams = useSearchParams();

  // 获取参数: ?filter=completed&sort=date
  const filter = searchParams.get('filter');    // "completed"
  const sort = searchParams.get('sort');        // "date"
  const page = searchParams.get('page') || '1'; // "1" (默认值)

  // 检查参数是否存在
  const hasFilter = searchParams.has('filter'); // true

  // 获取所有参数
  const allParams = Object.fromEntries(searchParams.entries());
  // { filter: 'completed', sort: 'date' }

  return <div>当前筛选: {filter}</div>;
}
```

**更新 URL 参数：**
```tsx
'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';

export function Search() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);

    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }

    // 更新 URL: /todos?query=xxx
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <input
      type="search"
      onChange={(e) => handleSearch(e.target.value)}
    />
  );
}
```

#### 9.5 redirect - 服务端重定向

在 Server Component 或 Server Action 中使用:

```tsx
import { redirect } from 'next/navigation';

// ✅ Server Component 中使用
export default async function TodoPage({ params }) {
  const { id } = await params;
  const todo = await getTodoById(id);

  if (!todo) {
    redirect('/todos'); // 服务端重定向,不会渲染当前组件
  }

  return <div>{todo.title}</div>;
}

// ✅ Server Action 中使用
'use server';
export async function createTodo(formData: FormData) {
  const newTodo = await saveTodo(formData);
  redirect(`/todos/${newTodo.id}`); // 创建成功后跳转
}
```

**redirect vs router.push：**
| 特性 | redirect() | router.push() |
|------|------------|---------------|
| 运行环境 | 服务端 | 客户端 |
| 使用场景 | Server Component / Server Action | Client Component |
| 中断渲染 | ✅ (不渲染后续内容) | ❌ |
| SEO | 301/302 重定向 | 客户端导航 |

---

### 10. 路径别名配置 (@/)

#### 10.1 配置 tsconfig.json

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],                      // @ 指向项目根目录
      "@/components/*": ["./app/components/*"],
      "@/lib/*": ["./lib/*"],
      "@/types/*": ["./types/*"],
      "@/styles/*": ["./app/styles/*"]
    }
  }
}
```

#### 10.2 使用示例

```tsx
// ❌ 不推荐:相对路径地狱
import { getTodos } from '../../../lib/todo-store';
import { TodoItem } from '../../components/TodoItem';
import type { Todo } from '../../../types/todo';

// ✅ 推荐:路径别名
import { getTodos } from '@/lib/todo-store';
import { TodoItem } from '@/components/TodoItem';
import type { Todo } from '@/types/todo';
```

**优势：**
- 📁 路径清晰,易于理解
- 🔧 重构方便,移动文件无需修改导入
- 🎯 IDE 自动补全支持
- 🚀 减少相对路径计算错误

---

### 11. TypeScript 最佳实践

#### 11.1 类型定义组织

**📁 types/todo.ts**:
```tsx
// ✅ 基础类型
export type Priority = 'high' | 'medium' | 'low';
export type Category = 'work' | 'personal' | 'study' | 'other';

// ✅ 实体类型
export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: Priority;
  category: Category;
  createdAt: Date;
  updatedAt: Date;
}

// ✅ 组件属性类型
export interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

// ✅ Server Action 返回类型
export interface ActionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  data?: unknown;
}
```

#### 11.2 类型工具函数

```tsx
// ✅ 从现有类型派生
export type CreateTodoInput = Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateTodoInput = Partial<CreateTodoInput>;

// ✅ 提取属性类型
export type TodoId = Todo['id'];
export type TodoTitle = Todo['title'];

// ✅ 条件类型
export type CompletedTodo = Todo & { completed: true };
export type PendingTodo = Todo & { completed: false };

// ✅ 联合类型
export type TodoStatus = 'pending' | 'completed' | 'deleted';
```

---

### 12. 环境变量管理

#### 12.1 环境文件优先级

```bash
.env.local          # 本地开发(不提交,优先级最高)
.env.development    # 开发环境
.env.production     # 生产环境
.env                # 默认配置(提交到 Git)
```

#### 12.2 环境变量规则

**`.env.local` 示例:**
```bash
# ⚠️ 仅服务端可访问(安全敏感信息)
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
API_SECRET_KEY="your-secret-key"

# ✅ 客户端和服务端都可访问(需要 NEXT_PUBLIC_ 前缀)
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_ENDPOINT="https://api.example.com"
```

#### 12.3 统一管理环境变量

**📁 lib/env.ts:**
```tsx
export const ENV = {
  APP: {
    NAME: process.env.NEXT_PUBLIC_APP_NAME || 'TODO App',
    URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },

  // 环境判断
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',

  // 数据库(仅服务端)
  DATABASE: {
    URL: process.env.DATABASE_URL || '',
  },
} as const;
```

**使用方式:**
```tsx
// ✅ Server Component
import { ENV } from '@/lib/env';

export default function Page() {
  const dbUrl = ENV.DATABASE.URL;  // ✅ 可访问
  return <div>{ENV.APP.URL}</div>;
}

// ✅ Client Component
'use client';
import { ENV } from '@/lib/env';

export function MyComponent() {
  const dbUrl = ENV.DATABASE.URL;  // ❌ undefined(安全!)
  return <div>{ENV.APP.URL}</div>; // ✅ 可访问
}
```

---

### 13. Suspense 和 Streaming

#### 13.1 loading.tsx 的局限

```tsx
// app/todos/loading.tsx
// ❌ 整个页面都会显示加载状态,即使只有部分内容在加载
export default function Loading() {
  return <div>加载中...</div>;
}
```

#### 13.2 Suspense 的优势

```tsx
// app/todos/page.tsx
import { Suspense } from 'react';

export default function TodosPage() {
  return (
    <div>
      <h1>待办事项</h1>

      {/* ✅ 统计数据慢也不影响列表显示 */}
      <Suspense fallback={<StatsSkeleton />}>
        <TodoStats />
      </Suspense>

      {/* ✅ 列表快速显示,不等待统计数据 */}
      <Suspense fallback={<TodoListSkeleton />}>
        <TodoList />
      </Suspense>
    </div>
  );
}

// 异步组件
async function TodoStats() {
  const stats = await getStats(); // 假设很慢(3秒)
  return <StatsCard stats={stats} />;
}

async function TodoList() {
  const todos = await getTodos(); // 很快(0.5秒)
  return <TodoListView todos={todos} />;
}
```

**渲染流程:**
```
1. 0s   - 发送 HTML: <h1> + 两个 Skeleton
2. 0.5s - 流式发送: TodoList 真实内容
3. 3s   - 流式发送: TodoStats 真实内容
```

#### 13.3 嵌套 Suspense

```tsx
<Suspense fallback={<PageSkeleton />}>
  <MainContent>
    <Suspense fallback={<SidebarSkeleton />}>
      <Sidebar />
    </Suspense>
    <Suspense fallback={<ContentSkeleton />}>
      <Content />
    </Suspense>
  </MainContent>
</Suspense>
```

---

### 14. generateStaticParams (静态生成)

#### 14.1 预生成动态路由

```tsx
// app/todos/[id]/page.tsx

// ✅ 1. 告诉 Next.js 需要预生成哪些动态路由
export async function generateStaticParams() {
  const todos = await getAllTodos();

  return todos.map((todo) => ({
    id: todo.id,  // 必须与文件夹名 [id] 对应
  }));
  // 构建时生成: /todos/1, /todos/2, /todos/3, ...
}

// ✅ 2. 页面组件
export default async function TodoDetailPage({ params }) {
  const { id } = await params;
  const todo = await getTodoById(id);
  return <div>{todo.title}</div>;
}

// ✅ 3. 元数据也会预生成
export async function generateMetadata({ params }) {
  const { id } = await params;
  const todo = await getTodoById(id);
  return { title: todo.title };
}
```

#### 14.2 多层动态路由

```tsx
// app/categories/[category]/todos/[id]/page.tsx

export async function generateStaticParams() {
  const categories = ['work', 'personal', 'study'];
  const allParams = [];

  for (const category of categories) {
    const todos = await getTodosByCategory(category);
    todos.forEach(todo => {
      allParams.push({
        category,
        id: todo.id,
      });
    });
  }

  return allParams;
  // 生成: /categories/work/todos/1, /categories/personal/todos/2, ...
}
```

#### 14.3 动态参数配置

```tsx
// 控制未预生成的路由行为
export const dynamicParams = true; // 默认,允许访问未预生成的路由
// export const dynamicParams = false; // 访问未预生成的路由返回 404
```

---

### 15. 表单验证 (Zod)

#### 15.1 安装 Zod

```bash
pnpm add zod
```

#### 15.2 定义验证 Schema

**📁 lib/validations/todo.ts:**
```tsx
import { z } from 'zod';

export const createTodoSchema = z.object({
  title: z
    .string()
    .min(1, '标题不能为空')
    .max(100, '标题不能超过100字符')
    .trim(),

  description: z
    .string()
    .max(500, '描述不能超过500字符')
    .optional()
    .or(z.literal('')),

  priority: z.enum(['high', 'medium', 'low']).default('medium'),
  category: z.enum(['work', 'personal', 'study', 'other']).default('other'),
});

// ✅ 类型推导
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
```

#### 15.3 在 Server Action 中验证

```tsx
'use server';

import { createTodoSchema } from '@/lib/validations/todo';
import { revalidatePath } from 'next/cache';

export async function addTodo(prevState, formData) {
  // 1. 解析表单数据
  const rawData = {
    title: formData.get('title'),
    description: formData.get('description'),
    priority: formData.get('priority'),
    category: formData.get('category'),
  };

  // 2. Zod 验证
  const result = createTodoSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      // errors: {
      //   title: ['标题不能为空'],
      //   description: ['描述太长']
      // }
    };
  }

  // 3. 类型安全的数据
  const validData = result.data; // CreateTodoInput 类型
  await createTodo(validData);

  revalidatePath('/todos');
  return { success: true };
}
```

#### 15.4 客户端显示错误

```tsx
'use client';

import { useActionState } from 'react';

export function TodoForm() {
  const [state, formAction, isPending] = useActionState(addTodo, {
    success: false,
    errors: {},
  });

  return (
    <form action={formAction}>
      <input name="title" />
      {state.errors?.title?.map((error, i) => (
        <p key={i} className="text-red-500 text-sm">{error}</p>
      ))}

      <button disabled={isPending}>提交</button>
    </form>
  );
}
```

---

### 16. Middleware (中间件)

#### 16.1 创建中间件

**📁 middleware.ts (项目根目录):**
```tsx
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // 1. 请求日志
  console.log(`${request.method} ${request.url}`);

  // 2. 添加自定义响应头
  const response = NextResponse.next();
  response.headers.set('X-App-Version', '1.0.0');

  // 3. 身份验证示例
  const token = request.cookies.get('auth-token');
  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return response;
}

// 配置哪些路由执行中间件
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/api/:path*',
    '/((?!_next|favicon.ico).*)',
  ],
};
```

#### 16.2 常见使用场景

```tsx
// ✅ 重定向
if (condition) {
  return NextResponse.redirect(new URL('/login', request.url));
}

// ✅ 重写(对用户透明)
if (request.nextUrl.pathname === '/old') {
  return NextResponse.rewrite(new URL('/new', request.url));
}

// ✅ 设置 Cookie
response.cookies.set('name', 'value', {
  httpOnly: true,
  secure: true,
  maxAge: 60 * 60 * 24 * 7, // 7天
});

// ✅ 读取请求信息
const userAgent = request.headers.get('user-agent');
const country = request.geo?.country; // Vercel 部署时可用
```

---

### 17. 常用工具库集成

本项目集成了以下开发必备的工具库，提升开发效率和代码质量。

#### 17.1 clsx + tailwind-merge (className 管理)

**安装:**
```bash
pnpm add clsx tailwind-merge
```

**📁 lib/utils.ts:**
```tsx
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn - className 合并工具函数
 *
 * 结合 clsx 和 tailwind-merge 的优势：
 * - clsx: 条件性地拼接 class 名称
 * - tailwind-merge: 智能合并冲突的 Tailwind 类名
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**使用示例:**
```tsx
import { cn } from '@/lib/utils';

// ✅ 基础用法
cn('px-4 py-2', 'bg-blue-500')
// → 'px-4 py-2 bg-blue-500'

// ✅ 条件类名
cn('px-4', isActive && 'bg-blue-500', !isActive && 'bg-gray-200')
// → 'px-4 bg-blue-500' (当 isActive 为 true)

// ✅ 自动解决冲突(tailwind-merge 的核心功能)
cn('px-4 py-2', 'px-6')
// → 'py-2 px-6' (后面的 px-6 覆盖前面的 px-4)

// ✅ 对象语法
cn({ 'bg-blue-500': isActive, 'bg-gray-200': !isActive })

// ✅ 数组语法
cn(['px-4', 'py-2'], isActive && 'bg-blue-500')

// ✅ 实际应用
<Link
  href="/todos"
  className={cn(
    'flex items-center gap-3 rounded-lg px-3 py-2 transition-colors',
    isActive
      ? 'bg-blue-100 text-blue-700 font-medium'
      : 'text-gray-700 hover:bg-gray-100'
  )}
>
  待办事项
</Link>
```

**为什么需要 tailwind-merge？**
```tsx
// ❌ 没有 tailwind-merge
clsx('px-4', 'px-6')
// → 'px-4 px-6' (两个类名都存在，px-4 不会生效)

// ✅ 使用 tailwind-merge
twMerge(clsx('px-4', 'px-6'))
// → 'px-6' (智能合并，保留后者)
```

---

#### 17.2 Zod (表单验证)

详见 [15. 表单验证 (Zod)](#15-表单验证-zod)

---

#### 17.3 Sonner (Toast 通知)

**安装:**
```bash
pnpm add sonner
```

**📁 app/components/ToastProvider.tsx:**
```tsx
'use client';

import { Toaster } from 'sonner';

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      expand={false}
      duration={3000}
      closeButton
    />
  );
}
```

**在根布局中引入:**
```tsx
// app/layout.tsx
import { ToastProvider } from './components/ToastProvider';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
```

**使用示例:**
```tsx
'use client';

import { toast } from 'sonner';

export function MyComponent() {
  const handleClick = () => {
    // ✅ 成功通知
    toast.success('待办事项已添加');

    // ✅ 错误通知
    toast.error('操作失败');

    // ✅ 信息通知
    toast.info('这是一条提示信息');

    // ✅ 警告通知
    toast.warning('请注意');

    // ✅ 自定义内容
    toast('自定义通知', {
      description: '这是描述文本',
      action: {
        label: '撤销',
        onClick: () => console.log('撤销操作'),
      },
    });

    // ✅ Promise 通知(自动处理 loading/success/error)
    toast.promise(
      fetch('/api/data'),
      {
        loading: '加载中...',
        success: '加载成功',
        error: '加载失败',
      }
    );
  };

  return <button onClick={handleClick}>显示通知</button>;
}
```

**在 Server Action 中配合使用:**
```tsx
// app/components/TodoForm.tsx
'use client';

import { useActionState } from 'react';
import { toast } from 'sonner';
import { addTodo } from '@/app/actions/todo';

export function TodoForm() {
  const [state, formAction, isPending] = useActionState(addTodo, {
    success: false,
    message: '',
  });

  // 监听状态变化,显示 Toast
  useEffect(() => {
    if (state.success) {
      toast.success(state.message || '操作成功');
    } else if (state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return <form action={formAction}>...</form>;
}
```

---

#### 17.4 Lucide React (图标库)

**安装:**
```bash
pnpm add lucide-react
```

**使用示例:**
```tsx
import {
  CheckSquare,
  LayoutDashboard,
  Plus,
  Trash2,
  Edit,
  X,
} from 'lucide-react';

export function MyComponent() {
  return (
    <div>
      {/* ✅ 基础用法 */}
      <CheckSquare className="h-5 w-5" />

      {/* ✅ 自定义颜色和大小 */}
      <Plus className="h-6 w-6 text-blue-500" />

      {/* ✅ 作为按钮图标 */}
      <button className="flex items-center gap-2">
        <Trash2 className="h-4 w-4" />
        删除
      </button>

      {/* ✅ 使用 strokeWidth 调整线条粗细 */}
      <Edit className="h-5 w-5" strokeWidth={1.5} />
    </div>
  );
}
```

**常用图标:**
```tsx
// 导航和布局
import { Home, Menu, X, ChevronRight, ChevronDown } from 'lucide-react';

// 操作按钮
import { Plus, Edit, Trash2, Save, Check, X } from 'lucide-react';

// 状态指示
import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';

// 待办事项相关
import { CheckSquare, Square, Clock, Calendar } from 'lucide-react';
```

---

#### 17.5 Date-fns (日期处理)

**安装:**
```bash
pnpm add date-fns
```

**使用示例:**
```tsx
import { format, formatDistanceToNow, addDays, isPast } from 'date-fns';
import { zhCN } from 'date-fns/locale';

// ✅ 格式化日期
format(new Date(), 'yyyy年MM月dd日');
// → '2024年1月27日'

format(new Date(), 'yyyy-MM-dd HH:mm:ss');
// → '2024-01-27 14:30:00'

// ✅ 相对时间(中文)
formatDistanceToNow(new Date(Date.now() - 1000 * 60 * 5), {
  addSuffix: true,
  locale: zhCN,
});
// → '5分钟前'

// ✅ 日期计算
const tomorrow = addDays(new Date(), 1);
const lastWeek = addDays(new Date(), -7);

// ✅ 日期比较
const deadline = new Date('2024-12-31');
if (isPast(deadline)) {
  console.log('已过期');
}
```

**在组件中使用:**
```tsx
import { formatRelativeTime } from '@/lib/utils';

export function TodoItem({ todo }) {
  return (
    <div>
      <p>{todo.title}</p>
      <span className="text-sm text-gray-500">
        {formatRelativeTime(todo.createdAt)}
      </span>
    </div>
  );
}
```

---

### 18. 项目技术栈总结

| 技术 | 版本 | 用途 | 必备程度 |
|------|------|------|----------|
| **核心框架** ||||
| Next.js | 15.1.0 | React 全栈框架 | ⭐⭐⭐⭐⭐ |
| React | 19.0.0 | UI 库 | ⭐⭐⭐⭐⭐ |
| TypeScript | 5.7.2 | 类型安全 | ⭐⭐⭐⭐⭐ |
| **样式** ||||
| Tailwind CSS | 3.4.17 | 样式框架 | ⭐⭐⭐⭐⭐ |
| clsx | 2.1.1 | className 拼接 | ⭐⭐⭐⭐ |
| tailwind-merge | 3.4.0 | Tailwind 类名合并 | ⭐⭐⭐⭐ |
| **表单和验证** ||||
| Zod | 4.2.1 | 表单验证 | ⭐⭐⭐⭐⭐ |
| **UI 组件** ||||
| Lucide React | 0.562.0 | 图标库 | ⭐⭐⭐⭐ |
| Sonner | 2.0.7 | Toast 通知 | ⭐⭐⭐⭐ |
| **工具库** ||||
| date-fns | 4.1.0 | 日期处理 | ⭐⭐⭐ |
| uuid | 11.0.3 | ID 生成 | ⭐⭐⭐ |
| **测试** ||||
| Vitest | 2.1.8 | 单元测试 | ⭐⭐⭐⭐ |

---

### 19. 开发工作流最佳实践

#### 19.1 文件组织规范

```
项目推荐结构:
├── app/                    # Next.js App Router
│   ├── (dashboard)/        # Route Group(带布局)
│   ├── actions/            # Server Actions
│   ├── components/         # React 组件
│   └── api/                # API Routes(可选)
├── lib/                    # 工具库
│   ├── utils.ts            # 通用工具函数
│   ├── env.ts              # 环境变量管理
│   ├── constants.ts        # 常量配置
│   └── validations/        # Zod Schema
├── types/                  # TypeScript 类型
├── public/                 # 静态资源
└── __tests__/              # 测试文件
```

#### 19.2 命名约定

```tsx
// ✅ 组件: PascalCase
export function TodoList() {}
export function TodoItem() {}

// ✅ 工具函数: camelCase
export function formatDate() {}
export function cn() {}

// ✅ 类型: PascalCase
export type Todo = {};
export interface TodoProps {}

// ✅ 常量: UPPER_SNAKE_CASE
export const MAX_TITLE_LENGTH = 100;
export const DEFAULT_PRIORITY = 'medium';

// ✅ 文件名
todo-list.tsx          # 组件
use-todos.ts           # 自定义 Hook
todo-store.ts          # 数据层
todo.ts                # 类型定义
```

#### 19.3 导入顺序规范

```tsx
// ✅ 推荐的导入顺序
// 1. React 和 Next.js
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// 2. 第三方库
import { z } from 'zod';
import { toast } from 'sonner';
import { CheckSquare } from 'lucide-react';

// 3. 项目内部(按层级)
import { cn } from '@/lib/utils';
import { ENV } from '@/lib/env';
import type { Todo } from '@/types/todo';
import { TodoItem } from '@/components/TodoItem';

// 4. 样式(如果有单独样式文件)
import './styles.css';
```

#### 19.4 组件设计原则

```tsx
// ✅ 单一职责原则
// ❌ Bad: 一个组件做太多事
function TodoPage() {
  // 获取数据 + 渲染列表 + 表单处理 + 筛选逻辑...
}

// ✅ Good: 职责分离
function TodosPage() {
  return (
    <div>
      <TodoForm />
      <TodoFilters />
      <TodoList />
    </div>
  );
}

// ✅ 组件拆分粒度
// 太大: TodoPage(500行)
// 太小: TodoTitleText, TodoDescriptionText
// 合适: TodoItem, TodoList, TodoForm, TodoFilters
```

#### 19.5 性能优化 Checklist

- [ ] **路由优化**
  - [ ] 使用 `generateStaticParams` 预生成动态路由
  - [ ] 合理使用 `loading.tsx` 和 `Suspense`
  - [ ] 利用 `Link` 组件的自动预加载

- [ ] **组件优化**
  - [ ] 区分 Server Component 和 Client Component
  - [ ] 最小化 'use client' 的使用范围
  - [ ] 使用 `React.memo` 优化重渲染(谨慎使用)

- [ ] **数据获取优化**
  - [ ] 并行获取数据而非串行
  - [ ] 使用 `revalidatePath` 精确刷新缓存
  - [ ] 考虑使用 `revalidateTag` 进行更细粒度控制

- [ ] **资源优化**
  - [ ] 使用 `next/image` 优化图片
  - [ ] 延迟加载非关键组件(`React.lazy`)
  - [ ] 减少客户端 JavaScript 体积

#### 19.6 调试技巧

```tsx
// ✅ 开发环境日志
if (ENV.isDevelopment) {
  console.log('数据:', data);
}

// ✅ 使用 React DevTools
// 安装浏览器扩展: React Developer Tools

// ✅ 查看组件类型
// Server Component: 绿色标签
// Client Component: 蓝色标签

// ✅ 网络请求调试
// Chrome DevTools → Network → 筛选 Fetch/XHR

// ✅ Server Action 调试
// 查看 Network → POST 请求 → Payload
```

#### 19.7 常见错误和解决方案

| 错误 | 原因 | 解决方案 |
|------|------|----------|
| `Hooks can only be called inside the body of a function component` | 在 Server Component 中使用了 Hooks | 添加 `'use client'` 指令 |
| `Cannot read properties of undefined` | 异步数据未处理 | 添加可选链 `?.` 或条件渲染 |
| `params is a Promise` | Next.js 15 新特性 | 使用 `await params` |
| `Hydration failed` | 服务端和客户端渲染不一致 | 检查动态内容、时间戳等 |
| `Module not found` | 路径错误 | 检查路径别名配置和大小写 |

---

### 20. 学习路径建议

#### 阶段一: 基础
1. ✅ 理解 App Router 文件约定
2. ✅ 掌握 Server/Client Component 区别
3. ✅ 学会使用 Link 和 useRouter
4. ✅ 了解 layout.tsx 和 page.tsx

#### 阶段二: 进阶
5. ✅ 掌握 Server Actions
6. ✅ 实践 useActionState 和表单处理
7. ✅ 学会 loading.tsx 和 error.tsx
8. ✅ 使用 TypeScript 和 Zod 验证

#### 阶段三: 高级
9. ✅ 乐观更新 (useOptimistic)
10. ✅ Suspense 和 Streaming
11. ✅ generateStaticParams 静态生成
12. ✅ Middleware 中间件

#### 阶段四: 实战
13. ✅ 部署到 Vercel
14. ✅ 性能优化和监控
15. ✅ SEO 优化
16. ✅ 集成数据库 (Drizzle ORM)
17. ✅ 认证授权 (Auth.js)

---

## 进阶实战 - 生产级应用

### 21. 数据库集成 (Drizzle ORM + PostgreSQL)

从 JSON 文件迁移到真实数据库，构建生产级应用的数据层。

#### 21.1 为什么选择 Drizzle ORM

**Drizzle vs Prisma:**

| 特性 | Drizzle ORM | Prisma |
|------|-------------|---------|
| **类型安全** | ✅ 完全类型安全 | ✅ 完全类型安全 |
| **性能** | ⚡ 极快（无代理层） | 较慢（有代理层） |
| **包体积** | 📦 ~7KB | ~50KB+ |
| **SQL 控制** | ✅ 完全控制 SQL | 抽象较高 |
| **学习曲线** | 陡峭（需了解 SQL） | 平缓 |
| **边缘运行时** | ✅ 完美支持 | 有限支持 |
| **生态成熟度** | 新兴 | 成熟 |

**推荐场景:**
- ✅ 需要极致性能和小包体积
- ✅ 部署到边缘运行时（Vercel Edge、Cloudflare Workers）
- ✅ 团队熟悉 SQL
- ✅ 需要编写复杂查询

#### 21.2 安装和配置

**安装依赖:**
```bash
# Drizzle ORM 核心
pnpm add drizzle-orm

# PostgreSQL 驱动（选择其一）
pnpm add postgres              # Vercel Postgres（推荐）
# pnpm add @neondatabase/serverless  # Neon
# pnpm add pg                    # node-postgres

# 开发工具
pnpm add -D drizzle-kit
```

**环境变量配置:**

📁 **.env.local:**
```bash
# PostgreSQL 连接字符串
DATABASE_URL="postgresql://user:password@localhost:5432/nextjs_todo"

# 或使用 Vercel Postgres
POSTGRES_URL="postgres://default:xxx@xxx.postgres.vercel-storage.com:5432/verceldb"
POSTGRES_PRISMA_URL="postgres://default:xxx@xxx.postgres.vercel-storage.com:5432/verceldb?pgbouncer=true&connect_timeout=15"
POSTGRES_URL_NON_POOLING="postgres://default:xxx@xxx.postgres.vercel-storage.com:5432/verceldb"
```

**Drizzle 配置文件:**

📁 **drizzle.config.ts:**
```typescript
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './db/schema.ts',      // Schema 定义文件
  out: './db/migrations',        // 迁移文件输出目录
  dialect: 'postgresql',         // 数据库类型
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  verbose: true,                 // 显示详细日志
  strict: true,                  // 严格模式
});
```

#### 21.3 定义 Schema

**创建数据库 Schema:**

📁 **db/schema.ts:**
```typescript
import { pgTable, serial, text, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// ✅ 枚举类型定义
export const priorityEnum = pgEnum('priority', ['low', 'medium', 'high']);
export const categoryEnum = pgEnum('category', ['work', 'personal', 'study', 'other']);

// ✅ users 表
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password'),              // 可选（OAuth 用户无密码）
  image: text('image'),
  emailVerified: timestamp('email_verified'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ✅ todos 表
export const todos = pgTable('todos', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  completed: boolean('completed').default(false).notNull(),
  priority: priorityEnum('priority').default('medium').notNull(),
  category: categoryEnum('category').default('other').notNull(),
  userId: serial('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),  // 外键关联
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// ✅ 定义关系（用于查询）
export const usersRelations = relations(users, ({ many }) => ({
  todos: many(todos),
}));

export const todosRelations = relations(todos, ({ one }) => ({
  user: one(users, {
    fields: [todos.userId],
    references: [users.id],
  }),
}));

// ✅ TypeScript 类型推导
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Todo = typeof todos.$inferSelect;
export type NewTodo = typeof todos.$inferInsert;
```

#### 21.4 数据库迁移

**生成迁移文件:**
```bash
# 基于 schema.ts 生成迁移 SQL
pnpm drizzle-kit generate
```

**应用迁移:**
```bash
# 执行迁移到数据库
pnpm drizzle-kit migrate
```

**查看数据库:**
```bash
# 启动 Drizzle Studio（数据库 GUI 工具）
pnpm drizzle-kit studio
# 访问 https://local.drizzle.studio
```

**package.json 添加脚本:**
```json
{
  "scripts": {
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio",
    "db:push": "drizzle-kit push"
  }
}
```

#### 21.5 创建数据库客户端

📁 **db/index.ts:**
```typescript
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

// ✅ 创建连接（自动使用连接池）
const client = postgres(process.env.DATABASE_URL!, {
  max: 10,                    // 最大连接数
  idle_timeout: 20,           // 空闲超时（秒）
  connect_timeout: 10,        // 连接超时（秒）
});

// ✅ 创建 Drizzle 实例
export const db = drizzle(client, { schema });

// ✅ 类型安全的查询构建器
export { schema };
```

---

### 22. 认证授权 (Auth.js v5 / NextAuth.js)

为 TODO 应用添加用户认证系统，实现多用户隔离和权限控制。

#### 22.1 Auth.js v5 简介

**Auth.js (NextAuth.js) v5 vs v4 主要变化:**

| 特性 | v5 (最新) | v4 (旧版) |
|------|----------|-----------|
| **App Router** | ✅ 原生支持 | 需要适配 |
| **配置方式** | `auth.ts` 导出配置 | `pages/api/auth/[...nextauth].ts` |
| **中间件** | ✅ 简化的中间件 API | 复杂 |
| **类型安全** | ✅ 更好的 TS 支持 | 较弱 |
| **Edge 运行时** | ✅ 完全支持 | 有限 |

#### 22.2 安装和配置

**安装依赖:**
```bash
# Auth.js v5 核心
pnpm add next-auth@beta

# OAuth 提供商（可选）
pnpm add @auth/drizzle-adapter  # 数据库适配器

# 密码加密
pnpm add bcryptjs
pnpm add -D @types/bcryptjs
```

**环境变量配置:**

📁 **.env.local:**
```bash
# Auth.js 密钥（用于加密 JWT）
AUTH_SECRET="your-secret-key-here"  # 生成: openssl rand -base64 32

# 应用 URL
AUTH_URL="http://localhost:3000"

# ✅ Google OAuth（可选）
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# ✅ GitHub OAuth（可选）
GITHUB_ID="your-github-id"
GITHUB_SECRET="your-github-secret"
```

#### 22.3 配置 Auth.js

📁 **auth.ts (项目根目录):**
```typescript
import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import GitHub from 'next-auth/providers/github';
import Credentials from 'next-auth/providers/credentials';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import { db } from '@/db';
import { users } from '@/db/schema';
import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: DrizzleAdapter(db),  // 使用 Drizzle 适配器

  // ✅ 配置认证提供商
  providers: [
    // Google OAuth
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    // GitHub OAuth
    GitHub({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),

    // 用户名密码登录
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // 查询用户
        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.email, credentials.email as string))
          .limit(1);

        if (!user || !user.password) {
          return null;
        }

        // 验证密码
        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isValid) {
          return null;
        }

        return {
          id: user.id.toString(),
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
  ],

  // ✅ Session 策略
  session: {
    strategy: 'jwt',  // JWT 或 'database'
    maxAge: 30 * 24 * 60 * 60, // 30 天
  },

  // ✅ 回调函数
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
      }
      return session;
    },
  },

  // ✅ 自定义页面路径
  pages: {
    signIn: '/login',
    error: '/login',
  },
});
```

#### 22.4 创建 API 路由处理器

📁 **app/api/auth/[...nextauth]/route.ts:**
```typescript
import { handlers } from '@/auth';

export const { GET, POST } = handlers;
```

#### 22.5 创建登录页面

📁 **app/(auth)/login/page.tsx:**
```typescript
import { auth, signIn } from '@/auth';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/app/components/LoginForm';

export default async function LoginPage() {
  // 已登录用户重定向
  const session = await auth();
  if (session?.user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow">
        <h1 className="text-3xl font-bold text-center">登录 TODO App</h1>

        {/* OAuth 登录按钮 */}
        <div className="space-y-3">
          <form
            action={async () => {
              'use server';
              await signIn('google', { redirectTo: '/dashboard' });
            }}
          >
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white hover:bg-gray-50"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                {/* Google Icon */}
              </svg>
              使用 Google 登录
            </button>
          </form>

          <form
            action={async () => {
              'use server';
              await signIn('github', { redirectTo: '/dashboard' });
            }}
          >
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-3 px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white hover:bg-gray-50"
            >
              GitHub 登录
            </button>
          </form>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">或</span>
          </div>
        </div>

        {/* 用户名密码登录表单 */}
        <LoginForm />
      </div>
    </div>
  );
}
```

📁 **app/components/LoginForm.tsx:**
```typescript
'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/actions/auth';

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, {
    success: false,
    message: '',
  });

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          邮箱
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          密码
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      {state.message && (
        <p className={state.success ? 'text-green-600' : 'text-red-600'}>
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? '登录中...' : '登录'}
      </button>
    </form>
  );
}
```

#### 22.6 认证 Server Action

📁 **app/actions/auth.ts:**
```typescript
'use server';

import { signIn, signOut } from '@/auth';
import { AuthError } from 'next-auth';
import type { ActionResult } from '@/types/todo';

export async function loginAction(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  try {
    await signIn('credentials', {
      email,
      password,
      redirect: true,
      redirectTo: '/dashboard',
    });

    return { success: true, message: '登录成功' };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, message: '邮箱或密码错误' };
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: '/login' });
}
```

---

#### 22.7 保护路由和页面

**使用中间件保护路由:**

📁 **middleware.ts (项目根目录):**
```typescript
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const { pathname } = req.nextUrl;

  // ✅ 公开路径（无需登录）
  const publicPaths = ['/login', '/register', '/api/auth'];
  const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

  if (isPublicPath) {
    return NextResponse.next();
  }

  // ✅ 未登录用户重定向到登录页
  if (!req.auth) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

// 配置匹配路径
export const config = {
  matcher: ['/((?!_next|favicon.ico|public).*)'],
};
```

**在 Server Component 中获取用户:**

📁 **app/(dashboard)/dashboard/page.tsx:**
```typescript
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const session = await auth();

  // 防御性检查（中间件已保护，但仍建议添加）
  if (!session?.user) {
    redirect('/login');
  }

  return (
    <div>
      <h1>欢迎, {session.user.name}!</h1>
      <p>{session.user.email}</p>
    </div>
  );
}
```

**在 Server Action 中获取用户:**

📁 **app/actions/todo.ts:**
```typescript
'use server';

import { auth } from '@/auth';
import { db } from '@/db';
import { todos } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import type { ActionResult } from '@/types/todo';

export async function addTodo(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  // ✅ 获取当前用户
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: '未登录' };
  }

  const title = formData.get('title')?.toString().trim();
  if (!title) {
    return {
      success: false,
      message: '标题不能为空',
      errors: { title: ['请输入标题'] },
    };
  }

  try {
    // ✅ 创建待办事项（关联用户）
    await db.insert(todos).values({
      title,
      userId: parseInt(session.user.id),
      completed: false,
      priority: 'medium',
      category: 'other',
    });

    revalidatePath('/todos');
    return { success: true, message: '添加成功' };
  } catch (error) {
    return { success: false, message: '添加失败' };
  }
}
```

#### 22.8 在 Client Component 中使用 Session

**创建 Session Provider:**

📁 **app/components/SessionProvider.tsx:**
```typescript
'use client';

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react';

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>;
}
```

**在根布局中引入:**

📁 **app/layout.tsx:**
```typescript
import { SessionProvider } from './components/SessionProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
```

**在 Client Component 中使用:**

📁 **app/components/UserMenu.tsx:**
```typescript
'use client';

import { useSession, signOut } from 'next-auth/react';

export function UserMenu() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <div>加载中...</div>;
  }

  if (!session?.user) {
    return null;
  }

  return (
    <div className="flex items-center gap-3">
      <img
        src={session.user.image || '/default-avatar.png'}
        alt={session.user.name || ''}
        className="h-8 w-8 rounded-full"
      />
      <span>{session.user.name}</span>
      <button
        onClick={() => signOut({ callbackUrl: '/login' })}
        className="text-sm text-red-600 hover:underline"
      >
        退出
      </button>
    </div>
  );
}
```

---

#### 22.9 完整的 CRUD 示例（含认证）

**获取当前用户的待办事项:**

📁 **app/(dashboard)/todos/page.tsx:**
```typescript
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { db } from '@/db';
import { todos } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';
import { TodoList } from '@/app/components/TodoList';

export default async function TodosPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect('/login');
  }

  // ✅ 仅查询当前用户的待办事项
  const userTodos = await db
    .select()
    .from(todos)
    .where(eq(todos.userId, parseInt(session.user.id)))
    .orderBy(desc(todos.createdAt));

  return (
    <div>
      <h1>我的待办事项 ({userTodos.length})</h1>
      <TodoList initialTodos={userTodos} />
    </div>
  );
}
```

**更新待办（带权限检查）:**

📁 **app/actions/todo.ts:**
```typescript
'use server';

import { auth } from '@/auth';
import { db } from '@/db';
import { todos } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function toggleTodo(id: number): Promise<ActionResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { success: false, message: '未登录' };
  }

  try {
    // ✅ 查询待办（验证所有权）
    const [todo] = await db
      .select()
      .from(todos)
      .where(
        and(
          eq(todos.id, id),
          eq(todos.userId, parseInt(session.user.id))
        )
      )
      .limit(1);

    if (!todo) {
      return { success: false, message: '待办事项不存在或无权限' };
    }

    // ✅ 更新状态
    await db
      .update(todos)
      .set({ completed: !todo.completed })
      .where(eq(todos.id, id));

    revalidatePath('/todos');
    return { success: true, message: '更新成功' };
  } catch (error) {
    return { success: false, message: '更新失败' };
  }
}
```

#### 22.10 注册新用户

📁 **app/actions/auth.ts:**
```typescript
'use server';

import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';
import { signIn } from '@/auth';
import type { ActionResult } from '@/types/todo';

export async function registerAction(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // ✅ 验证
  if (!name || !email || !password) {
    return { success: false, message: '请填写所有字段' };
  }

  if (password.length < 6) {
    return { success: false, message: '密码至少 6 位' };
  }

  try {
    // ✅ 检查邮箱是否已存在
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser) {
      return { success: false, message: '邮箱已被注册' };
    }

    // ✅ 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ 创建用户
    await db.insert(users).values({
      name,
      email,
      password: hashedPassword,
    });

    // ✅ 自动登录
    await signIn('credentials', {
      email,
      password,
      redirect: true,
      redirectTo: '/dashboard',
    });

    return { success: true, message: '注册成功' };
  } catch (error) {
    console.error('注册失败:', error);
    return { success: false, message: '注册失败，请稍后重试' };
  }
}
```

#### 22.11 快速上手清单

**✅ 完整步骤:**

1. **安装依赖:**
```bash
pnpm add next-auth@beta @auth/drizzle-adapter bcryptjs
pnpm add -D @types/bcryptjs
```

2. **配置环境变量** (.env.local)
3. **创建 auth.ts** (项目根目录)
4. **创建 API 路由** (`/api/auth/[...nextauth]/route.ts`)
5. **创建登录/注册页面**
6. **配置中间件保护路由**
7. **在页面和 Server Actions 中使用 `auth()`**

**✅ 常见应用场景:**

| 场景 | 实现方式 | 示例 |
|------|---------|------|
| 保护整个应用 | middleware.ts | 所有路由需登录 |
| 获取当前用户 | Server Component | `const session = await auth()` |
| 验证权限 | Server Action | 检查 userId 是否匹配 |
| 客户端显示用户 | useSession | 显示头像、用户名 |
| OAuth 登录 | signIn('google') | 一键登录 |

---

## 总结

**核心收获:**
- 🎯 掌握 App Router 的文件系统路由
- ⚡ 理解 Server Components 的性能优势
- 🔄 学会使用 Server Actions 简化数据变更
- 🎨 实践 React 19 的新 Hooks (useActionState、useOptimistic)
- 🛠️ 集成常用工具库提升开发效率
- 📝 使用 TypeScript 和 Zod 确保类型安全
- 💾 **Drizzle ORM + PostgreSQL 数据库集成**
- 🔐 **Auth.js v5 完整认证授权系统**

**技术栈完整清单:**
- **前端**: Next.js 15 + React 19 + TypeScript + Tailwind CSS
- **数据库**: PostgreSQL + Drizzle ORM
- **认证**: Auth.js v5 (支持 OAuth + Credentials)
- **表单验证**: Zod
- **UI 组件**: Lucide React + Sonner
- **部署**: Vercel (推荐)

**下一步学习建议:**
1. ✅ 已掌握：数据库集成 (Drizzle + PostgreSQL)
2. ✅ 已掌握：认证授权 (Auth.js v5)
3. 🚀 探索实时功能 (WebSocket / Server-Sent Events)
4. 📊 深入性能优化和监控 (Vercel Analytics)
5. 🎨 集成 UI 组件库 (shadcn/ui)
6. 📱 实现 PWA（渐进式 Web 应用）

Happy Coding! 🚀

---

## 参考资源

### 核心框架文档
- [Next.js 官方文档](https://nextjs.org/docs) - App Router、Server Actions、RSC
- [React 19 文档](https://react.dev) - useActionState、useOptimistic
- [TypeScript 文档](https://www.typescriptlang.org/docs) - 类型系统

### 样式和 UI
- [Tailwind CSS 文档](https://tailwindcss.com/docs) - 实用优先的 CSS 框架
- [Lucide Icons](https://lucide.dev) - 图标库
- [Sonner](https://sonner.emilkowal.ski) - Toast 通知组件

### 数据库和 ORM
- [Drizzle ORM 文档](https://orm.drizzle.team/docs/overview) - TypeScript ORM
- [PostgreSQL 文档](https://www.postgresql.org/docs/) - 关系型数据库
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) - 托管 PostgreSQL

### 认证授权
- [Auth.js 文档](https://authjs.dev) - Next.js 认证解决方案
- [Auth.js v5 迁移指南](https://authjs.dev/getting-started/migrating-to-v5) - v4 → v5 升级
- [Drizzle Adapter](https://authjs.dev/getting-started/adapters/drizzle) - Auth.js + Drizzle 集成

### 表单和验证
- [Zod 文档](https://zod.dev) - TypeScript 优先的验证库
- [React Hook Form](https://react-hook-form.com) - 表单状态管理（可选）

### 部署和托管
- [Vercel 文档](https://vercel.com/docs) - Next.js 首选部署平台
- [Vercel Edge Runtime](https://vercel.com/docs/functions/edge-functions) - 边缘函数

### 学习资源
- [Next.js Learn](https://nextjs.org/learn) - 官方交互式教程
- [React Conf](https://conf.react.dev) - React 官方大会
- [Vercel Templates](https://vercel.com/templates) - 开箱即用的项目模板

---

# my-next-learn
