/**
 * 动态路由属性测试 (Property-Based Tests for Dynamic Routes)
 *
 * 使用 fast-check 进行属性测试，验证动态路由相关功能的正确性。
 * 每个属性测试运行 100 次迭代，使用随机生成的输入验证系统行为。
 *
 * 注意：使用 describe.sequential 确保测试串行执行，避免文件操作竞争
 */

import { describe, test, beforeEach, afterEach, expect } from 'vitest';
import * as fc from 'fast-check';
import { promises as fs } from 'fs';
import path from 'path';
import { getTodos, createTodo, getTodoById, getTodosByCategory } from '@/lib/todo-store';
import { CATEGORY_LIST } from '@/lib/constants';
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

describe.sequential('Dynamic Routes - Property Based Tests', () => {
  beforeEach(async () => {
    await resetDataFile();
  });

  afterEach(async () => {
    await resetDataFile();
  });

  /**
   * Property 8: 动态路由参数获取正确性
   *
   * *For any* 存在的 Todo ID，调用 getTodoById 应能正确获取该 ID 对应的 Todo 数据，
   * 且返回的数据与创建时的数据一致。
   *
   * **Validates: Requirements 10.2, 10.3**
   *
   * Feature: nextjs-todo-app, Property 8: 动态路由参数获取正确性
   */
  test('Property 8: getTodoById should return correct todo data for existing ID', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成完整的 Todo 创建数据
        fc.record({
          title: fc.string({ minLength: 1, maxLength: 100 }).filter((s) => s.trim().length > 0),
          description: fc.option(
            fc.string({ minLength: 1, maxLength: 200 }).filter((s) => s.trim().length > 0),
            { nil: undefined }
          ),
          category: fc.constantFrom<Category>('work', 'personal', 'study', 'other'),
          priority: fc.constantFrom<Priority>('high', 'medium', 'low'),
        }),
        async ({ title, description, category, priority }) => {
          // 重置数据文件
          await resetDataFile();

          // 创建一个 Todo
          const created = await createTodo({
            title,
            description,
            category,
            priority,
          });

          // 使用 ID 获取 Todo（模拟动态路由参数获取）
          const fetched = await getTodoById(created.id);

          // 属性断言：
          // 1. 能够获取到 Todo（不为 null）
          if (!fetched) return false;

          // 2. ID 一致
          if (fetched.id !== created.id) return false;

          // 3. 标题一致（trim 后）
          if (fetched.title !== title.trim()) return false;

          // 4. 描述一致（如果有的话）
          const expectedDescription = description?.trim() || undefined;
          if (fetched.description !== expectedDescription) return false;

          // 5. 分类一致
          if (fetched.category !== category) return false;

          // 6. 优先级一致
          if (fetched.priority !== priority) return false;

          // 7. 完成状态为 false（新建的 Todo）
          if (fetched.completed !== false) return false;

          // 8. 创建时间存在
          if (!fetched.createdAt) return false;

          return true;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8 补充测试: 不存在的 ID 应返回 null
   *
   * *For any* 不存在的 Todo ID，调用 getTodoById 应返回 null。
   * 这验证了 not-found 页面的触发条件。
   *
   * **Validates: Requirements 10.6**
   *
   * Feature: nextjs-todo-app, Property 8: 动态路由参数获取正确性（不存在的 ID）
   */
  test('Property 8 (supplement): getTodoById should return null for non-existing ID', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成随机 UUID 格式的 ID
        fc.uuid(),
        async (randomId) => {
          // 重置数据文件（确保是空的）
          await resetDataFile();

          // 尝试获取不存在的 Todo
          const result = await getTodoById(randomId);

          // 属性断言：应返回 null
          return result === null;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 8 补充测试: 多个 Todo 中能正确获取指定 ID
   *
   * *For any* 包含多个 Todo 的列表，getTodoById 应能正确获取指定 ID 的 Todo，
   * 而不会返回其他 Todo 的数据。
   *
   * **Validates: Requirements 10.2, 10.3**
   *
   * Feature: nextjs-todo-app, Property 8: 动态路由参数获取正确性（多 Todo 场景）
   */
  test('Property 8 (multi-todo): getTodoById should return correct todo among multiple todos', async () => {
    await fc.assert(
      fc.asyncProperty(
        // 生成 2-5 个 Todo 的数据
        fc.array(
          fc.record({
            title: fc.string({ minLength: 1, maxLength: 50 }).filter((s) => s.trim().length > 0),
            category: fc.constantFrom<Category>('work', 'personal', 'study', 'other'),
            priority: fc.constantFrom<Priority>('high', 'medium', 'low'),
          }),
          { minLength: 2, maxLength: 5 }
        ),
        // 生成要查询的索引
        fc.nat(),
        async (todosData, indexSeed) => {
          // 重置数据文件
          await resetDataFile();

          // 创建多个 Todos 并记录它们
          const createdTodos = [];
          for (const data of todosData) {
            const todo = await createTodo({
              title: data.title,
              category: data.category,
              priority: data.priority,
            });
            createdTodos.push(todo);
          }

          // 选择一个要查询的 Todo（使用 indexSeed 取模）
          const targetIndex = indexSeed % createdTodos.length;
          const targetTodo = createdTodos[targetIndex];

          // 使用 ID 获取 Todo
          const fetched = await getTodoById(targetTodo.id);

          // 属性断言：
          // 1. 能够获取到 Todo
          if (!fetched) return false;

          // 2. 获取到的是正确的 Todo（ID 匹配）
          if (fetched.id !== targetTodo.id) return false;

          // 3. 标题匹配
          if (fetched.title !== targetTodo.title) return false;

          // 4. 分类匹配
          if (fetched.category !== targetTodo.category) return false;

          // 5. 优先级匹配
          if (fetched.priority !== targetTodo.priority) return false;

          return true;
        }
      ),
      { numRuns: 100 }
    );
  });
});

/**
 * 分类筛选页面单元测试 (Unit Tests for Category Filter Page)
 *
 * 测试分类筛选相关功能，包括：
 * 1. 有效分类参数的处理
 * 2. 无效分类参数的处理
 * 3. 分类筛选结果的正确性
 *
 * **Validates: Requirements 11.2**
 */
describe.sequential('Category Filter Page - Unit Tests', () => {
  beforeEach(async () => {
    await resetDataFile();
  });

  afterEach(async () => {
    await resetDataFile();
  });

  /**
   * 验证分类参数是否有效的辅助函数
   * 模拟页面中的 isValidCategory 函数
   */
  function isValidCategory(category: string): category is Category {
    return CATEGORY_LIST.includes(category as Category);
  }

  /**
   * 单元测试: 有效分类参数应被正确识别
   *
   * 测试所有预定义的有效分类值（work、personal、study、other）
   * 都能被正确识别为有效分类。
   *
   * **Validates: Requirements 11.2**
   */
  test('valid category parameters should be recognized', () => {
    // 测试所有有效分类
    expect(isValidCategory('work')).toBe(true);
    expect(isValidCategory('personal')).toBe(true);
    expect(isValidCategory('study')).toBe(true);
    expect(isValidCategory('other')).toBe(true);
  });

  /**
   * 单元测试: 无效分类参数应被正确拒绝
   *
   * 测试各种无效的分类参数，确保它们不会被误认为有效分类。
   * 这验证了 not-found 页面的触发条件。
   *
   * **Validates: Requirements 11.2**
   */
  test('invalid category parameters should be rejected', () => {
    // 测试各种无效分类
    expect(isValidCategory('invalid')).toBe(false);
    expect(isValidCategory('WORK')).toBe(false); // 大小写敏感
    expect(isValidCategory('Work')).toBe(false);
    expect(isValidCategory('')).toBe(false); // 空字符串
    expect(isValidCategory('123')).toBe(false); // 数字
    expect(isValidCategory('work ')).toBe(false); // 带空格
    expect(isValidCategory(' work')).toBe(false);
    expect(isValidCategory('unknown-category')).toBe(false);
    expect(isValidCategory('todos')).toBe(false); // 其他路由名
  });

  /**
   * 单元测试: 分类筛选应只返回指定分类的待办事项
   *
   * 创建多个不同分类的待办事项，验证筛选功能只返回目标分类的项目。
   *
   * **Validates: Requirements 11.2, 11.5**
   */
  test('getTodosByCategory should filter correctly', async () => {
    // 创建不同分类的待办事项
    await createTodo({ title: 'Work Task 1', category: 'work' });
    await createTodo({ title: 'Work Task 2', category: 'work' });
    await createTodo({ title: 'Personal Task', category: 'personal' });
    await createTodo({ title: 'Study Task', category: 'study' });

    // 筛选 work 分类
    const workTodos = await getTodosByCategory('work');
    expect(workTodos.length).toBe(2);
    expect(workTodos.every((t) => t.category === 'work')).toBe(true);

    // 筛选 personal 分类
    const personalTodos = await getTodosByCategory('personal');
    expect(personalTodos.length).toBe(1);
    expect(personalTodos[0].category).toBe('personal');

    // 筛选 other 分类（应为空）
    const otherTodos = await getTodosByCategory('other');
    expect(otherTodos.length).toBe(0);
  });

  /**
   * 单元测试: 空分类应返回空数组
   *
   * 当指定分类下没有待办事项时，应返回空数组而不是 null 或 undefined。
   *
   * **Validates: Requirements 11.2**
   */
  test('empty category should return empty array', async () => {
    // 不创建任何待办事项
    const todos = await getTodosByCategory('work');
    expect(todos).toEqual([]);
    expect(Array.isArray(todos)).toBe(true);
  });

  /**
   * 单元测试: 分类筛选结果应按创建时间倒序排列
   *
   * 验证筛选后的结果保持正确的排序顺序（最新的在前）。
   *
   * **Validates: Requirements 11.5**
   */
  test('filtered todos should be sorted by createdAt descending', async () => {
    // 创建多个同分类的待办事项（添加延迟确保时间戳不同）
    await createTodo({ title: 'First', category: 'work' });
    await new Promise((resolve) => setTimeout(resolve, 10));
    await createTodo({ title: 'Second', category: 'work' });
    await new Promise((resolve) => setTimeout(resolve, 10));
    await createTodo({ title: 'Third', category: 'work' });

    const todos = await getTodosByCategory('work');

    // 验证排序：最新的在前
    expect(todos[0].title).toBe('Third');
    expect(todos[1].title).toBe('Second');
    expect(todos[2].title).toBe('First');

    // 验证时间戳顺序
    for (let i = 0; i < todos.length - 1; i++) {
      expect(todos[i].createdAt >= todos[i + 1].createdAt).toBe(true);
    }
  });
});
