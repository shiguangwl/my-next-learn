/**
 * Server Actions - 待办事项操作
 *
 * Server Actions 是 Next.js 13.4+ 引入的特性，允许在服务端直接处理表单提交和数据变更。
 *
 * 工作原理：
 * 1. 使用 'use server' 指令标记的函数会在服务端执行
 * 2. 客户端可以像调用普通函数一样调用这些 Server Actions
 * 3. Next.js 自动处理客户端与服务端之间的通信（通过 HTTP POST 请求）
 * 4. 调用 revalidatePath 可以触发页面重新验证，刷新服务端组件的数据
 *
 * 优势：
 * - 无需手动创建 API 路由
 * - 类型安全（TypeScript 支持）
 * - 自动处理 CSRF 保护
 * - 可以直接在表单的 action 属性中使用
 */
'use server';

import { revalidatePath } from 'next/cache';
import { createTodo, updateTodoStatus, removeTodo, updateTodo as updateTodoInStore } from '@/lib/todo-store';
import type { ActionResult, Priority, Category } from '@/types/todo';

/**
 * 添加新的待办事项（扩展版）
 *
 * 这个 Server Action 配合 React 19 的 useActionState hook 使用。
 * useActionState 会自动管理表单状态，并在每次提交时调用此函数。
 *
 * 函数签名说明：
 * - prevState: 上一次调用的返回值（首次调用时为初始状态）
 * - formData: 表单提交的数据，由浏览器自动收集
 *
 * 扩展属性支持：
 * - description: 详细描述（可选）
 * - priority: 优先级（high/medium/low，默认 medium）
 * - category: 分类（work/personal/study/other，默认 other）
 *
 * @param prevState 上一次操作的结果状态
 * @param formData 表单数据，包含 title、description、priority、category 字段
 * @returns ActionResult 操作结果，包含成功/失败状态和消息
 */
export async function addTodo(
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  // 从表单数据中获取所有字段
  const rawTitle = formData.get('title');
  const rawDescription = formData.get('description');
  const rawPriority = formData.get('priority');
  const rawCategory = formData.get('category');

  // 类型检查：确保 title 是字符串
  if (typeof rawTitle !== 'string') {
    return {
      success: false,
      message: '无效的表单数据',
      errors: { title: ['标题字段缺失或格式错误'] },
    };
  }

  // 去除首尾空白字符
  const title = rawTitle.trim();

  // 验证：标题不能为空或仅包含空白字符
  // 这里的验证逻辑对应 Property 3: 空白标题验证
  if (!title) {
    return {
      success: false,
      message: '请输入待办事项标题',
      errors: { title: ['标题不能为空'] },
    };
  }

  // 处理可选字段：description
  const description = typeof rawDescription === 'string' ? rawDescription.trim() : undefined;

  // 验证并处理 priority 字段
  const validPriorities = ['high', 'medium', 'low'] as const;
  let priority: Priority | undefined;
  if (rawPriority && typeof rawPriority === 'string') {
    if (!validPriorities.includes(rawPriority as Priority)) {
      return {
        success: false,
        message: '无效的优先级',
        errors: { priority: ['优先级必须是 high、medium 或 low'] },
      };
    }
    priority = rawPriority as Priority;
  }

  // 验证并处理 category 字段
  const validCategories = ['work', 'personal', 'study', 'other'] as const;
  let category: Category | undefined;
  if (rawCategory && typeof rawCategory === 'string') {
    if (!validCategories.includes(rawCategory as Category)) {
      return {
        success: false,
        message: '无效的分类',
        errors: { category: ['分类必须是 work、personal、study 或 other'] },
      };
    }
    category = rawCategory as Category;
  }

  try {
    // 调用数据层创建待办事项（使用扩展参数格式）
    const newTodo = await createTodo({
      title,
      description: description || undefined,
      priority,
      category,
    });

    // revalidatePath 说明：
    // 调用此函数会使 Next.js 重新验证指定路径的缓存
    // 这会触发服务端组件重新获取数据并渲染
    // 刷新多个相关路径以确保数据一致性
    revalidatePath('/');
    revalidatePath('/todos');
    revalidatePath('/dashboard');
    // 如果有分类，也刷新对应分类页面
    if (newTodo.category) {
      revalidatePath(`/categories/${newTodo.category}`);
    }

    return {
      success: true,
      message: '添加成功',
      data: {
        id: newTodo.id,
      },
    };
  } catch (error) {
    // 服务端错误处理
    console.error('添加待办事项失败:', error);
    return {
      success: false,
      message: '添加失败，请稍后重试',
    };
  }
}

/**
 * 切换待办事项的完成状态
 *
 * 这个操作具有幂等性特征：连续调用两次会恢复原状态。
 * toggle(id) → toggle(id) = 原状态
 *
 * @param id 待办事项的唯一标识符
 * @returns ActionResult 操作结果
 */
