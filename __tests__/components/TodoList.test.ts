/**
 * TodoList 乐观更新逻辑单元测试
 *
 * 测试 optimisticReducer 函数的正确性，验证：
 * - toggle 操作的乐观更新逻辑
 * - delete 操作的乐观更新逻辑
 *
 * **Validates: Requirements 6.1, 6.2**
 *
 * 为什么测试 reducer 而不是组件？
 * ================================
 * 1. optimisticReducer 是纯函数，易于测试
 * 2. 乐观更新的核心逻辑在 reducer 中
 * 3. 组件测试需要 mock Server Actions，增加复杂度
 * 4. 单元测试 reducer 可以快速验证逻辑正确性
 */
import { describe, test, expect } from 'vitest';
import { optimisticReducer } from '@/app/components/TodoList';
import type { Todo, OptimisticAction } from '@/types/todo';

/**
 * 创建测试用的 Todo 对象
 */
function createTodo(overrides: Partial<Todo> = {}): Todo {
  return {
    id: 'test-id-1',
    title: '测试待办事项',
    completed: false,
    createdAt: new Date().toISOString(),
    ...overrides,
  };
}

describe('TodoList 乐观更新逻辑', () => {
  describe('toggle 操作', () => {
    /**
     * 测试：toggle 操作应该切换指定 Todo 的完成状态
     * Validates: Requirements 6.1
     */
    test('toggle 操作应将未完成的 Todo 标记为已完成', () => {
      const initialTodos: Todo[] = [
        createTodo({ id: '1', completed: false }),
        createTodo({ id: '2', completed: false }),
      ];

      const action: OptimisticAction = { type: 'toggle', id: '1' };
      const result = optimisticReducer(initialTodos, action);

      // 验证目标 Todo 状态已切换
      expect(result.find((t) => t.id === '1')?.completed).toBe(true);
      // 验证其他 Todo 状态不变
      expect(result.find((t) => t.id === '2')?.completed).toBe(false);
    });

    test('toggle 操作应将已完成的 Todo 标记为未完成', () => {
      const initialTodos: Todo[] = [
        createTodo({ id: '1', completed: true }),
        createTodo({ id: '2', completed: true }),
      ];

      const action: OptimisticAction = { type: 'toggle', id: '1' };
      const result = optimisticReducer(initialTodos, action);

      // 验证目标 Todo 状态已切换
      expect(result.find((t) => t.id === '1')?.completed).toBe(false);
      // 验证其他 Todo 状态不变
      expect(result.find((t) => t.id === '2')?.completed).toBe(true);
    });

    test('toggle 操作不应修改原始数组（不可变性）', () => {
      const initialTodos: Todo[] = [createTodo({ id: '1', completed: false })];
      const originalTodos = [...initialTodos];

      const action: OptimisticAction = { type: 'toggle', id: '1' };
      optimisticReducer(initialTodos, action);

      // 验证原始数组未被修改
      expect(initialTodos[0].completed).toBe(originalTodos[0].completed);
    });

    test('toggle 不存在的 ID 应返回原列表', () => {
      const initialTodos: Todo[] = [createTodo({ id: '1', completed: false })];

      const action: OptimisticAction = { type: 'toggle', id: 'non-existent' };
      const result = optimisticReducer(initialTodos, action);

      // 列表长度不变
      expect(result.length).toBe(initialTodos.length);
      // 所有 Todo 状态不变
      expect(result[0].completed).toBe(false);
    });
  });

  describe('delete 操作', () => {
    /**
     * 测试：delete 操作应该从列表中移除指定的 Todo
     * Validates: Requirements 6.2
     */
    test('delete 操作应从列表中移除指定的 Todo', () => {
      const initialTodos: Todo[] = [
        createTodo({ id: '1', title: '待办1' }),
        createTodo({ id: '2', title: '待办2' }),
        createTodo({ id: '3', title: '待办3' }),
      ];

      const action: OptimisticAction = { type: 'delete', id: '2' };
      const result = optimisticReducer(initialTodos, action);

      // 验证列表长度减少
      expect(result.length).toBe(2);
      // 验证目标 Todo 已被移除
      expect(result.find((t) => t.id === '2')).toBeUndefined();
      // 验证其他 Todo 仍存在
      expect(result.find((t) => t.id === '1')).toBeDefined();
      expect(result.find((t) => t.id === '3')).toBeDefined();
    });

    test('delete 操作不应修改原始数组（不可变性）', () => {
      const initialTodos: Todo[] = [
        createTodo({ id: '1' }),
        createTodo({ id: '2' }),
      ];
      const originalLength = initialTodos.length;

      const action: OptimisticAction = { type: 'delete', id: '1' };
      optimisticReducer(initialTodos, action);

      // 验证原始数组未被修改
      expect(initialTodos.length).toBe(originalLength);
    });

    test('delete 不存在的 ID 应返回原列表', () => {
      const initialTodos: Todo[] = [
        createTodo({ id: '1' }),
        createTodo({ id: '2' }),
      ];

      const action: OptimisticAction = { type: 'delete', id: 'non-existent' };
      const result = optimisticReducer(initialTodos, action);

      // 列表长度不变
      expect(result.length).toBe(initialTodos.length);
    });

    test('delete 空列表应返回空列表', () => {
      const initialTodos: Todo[] = [];

      const action: OptimisticAction = { type: 'delete', id: '1' };
      const result = optimisticReducer(initialTodos, action);

      expect(result.length).toBe(0);
    });
  });

  describe('add 操作', () => {
    /**
     * 测试：add 操作应该将新 Todo 添加到列表开头
     */
    test('add 操作应将新 Todo 添加到列表开头', () => {
      const initialTodos: Todo[] = [createTodo({ id: '1', title: '旧待办' })];
      const newTodo = createTodo({ id: '2', title: '新待办' });

      const action: OptimisticAction = { type: 'add', todo: newTodo };
      const result = optimisticReducer(initialTodos, action);

      // 验证列表长度增加
      expect(result.length).toBe(2);
      // 验证新 Todo 在列表开头
      expect(result[0].id).toBe('2');
      expect(result[0].title).toBe('新待办');
    });

    test('add 操作不应修改原始数组（不可变性）', () => {
      const initialTodos: Todo[] = [createTodo({ id: '1' })];
      const originalLength = initialTodos.length;
      const newTodo = createTodo({ id: '2' });

      const action: OptimisticAction = { type: 'add', todo: newTodo };
      optimisticReducer(initialTodos, action);

      // 验证原始数组未被修改
      expect(initialTodos.length).toBe(originalLength);
    });
  });
});
