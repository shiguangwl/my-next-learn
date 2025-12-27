/**
 * Next.js Middleware (中间件)
 * 
 * 中间件在请求完成之前运行，可以修改请求和响应。
 * 
 * 运行时机：
 * - 在页面渲染之前执行
 * - 在 API 路由之前执行
 * - 在静态资源服务之前执行
 * 
 * 常见使用场景：
 * 1. 身份验证和授权
 * 2. 重定向和重写
 * 3. 请求日志记录
 * 4. A/B 测试
 * 5. 国际化(i18n)
 * 6. 响应头设置
 * 
 * 注意事项：
 * - 中间件在 Edge Runtime 中运行，有一些限制
 * - 不能使用 Node.js 特定的 API
 * - 尽量保持轻量，避免影响性能
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * 中间件主函数
 * 
 * @param request - Next.js 请求对象
 * @returns NextResponse - 响应对象
 */
export function middleware(request: NextRequest) {
  // 1. 请求日志 (开发环境)
  if (process.env.NODE_ENV === 'development') {
    console.log(`[Middleware] ${request.method} ${request.url}`);
  }

  // 2. 添加自定义响应头
  const response = NextResponse.next();
  
  // 安全相关响应头
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  
  // 自定义响应头(可以在页面中通过 headers() 读取)
  response.headers.set('X-App-Version', process.env.NEXT_PUBLIC_APP_VERSION || '1.0.0');
  response.headers.set('X-Request-Timestamp', new Date().toISOString());

  // 3. 身份验证示例 (注释掉，仅作演示)
  /*
  const token = request.cookies.get('auth-token');
  const isAuthPage = request.nextUrl.pathname.startsWith('/login');
  const isProtectedPage = request.nextUrl.pathname.startsWith('/dashboard');

  // 未登录用户访问受保护页面 → 重定向到登录页
  if (!token && isProtectedPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // 已登录用户访问登录页 → 重定向到仪表盘
  if (token && isAuthPage) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  */

  // 4. 重写示例：将旧路径重写到新路径
  /*
  if (request.nextUrl.pathname === '/old-todos') {
    return NextResponse.rewrite(new URL('/todos', request.url));
  }
  */

  // 5. 地理位置重定向示例 (Vercel 部署时可用)
  /*
  const country = request.geo?.country || 'US';
  if (country === 'CN') {
    return NextResponse.redirect(new URL('/cn', request.url));
  }
  */

  // 6. A/B 测试示例
  /*
  const bucket = Math.random() < 0.5 ? 'a' : 'b';
  response.cookies.set('bucket', bucket);
  */

  return response;
}

/**
 * 中间件配置
 * 
 * matcher: 定义哪些路由会执行中间件
 * 
 * 配置方式：
 * 1. 字符串数组 - 匹配特定路径
 * 2. 对象数组 - 使用正则表达式
 * 
 * 排除规则：
 * - _next/static: Next.js 静态资源
 * - _next/image: Next.js 图片优化
 * - favicon.ico: 网站图标
 * - public 文件夹中的静态资源
 */
export const config = {
  matcher: [
    /*
     * 匹配所有路径，除了：
     * - /api (API 路由)
     * - /_next/static (静态文件)
     * - /_next/image (图片优化)
     * - /favicon.ico (网站图标)
     * - 公共文件 (*.svg, *.png, *.jpg, *.jpeg, *.gif, *.webp)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],

  // 或者使用简单的路径匹配:
  // matcher: [
  //   '/dashboard/:path*',  // /dashboard 下的所有路由
  //   '/todos/:path*',      // /todos 下的所有路由
  //   '/categories/:path*', // /categories 下的所有路由
  // ],
};

/**
 * 使用提示：
 * 
 * 1. 读取请求信息：
 *    - request.cookies.get('name')
 *    - request.headers.get('user-agent')
 *    - request.nextUrl.pathname
 *    - request.geo (Vercel 部署时可用)
 * 
 * 2. 重定向：
 *    return NextResponse.redirect(new URL('/login', request.url));
 * 
 * 3. 重写(对用户透明)：
 *    return NextResponse.rewrite(new URL('/new-path', request.url));
 * 
 * 4. 修改响应头：
 *    response.headers.set('key', 'value');
 * 
 * 5. 设置 Cookie：
 *    response.cookies.set('name', 'value', { ... });
 */

