/**
 * Toast 通知提供者组件
 * 
 * 使用 sonner 库提供全局 Toast 通知功能
 * 
 * sonner 特点：
 * - 轻量级(~3KB)
 * - 现代化设计
 * - 支持多种通知类型
 * - 自动管理多个通知的堆叠
 * - 支持自定义样式
 * 
 * 使用方法：
 * 1. 在根布局中引入此组件
 * 2. 在任何组件中使用 toast 函数显示通知
 */

'use client';

import { Toaster } from 'sonner';

/**
 * Toast 通知容器组件
 * 
 * 需要在客户端组件中使用，因为 Toaster 需要访问 DOM
 */
export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      richColors
      expand={false}
      duration={3000}
      closeButton
    />
  );
}

/**
 * 使用示例：
 * 
 * ```tsx
 * import { toast } from 'sonner';
 * 
 * // 成功通知
 * toast.success('待办事项已添加');
 * 
 * // 错误通知
 * toast.error('操作失败');
 * 
 * // 信息通知
 * toast.info('这是一条提示信息');
 * 
 * // 警告通知
 * toast.warning('请注意');
 * 
 * // 自定义内容
 * toast('自定义通知', {
 *   description: '这是描述文本',
 *   action: {
 *     label: '撤销',
 *     onClick: () => console.log('撤销操作'),
 *   },
 * });
 * 
 * // Promise 通知(自动处理 loading/success/error)
 * toast.promise(
 *   fetch('/api/data'),
 *   {
 *     loading: '加载中...',
 *     success: '加载成功',
 *     error: '加载失败',
 *   }
 * );
 * ```
 */

