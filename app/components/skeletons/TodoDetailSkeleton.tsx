/**
 * TodoDetailSkeleton - 待办详情页骨架屏组件
 *
 * 模拟 TodoDetailPage 的布局结构，在数据加载期间显示。
 * 包含页面标题、状态信息卡片和编辑表单的占位符。
 *
 * _Requirements: 13.2_
 */

/**
 * TodoDetailSkeleton 组件
 *
 * 与实际详情页布局一致的骨架屏：
 * 1. 页面标题区域
 * 2. 当前状态信息卡片
 * 3. 编辑表单区域
 */
export function TodoDetailSkeleton() {
  return (
    <div className="max-w-2xl mx-auto">
      {/* 页面标题骨架 */}
      <div className="mb-6">
        <div className="h-8 bg-gray-200 rounded animate-pulse w-48" />
        <div className="mt-2 h-4 bg-gray-100 rounded animate-pulse w-64" />
      </div>

      {/* 当前状态信息卡片骨架 */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mb-3" />
        <div className="flex flex-wrap gap-3">
          {/* 状态标签占位 */}
          <div className="h-6 w-20 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-6 w-24 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-6 w-16 bg-gray-200 rounded-full animate-pulse" />
        </div>
        {/* 时间信息占位 */}
        <div className="mt-3 space-y-1">
          <div className="h-3 bg-gray-100 rounded animate-pulse w-40" />
          <div className="h-3 bg-gray-100 rounded animate-pulse w-36" />
        </div>
      </div>

      {/* 编辑表单骨架 */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
        {/* 标题输入框 */}
        <div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mb-2" />
          <div className="h-10 bg-gray-100 rounded-lg animate-pulse" />
        </div>

        {/* 描述文本域 */}
        <div>
          <div className="h-4 bg-gray-200 rounded animate-pulse w-20 mb-2" />
          <div className="h-24 bg-gray-100 rounded-lg animate-pulse" />
        </div>

        {/* 优先级和分类选择器 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-16 mb-2" />
            <div className="h-10 bg-gray-100 rounded-lg animate-pulse" />
          </div>
          <div>
            <div className="h-4 bg-gray-200 rounded animate-pulse w-12 mb-2" />
            <div className="h-10 bg-gray-100 rounded-lg animate-pulse" />
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-3 pt-4">
          <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-24" />
          <div className="h-10 bg-gray-100 rounded-lg animate-pulse w-20" />
        </div>
      </div>
    </div>
  );
}

export default TodoDetailSkeleton;
