/**
 * TodoForm 组件 - 待办事项添加表单（扩展版）
 *
 * 为什么需要 'use client' 指令？
 * ================================
 * 这个组件使用了 React 19 的 useActionState hook，
 * 该 hook 需要在客户端管理表单状态，因此必须是客户端组件。
 *
 * useActionState 工作原理：
 * =======================
 * useActionState 是 React 19 引入的新 hook，用于管理表单与 Server Action 的交互。
 *
 * 函数签名：
 * const [state, formAction, isPending] = useActionState(action, initialState)
 *
 * 参数说明：
 * - action: Server Action 函数，接收 (prevState, formData) 参数
 * - initialState: 初始状态值
 *
 * 返回值说明：
 * - state: 当前状态（Server Action 的返回值）
 * - formAction: 包装后的 action，用于 form 的 action 属性
 * - isPending: 表单是否正在提交（React 19.1+ 新增）
 *
 * 工作流程：
 * 1. 用户提交表单
 * 2. formAction 被调用，自动收集 FormData
 * 3. Server Action 在服务端执行
 * 4. 返回值更新 state
 * 5. 组件根据 state 显示成功/错误信息
 */
'use client';

import { useActionState, useRef, useEffect, useState } from 'react';
import { addTodo } from '@/app/actions/todo';
import { SubmitButton } from './SubmitButton';
import type { ActionResult } from '@/types/todo';
import {
  CATEGORY_CONFIG,
  PRIORITY_CONFIG,
  CATEGORY_LIST,
  PRIORITY_LIST,
  DEFAULT_CATEGORY,
  DEFAULT_PRIORITY,
} from '@/lib/constants';

/**
 * 表单初始状态
 * 在首次渲染和成功提交后，state 会是这个值
 */
const initialState: ActionResult = {
  success: false,
  message: '',
};

/**
 * TodoForm 组件（扩展版）
 *
 * 功能：
 * - 提供输入框让用户输入待办事项标题
 * - 提供文本域让用户输入详细描述（可选）
 * - 提供优先级选择器
 * - 提供分类选择器
 * - 使用 Server Action 处理表单提交
 * - 显示验证错误信息
 * - 成功后自动清空输入框
 */
export function TodoForm() {
  /**
   * useActionState hook 使用说明：
   *
   * 第一个参数 addTodo 是 Server Action，它的签名是：
   * (prevState: ActionResult, formData: FormData) => Promise<ActionResult>
   *
   * 第二个参数是初始状态，用于首次渲染
   *
   * 返回值：
   * - state: Server Action 的返回值，包含 success、message、errors
   * - formAction: 包装后的 action，绑定到 form 的 action 属性
   * - isPending: 表单是否正在提交中
   */
  const [state, formAction, isPending] = useActionState(addTodo, initialState);

  // 用于引用输入框，以便在成功后清空
  const formRef = useRef<HTMLFormElement>(null);

  // 控制展开/收起扩展选项
  const [showOptions, setShowOptions] = useState(false);

  /**
   * 监听 state 变化，成功后清空表单
   *
   * 为什么用 useEffect？
   * - state 更新是异步的，需要在更新后执行清空操作
   * - 只有在 success 为 true 时才清空，避免误清空
   */
  useEffect(() => {
    if (state.success) {
      // 重置表单，清空输入框
      formRef.current?.reset();
      // 收起扩展选项
      setShowOptions(false);
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="mb-6 bg-white rounded-lg shadow-sm border border-gray-100 p-4"
    >
      {/* 主输入行：标题 + 提交按钮 */}
      <div className="flex gap-3">
        <div className="flex-1">
          <input
            type="text"
            name="title"
            placeholder="输入待办事项..."
            disabled={isPending}
            className={`
              w-full px-4 py-2 rounded-lg border
              transition-all duration-200
              ${isPending ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
              ${state.errors?.title ? 'border-red-500' : 'border-gray-300'}
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            `}
            aria-describedby={state.errors?.title ? 'title-error' : undefined}
            aria-invalid={!!state.errors?.title}
          />
          {/* 显示验证错误信息 */}
          {state.errors?.title && (
            <p
              id="title-error"
              className="mt-1 text-sm text-red-600"
              role="alert"
            >
              {state.errors.title[0]}
            </p>
          )}
        </div>

        {/* 展开/收起按钮 */}
        <button
          type="button"
          onClick={() => setShowOptions(!showOptions)}
          className={`
            px-3 py-2 rounded-lg border border-gray-300
            transition-all duration-200
            ${showOptions ? 'bg-blue-50 border-blue-300 text-blue-600' : 'bg-white text-gray-600'}
            hover:bg-gray-50
          `}
          title={showOptions ? '收起选项' : '更多选项'}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-5 w-5 transition-transform ${showOptions ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* 提交按钮 */}
        <SubmitButton />
      </div>

      {/* 扩展选项区域 */}
      {showOptions && (
        <div className="mt-4 space-y-4 pt-4 border-t border-gray-100">
          {/* 描述文本域 */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              详细描述（可选）
            </label>
            <textarea
              id="description"
              name="description"
              rows={2}
              disabled={isPending}
              placeholder="添加更多细节..."
              className={`
                w-full px-4 py-2 rounded-lg border border-gray-300
                transition-all duration-200 resize-none
                ${isPending ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              `}
            />
          </div>

          {/* 优先级和分类选择器 */}
          <div className="flex gap-4">
            {/* 优先级选择器 */}
            <div className="flex-1">
              <label
                htmlFor="priority"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                优先级
              </label>
              <select
                id="priority"
                name="priority"
                defaultValue={DEFAULT_PRIORITY}
                disabled={isPending}
                className={`
                  w-full px-4 py-2 rounded-lg border border-gray-300
                  transition-all duration-200
                  ${isPending ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                `}
              >
                {PRIORITY_LIST.map((priority) => (
                  <option key={priority} value={priority}>
                    {PRIORITY_CONFIG[priority].icon} {PRIORITY_CONFIG[priority].label}优先级
                  </option>
                ))}
              </select>
            </div>

            {/* 分类选择器 */}
            <div className="flex-1">
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                分类
              </label>
              <select
                id="category"
                name="category"
                defaultValue={DEFAULT_CATEGORY}
                disabled={isPending}
                className={`
                  w-full px-4 py-2 rounded-lg border border-gray-300
                  transition-all duration-200
                  ${isPending ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'}
                  focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                `}
              >
                {CATEGORY_LIST.map((category) => (
                  <option key={category} value={category}>
                    {CATEGORY_CONFIG[category].label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
