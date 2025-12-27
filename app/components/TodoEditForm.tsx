/**
 * TodoEditForm - 待办事项编辑表单组件
 * 
 * 本组件展示 React 19 和 Next.js 15 的表单处理模式：
 * 1. useActionState - 管理 Server Action 的状态和返回值
 * 2. useRouter - 客户端导航，实现保存后返回
 * 3. useEffect - 监听操作结果，处理重定向
 * 
 * 作为 Client Component，需要 'use client' 指令。
 * 
 * _Requirements: 10.4, 10.5, 12.5_
 */
'use client';

import { useActionState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { updateTodo } from '@/app/actions/todo';
import { SubmitButton } from './SubmitButton';
import { CATEGORY_CONFIG, PRIORITY_CONFIG, CATEGORY_LIST, PRIORITY_LIST } from '@/lib/constants';
import type { Todo, ActionResult } from '@/types/todo';

/**
 * 组件 Props 接口
 */
interface TodoEditFormProps {
  /** 要编辑的待办事项对象 */
  todo: Todo;
}

/**
 * 初始表单状态
 */
const initialState: ActionResult = {
  success: false,
  message: '',
};

/**
 * 待办事项编辑表单组件
 * 
 * 功能：
 * 1. 显示待办事项的当前值作为表单默认值
 * 2. 支持编辑 title、description、priority、category
 * 3. 使用 useActionState 管理表单提交状态
 * 4. 保存成功后自动返回列表页
 * 
 * @param todo - 要编辑的待办事项对象
 */
export function TodoEditForm({ todo }: TodoEditFormProps) {
  // useRouter 用于客户端导航
  // 在 App Router 中，useRouter 来自 'next/navigation'
  const router = useRouter();

  /**
   * useActionState Hook 说明
   * 
   * React 19 新增的 Hook，用于管理 Server Action 的状态。
   * 
   * 参数：
   * 1. action: 绑定了 id 参数的 Server Action
   * 2. initialState: 初始状态
   * 
   * 返回值：
   * 1. state: 当前状态（Server Action 的返回值）
   * 2. formAction: 绑定到表单 action 属性的函数
   * 3. isPending: 是否正在提交（可用于显示加载状态）
   * 
   * 使用 bind 将 todo.id 作为第一个参数绑定到 updateTodo
   */
  const [state, formAction, isPending] = useActionState(
    updateTodo.bind(null, todo.id),
    initialState
  );

  /**
   * 监听操作结果，处理重定向
   * 
   * 当 Server Action 返回成功且包含 redirectTo 时，
   * 使用 router.push 进行客户端导航。
   */
  useEffect(() => {
    if (state.success && state.data?.redirectTo) {
      router.push(state.data.redirectTo);
    }
  }, [state, router]);

  /**
   * 处理取消按钮点击
   * 使用 router.back() 返回上一页
   */
  const handleCancel = () => {
    router.back();
  };

  return (
    <form action={formAction} className="space-y-6">
      {/* 错误消息显示 */}
      {state.message && !state.success && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{state.message}</p>
        </div>
      )}

      {/* 成功消息显示 */}
      {state.message && state.success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-sm text-green-600">{state.message}</p>
        </div>
      )}

      {/* 标题输入框 */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          标题 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={todo.title}
          required
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            state.errors?.title
              ? 'border-red-300 focus:ring-red-500'
              : 'border-gray-300'
          }`}
          placeholder="请输入待办事项标题"
        />
        {/* 字段级错误显示 */}
        {state.errors?.title && (
          <p className="mt-1 text-sm text-red-600">{state.errors.title[0]}</p>
        )}
      </div>

      {/* 描述文本域 */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          描述
        </label>
        <textarea
          id="description"
          name="description"
          defaultValue={todo.description || ''}
          rows={4}
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
            state.errors?.description
              ? 'border-red-300 focus:ring-red-500'
              : 'border-gray-300'
          }`}
          placeholder="添加详细描述（可选）"
        />
        {state.errors?.description && (
          <p className="mt-1 text-sm text-red-600">
            {state.errors.description[0]}
          </p>
        )}
      </div>

      {/* 优先级和分类选择器 - 并排布局 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 优先级选择器 */}
        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            优先级
          </label>
          <select
            id="priority"
            name="priority"
            defaultValue={todo.priority}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              state.errors?.priority
                ? 'border-red-300 focus:ring-red-500'
                : 'border-gray-300'
            }`}
          >
            {PRIORITY_LIST.map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_CONFIG[priority].icon} {PRIORITY_CONFIG[priority].label}
              </option>
            ))}
          </select>
          {state.errors?.priority && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.priority[0]}
            </p>
          )}
        </div>

        {/* 分类选择器 */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            分类
          </label>
          <select
            id="category"
            name="category"
            defaultValue={todo.category}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              state.errors?.category
                ? 'border-red-300 focus:ring-red-500'
                : 'border-gray-300'
            }`}
          >
            {CATEGORY_LIST.map((category) => (
              <option key={category} value={category}>
                {CATEGORY_CONFIG[category].label}
              </option>
            ))}
          </select>
          {state.errors?.category && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.category[0]}
            </p>
          )}
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        {/* 取消按钮 */}
        <button
          type="button"
          onClick={handleCancel}
          disabled={isPending}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          取消
        </button>

        {/* 保存按钮 - 使用 SubmitButton 组件显示加载状态 */}
        <SubmitButton pendingText="保存中...">保存修改</SubmitButton>
      </div>
    </form>
  );
}
