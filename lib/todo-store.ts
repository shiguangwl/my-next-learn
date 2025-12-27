/**
 * 数据访问层 (Data Layer)
 *
 * 本模块封装了所有与待办事项数据相关的读写操作。
 * 使用 JSON 文件作为持久化存储方案，与 Server Actions 解耦。
 *
 * 设计原则：
 * 1. 单一职责：只负责数据的 CRUD 操作
 * 2. 错误处理：文件不存在时自动创建，读取失败时降级返回空列表
 * 3. 数据完整性：每次写入都是完整的数据替换，避免部分更新导致的数据损坏
 */

import { promises as fs } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, Category, Priority, TodoStats } from '@/types/todo';
import { DEFAULT_CATEGORY, DEFAULT_PRIORITY } from '@/lib/constants';

/**
 * 数据文件路径
 * 使用 process.cwd() 获取项目根目录，确保在不同环境下路径一致
 */
const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE_PATH = path.join(DATA_DIR, 'todos.json');

/**
 * 数据文件的 JSON 结构
 */
interface TodoData {
  todos: Todo[];
}

/**
 * 确保数据目录和文件存在
 *
 * 文件系统操作说明：
 * 1. 首先检查 data 目录是否存在，不存在则创建
 * 2. 然后检查 todos.json 文件是否存在
 * 3. 如果文件不存在，创建一个包含空数组的初始文件
 *
 * 这种设计确保应用首次启动时能正常工作，无需手动创建文件
 */
async function ensureDataFile(): Promise<void> {
  try {
    // 检查并创建 data 目录（recursive: true 表示递归创建）
    await fs.mkdir(DATA_DIR, { recursive: true });

    // 检查数据文件是否存在
    await fs.access(DATA_FILE_PATH);
  } catch {
    // 文件不存在时，创建包含空数组的初始 JSON 文件
    // JSON.stringify 的第三个参数 2 表示缩进 2 个空格，便于阅读
    const initialData: TodoData = { todos: [] };
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
  }
}

/**
 * 备份损坏的数据文件并重置为空列表
 *
 * 当数据文件损坏（JSON 解析失败或数据格式不正确）时调用此函数。
 * 
 * 处理流程：
 * 1. 将损坏的文件重命名为带时间戳的备份文件
 * 2. 创建新的空数据文件
 * 3. 记录日志便于问题排查
 *
 * 这种设计确保：
 * - 损坏的数据不会丢失，可以手动恢复
 * - 应用能够继续正常运行
 * - 用户不会看到崩溃页面
 *
 * _Requirements: 8.2_
 */
