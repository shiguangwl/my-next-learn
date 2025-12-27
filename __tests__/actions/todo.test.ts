/**
 * Server Actions 属性测试 (Property-Based Tests for Server Actions)
 *
 * 使用 fast-check 进行属性测试，验证 Server Actions 的核心正确性属性。
 * 每个属性测试运行 100 次迭代，使用随机生成的输入验证系统行为。
 *
 * 注意：由于 Server Actions 内部调用 revalidatePath，
 * 我们需要 mock next/cache 模块来避免测试环境中的错误。
 * 使用 describe.sequential 确保测试串行执行，避免文件操作竞争
 */

import { describe, test, beforeEach, afterEach, vi } from 'vitest';
import * as fc from 'fast-check';
import { promises as fs } from 'fs';
import path from 'path';
import type { ActionResult, Priority, Category } from '@/types/todo';

// Mock next/cache 模块，避免在测试环境中调用 revalidatePath
vi.mock('next/cache', () => ({
  revalidatePath: vi.fn(),
}));

// 动态导入 Server Actions（在 mock 之后）
const { addTodo, toggleTodo, deleteTodo, updateTodo } = await import('@/app/actions/todo');
const { createTodo, getTodos, getTodoById } = await import('@/lib/todo-store');

// 测试数据文件路径
const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE_PATH = path.join(DATA_DIR, 'todos.json');

// 有效的优先级和分类值
const VALID_PRIORITIES: Priority[] = ['high', 'medium', 'low'];
const VALID_CATEGORIES: Category[] = ['work', 'personal', 'study', 'other'];

/**
 * 重置数据文件为空状态，确保每个测试独立运行
 */
async function resetDataFile(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify({ todos: [] }, null, 2), 'utf-8');
  } catch {
    // 忽略错误
  }
}

/**
 * 创建模拟的 FormData 对象（基础版，仅 title）
 */
function createFormData(title: string): FormData {
  const formData = new FormData();
  formData.set('title', title);
  return formData;
}

/**
 * 创建模拟的 FormData 对象（扩展版，支持所有字段）
 */
function createExtendedFormData(data: {
  title: string;
  description?: string;
  priority?: Priority;
  category?: Category;
}): FormData {
  const formData = new FormData();
  formData.set('title', data.title);
  if (data.description !== undefined) {
    formData.set('description', data.description);
  }
  if (data.priority !== undefined) {
    formData.set('priority', data.priority);
  }
  if (data.category !== undefined) {
    formData.set('category', data.category);
  }
  return formData;
}

/**
 * 初始的 ActionResult 状态（用于 useActionState 的初始值）
 */
const initialState: ActionResult = {
  success: false,
  message: '',
};

