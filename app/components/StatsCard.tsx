/**
 * 统计卡片组件 (StatsCard) - React Server Component
 *
 * 用于仪表盘页面展示单个统计指标。
 * 支持自定义标题、数值、图标和颜色主题。
 *
 * 设计说明：
 * =========
 * 1. 作为 Server Component，无需 'use client' 指令
 * 2. 支持多种颜色主题，通过 colorTheme 属性配置
 * 3. 可选显示图标和副标题
 * 4. 响应式设计，适配不同屏幕尺寸
 *
 * _Requirements: 15.2_
 */

/**
 * 颜色主题类型
 *
 * 预定义的颜色主题，用于统一卡片样式：
 * - default: 白色背景，通用样式
 * - success: 绿色主题，用于已完成等正向指标
 * - warning: 橙色主题，用于待处理等提醒指标
 * - info: 蓝色主题，用于信息展示
 * - danger: 红色主题，用于高优先级等警示指标
 * - purple: 紫色主题，用于学习等分类
 * - gray: 灰色主题，用于其他分类
 */
export type ColorTheme = 'default' | 'success' | 'warning' | 'info' | 'danger' | 'purple' | 'gray';

/**
 * 颜色主题配置映射
 *
 * 定义每个主题对应的 Tailwind CSS 类名
 */
const THEME_STYLES: Record<ColorTheme, { bg: string; accent: string }> = {
  default: { bg: 'bg-white', accent: 'bg-gray-500' },
  success: { bg: 'bg-green-50', accent: 'bg-green-500' },
  warning: { bg: 'bg-orange-50', accent: 'bg-orange-500' },
  info: { bg: 'bg-blue-50', accent: 'bg-blue-500' },
  danger: { bg: 'bg-red-50', accent: 'bg-red-500' },
  purple: { bg: 'bg-purple-50', accent: 'bg-purple-500' },
  gray: { bg: 'bg-gray-50', accent: 'bg-gray-500' },
};

/**
 * StatsCard 组件属性接口
 */
export interface StatsCardProps {
  /** 卡片标题（如"总任务数"） */
  title: string;
  /** 统计数值 */
  value: number;
  /** 可选图标（emoji 或文字） */
  icon?: string;
  /** 颜色主题，默认 'default' */
  colorTheme?: ColorTheme;
  /** 可选副标题或描述 */
  subtitle?: string;
  /** 可选百分比显示（如完成率） */
  percentage?: number;
  /** 是否显示进度条 */
  showProgress?: boolean;
}

/**
 * 统计卡片组件
 *
 * 用于展示单个统计指标，包含：
 * - 标题：描述统计项目
 * - 数值：主要统计数字
 * - 图标：可选的视觉标识
 * - 副标题：可选的补充说明
 * - 进度条：可选的百分比可视化
 */
export function StatsCard({
  title,
  value,
  icon,
  colorTheme = 'default',
  subtitle,
  percentage,
  showProgress = false,
}: StatsCardProps) {
  const styles = THEME_STYLES[colorTheme];

  return (
    <div className={`rounded-xl ${styles.bg} p-6 shadow-sm transition-shadow hover:shadow-md`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
          )}
        </div>
        {icon && (
          <span className="text-4xl" role="img" aria-label={title}>
            {icon}
          </span>
        )}
      </div>

      {/* 可选进度条 */}
      {showProgress && percentage !== undefined && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">进度</span>
            <span className="font-medium text-gray-700">{percentage}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className={`h-full rounded-full ${styles.accent} transition-all duration-300`}
              style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default StatsCard;
