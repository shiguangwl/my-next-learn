import type { Metadata } from "next";
import { ToastProvider } from "./components/ToastProvider";
import "./globals.css";

/**
 * 页面元数据配置
 *
 * Next.js App Router 使用 Metadata API 管理 SEO 相关信息。
 * 这些配置会自动生成 <head> 中的 meta 标签。
 *
 * 优势：
 * - 类型安全：TypeScript 提供完整的类型提示
 * - 自动合并：子页面可以覆盖或扩展父布局的 metadata
 * - SEO 友好：支持 Open Graph、Twitter Cards 等
 */
export const metadata: Metadata = {
  title: "TODO App - Next.js 15 学习项目",
  description:
    "基于 Next.js 15 的待办事项应用，展示 App Router、Server Components、Server Actions 和乐观更新等现代 React 开发模式。",
  keywords: ["Next.js", "React", "Server Components", "Server Actions", "TODO"],
};

/**
 * 根布局组件 (Root Layout)
 *
 * 这是一个 React Server Component (RSC)，在服务端渲染。
 *
 * 布局组件的特点：
 * ===============
 * 1. 必须导出 default：Next.js 约定，布局必须是默认导出
 * 2. 必须包含 <html> 和 <body>：根布局是整个应用的外壳
 * 3. 接收 children prop：子页面/布局会作为 children 传入
 * 4. 不会重新渲染：导航时布局保持状态，只有 children 更新
 *
 * 与 _app.tsx (Pages Router) 的区别：
 * ==================================
 * - _app.tsx 在每次页面切换时都会重新执行
 * - layout.tsx 只在首次加载时执行，之后保持状态
 * - 这意味着布局中的状态（如主题、用户信息）会被保留
 *
 * 样式说明：
 * =========
 * - min-h-screen: 确保页面至少占满整个视口高度
 * - bg-gray-50: 浅灰色背景，提供柔和的视觉效果
 * - antialiased: 启用字体抗锯齿，提升文字渲染质量
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gray-50 antialiased">
        {/*
          children 是当前路由对应的页面组件
          例如访问 / 时，children 就是 app/page.tsx 的内容
        */}
        {children}
        {/* Toast 通知容器 */}
        <ToastProvider />
      </body>
    </html>
  );
}
