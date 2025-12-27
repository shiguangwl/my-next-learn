/**
 * 待办详情页加载状态
 *
 * loading.tsx 在动态路由中的应用：
 * ==============================
 * 对于动态路由 [id]，每次访问不同的 ID 都可能触发加载状态。
 * loading.tsx 确保在获取特定待办事项数据时显示骨架屏。
 *
 * 文件路径：app/(dashboard)/todos/[id]/loading.tsx
 * 对应路由：/todos/:id
 *
 * _Requirements: 13.1, 13.3_
 */

import { TodoDetailSkeleton } from '@/app/components/skeletons';

/**
 * 待办详情加载组件
 *
 * 使用 TodoDetailSkeleton 显示与实际详情页布局一致的骨架屏。
 */
export default function TodoDetailLoading() {
  return <TodoDetailSkeleton />;
}
