/**
 * 待办事项类型定义
 * 
 * 本文件定义了 TODO 应用中使用的所有 TypeScript 接口和类型。
 * 这些类型在整个应用中共享，确保类型安全和代码一致性。
 */

/**
 * 优先级类型 (Priority)
 * 
 * 定义待办事项的优先级等级：
 * - high: 高优先级，需要优先处理
 * - medium: 中优先级，正常处理
 * - low: 低优先级，可延后处理
 */
export type Priority = 'high' | 'medium' | 'low';

/**
 * 分类类型 (Category)
 * 
 * 定义待办事项的分类：
 * - work: 工作相关任务
 * - personal: 个人事务
 * - study: 学习任务
 * - other: 其他类型
 */
export type Category = 'work' | 'personal' | 'study' | 'other';

/**
 * 分类配置 (Category Configuration)
 * 
 * 定义每个分类的显示标签和主题颜色。
 * 用于 UI 渲染时显示分类名称和对应的颜色标识。
 */
export const CATEGORIES: Record<Category, { label: string; color: string }> = {
  work: { label: '工作', color: 'blue' },
  personal: { label: '个人', color: 'green' },
  study: { label: '学习', color: 'purple' },
  other: { label: '其他', color: 'gray' },
};

/**
 * 优先级配置 (Priority Configuration)
 * 
 * 定义每个优先级的显示标签和主题颜色。
 * 用于 UI 渲染时显示优先级名称和对应的颜色标识。
 */
export const PRIORITIES: Record<Priority, { label: string; color: string }> = {
  high: { label: '高', color: 'red' },
  medium: { label: '中', color: 'yellow' },
  low: { label: '低', color: 'green' },
};

/**
 * 待办事项实体 (Todo Entity) - 扩展版
 * 
 * 表示单个待办事项的数据结构。
 * 包含基础属性和扩展属性（描述、优先级、分类、更新时间）。
 */
export interface Todo {
  /** 唯一标识符 (UUID v4 格式) */
  id: string;
  /** 待办事项标题 */
  title: string;
  /** 详细描述（可选） */
  description?: string;
  /** 完成状态：true 表示已完成，false 表示未完成 */
  completed: boolean;
  /** 优先级：high | medium | low */
  priority: Priority;
  /** 分类：work | personal | study | other */
  category: Category;
  /** 创建时间 (ISO 8601 格式字符串，如 "2024-01-01T10:00:00.000Z") */
  createdAt: string;
  /** 更新时间 (ISO 8601 格式字符串，可选) */
  updatedAt?: string;
}

/**
 * 统计数据接口 (TodoStats)
 * 
 * 用于仪表盘展示的统计信息。
 * 包含总数、完成数、待完成数，以及按分类和优先级的分布统计。
 */
export interface TodoStats {
  /** 总任务数 */
  total: number;
  /** 已完成任务数 */
  completed: number;
  /** 待完成任务数 */
  pending: number;
  /** 按分类统计的任务数量 */
  byCategory: Record<Category, number>;
  /** 按优先级统计的任务数量 */
  byPriority: Record<Priority, number>;
}

/**
 * Server Action 返回结果 (Action Result)
 * 
 * 所有 Server Action 都返回此结构，用于：
 * 1. 告知客户端操作是否成功
 * 2. 提供用户友好的消息
 * 3. 返回表单验证错误（如有）
 * 4. 返回操作相关数据（如新建 ID、重定向路径）
 * 
 * 配合 React 19 的 useActionState hook 使用，
 * 可以方便地在客户端处理服务端返回的状态和错误。
 */
export interface ActionResult {
  /** 操作是否成功 */
  success: boolean;
  /** 操作结果消息（成功提示或错误描述） */
  message: string;
  /** 
   * 字段级验证错误（可选）
   * 键为字段名，值为该字段的错误消息数组
   * 例如：{ title: ['标题不能为空', '标题过长'] }
   */
  errors?: {
    title?: string[];
    description?: string[];
    priority?: string[];
    category?: string[];
  };
  /**
   * 操作返回的数据（可选）
   * 用于返回新建/更新后的 ID 或重定向路径
   */
  data?: {
    /** 新建或更新后的待办事项 ID */
    id?: string;
    /** 操作后的重定向路径 */
    redirectTo?: string;
  };
}

/**
 * 乐观更新操作类型 (Optimistic Action)
 * 
 * 定义了 useOptimistic hook 支持的操作类型。
 * 乐观更新允许 UI 在 Server Action 完成前立即响应用户操作，
 * 提供更流畅的用户体验。
 * 
 * 工作原理：
 * 1. 用户触发操作（如点击删除）
 * 2. UI 立即更新（乐观地假设操作会成功）
 * 3. Server Action 在后台执行
 * 4. 如果失败，React 自动回滚到操作前的状态
 */
export type OptimisticAction =
  /** 添加新待办事项 */
  | { type: 'add'; todo: Todo }
  /** 切换待办事项的完成状态 */
  | { type: 'toggle'; id: string }
  /** 删除待办事项 */
  | { type: 'delete'; id: string }
  /** 更新待办事项 */
  | { type: 'update'; todo: Todo };
