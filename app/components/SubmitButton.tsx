/**
 * SubmitButton 组件 - 表单提交按钮
 *
 * 为什么需要 'use client' 指令？
 * ================================
 * 这个组件使用了 React 19 的 useFormStatus hook，
 * 该 hook 只能在客户端组件中使用。
 *
 * useFormStatus 工作原理：
 * =======================
 * 1. useFormStatus 必须在 <form> 元素的子组件中使用
 * 2. 它会自动追踪最近的父级 <form> 的提交状态
 * 3. 当表单正在提交时，pending 属性为 true
 * 4. 提交完成后（无论成功或失败），pending 变为 false
 *
 * 使用场景：
 * - 显示加载状态（如 "添加中..."）
 * - 禁用按钮防止重复提交
 * - 提供视觉反馈，提升用户体验
 *
 * 注意事项：
 * - useFormStatus 只能读取父级 <form> 的状态
 * - 如果组件不在 <form> 内部，pending 始终为 false
 * - 这是 React 19 的新特性，替代了之前需要手动管理的 loading 状态
 */
'use client';

import { useFormStatus } from 'react-dom';

/**
 * SubmitButton 组件 Props
 */
interface SubmitButtonProps {
  /** 按钮显示文本（默认：添加） */
  children?: React.ReactNode;
  /** 提交中显示的文本（默认：处理中...） */
  pendingText?: string;
}

/**
 * SubmitButton 组件
 *
 * 一个智能的表单提交按钮，自动感知表单提交状态：
 * - 空闲时：显示自定义文本或 "添加" 并可点击
 * - 提交中：显示 pendingText 或 "处理中..." 并禁用
 */
export function SubmitButton({ 
  children = '添加', 
  pendingText = '处理中...' 
}: SubmitButtonProps) {
  /**
   * useFormStatus hook 返回值说明：
   * - pending: boolean - 表单是否正在提交
   * - data: FormData | null - 正在提交的表单数据
   * - method: string | null - 提交方法（通常是 'POST'）
   * - action: function | null - 正在执行的 action
   *
   * 这里我们只需要 pending 来控制按钮状态
   */
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`
        px-6 py-2 rounded-lg font-medium
        transition-all duration-200
        ${
          pending
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
        }
        text-white
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        disabled:opacity-70
      `}
      aria-disabled={pending}
    >
      {pending ? pendingText : children}
    </button>
  );
}
