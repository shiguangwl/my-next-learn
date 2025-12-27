/**
 * 待办详情页 - 动态路由页面
 * 
 * 本页面展示 Next.js App Router 的动态路由特性：
 * 1. 使用 [id] 文件夹语法定义动态路由段
 * 2. 通过 params 获取 URL 中的动态参数
 * 3. 使用 notFound() 处理不存在的资源
 * 4. 作为 Server Component 在服务端获取数据
 * 
 * 路由路径: /todos/[id]
 * 例如: /todos/abc-123 → params.id = "abc-123"
 * 
 * _Requirements: 10.1, 10.2, 10.3_
 */

import { notFound } from 'next/navigation';
import { getTodoById } from '@/lib/todo-store';
import { TodoEditForm } from '@/app/components/TodoEditForm';
import { CATEGORY_CONFIG, PRIORITY_CONFIG } from '@/lib/constants';

/**
 * 动态路由页面组件
 * 
 * Next.js 15 中，params 是一个 Promise，需要 await 获取。
 * 这是 Next.js 15 的重要变化，之前版本 params 是同步的。
 * 
 * @param params - 包含动态路由参数的 Promise 对象
 */
export default async function TodoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // 在 Next.js 15 中，params 是 Promise，需要 await
  const { id } = await params;

  // 调用数据层获取待办事项详情
  const todo = await getTodoById(id);

  // 如果待办事项不存在，触发 not-found.tsx 页面
  // notFound() 会抛出一个特殊错误，Next.js 会捕获并渲染 not-found.tsx
  if (!todo) {
    notFound();
  }

  // 获取分类和优先级的配置信息
  const categoryConfig = CATEGORY_CONFIG[todo.category];
  const priorityConfig = PRIORITY_CONFIG[todo.priority];

  return (
    <div className="max-w-2xl mx-auto">
      {/* 页面标题 */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">编辑待办事项</h1>
        <p className="mt-1 text-sm text-gray-500">
          修改待办事项的详细信息
        </p>
      </div>

      {/* 当前状态信息卡片 */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h2 className="text-sm font-medium text-gray-700 mb-3">当前状态</h2>
        <div className="flex flex-wrap gap-3">
          {/* 完成状态 */}
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              todo.completed
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}
          >
            {todo.completed ? '✓ 已完成' : '○ 待完成'}
          </span>

          {/* 优先级标识 */}
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityConfig.bgColor} ${priorityConfig.textColor}`}
          >
            {priorityConfig.icon} {priorityConfig.label}优先级
          </span>

          {/* 分类标签 */}
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryConfig.bgColor} ${categoryConfig.textColor}`}
          >
            {categoryConfig.label}
          </span>
        </div>

        {/* 时间信息 */}
        <div className="mt-3 text-xs text-gray-500">
          <p>创建时间: {new Date(todo.createdAt).toLocaleString('zh-CN')}</p>
          {todo.updatedAt && (
            <p>更新时间: {new Date(todo.updatedAt).toLocaleString('zh-CN')}</p>
          )}
        </div>
      </div>

      {/* 编辑表单组件 */}
      <TodoEditForm todo={todo} />
    </div>
  );
}

/**
 * 生成动态元数据
 * 
 * Next.js 支持为每个页面动态生成 metadata（标题、描述等）。
 * 对于动态路由，可以根据页面内容生成对应的元数据。
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const todo = await getTodoById(id);

  if (!todo) {
    return {
      title: '待办事项不存在',
    };
  }

  return {
    title: `编辑: ${todo.title}`,
    description: todo.description || `编辑待办事项: ${todo.title}`,
  };
}
