# Design Document: Next.js TODO App

## Overview

本设计文档描述一个基于 Next.js 15 的 TODO 应用架构，旨在展示现代 React/Next.js 开发模式。应用采用 App Router 架构，充分利用 React Server Components (RSC) 进行服务端数据获取和渲染，使用 Server Actions 处理数据变更，并通过 React 19 的新 Hooks（useOptimistic、useActionState、useFormStatus）实现流畅的用户交互体验。

本次扩展重点展示 Next.js App Router 的高级路由特性：嵌套路由、动态路由、Route Groups、并行路由、加载状态和流式渲染。

### 核心技术栈

- **Next.js 15**: App Router、Server Actions、RSC、Dynamic Routes、Route Groups
- **React 19**: useOptimistic、useActionState、useFormStatus
- **TypeScript**: 类型安全
- **Tailwind CSS**: 样式方案
- **JSON 文件**: 数据持久化

### 学习目标

通过本项目，开发者将学习：
1. Server Components vs Client Components 的区别与协作
2. Server Actions 的定义与调用方式
3. 乐观更新（Optimistic Updates）的实现模式
4. 表单状态管理与错误处理
5. Next.js App Router 的目录结构最佳实践
6. **嵌套路由与共享布局（Nested Routes & Layouts）**
7. **动态路由参数（Dynamic Routes [id], [category]）**
8. **Route Groups 组织页面结构**
9. **客户端导航（Link, useRouter, usePathname）**
10. **加载状态与流式渲染（loading.tsx, Suspense）**

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              Browser (Client)                                │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │   Sidebar    │  │  Breadcrumb  │  │   TodoList   │  │  Dashboard   │    │
│  │ (Client)     │  │  (Client)    │  │  (Client)    │  │  Stats       │    │
│  │ usePathname  │  │              │  │ useOptimistic│  │  (Server)    │    │
│  └──────┬───────┘  └──────────────┘  └──────┬───────┘  └──────────────┘    │
│         │                                    │                              │
│  ┌──────┴────────────────────────────────────┴──────────────────────────┐  │
│  │                        Navigation Layer                               │  │
│  │              Link / useRouter / usePathname                          │  │
│  └──────────────────────────────────────────────────────────────────────┘  │
│                                    │                                        │
│                        Server Actions (RPC)                                 │
└────────────────────────────────────┼────────────────────────────────────────┘
                                     │
┌────────────────────────────────────┼────────────────────────────────────────┐
│                          Server (Next.js)                                    │
├────────────────────────────────────┼────────────────────────────────────────┤
│  ┌─────────────────────────────────┴───────────────────────────────────┐   │
│  │                         Route Structure                              │   │
│  │  app/                                                                │   │
│  │  ├── layout.tsx (Root Layout)                                       │   │
│  │  ├── page.tsx (Landing → redirect to /dashboard)                    │   │
│  │  ├── (dashboard)/                    ← Route Group                  │   │
│  │  │   ├── layout.tsx (Sidebar Layout) ← 共享侧边栏                    │   │
│  │  │   ├── dashboard/page.tsx          ← 统计仪表盘                    │   │
│  │  │   ├── todos/                                                      │   │
│  │  │   │   ├── page.tsx                ← 待办列表                      │   │
│  │  │   │   ├── loading.tsx             ← 加载骨架屏                    │   │
│  │  │   │   └── [id]/                   ← 动态路由                      │   │
│  │  │   │       ├── page.tsx            ← 详情/编辑页                   │   │
│  │  │   │       ├── loading.tsx                                         │   │
│  │  │   │       └── not-found.tsx                                       │   │
│  │  │   └── categories/                                                 │   │
│  │  │       └── [category]/page.tsx     ← 分类筛选                      │   │
│  │  └── error.tsx (Global Error)                                        │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                    │                                        │
│  ┌─────────────────────────────────▼───────────────────────────────────┐   │
│  │                      app/actions/todo.ts                             │   │
│  │                         Server Actions                               │   │
│  │  - addTodo()  - toggleTodo()  - deleteTodo()  - updateTodo()        │   │
│  └─────────────────────────────────┬───────────────────────────────────┘   │
│                                    │                                        │
│  ┌─────────────────────────────────▼───────────────────────────────────┐   │
│  │                      lib/todo-store.ts                               │   │
│  │                         Data Layer                                   │   │
│  │  - getTodos()  - getTodoById()  - getStats()  - CRUD operations     │   │
│  └─────────────────────────────────┬───────────────────────────────────┘   │
└────────────────────────────────────┼────────────────────────────────────────┘
                                     │
                                     ▼
                      ┌────────────────────────┐
                      │   data/todos.json      │
                      │   (File Storage)       │
                      └────────────────────────┘
