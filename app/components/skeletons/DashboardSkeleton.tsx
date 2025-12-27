/**
 * DashboardSkeleton - 仪表盘骨架屏组件
 *
 * 模拟 DashboardPage 的布局结构，在数据加载期间显示。
 * 包含统计卡片、分类分布和优先级分布的占位符。
 *
 * _Requirements: 13.2_
 */

/**
 * 统计卡片骨架屏
 */
function StatsCardSkeleton({ colorClass = 'bg-white' }: { colorClass?: string }) {
  return (
    <div className={`rounded-xl ${colorClass} p-6 shadow-sm`}>
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-20" />
          <div className="h-8 bg-gray-200 rounded animate-pulse w-16" />
        </div>
        <div className="w-10 h-10 bg-gray-200 rounded animate-pulse" />
      </div>
    </div>
  );
}

/**
 * 分布卡片骨架屏
 */
function DistributionCardSkeleton() {
  return (
    <div className="rounded-lg bg-gray-100 p-4 animate-pulse">
      <div className="flex items-center gap-2 mb-2">
        <div className="h-3 w-3 rounded-full bg-gray-200" />
        <div className="h-4 bg-gray-200 rounded w-12" />
      </div>
      <div className="h-7 bg-gray-200 rounded w-8 mb-1" />
      <div className="h-3 bg-gray-200 rounded w-10" />
    </div>
  );
}

/**
 * DashboardSkeleton 组件
 *
 * 与实际仪表盘页面布局一致的骨架屏：
 * 1. 页面标题
 * 2. 总览统计卡片（4个）
 * 3. 分类分布（4个）
 * 4. 优先级分布（3个）
 * 5. 快捷操作
 */
export function DashboardSkeleton() {
  return (
    <div className="space-y-8">
      {/* 页面标题骨架 */}
      <div>
        <div className="h-8 bg-gray-200 rounded animate-pulse w-32" />
        <div className="mt-2 h-4 bg-gray-100 rounded animate-pulse w-56" />
      </div>

      {/* 总览统计卡片骨架 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCardSkeleton />
        <StatsCardSkeleton colorClass="bg-green-50" />
        <StatsCardSkeleton colorClass="bg-orange-50" />
        {/* 完成率卡片（带进度条） */}
        <div className="rounded-xl bg-blue-50 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded animate-pulse w-16" />
              <div className="h-8 bg-gray-200 rounded animate-pulse w-14" />
            </div>
            <div className="w-10 h-10 bg-gray-200 rounded animate-pulse" />
          </div>
          {/* 进度条骨架 */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-blue-200">
            <div className="h-full rounded-full bg-blue-300 animate-pulse w-1/2" />
          </div>
        </div>
      </div>

      {/* 分类分布骨架 */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-28 mb-4" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <DistributionCardSkeleton key={`category-${index}`} />
          ))}
        </div>
      </div>

      {/* 优先级分布骨架 */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-32 mb-4" />
        <div className="grid grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <DistributionCardSkeleton key={`priority-${index}`} />
          ))}
        </div>
      </div>

      {/* 快捷操作骨架 */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-24 mb-4" />
        <div className="flex flex-wrap gap-3">
          <div className="h-10 bg-gray-200 rounded-lg animate-pulse w-32" />
          <div className="h-10 bg-gray-100 rounded-lg animate-pulse w-36" />
        </div>
      </div>
    </div>
  );
}

export default DashboardSkeleton;
