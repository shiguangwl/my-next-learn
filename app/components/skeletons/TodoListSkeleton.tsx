/**
 * TodoListSkeleton - 待办列表骨架屏组件
 *
 * 骨架屏 (Skeleton Screen) 说明：
 * ==============================
 * 骨架屏是一种加载状态的 UI 模式，在数据加载期间显示
 * 与实际内容布局一致的占位符，提供更好的用户体验。
 *
 * 优势：
 * 1. 减少感知加载时间 - 用户看到内容框架，感觉加载更快
 * 2. 避免布局跳动 - 内容加载后不会导致页面重排
 * 3. 提供视觉反馈 - 用户知道内容正在加载
 *
 * Tailwind animate-pulse：
 * =======================
 * 使用 Tailwind 的 animate-pulse 类实现脉冲动画效果，
 * 让骨架屏有"呼吸"感，表示正在加载中。
 *
 * _Requirements: 13.2_
 */

/**
 * 单个待办事项骨架屏
 *
 * 模拟 TodoItem 组件的布局结构：
 * - 左侧复选框占位
 * - 中间标题和时间占位
 * - 右侧删除按钮占位
 */
function TodoItemSkeleton() {
  return (
    <li className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
      {/* 复选框占位 */}
      <div className="w-5 h-5 rounded bg-gray-200 animate-pulse" />

      {/* 内容区域占位 */}
      <div className="flex-1 min-w-0 space-y-2">
        {/* 标题占位 - 随机宽度模拟真实内容 */}
        <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
        {/* 时间占位 */}
        <div className="h-3 bg-gray-100 rounded animate-pulse w-1/3" />
      </div>

      {/* 删除按钮占位 */}
      <div className="w-9 h-9 rounded-lg bg-gray-100 animate-pulse" />
    </li>
  );
}

/**
 * TodoListSkeleton 组件
 *
 * 显示多个待办事项骨架屏，模拟列表加载状态。
 * 默认显示 5 个骨架项，与实际列表布局一致。
 *
 * @param count - 显示的骨架项数量，默认为 5
 */
export function TodoListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {/* 表单区域骨架屏 */}
      <div className="mb-6">
        <div className="flex gap-2">
          {/* 输入框占位 */}
          <div className="flex-1 h-10 bg-gray-200 rounded-lg animate-pulse" />
          {/* 提交按钮占位 */}
          <div className="w-20 h-10 bg-gray-200 rounded-lg animate-pulse" />
        </div>
      </div>

      {/* 列表骨架屏 */}
      <ul className="space-y-3">
        {Array.from({ length: count }).map((_, index) => (
          <TodoItemSkeleton key={index} />
        ))}
      </ul>
    </div>
  );
}

export default TodoListSkeleton;