```

### 路由结构说明

| 路由路径 | 文件位置 | 功能说明 |
|---------|---------|---------|
| `/` | `app/page.tsx` | 首页，重定向到 `/dashboard` |
| `/dashboard` | `app/(dashboard)/dashboard/page.tsx` | 统计仪表盘 |
| `/todos` | `app/(dashboard)/todos/page.tsx` | 待办事项列表 |
| `/todos/[id]` | `app/(dashboard)/todos/[id]/page.tsx` | 待办详情/编辑 |
| `/categories/[category]` | `app/(dashboard)/categories/[category]/page.tsx` | 分类筛选 |

### 数据流说明

1. **初始加载**: `page.tsx` (RSC) 在服务端调用 `getTodos()` 获取数据，渲染 HTML 发送到客户端
2. **添加 Todo**: `TodoForm` 调用 `addTodo` Server Action → 数据写入 JSON → `revalidatePath` 刷新页面
3. **切换/删除**: `TodoList` 使用 `useOptimistic` 立即更新 UI → 调用 Server Action → 成功则保持，失败则回滚
4. **页面导航**: 使用 `Link` 组件实现客户端导航，`usePathname` 高亮当前路由
5. **详情编辑**: 动态路由 `[id]` 获取参数 → `getTodoById` 获取数据 → 表单编辑 → `updateTodo` 保存

## Components and Interfaces

### 目录结构

```
nextjs-todo-app/
├── app/
│   ├── layout.tsx                    # 根布局 (RSC) - 全局样式
│   ├── page.tsx                      # 首页 - 重定向到 dashboard
│   ├── error.tsx                     # 全局错误边界
│   ├── (dashboard)/                  # Route Group - 不影响 URL
│   │   ├── layout.tsx                # Dashboard 布局 - 侧边栏
│   │   ├── dashboard/
│   │   │   └── page.tsx              # 统计仪表盘 (RSC)
│   │   ├── todos/
│   │   │   ├── page.tsx              # 待办列表 (RSC)
│   │   │   ├── loading.tsx           # 列表加载骨架屏
│   │   │   └── [id]/
│   │   │       ├── page.tsx          # 详情/编辑页 (RSC)
│   │   │       ├── loading.tsx       # 详情加载骨架屏
│   │   │       └── not-found.tsx     # 404 页面
│   │   └── categories/
│   │       └── [category]/
│   │           └── page.tsx          # 分类筛选页 (RSC)
│   ├── actions/
│   │   └── todo.ts                   # Server Actions
│   └── components/
│       ├── TodoForm.tsx              # 添加/编辑表单 (Client)
│       ├── TodoList.tsx              # 列表容器 (Client) - 乐观更新
│       ├── TodoItem.tsx              # 单项展示 (Client)
│       ├── SubmitButton.tsx          # 提交按钮 (Client)
│       ├── Sidebar.tsx               # 侧边栏导航 (Client)
│       ├── Breadcrumb.tsx            # 面包屑导航 (Client)
│       ├── StatsCard.tsx             # 统计卡片 (Server)
│       ├── PriorityBadge.tsx         # 优先级标识 (Server)
│       ├── CategoryFilter.tsx        # 分类筛选 (Client)
│       └── skeletons/
│           ├── TodoListSkeleton.tsx  # 列表骨架屏
│           └── TodoDetailSkeleton.tsx # 详情骨架屏
├── lib/
│   ├── todo-store.ts                 # 数据访问层
│   └── constants.ts                  # 常量定义（分类、优先级）
├── types/
│   └── todo.ts                       # TypeScript 类型定义
├── data/
│   └── todos.json                    # 数据存储文件
└── tailwind.config.ts                # Tailwind 配置
```

### 组件职责

#### (dashboard)/layout.tsx (Server Component)
```typescript
// Dashboard 区域共享布局 - 包含侧边栏
// 所有 /dashboard, /todos, /categories 页面共享此布局
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 p-6">
        <Breadcrumb />
        {children}
      </main>
    </div>
  );
}
```

#### Sidebar.tsx (Client Component)
```typescript
'use client';
// 侧边栏导航 - 使用 usePathname 高亮当前路由
// 显示分类列表及各分类待办数量
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export function Sidebar() {
  const pathname = usePathname();
  // 根据 pathname 判断当前活动路由
}
```

#### Breadcrumb.tsx (Client Component)
```typescript
'use client';
// 面包屑导航 - 显示当前页面层级
// 使用 usePathname 解析路径生成面包屑
import { usePathname } from 'next/navigation';
```

#### todos/[id]/page.tsx (Server Component)
```typescript
// 动态路由页面 - 获取 id 参数
// 使用 generateMetadata 动态生成页面标题
export default async function TodoDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  const todo = await getTodoById(id);
  
  if (!todo) {
    notFound(); // 触发 not-found.tsx
  }
  
  return <TodoEditForm todo={todo} />;
}
```

#### loading.tsx (Server Component)
```typescript
// 加载状态 - 自动包裹在 Suspense 中
// 显示与实际内容布局一致的骨架屏
export default function Loading() {
  return <TodoListSkeleton />;
}
```

### Server Actions 接口

```typescript
// app/actions/todo.ts
'use server';

