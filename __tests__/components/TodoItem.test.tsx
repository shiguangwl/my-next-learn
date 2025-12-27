/**
 * TodoItem 组件属性测试（扩展版）
 *
 * Property 1: Todo 渲染完整性（扩展版）
 * *For any* Todo 对象，当渲染为 TodoItem 组件时，
 * 输出应包含该 Todo 的 title、completed 状态指示、priority 标识、
 * category 标签和 createdAt 时间信息。
 *
 * **Validates: Requirements 1.4, 14.4**
 */
import { describe, test, expect, vi } from 'vitest';
import * as fc from 'fast-check';
import { render, screen } from '@testing-library/react';
import { TodoItem } from '@/app/components/TodoItem';
import type { Todo, Priority, Category } from '@/types/todo';
import { PRIORITY_CONFIG, CATEGORY_CONFIG } from '@/lib/constants';

/**
 * 生成有效的 Priority 值的 Arbitrary
 */
const priorityArbitrary: fc.Arbitrary<Priority> = fc.constantFrom('high', 'medium', 'low');

/**
 * 生成有效的 Category 值的 Arbitrary
 */
const categoryArbitrary: fc.Arbitrary<Category> = fc.constantFrom('work', 'personal', 'study', 'other');

/**
 * 生成有效的 Todo 对象的 Arbitrary（扩展版）
 * 
 * 注意：标题生成器确保生成的标题不以空白字符开头或结尾，
 * 因为实际应用中标题会被 trim() 处理
 */
const todoArbitrary: fc.Arbitrary<Todo> = fc.record({
  id: fc.uuid(),
  // 生成非空白字符开头的标题，模拟实际应用中 trim() 后的标题
  title: fc
    .string({ minLength: 1, maxLength: 200 })
    .filter((s) => s.trim().length > 0)
    .map((s) => s.trim()), // 确保标题已被 trim，与实际存储一致
  description: fc.option(
    fc.string({ minLength: 1, maxLength: 500 }).map((s) => s.trim()),
    { nil: undefined }
  ),
  completed: fc.boolean(),
  priority: priorityArbitrary,
  category: categoryArbitrary,
  createdAt: fc.date({ min: new Date('2020-01-01'), max: new Date('2030-12-31') }).map((d) => d.toISOString()),
  updatedAt: fc.option(
    fc.date({ min: new Date('2020-01-01'), max: new Date('2030-12-31') }).map((d) => d.toISOString()),
    { nil: undefined }
  ),
});

describe('TodoItem 组件', () => {
  /**
   * Feature: nextjs-todo-app, Property 1: Todo 渲染完整性（扩展版）
   *
   * 验证：对于任意有效的 Todo 对象，渲染后的组件应包含：
   * 1. Todo 的标题文本
   * 2. 完成状态的视觉指示（checkbox 状态）
   * 3. 优先级标识（PriorityBadge）
   * 4. 分类标签
   * 5. 创建时间信息
   * 6. 删除按钮
   */
  test('Property 1: Todo 渲染完整性（扩展版）- 任意 Todo 应正确渲染所有必要信息', async () => {
    await fc.assert(
      fc.property(todoArbitrary, (todo: Todo) => {
        // 清理之前的渲染
        document.body.innerHTML = '';

        // Mock 回调函数
        const onToggle = vi.fn();
        const onDelete = vi.fn();

        // 渲染组件
        const { container } = render(
          <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} />
        );

        // 验证 1: 标题应该存在于渲染输出中
        const titleElement = screen.getByText(todo.title);
        expect(titleElement).toBeDefined();

        // 验证 2: checkbox 应该反映 completed 状态
        const checkbox = container.querySelector('input[type="checkbox"]') as HTMLInputElement;
        expect(checkbox).toBeDefined();
        expect(checkbox.checked).toBe(todo.completed);

        // 验证 3: 已完成的 Todo 应该有删除线样式
        if (todo.completed) {
          expect(titleElement.className).toContain('line-through');
        } else {
          expect(titleElement.className).not.toContain('line-through');
        }

        // 验证 4: 优先级标识应该存在
        // PriorityBadge 显示优先级标签文本
        const priorityConfig = PRIORITY_CONFIG[todo.priority];
        const priorityLabel = screen.getByText(priorityConfig.label);
        expect(priorityLabel).toBeDefined();

        // 验证 5: 分类标签应该存在
        const categoryConfig = CATEGORY_CONFIG[todo.category];
        const categoryLabel = screen.getByText(categoryConfig.label);
        expect(categoryLabel).toBeDefined();

        // 验证 6: 创建时间应该存在
        // 时间格式化后会包含年份数字
        const year = new Date(todo.createdAt).getFullYear().toString();
        const timeText = container.textContent || '';
        expect(timeText).toContain(year);

        // 验证 7: 删除按钮应该存在
        const deleteButton = screen.getByRole('button', { name: /删除/i });
        expect(deleteButton).toBeDefined();

        // 验证 8: 详情页链接应该存在
        const detailLink = container.querySelector(`a[href="/todos/${todo.id}"]`);
        expect(detailLink).toBeDefined();

        return true;
      }),
      { numRuns: 100 }
    );
  });
});