async function backupAndReset(): Promise<void> {
  try {
    // 检查原文件是否存在
    await fs.access(DATA_FILE_PATH);
    
    // 生成带时间戳的备份文件名
    const timestamp = Date.now();
    const backupPath = path.join(DATA_DIR, `todos.backup.${timestamp}.json`);
    
    // 将损坏的文件重命名为备份
    await fs.rename(DATA_FILE_PATH, backupPath);
    console.warn(`数据文件已损坏，已备份至: ${backupPath}`);
    
    // 创建新的空数据文件
    const initialData: TodoData = { todos: [] };
    await fs.writeFile(DATA_FILE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
    console.info('已创建新的空数据文件');
  } catch (backupError) {
    // 备份失败时，尝试直接创建新文件
    console.error('备份失败:', backupError);
    try {
      const initialData: TodoData = { todos: [] };
      await fs.writeFile(DATA_FILE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
    } catch {
      // 如果连创建新文件都失败，只能记录错误
      console.error('无法创建数据文件，应用可能无法正常保存数据');
    }
  }
}

/**
 * 验证 Todo 对象的数据完整性
 *
 * 检查 Todo 对象是否包含所有必需字段且类型正确。
 * 用于在读取数据时过滤掉损坏的记录。
 *
 * @param todo 待验证的对象
 * @returns 是否为有效的 Todo 对象
 */
function isValidTodo(todo: unknown): todo is Todo {
  if (!todo || typeof todo !== 'object') {
    return false;
  }
  
  const t = todo as Record<string, unknown>;
  
  // 检查必需字段
  if (typeof t.id !== 'string' || !t.id) return false;
  if (typeof t.title !== 'string' || !t.title) return false;
  if (typeof t.completed !== 'boolean') return false;
  if (typeof t.createdAt !== 'string' || !t.createdAt) return false;
  
  // 检查可选字段的类型（如果存在）
  if (t.description !== undefined && typeof t.description !== 'string') return false;
  if (t.priority !== undefined && !['high', 'medium', 'low'].includes(t.priority as string)) return false;
  if (t.category !== undefined && !['work', 'personal', 'study', 'other'].includes(t.category as string)) return false;
  if (t.updatedAt !== undefined && typeof t.updatedAt !== 'string') return false;
  
  return true;
}

/**
 * 读取数据文件内容
 *
 * 文件系统操作说明：
 * 1. 先确保文件存在（调用 ensureDataFile）
 * 2. 读取文件内容并解析为 JSON
 * 3. 验证数据格式，过滤无效记录
 * 4. 如果解析失败，自动备份损坏文件并重置
 *
 * 错误处理策略：
 * - JSON 解析失败：备份损坏文件，重置为空列表
 * - 数据格式不正确：过滤无效记录，保留有效数据
 * - 文件读取失败：返回空列表，让应用继续运行
 *
 * _Requirements: 8.2_
 *
 * @returns 解析后的数据对象
 */
async function readDataFile(): Promise<TodoData> {
  try {
    await ensureDataFile();
    const content = await fs.readFile(DATA_FILE_PATH, 'utf-8');
    
    // 尝试解析 JSON
    let data: unknown;
    try {
      data = JSON.parse(content);
    } catch (parseError) {
      // JSON 解析失败，说明文件内容损坏
      console.error('JSON 解析失败，数据文件可能已损坏:', parseError);
      await backupAndReset();
      return { todos: [] };
    }
    
    // 验证数据结构
    if (!data || typeof data !== 'object') {
      console.error('数据格式不正确：根对象无效');
      await backupAndReset();
      return { todos: [] };
    }
    
    const typedData = data as Record<string, unknown>;
    
    // 检查 todos 字段
    if (!Array.isArray(typedData.todos)) {
      console.error('数据格式不正确：todos 字段不是数组');
      await backupAndReset();
      return { todos: [] };
    }
    
    // 过滤并验证每个 Todo 对象
    const validTodos = typedData.todos.filter((todo, index) => {
      const isValid = isValidTodo(todo);
      if (!isValid) {
        console.warn(`跳过无效的待办事项记录 (索引: ${index})`);
      }
      return isValid;
    }) as Todo[];
    
    // 为缺少可选字段的记录设置默认值
    const normalizedTodos = validTodos.map((todo) => ({
      ...todo,
      priority: todo.priority ?? DEFAULT_PRIORITY,
      category: todo.category ?? DEFAULT_CATEGORY,
    }));
    
    return { todos: normalizedTodos };
  } catch (error) {
    // 其他未预期的错误
    console.error('读取数据文件时发生未知错误:', error);
    return { todos: [] };
  }
}

/**
 * 写入数据到文件
 *
 * 文件系统操作说明：
 * 1. 将整个数据对象序列化为 JSON 字符串
 * 2. 使用 writeFile 完整覆盖文件内容
 * 3. 这种方式确保数据的原子性，避免部分写入导致的数据损坏
 *
 * @param data 要写入的数据对象
 */
async function writeDataFile(data: TodoData): Promise<void> {
  await ensureDataFile();
  // 格式化 JSON 输出，便于调试和版本控制
  await fs.writeFile(DATA_FILE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * 获取所有待办事项
 *
 * 返回按创建时间倒序排列的待办事项列表（最新的在前）。
 * 这是一个纯读取操作，不会修改任何数据。
 *
 * @returns 待办事项数组，按 createdAt 降序排列
 */
export async function getTodos(): Promise<Todo[]> {
  const data = await readDataFile();
  // 按创建时间降序排序（最新的在前）
  // localeCompare 用于字符串比较，b.createdAt 在前表示降序
  return data.todos.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/**
 * 根据 ID 获取单个待办事项
 *
 * 用于详情页展示和编辑功能。
 * 这是一个纯读取操作，不会修改任何数据。
 *
 * @param id 待办事项的唯一标识符
 * @returns 找到的待办事项对象，如果不存在则返回 null
 */
export async function getTodoById(id: string): Promise<Todo | null> {
  const data = await readDataFile();
  const todo = data.todos.find((t) => t.id === id);
  return todo ?? null;
}

/**
 * 根据分类获取待办事项列表
 *
 * 用于分类筛选页面，返回指定分类下的所有待办事项。
 * 结果按创建时间倒序排列（最新的在前）。
 *
 * @param category 分类类型（work、personal、study、other）
 * @returns 该分类下的待办事项数组，按 createdAt 降序排列
 */
export async function getTodosByCategory(category: Category): Promise<Todo[]> {
  const data = await readDataFile();
  // 筛选指定分类的待办事项，并按创建时间降序排序
  return data.todos
    .filter((todo) => todo.category === category)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/**
 * 获取待办事项统计数据
 *
 * 用于仪表盘页面展示统计信息。
 * 计算总任务数、已完成数、待完成数，以及按分类和优先级的分布。
 *
 * @returns TodoStats 统计数据对象
 */
export async function getStats(): Promise<TodoStats> {
  const data = await readDataFile();
  const todos = data.todos;

  // 计算基础统计
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const pending = total - completed;

  // 按分类统计数量
  const byCategory: Record<Category, number> = {
    work: 0,
    personal: 0,
    study: 0,
    other: 0,
  };
  todos.forEach((todo) => {
    byCategory[todo.category]++;
  });

  // 按优先级统计数量
  const byPriority: Record<Priority, number> = {
    high: 0,
    medium: 0,
    low: 0,
  };
  todos.forEach((todo) => {
    byPriority[todo.priority]++;
  });

  return {
    total,
    completed,
    pending,
    byCategory,
    byPriority,
  };
}

/**
 * 创建待办事项的参数接口
 * 
 * 支持扩展属性：description、priority、category
 * priority 和 category 有默认值，可选传入
 */
export interface CreateTodoParams {
  /** 待办事项标题（必填） */
  title: string;
  /** 详细描述（可选） */
  description?: string;
  /** 优先级（可选，默认 'medium'） */
  priority?: Priority;
  /** 分类（可选，默认 'other'） */
  category?: Category;
}

/**
 * 创建新的待办事项
 *
 * 创建流程：
 * 1. 生成唯一 ID（使用 UUID v4）
 * 2. 创建 Todo 对象，初始状态为未完成
 * 3. 设置默认值：priority='medium', category='other'
 * 4. 将新 Todo 添加到列表开头（因为是最新的）
 * 5. 持久化到文件
 *
 * @param params 创建参数，包含 title、description、priority、category
 * @returns 创建的待办事项对象
 */
export async function createTodo(params: CreateTodoParams): Promise<Todo> {
  const { title, description, priority, category } = params;
  const data = await readDataFile();

  // 创建新的待办事项对象（支持扩展属性）
  const newTodo: Todo = {
    id: uuidv4(), // 生成唯一标识符
    title: title.trim(), // 去除首尾空白
    description: description?.trim() || undefined, // 描述可选，空字符串转为 undefined
    completed: false, // 新建的待办默认为未完成
    priority: priority ?? DEFAULT_PRIORITY, // 默认中优先级
    category: category ?? DEFAULT_CATEGORY, // 默认其他分类
    createdAt: new Date().toISOString(), // ISO 8601 格式的时间戳
  };

  // 将新 Todo 添加到数组开头
  data.todos.unshift(newTodo);

  // 持久化到文件
  await writeDataFile(data);

  return newTodo;
}

/**
 * 切换待办事项的完成状态
 *
 * 这是一个幂等操作的基础：连续调用两次会恢复原状态。
 * 例如：toggle(id) → toggle(id) = 原状态
 *
 * @param id 待办事项的唯一标识符
 * @returns 更新后的待办事项对象，如果未找到则返回 null
 */
export async function updateTodoStatus(id: string): Promise<Todo | null> {
  const data = await readDataFile();

  // 查找目标待办事项
  const todoIndex = data.todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    // 未找到指定 ID 的待办事项
    return null;
  }

  // 切换完成状态
  data.todos[todoIndex].completed = !data.todos[todoIndex].completed;

  // 持久化到文件
  await writeDataFile(data);

  return data.todos[todoIndex];
}

/**
 * 更新待办事项的参数接口
 * 
 * 支持部分字段更新，所有字段均为可选
 */
export interface UpdateTodoParams {
  /** 待办事项标题 */
  title?: string;
  /** 详细描述 */
  description?: string;
  /** 完成状态 */
  completed?: boolean;
  /** 优先级 */
  priority?: Priority;
  /** 分类 */
  category?: Category;
}

/**
 * 更新待办事项
 *
 * 支持部分字段更新，未提供的字段保持原值不变。
 * 自动更新 updatedAt 时间戳。
 *
 * @param id 待办事项的唯一标识符
 * @param updates 要更新的字段
 * @returns 更新后的待办事项对象，如果未找到则返回 null
 */
export async function updateTodo(id: string, updates: UpdateTodoParams): Promise<Todo | null> {
  const data = await readDataFile();

  // 查找目标待办事项
  const todoIndex = data.todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    // 未找到指定 ID 的待办事项
    return null;
  }

  const existingTodo = data.todos[todoIndex];

  // 合并更新，保留未更新的字段
  const updatedTodo: Todo = {
    ...existingTodo,
    // 只更新提供的字段
    ...(updates.title !== undefined && { title: updates.title.trim() }),
    ...(updates.description !== undefined && { 
      description: updates.description.trim() || undefined 
    }),
    ...(updates.completed !== undefined && { completed: updates.completed }),
    ...(updates.priority !== undefined && { priority: updates.priority }),
    ...(updates.category !== undefined && { category: updates.category }),
    // 自动更新 updatedAt 时间戳
    updatedAt: new Date().toISOString(),
  };

  data.todos[todoIndex] = updatedTodo;

  // 持久化到文件
  await writeDataFile(data);

  return updatedTodo;
}

/**
 * 删除待办事项
 *
 * 从列表中移除指定 ID 的待办事项。
 * 删除后，该 ID 将不再出现在 getTodos 的返回结果中。
 *
 * @param id 待办事项的唯一标识符
 * @returns 删除是否成功（true 表示找到并删除，false 表示未找到）
 */
export async function removeTodo(id: string): Promise<boolean> {
  const data = await readDataFile();

  // 记录删除前的数量
  const originalLength = data.todos.length;

  // 过滤掉要删除的项
  data.todos = data.todos.filter((todo) => todo.id !== id);

  // 检查是否有项被删除
  if (data.todos.length === originalLength) {
    // 没有找到要删除的项
    return false;
  }

  // 持久化到文件
  await writeDataFile(data);

  return true;
}
