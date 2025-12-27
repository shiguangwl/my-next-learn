/**
 * 表单验证 Schema
 * 
 * 使用 Zod 进行类型安全的表单验证。
 * 
 * Zod 的优势：
 * 1. TypeScript 类型推导 - 从 schema 自动生成类型
 * 2. 运行时验证 - 确保数据符合预期格式
 * 3. 友好的错误消息 - 易于本地化
 * 4. 组合性 - 可以复用和组合 schema
 * 
 * 最佳实践：
 * - 在 Server Actions 中使用，确保服务端数据安全
 * - 可选：在客户端使用，提供即时反馈
 */

import { z } from 'zod';

/**
 * 优先级枚举验证
 */
export const prioritySchema = z.enum(['high', 'medium', 'low'], {
  errorMap: () => ({ message: '优先级必须是 high、medium 或 low' }),
});

/**
 * 分类枚举验证
 */
export const categorySchema = z.enum(['work', 'personal', 'study', 'other'], {
  errorMap: () => ({ message: '分类必须是 work、personal、study 或 other' }),
});

/**
 * 创建待办事项的验证 Schema
 * 
 * 使用场景：addTodo Server Action
 */
export const createTodoSchema = z.object({
  title: z
    .string({
      required_error: '标题不能为空',
      invalid_type_error: '标题必须是文本',
    })
    .min(1, '标题不能为空')
    .max(100, '标题不能超过 100 个字符')
    .trim(), // 自动移除首尾空格

  description: z
    .string()
    .max(500, '描述不能超过 500 个字符')
    .trim()
    .optional()
    .or(z.literal('')), // 允许空字符串

  priority: prioritySchema.default('medium'),

  category: categorySchema.default('other'),
});

/**
 * 更新待办事项的验证 Schema
 * 
 * 使用 partial() 使所有字段变为可选
 * 使用场景：updateTodo Server Action
 */
export const updateTodoSchema = createTodoSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: '至少需要更新一个字段',
  });

/**
 * 切换待办完成状态的验证 Schema
 */
export const toggleTodoSchema = z.object({
  id: z.string().uuid('无效的待办事项 ID'),
});

/**
 * 删除待办事项的验证 Schema
 */
export const deleteTodoSchema = z.object({
  id: z.string().uuid('无效的待办事项 ID'),
});

/**
 * 批量操作的验证 Schema
 */
export const bulkOperationSchema = z.object({
  ids: z
    .array(z.string().uuid('无效的待办事项 ID'))
    .min(1, '至少选择一个待办事项'),
  operation: z.enum(['delete', 'complete', 'incomplete'], {
    errorMap: () => ({ message: '无效的操作类型' }),
  }),
});

/**
 * 类型推导
 * 
 * 使用 z.infer 从 schema 自动推导 TypeScript 类型
 * 这样可以确保验证规则和类型定义始终保持一致
 */
export type CreateTodoInput = z.infer<typeof createTodoSchema>;
export type UpdateTodoInput = z.infer<typeof updateTodoSchema>;
export type ToggleTodoInput = z.infer<typeof toggleTodoSchema>;
export type DeleteTodoInput = z.infer<typeof deleteTodoSchema>;
export type BulkOperationInput = z.infer<typeof bulkOperationSchema>;

/**
 * 验证辅助函数
 * 
 * 将 Zod 错误转换为更友好的格式
 */
export function formatZodErrors(error: z.ZodError): Record<string, string[]> {
  return error.flatten().fieldErrors as Record<string, string[]>;
}

/**
 * 安全解析函数
 * 
 * 解析数据并返回结果和错误
 */
export function safeParse<T>(
  schema: z.ZodSchema<T>,
  data: unknown
): { success: true; data: T } | { success: false; errors: Record<string, string[]> } {
  const result = schema.safeParse(data);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return { success: false, errors: formatZodErrors(result.error) };
}

