/**
 * TodoList 组件 - 待办事项列表（含乐观更新）
 *
 * 为什么需要 'use client' 指令？
 * ================================
 * 这个组件使用了 React 19 的 useOptimistic hook，
 * 该 hook 只能在客户端组件中使用。
 *
 * 乐观更新 (Optimistic Updates) 原理：
 * ====================================
 * 乐观更新是一种 UI 优化技术，核心思想是：
 * "假设操作会成功，先更新 UI，再等待服务端确认"
 *
 * 传统流程（悲观更新）：
 * 1. 用户点击 → 2. 发送请求 → 3. 等待响应 → 4. 更新 UI
 * 问题：用户需要等待网络延迟，体验不流畅
 *
 * 乐观更新流程：
 * 1. 用户点击 → 2. 立即更新 UI → 3. 后台发送请求 → 4. 成功则保持，失败则回滚
 * 优势：UI 响应即时，用户感觉应用很快
 *
 * useOptimistic hook 工作原理：
 * ============================
 * const [optimisticState, addOptimistic] = useOptimistic(state, updateFn)
 *
 * 参数说明：
 * - state: 真实状态（来自服务端的数据）
 * - updateFn: 乐观更新函数，接收 (currentState, optimisticValue) 返回新状态
 *
 * 返回值说明：
 * - optimisticState: 乐观状态（可能是临时的乐观值，也可能是真实值）
 * - addOptimistic: 触发乐观更新的函数
 *
 * 自动回滚机制：
 * - 当 Server Action 完成后，React 会用真实的 state 替换 optimisticState
 * - 如果操作失败，state 不变，optimisticState 自动回滚到 state
 * - 如果操作成功，state 更新，optimisticState 也会同步更新
 *
 * 注意事项：
 * - useOptimistic 依赖于 React 的并发特性
 * - 乐观状态是临时的，最终会被真实状态覆盖
 * - 适用于高频交互操作（如 toggle、delete）
 */
'use client';

import { useOptimistic, useTransition } from 'react';
import { TodoItem } from './TodoItem';
import { toggleTodo, deleteTodo } from '@/app/actions/todo';
import type { Todo, OptimisticAction } from '@/types/todo';

/**
 * TodoList 组件的 Props 接口
 */
interface TodoListProps {
  /** 初始待办事项列表（来自服务端） */
  initialTodos: Todo[];
}

/**
 * 乐观更新 reducer 函数
 *
 * 这个函数定义了如何根据不同的操作类型更新待办事项列表。
 * 它是一个纯函数，不会修改原始状态，而是返回新的状态。
 *
 * @param state 当前的待办事项列表
 * @param action 乐观更新操作
 * @returns 更新后的待办事项列表
 */
function optimisticReducer(state: Todo[], action: OptimisticAction): Todo[] {
  switch (action.type) {
    case 'add':
      // 添加新待办事项到列表开头（最新的在前）
      return [action.todo, ...state];

    case 'toggle':
      // 切换指定待办事项的完成状态
      return state.map((todo) =>
        todo.id === action.id
          ? { ...todo, completed: !todo.completed }
          : todo
      );

    case 'delete':
      // 从列表中移除指定的待办事项
      return state.filter((todo) => todo.id !== action.id);

    default:
      return state;
  }
}

/**
 * TodoList 组件
 *
 * 功能：
 * - 展示待办事项列表
 * - 使用乐观更新实现即时 UI 反馈
 * - 处理 toggle 和 delete 操作
 * - 列表为空时显示友好提示
 */
export function TodoList({ initialTodos }: TodoListProps) {
  /**
   * useOptimistic hook 使用说明：
   *
   * 第一个参数 initialTodos 是真实状态（来自服务端）
   * 第二个参数 optimisticReducer 定义如何计算乐观状态
   *
   * 返回值：
   * - optimisticTodos: 当前显示的列表（可能是乐观状态）
   * - addOptimistic: 触发乐观更新的函数
   */
  const [optimisticTodos, addOptimistic] = useOptimistic(
    initialTodos,
    optimisticReducer
  );

  /**
   * useTransition hook 说明：
   *
   * useTransition 用于标记非紧急的状态更新，让 React 可以：
   * 1. 保持 UI 响应性（不阻塞用户输入）
   * 2. 在后台处理状态更新
   *
   * 配合 useOptimistic 使用时：
   * - startTransition 包裹 Server Action 调用
   * - 确保乐观更新和服务端操作正确协调
   * - isPending 可用于显示加载状态（本组件未使用）
   */
  const [, startTransition] = useTransition();

  /**
   * 处理切换完成状态
   *
   * React 19 要求：useOptimistic 的乐观更新必须在 startTransition 或 action 内部调用
   *
   * 流程：
   * 1. 在 transition 中立即触发乐观更新（UI 即时响应）
   * 2. 调用 Server Action
   * 3. Server Action 完成后，React 自动处理状态同步
   *
   * @param id 待办事项 ID
   */
  const handleToggle = (id: string) => {
    startTransition(async () => {
      // 乐观更新必须在 startTransition 内部调用
      addOptimistic({ type: 'toggle', id });
      await toggleTodo(id);
    });
  };

  /**
   * 处理删除待办事项
   *
   * @param id 待办事项 ID
   */
  const handleDelete = (id: string) => {
    startTransition(async () => {
      // 乐观更新必须在 startTransition 内部调用
      addOptimistic({ type: 'delete', id });
      await deleteTodo(id);
    });
  };

  /**
   * 空状态显示
   *
   * 当待办事项列表为空时，显示友好的提示信息。
   * 这提供了更好的用户体验，让用户知道：
   * 1. 应用正常工作
   * 2. 当前没有待办事项
   * 3. 可以通过上方表单添加新任务
   */
  if (optimisticTodos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        {/* 空状态图标 */}
        <div className="mb-4 text-6xl">📋</div>
        {/* 主提示文字 */}
        <h2 className="mb-2 text-xl font-semibold text-gray-700">
          暂无待办事项
        </h2>
        {/* 引导文字 */}
        <p className="text-gray-500">
          在上方输入框中添加你的第一个任务吧！
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {optimisticTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}

/**
 * 导出乐观更新 reducer 供测试使用
 *
 * 为什么要导出？
 * - 乐观更新逻辑是纯函数，非常适合单元测试
 * - 可以独立测试 reducer 的正确性，无需渲染组件
 * - 符合 "测试行为，而非实现" 的原则
 */
export { optimisticReducer };
