/**
 * 通用工具函数库
 * 
 * 这个文件包含项目中常用的工具函数，是 Next.js 项目的最佳实践之一。
 */

import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn - className 合并工具函数
 * 
 * 结合 clsx 和 tailwind-merge 的优势：
 * - clsx: 条件性地拼接 class 名称
 * - tailwind-merge: 智能合并冲突的 Tailwind 类名
 * 
 * @example
 * // 基础用法
 * cn('px-4 py-2', 'bg-blue-500') 
 * // → 'px-4 py-2 bg-blue-500'
 * 
 * // 条件类名
 * cn('px-4', isActive && 'bg-blue-500', !isActive && 'bg-gray-200')
 * // → 'px-4 bg-blue-500' (当 isActive 为 true)
 * 
 * // 自动解决冲突 (tailwind-merge 的核心功能)
 * cn('px-4 py-2', 'px-6')
 * // → 'py-2 px-6' (后面的 px-6 覆盖前面的 px-4)
 * 
 * // 数组和对象语法
 * cn(['px-4', 'py-2'], { 'bg-blue-500': isActive })
 * 
 * @param inputs - 类名值数组
 * @returns 合并后的类名字符串
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 格式化日期显示
 * 
 * @param date - 日期对象或 ISO 字符串
 * @param includeTime - 是否包含时间
 * @returns 格式化后的日期字符串
 * 
 * @example
 * formatDate(new Date())
 * // → '2024年1月27日'
 * 
 * formatDate(new Date(), true)
 * // → '2024年1月27日 14:30'
 */
export function formatDate(date: Date | string, includeTime = false): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  
  if (includeTime) {
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    return `${year}年${month}月${day}日 ${hours}:${minutes}`;
  }
  
  return `${year}年${month}月${day}日`;
}

/**
 * 格式化相对时间
 * 
 * @param date - 日期对象或 ISO 字符串
 * @returns 相对时间字符串
 * 
 * @example
 * formatRelativeTime(new Date(Date.now() - 1000 * 60 * 5))
 * // → '5分钟前'
 */
export function formatRelativeTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 7) {
    return formatDate(d);
  } else if (days > 0) {
    return `${days}天前`;
  } else if (hours > 0) {
    return `${hours}小时前`;
  } else if (minutes > 0) {
    return `${minutes}分钟前`;
  } else {
    return '刚刚';
  }
}

/**
 * 延迟函数（用于模拟异步操作）
 * 
 * @param ms - 延迟毫秒数
 * @returns Promise
 * 
 * @example
 * await sleep(1000); // 延迟 1 秒
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 安全的 JSON 解析
 * 
 * @param json - JSON 字符串
 * @param fallback - 解析失败时的默认值
 * @returns 解析后的对象或默认值
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * 截断文本
 * 
 * @param text - 原始文本
 * @param maxLength - 最大长度
 * @returns 截断后的文本
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