// 添加待办事项（支持扩展属性）
export async function addTodo(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult>;

// 更新待办事项（详情页编辑）
export async function updateTodo(
  id: string,
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult>;

// 切换完成状态
export async function toggleTodo(id: string): Promise<ActionResult>;

// 删除待办事项
export async function deleteTodo(id: string): Promise<ActionResult>;
```

## Data Models

### Todo 类型定义（扩展版）

```typescript
// types/todo.ts

/**
 * 优先级枚举
 */
export type Priority = 'high' | 'medium' | 'low';

/**
 * 分类枚举
 */
export type Category = 'work' | 'personal' | 'study' | 'other';

/**
 * 分类配置
 */
export const CATEGORIES: Record<Category, { label: string; color: string }> = {
  work: { label: '工作', color: 'blue' },
  personal: { label: '个人', color: 'green' },
  study: { label: '学习', color: 'purple' },
  other: { label: '其他', color: 'gray' },
};

/**
 * 优先级配置
 */
export const PRIORITIES: Record<Priority, { label: string; color: string }> = {
  high: { label: '高', color: 'red' },
  medium: { label: '中', color: 'yellow' },
  low: { label: '低', color: 'green' },
};

/**
 * 待办事项实体（扩展版）
 */
export interface Todo {
  id: string;              // 唯一标识 (UUID)
  title: string;           // 待办标题
  description?: string;    // 详细描述（可选）
  completed: boolean;      // 完成状态
  priority: Priority;      // 优先级
  category: Category;      // 分类
  createdAt: string;       // 创建时间 (ISO 8601)
  updatedAt?: string;      // 更新时间 (ISO 8601)
}

/**
 * 统计数据
 */
export interface TodoStats {
  total: number;           // 总任务数
  completed: number;       // 已完成数
  pending: number;         // 待完成数
  byCategory: Record<Category, number>;   // 按分类统计
  byPriority: Record<Priority, number>;   // 按优先级统计
}

/**
 * Server Action 返回结果
 */
export interface ActionResult {
  success: boolean;
  message: string;
  errors?: {
    title?: string[];
    description?: string[];
    priority?: string[];
    category?: string[];
  };
  data?: {
    id?: string;           // 新建/更新后的 ID
    redirectTo?: string;   // 操作后重定向路径
  };
}

/**
 * 乐观更新操作类型
 */
export type OptimisticAction =
  | { type: 'add'; todo: Todo }
  | { type: 'toggle'; id: string }
  | { type: 'delete'; id: string }
  | { type: 'update'; todo: Todo };
```

### 数据存储格式（扩展版）

```json
// data/todos.json
{
  "todos": [
    {
      "id": "uuid-1",
      "title": "学习 Next.js 动态路由",
      "description": "掌握 [id] 和 [category] 动态路由参数的使用",
      "completed": false,
      "priority": "high",
      "category": "study",
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-02T15:30:00.000Z"
    }
  ]
}
```

### 数据访问层接口（扩展版）

```typescript
// lib/todo-store.ts

/**
 * 获取所有待办事项（按创建时间倒序）
 */
export async function getTodos(): Promise<Todo[]>;

/**
 * 根据 ID 获取单个待办事项
 */
export async function getTodoById(id: string): Promise<Todo | null>;

/**
 * 根据分类获取待办事项
 */
export async function getTodosByCategory(category: Category): Promise<Todo[]>;

/**
 * 获取统计数据
 */
export async function getStats(): Promise<TodoStats>;

/**
 * 添加新待办事项（支持扩展属性）
 */
export async function createTodo(data: {
  title: string;
  description?: string;
  priority?: Priority;
  category?: Category;
}): Promise<Todo>;

/**
 * 更新待办事项
 */
export async function updateTodo(id: string, data: Partial<Todo>): Promise<Todo | null>;

/**
 * 切换待办事项完成状态
 */
export async function updateTodoStatus(id: string): Promise<Todo | null>;

/**
 * 删除待办事项
 */
export async function removeTodo(id: string): Promise<boolean>;
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

基于需求分析，以下是本应用需要验证的正确性属性：

### 原有属性（保留）

#### Property 1: Todo 渲染完整性

*For any* Todo 对象，当渲染为 TodoItem 组件时，输出应包含该 Todo 的 title、completed 状态指示、priority 标识和 createdAt 时间信息。

**Validates: Requirements 1.4, 14.4**

#### Property 2: 数据持久化 Round-Trip

*For any* 有效的 Todo 数据（title、description、priority、category），通过 createTodo 创建后，调用 getTodos 应能获取到包含该 Todo 的列表，且所有字段与创建时一致。

**Validates: Requirements 2.1, 5.2, 5.3, 14.1, 14.2, 14.3**

#### Property 3: 空白标题验证

*For any* 仅由空白字符组成的字符串（包括空字符串、空格、制表符等），调用 addTodo Server Action 应返回失败结果，且不会创建新的 Todo。

**Validates: Requirements 2.2**

#### Property 4: 列表排序正确性

*For any* 包含多个 Todo 的列表，getTodos 返回的结果应按 createdAt 降序排列，即第一个元素的 createdAt 应大于或等于后续所有元素的 createdAt。

**Validates: Requirements 1.5**

#### Property 5: 状态切换幂等性

*For any* 存在的 Todo，连续调用两次 toggleTodo 应使其 completed 状态恢复到初始值（toggle → toggle = 原状态）。

**Validates: Requirements 3.1**

#### Property 6: 删除操作有效性

*For any* 存在的 Todo，调用 deleteTodo 后，再次调用 getTodos 应不包含该 Todo。

**Validates: Requirements 4.1**

#### Property 7: Action 返回结构一致性

*For any* Server Action 调用（addTodo、toggleTodo、deleteTodo、updateTodo），返回值应符合 ActionResult 接口结构，包含 success 布尔值和 message 字符串。

**Validates: Requirements 2.5**

### 新增属性（路由与导航）

#### Property 8: 动态路由参数获取正确性

*For any* 存在的 Todo ID，访问 `/todos/[id]` 路由时，页面应能正确获取该 ID 对应的 Todo 数据并渲染。

**Validates: Requirements 10.2, 10.3**

#### Property 9: 分类筛选正确性

*For any* 有效的分类值（work、personal、study、other），访问 `/categories/[category]` 路由时，返回的 Todo 列表应仅包含该分类的待办事项。

**Validates: Requirements 11.2, 11.5**

#### Property 10: 统计数据一致性

*For any* Todo 列表状态，getStats 返回的统计数据应满足：total = completed + pending，且 byCategory 各分类数量之和等于 total。

**Validates: Requirements 15.2, 15.3, 15.4**

#### Property 11: 更新操作数据完整性

*For any* 存在的 Todo，调用 updateTodo 更新部分字段后，未更新的字段应保持原值不变。

**Validates: Requirements 10.4, 10.5**

## Error Handling

### 数据层错误处理

```typescript
// lib/todo-store.ts

// 文件不存在时自动创建
async function ensureDataFile(): Promise<void> {
  try {
    await fs.access(DATA_FILE_PATH);
  } catch {
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify({ todos: [] }, null, 2));
  }
}

// 读取错误处理（含数据损坏恢复）
async function getTodos(): Promise<Todo[]> {
  try {
    await ensureDataFile();
    const data = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    const parsed = JSON.parse(data);
    return parsed.todos ?? [];
  } catch (error) {
    // 数据损坏时备份并重置
    if (error instanceof SyntaxError) {
      await backupAndReset();
    }
    console.error('Failed to read todos:', error);
    return [];
  }
}
```

### 路由错误处理

```typescript
// app/(dashboard)/todos/[id]/not-found.tsx
// 当 getTodoById 返回 null 时显示
export default function NotFound() {
  return (
    <div className="text-center py-12">
      <h2>待办事项不存在</h2>
      <p>该待办事项可能已被删除</p>
      <Link href="/todos">返回列表</Link>
    </div>
  );
}

// app/(dashboard)/todos/[id]/page.tsx
export default async function TodoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const todo = await getTodoById(id);
  
  if (!todo) {
    notFound(); // 触发 not-found.tsx
  }
  
  return <TodoEditForm todo={todo} />;
}
```

### 全局错误边界

```typescript
// app/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2>出错了！</h2>
      <p>{error.message}</p>
      <button onClick={reset}>重试</button>
    </div>
  );
}
```

### Server Action 错误处理

```typescript
// app/actions/todo.ts

export async function updateTodo(
  id: string,
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  const title = formData.get('title')?.toString().trim();
  const description = formData.get('description')?.toString().trim();
  const priority = formData.get('priority') as Priority;
  const category = formData.get('category') as Category;
  
  // 验证
  if (!title) {
    return {
      success: false,
      message: '标题不能为空',
      errors: { title: ['请输入待办事项标题'] }
    };
  }
  
  try {
    const updated = await updateTodoInStore(id, { title, description, priority, category });
    if (!updated) {
      return { success: false, message: '待办事项不存在' };
    }
    
    revalidatePath('/todos');
    revalidatePath(`/todos/${id}`);
    return { 
      success: true, 
      message: '更新成功',
      data: { redirectTo: '/todos' }
    };
  } catch (error) {
    return { success: false, message: '更新失败，请稍后重试' };
  }
}
```

## Testing Strategy

### 测试框架选择

- **单元测试**: Vitest（与 Next.js 良好集成）
- **属性测试**: fast-check（JavaScript/TypeScript 的 PBT 库）
- **组件测试**: React Testing Library
- **E2E 测试**: Playwright（可选，用于路由导航测试）

### 测试目录结构

```
__tests__/
├── lib/
│   └── todo-store.test.ts        # 数据层单元测试 + 属性测试
├── actions/
│   └── todo.test.ts              # Server Actions 测试
├── components/
│   ├── TodoItem.test.tsx         # 组件渲染测试
│   ├── Sidebar.test.tsx          # 侧边栏导航测试
│   └── Breadcrumb.test.tsx       # 面包屑测试
└── routes/
    └── dynamic-routes.test.ts    # 动态路由参数测试
```

### 属性测试配置

每个属性测试应运行至少 100 次迭代：

```typescript
import * as fc from 'fast-check';

// Property 9: 分类筛选正确性
// Feature: nextjs-todo-app, Property 9: 分类筛选正确性
test('getTodosByCategory should only return todos of that category', async () => {
  await fc.assert(
    fc.asyncProperty(
      fc.constantFrom('work', 'personal', 'study', 'other'),
      async (category) => {
        const todos = await getTodosByCategory(category);
        return todos.every(todo => todo.category === category);
      }
    ),
    { numRuns: 100 }
  );
});

// Property 10: 统计数据一致性
// Feature: nextjs-todo-app, Property 10: 统计数据一致性
test('stats should be consistent with todo list', async () => {
  const todos = await getTodos();
  const stats = await getStats();
  
  expect(stats.total).toBe(todos.length);
  expect(stats.completed + stats.pending).toBe(stats.total);
  
  const categorySum = Object.values(stats.byCategory).reduce((a, b) => a + b, 0);
  expect(categorySum).toBe(stats.total);
});
```

### 测试覆盖要点

| 测试类型 | 覆盖内容 | 对应属性/需求 |
|---------|---------|-------------|
| 属性测试 | 渲染完整性 | Property 1 |
| 属性测试 | 数据 Round-Trip | Property 2 |
| 属性测试 | 空白验证 | Property 3 |
| 属性测试 | 排序正确性 | Property 4 |
| 属性测试 | 状态切换 | Property 5 |
| 属性测试 | 删除有效性 | Property 6 |
| 属性测试 | 返回结构 | Property 7 |
| 属性测试 | 动态路由参数 | Property 8 |
| 属性测试 | 分类筛选 | Property 9 |
| 属性测试 | 统计一致性 | Property 10 |
| 属性测试 | 更新完整性 | Property 11 |
| 单元测试 | 空列表显示 | Req 1.2 |
| 单元测试 | 文件自动创建 | Req 5.4 |
| 单元测试 | not-found 页面 | Req 10.6 |
| 单元测试 | 侧边栏高亮 | Req 9.3 |
| 单元测试 | 面包屑层级 | Req 12.4 |
| 单元测试 | 骨架屏渲染 | Req 13.2 |
