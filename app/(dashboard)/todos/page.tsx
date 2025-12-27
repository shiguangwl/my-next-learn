/**
 * 待办列表页面 (Todos Page) - React Server Component
 *
 * 这是待办事项列表的主页面，展示所有待办事项并提供添加功能。
 *
 * 路由说明：
 * =========
 * 文件路径：app/(dashboard)/todos/page.tsx
 * 访问 URL：/todos
 *
 * (dashboard) 是 Route Group，不影响 URL。
 * 此页面继承 (dashboard)/layout.tsx 的侧边栏布局。
 *
 * 与原首页的区别：
 * ===============
 * 原 app/page.tsx 是独立页面，没有侧边栏。
 * 此页面位于 (dashboard) Route Group 内，自动获得侧边栏布局。
 *
 * 组件复用：
 * =========
 * 复用原有的 TodoForm 和 TodoList 组件，
 * 保持功能一致性，只是布局上下文不同。
 */

import { getTodos } from '@/lib/todo-store';
import { TodoForm } from '@/app/components/TodoForm';
import { TodoList } from '@/app/components/TodoList';

/**
 * 待办列表页面组件
 *
 * 功能：
 * 1. 服务端获取所有待办事项
 * 2. 渲染添加表单（TodoForm）
 * 3. 渲染待办列表（TodoList）
 */
export default async function TodosPage() {
  // 服务端数据获取 - 直接调用数据层函数
  const todos = await getTodos();

  return (
    <div className="mx-auto max-w-3xl">
      {/* 页面标题 */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">📝 所有待办</h1>
        <p className="mt-1 text-gray-500">
          管理你的待办事项，共 {todos.length} 项
        </p>
      </div>

      {/* 添加表单 */}
      <div className="mb-6">
        <TodoForm />
      </div>

      {/* 待办列表 */}
      <TodoList initialTodos={todos} />
    </div>
  );
}
