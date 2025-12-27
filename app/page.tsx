/**
 * 首页 (Home Page) - 重定向到 Dashboard
 *
 * 访问根路径 / 时，自动重定向到 /dashboard。
 * 这样用户可以直接看到带侧边栏的仪表盘页面。
 */

import { redirect } from 'next/navigation';

export default function HomePage() {
  redirect('/dashboard');
}
