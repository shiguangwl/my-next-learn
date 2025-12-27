/**
 * 数据层属性测试 (Property-Based Tests for Data Layer)
 *
 * 使用 fast-check 进行属性测试，验证数据层的核心正确性属性。
 * 每个属性测试运行 100 次迭代，使用随机生成的输入验证系统行为。
 *
 * 注意：使用 describe.sequential 确保测试串行执行，避免文件操作竞争
 */

import { describe, test, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { promises as fs } from 'fs';
import path from 'path';
import { getTodos, createTodo, removeTodo, getTodosByCategory, getStats, updateTodo } from '@/lib/todo-store';
import type { Category, Priority } from '@/types/todo';

// 测试数据文件路径
const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE_PATH = path.join(DATA_DIR, 'todos.json');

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

describe.sequential('Todo Store - Property Based Tests', () => {
  beforeEach(async () => {
    await resetDataFile();
  });

  afterEach(async () => {
    await resetDataFile();
  });

  /**
   * Property 2: 数据持久化 Round-Trip
   *
   * *For any* 有效的 Todo 标题，通过 createTodo 创建后，
   * 调用 getTodos 应能获取到包含该 Todo 的列表，且 Todo 的 title 与创建时一致。
   *
   * **Validates: Requirements 2.1, 5.2, 5.3**
   *
   * Feature: nextjs-todo-app, Property 2: 数据持久化 Round-Trip
   */
  test('Property 2: createTodo then getTodos should contain the created todo with matching title', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成非空字符串作为标题（至少 1 个非空白字符）
        fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
        async (title) => {
          // 重置数据文件
          await resetDataFile();

          // 创建新的 Todo（使用新的参数格式）
          const created = await createTodo({ title });

          // 获取所有 Todos
          const todos = await getTodos();

          // 验证：创建的 Todo 应该在列表中
          const found = todos.find((t) => t.id === created.id);

          // 属性断言：
          // 1. 能找到创建的 Todo
          // 2. 标题与创建时一致（trim 后）
          return found !== undefined && found.title === title.trim();
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: 列表排序正确性
   *
   * *For any* 包含多个 Todo 的列表，getTodos 返回的结果应按 createdAt 降序排列，
   * 即第一个元素的 createdAt 应大于或等于后续所有元素的 createdAt。
   *
   * **Validates: Requirements 1.5**
   *
   * Feature: nextjs-todo-app, Property 4: 列表排序正确性
   */
  test('Property 4: getTodos should return todos sorted by createdAt in descending order', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成 2-10 个非空标题的数组
        fc.array(
          fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
          { minLength: 2, maxLength: 10 }
        ),
        async (titles) => {
          // 重置数据文件
          await resetDataFile();

          // 依次创建多个 Todos（每次创建之间添加小延迟确保时间戳不同）
          for (const title of titles) {
            await createTodo({ title });
            // 添加 1ms 延迟确保 createdAt 不同
            await new Promise((resolve) => setTimeout(resolve, 1));
          }

          // 获取所有 Todos
          const todos = await getTodos();

          // 验证排序：每个元素的 createdAt 应 >= 下一个元素的 createdAt
          for (let i = 0; i < todos.length - 1; i++) {
            if (todos[i].createdAt < todos[i + 1].createdAt) {
              return false; // 排序不正确
            }
          }

          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 6: 删除操作有效性
   *
   * *For any* 存在的 Todo，调用 removeTodo 后，再次调用 getTodos 应不包含该 Todo。
   *
   * **Validates: Requirements 4.1**
   *
   * Feature: nextjs-todo-app, Property 6: 删除操作有效性
   */
  test('Property 6: removeTodo should remove the todo from the list', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成非空标题
        fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
        async (title) => {
          // 重置数据文件
          await resetDataFile();

          // 创建一个 Todo（使用新的参数格式）
          const created = await createTodo({ title });

          // 删除该 Todo
          const deleteResult = await removeTodo(created.id);

          // 获取所有 Todos
          const todos = await getTodos();

          // 属性断言：
          // 1. 删除操作返回 true（成功）
          // 2. 列表中不再包含该 Todo
          const stillExists = todos.some((t) => t.id === created.id);

          return deleteResult === true && stillExists === false;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 9: 分类筛选正确性
   *
   * *For any* 有效的分类值（work、personal、study、other），
   * 访问 getTodosByCategory 时，返回的 Todo 列表应仅包含该分类的待办事项。
   *
   * **Validates: Requirements 11.2, 11.5**
   *
   * Feature: nextjs-todo-app, Property 9: 分类筛选正确性
   */
  test('Property 9: getTodosByCategory should only return todos of that category', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成分类和多个带分类的 Todo 数据
        fc.record({
          targetCategory: fc.constantFrom<Category>('work', 'personal', 'study', 'other'),
          todosData: fc.array(
            fc.record({
              title: fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
              category: fc.constantFrom<Category>('work', 'personal', 'study', 'other'),
            }),
            { minLength: 1, maxLength: 10 }
          ),
        }),
        async ({ targetCategory, todosData }) => {
          // 重置数据文件
          await resetDataFile();

          // 创建多个不同分类的 Todos
          for (const data of todosData) {
            await createTodo({ title: data.title, category: data.category });
          }

          // 获取指定分类的 Todos
          const filteredTodos = await getTodosByCategory(targetCategory);

          // 属性断言：所有返回的 Todo 都应该属于目标分类
          return filteredTodos.every((todo) => todo.category === targetCategory);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 10: 统计数据一致性
   *
   * *For any* Todo 列表状态，getStats 返回的统计数据应满足：
   * total = completed + pending，且 byCategory 各分类数量之和等于 total。
   *
   * **Validates: Requirements 15.2, 15.3, 15.4**
   *
   * Feature: nextjs-todo-app, Property 10: 统计数据一致性
   */
  test('Property 10: stats should be consistent with todo list', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成多个带不同属性的 Todo 数据
        fc.array(
          fc.record({
            title: fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
            category: fc.constantFrom<Category>('work', 'personal', 'study', 'other'),
            priority: fc.constantFrom<Priority>('high', 'medium', 'low'),
          }),
          { minLength: 0, maxLength: 15 }
        ),
        async (todosData) => {
          // 重置数据文件
          await resetDataFile();

          // 创建多个 Todos
          for (const data of todosData) {
            await createTodo({
              title: data.title,
              category: data.category,
              priority: data.priority,
            });
          }

          // 获取统计数据
          const stats = await getStats();
          const todos = await getTodos();

          // 属性断言 1: total 应等于实际 Todo 数量
          if (stats.total !== todos.length) return false;

          // 属性断言 2: total = completed + pending
          if (stats.total !== stats.completed + stats.pending) return false;

          // 属性断言 3: byCategory 各分类数量之和等于 total
          const categorySum = Object.values(stats.byCategory).reduce((a, b) => a + b, 0);
          if (categorySum !== stats.total) return false;

          // 属性断言 4: byPriority 各优先级数量之和等于 total
          const prioritySum = Object.values(stats.byPriority).reduce((a, b) => a + b, 0);
          if (prioritySum !== stats.total) return false;

          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 11: 更新操作数据完整性
   *
   * *For any* 存在的 Todo，调用 updateTodo 更新部分字段后，
   * 未更新的字段应保持原值不变。
   *
   * **Validates: Requirements 10.4, 10.5**
   *
   * Feature: nextjs-todo-app, Property 11: 更新操作数据完整性
   */
  test('Property 11: updateTodo should preserve unchanged fields', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成初始 Todo 数据和更新数据
        fc.record({
          initialTitle: fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
          initialCategory: fc.constantFrom<Category>('work', 'personal', 'study', 'other'),
          initialPriority: fc.constantFrom<Priority>('high', 'medium', 'low'),
          newTitle: fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
          updateTitle: fc.boolean(), // 是否更新 title
        }),
        async ({ initialTitle, initialCategory, initialPriority, newTitle, updateTitle }) => {
          // 重置数据文件
          await resetDataFile();

          // 创建初始 Todo
          const created = await createTodo({
            title: initialTitle,
            category: initialCategory,
            priority: initialPriority,
          });

          // 根据 updateTitle 决定是否更新 title
          const updates = updateTitle ? { title: newTitle } : {};
          const updated = await updateTodo(created.id, updates);

          if (!updated) return false;

          // 属性断言：
          // 1. 如果更新了 title，新值应该是 newTitle.trim()
          // 2. 如果没更新 title，应该保持原值
          const expectedTitle = updateTitle ? newTitle.trim() : initialTitle.trim();
          if (updated.title !== expectedTitle) return false;

          // 3. 未更新的字段应保持原值
          if (updated.category !== initialCategory) return false;
          if (updated.priority !== initialPriority) return false;
          if (updated.id !== created.id) return false;
          if (updated.createdAt !== created.createdAt) return false;

          // 4. updatedAt 应该被设置
          if (!updated.updatedAt) return false;

          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});
