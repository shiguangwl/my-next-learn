# Next.js 15 学习指南 - TODO 应用实战

> 通过一个完整的待办事项应用，快速掌握 Next.js 15 + React 19 的核心概念和最佳实践

## 📚 目录

- [项目概述](#项目概述)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [核心知识点](#核心知识点)
  - [1. App Router 路由系统](#1-app-router-路由系统)
  - [2. Server Components vs Client Components](#2-server-components-vs-client-components)
  - [3. Server Actions](#3-server-actions)
  - [4. React 19 新特性](#4-react-19-新特性)
  - [5. 数据获取与缓存](#5-数据获取与缓存)
  - [6. 加载与错误处理](#6-加载与错误处理)
  - [7. 布局系统](#7-布局系统)
  - [8. 元数据 API](#8-元数据-api)
- [项目结构](#项目结构)
- [代码示例详解](#代码示例详解)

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

Happy Coding! 🚀
# my-next-learn