export async function toggleTodo(id: string): Promise<ActionResult> {
  // 参数验证
  if (!id || typeof id !== 'string') {
    return {
      success: false,
      message: '无效的待办事项 ID',
    };
  }

  try {
    // 调用数据层切换状态
    const updatedTodo = await updateTodoStatus(id);

    if (!updatedTodo) {
      // 未找到指定的待办事项
      return {
        success: false,
        message: '待办事项不存在',
      };
    }

    // 刷新页面数据
    revalidatePath('/');

    return {
      success: true,
      message: updatedTodo.completed ? '已标记为完成' : '已标记为未完成',
    };
  } catch (error) {
    console.error('切换待办事项状态失败:', error);
    return {
      success: false,
      message: '操作失败，请稍后重试',
    };
  }
}

/**
 * 删除待办事项
 *
 * 从存储中永久移除指定的待办事项。
 * 删除后，该项目将不再出现在列表中。
 *
 * @param id 待办事项的唯一标识符
 * @returns ActionResult 操作结果
 */
export async function deleteTodo(id: string): Promise<ActionResult> {
  // 参数验证
  if (!id || typeof id !== 'string') {
    return {
      success: false,
      message: '无效的待办事项 ID',
    };
  }

  try {
    // 调用数据层删除待办事项
    const deleted = await removeTodo(id);

    if (!deleted) {
      // 未找到要删除的待办事项
      return {
        success: false,
        message: '待办事项不存在或已被删除',
      };
    }

    // 刷新页面数据
    revalidatePath('/');

    return {
      success: true,
      message: '删除成功',
    };
  } catch (error) {
    console.error('删除待办事项失败:', error);
    return {
      success: false,
      message: '删除失败，请稍后重试',
    };
  }
}


/**
 * 更新待办事项（详情页编辑）
 *
 * 这个 Server Action 用于详情页的编辑功能。
 * 支持编辑 title、description、priority、category 字段。
 * 
 * 特点：
 * 1. 支持部分字段更新，未提供的字段保持原值
 * 2. 返回 redirectTo 用于导航回列表页
 * 3. 调用 revalidatePath 刷新相关页面缓存
 *
 * @param id 待办事项的唯一标识符
 * @param prevState 上一次操作的结果状态
 * @param formData 表单数据，包含 title、description、priority、category 字段
 * @returns ActionResult 操作结果，包含成功/失败状态、消息和重定向路径
 */
export async function updateTodo(
  id: string,
  prevState: ActionResult,
  formData: FormData
): Promise<ActionResult> {
  // 参数验证：ID 必须存在
  if (!id || typeof id !== 'string') {
    return {
      success: false,
      message: '无效的待办事项 ID',
    };
  }

  // 从表单数据中获取所有字段
  const rawTitle = formData.get('title');
  const rawDescription = formData.get('description');
  const rawPriority = formData.get('priority');
  const rawCategory = formData.get('category');

  // 类型检查：确保 title 是字符串
  if (typeof rawTitle !== 'string') {
    return {
      success: false,
      message: '无效的表单数据',
      errors: { title: ['标题字段缺失或格式错误'] },
    };
  }

  // 去除首尾空白字符
  const title = rawTitle.trim();

  // 验证：标题不能为空或仅包含空白字符
  if (!title) {
    return {
      success: false,
      message: '请输入待办事项标题',
      errors: { title: ['标题不能为空'] },
    };
  }

  // 处理可选字段：description
  const description = typeof rawDescription === 'string' ? rawDescription.trim() : undefined;

  // 验证并处理 priority 字段
  const validPriorities = ['high', 'medium', 'low'] as const;
  let priority: Priority | undefined;
  if (rawPriority && typeof rawPriority === 'string') {
    if (!validPriorities.includes(rawPriority as Priority)) {
      return {
        success: false,
        message: '无效的优先级',
        errors: { priority: ['优先级必须是 high、medium 或 low'] },
      };
    }
    priority = rawPriority as Priority;
  }

  // 验证并处理 category 字段
  const validCategories = ['work', 'personal', 'study', 'other'] as const;
  let category: Category | undefined;
  if (rawCategory && typeof rawCategory === 'string') {
    if (!validCategories.includes(rawCategory as Category)) {
      return {
        success: false,
        message: '无效的分类',
        errors: { category: ['分类必须是 work、personal、study 或 other'] },
      };
    }
    category = rawCategory as Category;
  }

  try {
    // 调用数据层更新待办事项
    const updatedTodo = await updateTodoInStore(id, {
      title,
      description: description || undefined,
      priority,
      category,
    });

    if (!updatedTodo) {
      return {
        success: false,
        message: '待办事项不存在',
      };
    }

    // 刷新相关页面缓存
    // revalidatePath 会使 Next.js 重新验证指定路径的缓存
    revalidatePath('/');
    revalidatePath('/todos');
    revalidatePath(`/todos/${id}`);
    revalidatePath('/dashboard');
    // 刷新分类页面
    if (updatedTodo.category) {
      revalidatePath(`/categories/${updatedTodo.category}`);
    }

    return {
      success: true,
      message: '更新成功',
      data: {
        id: updatedTodo.id,
        redirectTo: '/todos', // 返回列表页
      },
    };
  } catch (error) {
    console.error('更新待办事项失败:', error);
    return {
      success: false,
      message: '更新失败，请稍后重试',
    };
  }
}