describe.sequential('Server Actions - Property Based Tests', () => {
  beforeEach(async () => {
    await resetDataFile();
    vi.clearAllMocks();
  });

  afterEach(async () => {
    await resetDataFile();
  });

  /**
   * Property 3: 空白标题验证
   *
   * *For any* 仅由空白字符组成的字符串（包括空字符串、空格、制表符等），
   * 调用 addTodo Server Action 应返回失败结果，且不会创建新的 Todo。
   *
   * **Validates: Requirements 2.2**
   *
   * Feature: nextjs-todo-app, Property 3: 空白标题验证
   */
  test('Property 3: addTodo should reject whitespace-only titles and not create todo', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成仅包含空白字符的字符串（空格、制表符、换行符等）
        fc.stringOf(fc.constantFrom(' ', '\t', '\n', '\r', '\u00A0')),
        async (whitespaceTitle) => {
          // 重置数据文件
          await resetDataFile();

          // 获取操作前的 Todo 数量
          const todosBefore = await getTodos();
          const countBefore = todosBefore.length;

          // 调用 addTodo Server Action
          const formData = createFormData(whitespaceTitle);
          const result = await addTodo(initialState, formData);

          // 获取操作后的 Todo 数量
          const todosAfter = await getTodos();
          const countAfter = todosAfter.length;

          // 属性断言：
          // 1. 操作应该失败
          // 2. Todo 数量不应增加
          return result.success === false && countAfter === countBefore;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: 状态切换幂等性
   *
   * *For any* 存在的 Todo，连续调用两次 toggleTodo 应使其 completed 状态恢复到初始值。
   * toggle → toggle = 原状态
   *
   * **Validates: Requirements 3.1**
   *
   * Feature: nextjs-todo-app, Property 5: 状态切换幂等性
   */
  test('Property 5: toggleTodo twice should restore original completed state', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成非空标题
        fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
        async (title) => {
          // 重置数据文件
          await resetDataFile();

          // 创建一个 Todo（初始状态为 completed: false）
          const created = await createTodo({ title });
          const originalCompleted = created.completed;

          // 第一次 toggle
          const result1 = await toggleTodo(created.id);
          if (!result1.success) return false;

          // 获取第一次 toggle 后的状态
          const todosAfterFirst = await getTodos();
          const todoAfterFirst = todosAfterFirst.find((t) => t.id === created.id);
          if (!todoAfterFirst) return false;

          // 验证第一次 toggle 改变了状态
          if (todoAfterFirst.completed === originalCompleted) return false;

          // 第二次 toggle
          const result2 = await toggleTodo(created.id);
          if (!result2.success) return false;

          // 获取第二次 toggle 后的状态
          const todosAfterSecond = await getTodos();
          const todoAfterSecond = todosAfterSecond.find((t) => t.id === created.id);
          if (!todoAfterSecond) return false;

          // 属性断言：两次 toggle 后应恢复原状态
          return todoAfterSecond.completed === originalCompleted;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Action 返回结构一致性
   *
   * *For any* Server Action 调用（addTodo、toggleTodo、deleteTodo），
   * 返回值应符合 ActionResult 接口结构，包含 success 布尔值和 message 字符串。
   *
   * **Validates: Requirements 2.5**
   *
   * Feature: nextjs-todo-app, Property 7: Action 返回结构一致性
   */
  test('Property 7: All Server Actions should return valid ActionResult structure', async () => {
    /**
     * 验证 ActionResult 结构的辅助函数
     */
    function isValidActionResult(result: unknown): boolean {
      if (typeof result !== 'object' || result === null) return false;
      const r = result as Record<string, unknown>;
      return typeof r.success === 'boolean' && typeof r.message === 'string';
    }

    await fc.assert(
      fc.asyncProperty(
        // 生成测试数据：标题和操作类型
        fc.record({
          title: fc.string({ minLength: 0, maxLength: 100 }),
          actionType: fc.constantFrom('add', 'toggle', 'delete') as fc.Arbitrary<
            'add' | 'toggle' | 'delete'
          >,
        }),
        async ({ title, actionType }) => {
          // 重置数据文件
          await resetDataFile();

          let result: ActionResult;

          switch (actionType) {
            case 'add': {
              // 测试 addTodo
              const formData = createFormData(title);
              result = await addTodo(initialState, formData);
              break;
            }
            case 'toggle': {
              // 先创建一个 Todo，然后测试 toggleTodo
              if (title.trim().length > 0) {
                const created = await createTodo({ title });
                result = await toggleTodo(created.id);
              } else {
                // 测试不存在的 ID
                result = await toggleTodo('non-existent-id');
              }
              break;
            }
            case 'delete': {
              // 先创建一个 Todo，然后测试 deleteTodo
              if (title.trim().length > 0) {
                const created = await createTodo({ title });
                result = await deleteTodo(created.id);
              } else {
                // 测试不存在的 ID
                result = await deleteTodo('non-existent-id');
              }
              break;
            }
          }

          // 属性断言：返回值应符合 ActionResult 结构
          return isValidActionResult(result);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 2: 数据持久化 Round-Trip（扩展版）
   *
   * *For any* 有效的 Todo 数据（title、description、priority、category），
   * 通过 addTodo 创建后，调用 getTodos 应能获取到包含该 Todo 的列表，
   * 且所有字段与创建时一致。
   *
   * **Validates: Requirements 2.1, 14.1, 14.2, 14.3**
   *
   * Feature: nextjs-todo-app, Property 2: 数据持久化 Round-Trip（扩展版）
   */
  test('Property 2 (Extended): addTodo with extended properties should persist and retrieve correctly', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成有效的 Todo 数据
        fc.record({
          title: fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
          description: fc.option(fc.string({ minLength: 0, maxLength: 500 }), { nil: undefined }),
          priority: fc.constantFrom(...VALID_PRIORITIES),
          category: fc.constantFrom(...VALID_CATEGORIES),
        }),
        async ({ title, description, priority, category }) => {
          // 重置数据文件
          await resetDataFile();

          // 创建扩展 FormData
          const formData = createExtendedFormData({
            title,
            description,
            priority,
            category,
          });

          // 调用 addTodo Server Action
          const result = await addTodo(initialState, formData);

          // 操作应该成功
          if (!result.success) return false;

          // 获取所有 Todos
          const todos = await getTodos();

          // 应该有一个 Todo
          if (todos.length !== 1) return false;

          const createdTodo = todos[0];

          // 验证所有字段
          const titleMatch = createdTodo.title === title.trim();
          const descriptionMatch =
            description === undefined || description.trim() === ''
              ? createdTodo.description === undefined
              : createdTodo.description === description.trim();
          const priorityMatch = createdTodo.priority === priority;
          const categoryMatch = createdTodo.category === category;

          return titleMatch && descriptionMatch && priorityMatch && categoryMatch;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 7: Action 返回结构一致性（扩展版）
   *
   * *For any* Server Action 调用（addTodo、toggleTodo、deleteTodo、updateTodo），
   * 返回值应符合 ActionResult 接口结构，包含 success 布尔值和 message 字符串。
   * 扩展版包含 updateTodo 的测试。
   *
   * **Validates: Requirements 2.5**
   *
   * Feature: nextjs-todo-app, Property 7: Action 返回结构一致性（扩展版）
   */
  test('Property 7 (Extended): All Server Actions including updateTodo should return valid ActionResult structure', async () => {
    /**
     * 验证 ActionResult 结构的辅助函数
     */
    function isValidActionResult(result: unknown): boolean {
      if (typeof result !== 'object' || result === null) return false;
      const r = result as Record<string, unknown>;
      return typeof r.success === 'boolean' && typeof r.message === 'string';
    }

    await fc.assert(
      fc.asyncProperty(
        // 生成测试数据
        fc.record({
          title: fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
          newTitle: fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
          description: fc.option(fc.string({ minLength: 0, maxLength: 500 }), { nil: undefined }),
          priority: fc.constantFrom(...VALID_PRIORITIES),
          category: fc.constantFrom(...VALID_CATEGORIES),
          actionType: fc.constantFrom('add', 'toggle', 'delete', 'update') as fc.Arbitrary<
            'add' | 'toggle' | 'delete' | 'update'
          >,
        }),
        async ({ title, newTitle, description, priority, category, actionType }) => {
          // 重置数据文件
          await resetDataFile();

          let result: ActionResult;

          switch (actionType) {
            case 'add': {
              const formData = createExtendedFormData({ title, description, priority, category });
              result = await addTodo(initialState, formData);
              break;
            }
            case 'toggle': {
              const created = await createTodo({ title, priority, category });
              result = await toggleTodo(created.id);
              break;
            }
            case 'delete': {
              const created = await createTodo({ title, priority, category });
              result = await deleteTodo(created.id);
              break;
            }
            case 'update': {
              const created = await createTodo({ title, priority, category });
              const formData = createExtendedFormData({
                title: newTitle,
                description,
                priority,
                category,
              });
              result = await updateTodo(created.id, initialState, formData);
              break;
            }
          }

          // 属性断言：返回值应符合 ActionResult 结构
          return isValidActionResult(result);
        }
      ),
      { numRuns: 100 }
    );
  });
});
