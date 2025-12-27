/**
 * 分类筛选页面 (Category Filter Page) - React Server Component
 *
 * 这是分类筛选的动态路由页面，根据 URL 中的分类参数筛选并展示待办事项。
 *
 * 路由说明：
 * =========
 * 文件路径：app/(dashboard)/categories/[category]/page.tsx
 * 访问 URL：/categories/work、/categories/personal、/categories/study、/categories/other
 *
 * 动态路由参数：
 * - [category]: 分类名称，从 URL 中提取
 * - 有效值：work | personal | study | other
 *
 * Next.js 15 动态路由特性：
 * ========================
 * 1. params 是一个 Promise，需要 await 获取
 * 2. 使用 generateMetadata 动态生成页面标题
 * 3. 无效分类参数时显示友好提示
 *
 * 组件复用：
 * =========
 * 复用 TodoList 组件展示筛选后的待办事项，
 * 保持与 /todos 页面一致的交互体验。
 *
 * _Requirements: 11.2, 11.5_
 */

import { notFound } from 'next/navigation';
import { getTodosByCategory } from '@/lib/todo-store';
import { TodoList } from '@/app/components/TodoList';
import { CATEGORY_CONFIG, CATEGORY_LIST } from '@/lib/constants';
import type { Category } from '@/types/todo';
import type { Metadata } from 'next';

/**
 * 页面参数类型
 * Next.js 15 中 params 是 Promise 类型
 */
interface PageProps {
  params: Promise<{ category: string }>;
}

/**
 * 验证分类参数是否有效
 *
 * @param category 待验证的分类字符串
 * @returns 是否为有效的 Category 类型
 */
function isValidCategory(category: string): category is Category {
  return CATEGORY_LIST.includes(category as Category);
}

/**
 * 动态生成页面元数据
 *
 * Next.js 的 generateMetadata 函数用于动态设置页面标题、描述等 SEO 信息。
 * 根据分类参数生成对应的中文标题。
 *
 * @param props 页面属性，包含动态路由参数
 * @returns 页面元数据对象
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;

  // 验证分类参数
  if (!isValidCategory(category)) {
    return {
      title: '分类不存在 - TODO App',
    };
  }

  const config = CATEGORY_CONFIG[category];
  return {
    title: `${config.label}分类 - TODO App`,
    description: `查看${config.label}分类下的所有待办事项`,
  };
}

/**
 * 分类筛选页面组件
 *
 * 功能：
 * 1. 从 URL 获取动态 category 参数
 * 2. 验证分类参数有效性
 * 3. 调用 getTodosByCategory 获取筛选数据
 * 4. 复用 TodoList 组件展示结果
 *
 * @param props 页面属性，包含动态路由参数
 */
export default async function CategoryPage({ params }: PageProps) {
  // Next.js 15: params 是 Promise，需要 await
  const { category } = await params;

  // 验证分类参数是否有效
  if (!isValidCategory(category)) {
    // 无效分类参数，触发 404 页面
    notFound();
  }

  // 获取分类配置信息
  const config = CATEGORY_CONFIG[category];

  // 服务端数据获取 - 调用数据层函数筛选指定分类
  const todos = await getTodosByCategory(category);

  return (
    <div className="mx-auto max-w-3xl">
      {/* 页面标题 */}
      <div className="mb-6">
        <div className="flex items-center gap-3">
          {/* 分类颜色指示点 */}
          <span
            className={`inline-block h-4 w-4 rounded-full ${config.bgColor.replace('100', '500')}`}
          />
          <h1 className="text-2xl font-bold text-gray-900">
            {config.label}分类
          </h1>
        </div>
        <p className="mt-1 text-gray-500">
          {config.label}分类下共 {todos.length} 项待办事项
        </p>
      </div>

      {/* 待办列表 - 复用 TodoList 组件 */}
      {todos.length === 0 ? (
        // 空状态显示
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="mb-4 text-6xl">📂</div>
          <h2 className="mb-2 text-xl font-semibold text-gray-700">
            该分类暂无待办事项
          </h2>
          <p className="text-gray-500">
            在添加待办时选择「{config.label}」分类即可在此查看
          </p>
        </div>
      ) : (
        <TodoList initialTodos={todos} />
      )}
    </div>
  );
}
