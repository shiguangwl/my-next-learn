/**
 * 仪表盘加载状态页面
 *
 * loading.tsx 与 Server Components：
 * =================================
 * 仪表盘页面是一个 Server Component，需要在服务端获取统计数据。
 * loading.tsx 在数据获取期间显示骨架屏，提供即时的视觉反馈。
 *
 * 文件路径：app/(dashboard)/dashboard/loading.tsx
 * 对应路由：/dashboard
 *
 * _Requirements: 13.1, 13.3_
 */

import { DashboardSkeleton } from '@/app/components/skeletons';

/**
 * 仪表盘加载组件
 *
 * 使用 DashboardSkeleton 显示与实际仪表盘布局一致的骨架屏。
 * 包含统计卡片、分类分布和优先级分布的占位符。
 */
export default function DashboardLoading() {
  return <DashboardSkeleton />;
}
