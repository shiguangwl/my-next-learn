/**
 * TodoItem 组件 - 单个待办事项展示（扩展版）
 *
 * 为什么需要 'use client' 指令？
 * ================================
 * 这是一个 Client Component（客户端组件），原因如下：
 *
 * 1. 事件处理：组件需要响应用户的点击事件（checkbox 切换、删除按钮）
 *    - Server Components 无法添加事件监听器（onClick、onChange 等）
 *    - 只有 Client Components 才能处理用户交互
 *
 * 2. 调用 Server Actions：
 *    - 虽然 Server Actions 在服务端执行，但触发它们的代码需要在客户端运行
 *    - 点击按钮 → 客户端捕获事件 → 调用 Server Action → 服务端处理
 *
 * 3. 乐观更新支持：
 *    - 父组件 TodoList 使用 useOptimistic hook 实现乐观更新
 *    - TodoItem 需要调用父组件传递的回调函数来触发乐观更新
 *    - 这种交互模式只能在客户端实现
 *
 * Client Component vs Server Component 选择原则：
 * - 需要用户交互（事件处理）→ Client Component
 * - 需要使用 React Hooks → Client Component
 * - 只需要展示数据，无交互 → 优先使用 Server Component
 */
'use client';

import Link from 'next/link';
import type { Todo } from '@/types/todo';
import { CATEGORY_CONFIG } from '@/lib/constants';
import { PriorityBadge } from './PriorityBadge';

/**
 * TodoItem 组件的 Props 接口
 */
interface TodoItemProps {
  /** 待办事项数据 */
  todo: Todo;
  /** 切换完成状态的回调函数 */
  onToggle: (id: string) => void;
  /** 删除待办事项的回调函数 */
  onDelete: (id: string) => void;
}

/**
 * 格式化日期为本地化字符串
 * @param dateString ISO 8601 格式的日期字符串
 * @returns 格式化后的日期字符串，如 "2024/1/1 10:00"
 */
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString('zh-CN', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/**
 * TodoItem 组件（扩展版）
 *
 * 展示单个待办事项，包含：
 * - 完成状态复选框
 * - 标题（已完成时显示删除线）- 可点击跳转详情页
 * - 优先级标识（PriorityBadge）
 * - 分类标签
 * - 创建时间
 * - 删除按钮
 */
export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const categoryConfig = CATEGORY_CONFIG[todo.category];

  return (
    <li
      className={`
        flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm
        border border-gray-100 transition-all duration-200
        hover:shadow-md
        ${todo.completed ? 'opacity-60' : ''}
      `}
    >
      {/* 完成状态复选框 */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="
          w-5 h-5 rounded border-gray-300
          text-blue-600 focus:ring-blue-500
          cursor-pointer flex-shrink-0
        "
        aria-label={`标记 "${todo.title}" 为${todo.completed ? '未完成' : '已完成'}`}
      />

      {/* 待办事项内容区域 - 可点击跳转详情页 */}
      <Link
        href={`/todos/${todo.id}`}
        className="flex-1 min-w-0 group cursor-pointer"
      >
        {/* 标题行：标题 + 优先级 + 分类 */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* 标题 - 已完成时显示删除线样式 */}
          <span
            className={`
              text-gray-800 group-hover:text-blue-600 transition-colors
              ${todo.completed ? 'line-through text-gray-500' : ''}
            `}
          >
            {todo.title}
          </span>

          {/* 优先级标识 */}
          <PriorityBadge priority={todo.priority} size="sm" />

          {/* 分类标签 */}
          <span
            className={`
              inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
              ${categoryConfig.bgColor} ${categoryConfig.textColor}
            `}
          >
            {categoryConfig.label}
          </span>
        </div>

        {/* 描述（如果有） */}
        {todo.description && (
          <p className="text-sm text-gray-500 mt-1 truncate">
            {todo.description}
          </p>
        )}

        {/* 创建时间 */}
        <p className="text-xs text-gray-400 mt-1">
          创建于 {formatDate(todo.createdAt)}
        </p>
      </Link>

      {/* 删除按钮 */}
      <button
        onClick={() => onDelete(todo.id)}
        className="
          p-2 text-gray-400 hover:text-red-500
          hover:bg-red-50 rounded-lg
          transition-colors duration-200 flex-shrink-0
        "
        aria-label={`删除 "${todo.title}"`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </li>
  );
}
