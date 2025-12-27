/**
 * 常量配置文件
 * 
 * 定义应用中使用的分类和优先级的 UI 配置。
 * 包含标签文本、颜色样式等用于渲染的配置信息。
 * 
 * 注意：类型定义和基础常量在 types/todo.ts 中，
 * 本文件主要提供 UI 渲染相关的扩展配置。
 */

import type { Category, Priority } from '@/types/todo';

/**
 * 分类 UI 配置
 * 
 * 定义每个分类的：
 * - label: 显示标签（中文）
 * - color: 主题颜色名称
 * - bgColor: 背景色 Tailwind 类名
 * - textColor: 文字色 Tailwind 类名
 * - borderColor: 边框色 Tailwind 类名
 */
export const CATEGORY_CONFIG: Record<Category, {
  label: string;
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
}> = {
  work: {
    label: '工作',
    color: 'blue',
    bgColor: 'bg-blue-100',
    textColor: 'text-blue-800',
    borderColor: 'border-blue-300',
  },
  personal: {
    label: '个人',
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
  },
  study: {
    label: '学习',
    color: 'purple',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-800',
    borderColor: 'border-purple-300',
  },
  other: {
    label: '其他',
    color: 'gray',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-800',
    borderColor: 'border-gray-300',
  },
};

/**
 * 优先级 UI 配置
 * 
 * 定义每个优先级的：
 * - label: 显示标签（中文）
 * - color: 主题颜色名称
 * - bgColor: 背景色 Tailwind 类名
 * - textColor: 文字色 Tailwind 类名
 * - borderColor: 边框色 Tailwind 类名
 * - icon: 图标符号（可选）
 */
export const PRIORITY_CONFIG: Record<Priority, {
  label: string;
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  icon: string;
}> = {
  high: {
    label: '高',
    color: 'red',
    bgColor: 'bg-red-100',
    textColor: 'text-red-800',
    borderColor: 'border-red-300',
    icon: '🔴',
  },
  medium: {
    label: '中',
    color: 'yellow',
    bgColor: 'bg-yellow-100',
    textColor: 'text-yellow-800',
    borderColor: 'border-yellow-300',
    icon: '🟡',
  },
  low: {
    label: '低',
    color: 'green',
    bgColor: 'bg-green-100',
    textColor: 'text-green-800',
    borderColor: 'border-green-300',
    icon: '🟢',
  },
};

/**
 * 分类列表（用于下拉选择等场景）
 */
export const CATEGORY_LIST: Category[] = ['work', 'personal', 'study', 'other'];

/**
 * 优先级列表（用于下拉选择等场景）
 */
export const PRIORITY_LIST: Priority[] = ['high', 'medium', 'low'];

/**
 * 默认分类
 */
export const DEFAULT_CATEGORY: Category = 'other';

/**
 * 默认优先级
 */
export const DEFAULT_PRIORITY: Priority = 'medium';
