/**
 * PriorityBadge 组件 - 优先级标识徽章
 *
 * 根据优先级显示不同颜色的徽章，用于在列表和详情页中
 * 直观地展示待办事项的优先级。
 *
 * 为什么是 Server Component？
 * ==========================
 * 这是一个纯展示组件，不需要：
 * - 事件处理
 * - React Hooks
 * - 客户端交互
 *
 * 因此可以作为 Server Component，在服务端渲染，
 * 减少客户端 JavaScript 体积。
 */

import type { Priority } from '@/types/todo';
import { PRIORITY_CONFIG } from '@/lib/constants';

/**
 * PriorityBadge 组件的 Props 接口
 */
interface PriorityBadgeProps {
  /** 优先级值 */
  priority: Priority;
  /** 是否显示图标，默认为 true */
  showIcon?: boolean;
  /** 尺寸：sm | md，默认为 sm */
  size?: 'sm' | 'md';
}

/**
 * PriorityBadge 组件
 *
 * 展示优先级徽章，包含：
 * - 颜色标识（背景色和文字色根据优先级变化）
 * - 可选的图标（🔴🟡🟢）
 * - 优先级文字标签
 */
export function PriorityBadge({
  priority,
  showIcon = true,
  size = 'sm',
}: PriorityBadgeProps) {
  const config = PRIORITY_CONFIG[priority];

  // 根据尺寸设置样式
  const sizeClasses = size === 'sm' 
    ? 'px-2 py-0.5 text-xs' 
    : 'px-3 py-1 text-sm';

  return (
    <span
      className={`
        inline-flex items-center gap-1 rounded-full font-medium
        ${config.bgColor} ${config.textColor}
        ${sizeClasses}
      `}
      title={`优先级：${config.label}`}
    >
      {showIcon && <span className="text-xs">{config.icon}</span>}
      <span>{config.label}</span>
    </span>
  );
}
