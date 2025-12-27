/**
 * 待办列表加载状态页面
 *
 * loading.tsx 说明：
 * =================
 * Next.js App Router 的特殊文件，用于定义路由段的加载状态。
 *
 * 工作原理：
 * 1. Next.js 自动将 loading.tsx 包裹在 React Suspense 边界中
 * 2. 当页面数据加载时，显示 loading.tsx 的内容
 * 3. 数据加载完成后，自动切换到实际页面内容
 *
 * 流式渲染 (Streaming)：
 * ====================
 * loading.tsx 支持流式渲染，即：
 * - 布局和骨架屏先发送到客户端
 * - 实际内容在服务端准备好后流式传输
 * - 用户可以更快看到页面框架
 *
 * 文件路径：app/(dashboard)/todos/loading.tsx
 * 对应路由：/todos
 *
 * _Requirements: 13.1, 13.3_
 */

import { TodoListSkeleton } from '@/app/components/skeletons';

/**
 * 待办列表加载组件
 *
 * 使用 TodoListSkeleton 显示与实际列表布局一致的骨架屏。
 * 这确保了加载完成后不会发生布局跳动。
 */
export default function TodosLoading() {
  return (
    <div>
      {/* 页面标题 - 可以立即显示，无需等待数据 */}
      <h1 className="text-2xl font-bold text-gray-900 mb-6">📝 待办事项</h1>

      {/* 骨架屏 - 模拟列表加载状态 */}
      <TodoListSkeleton count={5} />
    </div>
  );
}
