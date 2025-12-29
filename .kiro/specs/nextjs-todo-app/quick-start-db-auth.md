# 快速开始：数据库 + 认证集成

从零开始为 Next.js TODO 应用添加数据库和认证功能的完整步骤。

## 🚀 快速开始 - 5 分钟搭建

### 步骤 1: 安装依赖

```bash
# 数据库相关
pnpm add drizzle-orm postgres
pnpm add -D drizzle-kit

# 认证相关
pnpm add next-auth@beta @auth/drizzle-adapter bcryptjs
pnpm add -D @types/bcryptjs
```

### 步骤 2: 配置环境变量

创建 `.env.local`:

```bash
# 数据库连接
DATABASE_URL="postgresql://user:password@localhost:5432/nextjs_todo"

# 认证密钥（生成: openssl rand -base64 32）
AUTH_SECRET="your-generated-secret-here"
AUTH_URL="http://localhost:3000"

# OAuth（可选）
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

### 步骤 3: 创建数据库配置

**drizzle.config.ts:**
```typescript
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './db/schema.ts',
  out: './db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
```

### 步骤 4: 定义数据库 Schema

**db/schema.ts:**
```typescript
import { pgTable, serial, text, boolean, timestamp, pgEnum } from 'drizzle-orm/pg-core';

export const priorityEnum = pgEnum('priority', ['low', 'medium', 'high']);
export const categoryEnum = pgEnum('category', ['work', 'personal', 'study', 'other']);

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  password: text('password'),
  image: text('image'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const todos = pgTable('todos', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  completed: boolean('completed').default(false).notNull(),
  priority: priorityEnum('priority').default('medium').notNull(),
  category: categoryEnum('category').default('other').notNull(),
  userId: serial('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
```

### 步骤 5: 创建数据库客户端

**db/index.ts:**
```typescript
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const client = postgres(process.env.DATABASE_URL!);
export const db = drizzle(client, { schema });
```

### 步骤 6: 生成和应用迁移

```bash
# 生成迁移文件
pnpm drizzle-kit generate

# 应用到数据库
pnpm drizzle-kit migrate

# 查看数据库（可选）
pnpm drizzle-kit studio
```

### 步骤 7: 配置 Auth.js

**auth.ts:**
```typescript
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { DrizzleAdapter } from '@auth/drizzle-adapter';
import { db } from '@/db';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcryptjs';

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: DrizzleAdapter(db),
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const [user] = await db
          .select()
          .from(users)
          .where(eq(users.email, credentials.email as string))
          .limit(1);

        if (!user || !user.password) return null;

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        return isValid ? { id: user.id.toString(), name: user.name, email: user.email } : null;
      },
    }),
  ],
  session: { strategy: 'jwt' },
  pages: { signIn: '/login' },
});
```

### 步骤 8: 创建 API 路由

**app/api/auth/[...nextauth]/route.ts:**
```typescript
import { handlers } from '@/auth';
export const { GET, POST } = handlers;
```

### 步骤 9: 配置中间件保护路由

**middleware.ts:**
```typescript
import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const publicPaths = ['/login', '/register', '/api/auth'];
  const isPublicPath = publicPaths.some((path) => req.nextUrl.pathname.startsWith(path));

  if (isPublicPath) return NextResponse.next();
  if (!req.auth) return NextResponse.redirect(new URL('/login', req.url));
  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!_next|favicon.ico|public).*)'],
};
```

### 步骤 10: 更新 package.json 脚本

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:studio": "drizzle-kit studio",
    "db:push": "drizzle-kit push"
  }
}
```

## ✅ 验证集成

### 1. 启动开发服务器
```bash
pnpm dev
```

### 2. 访问 Drizzle Studio
```bash
pnpm db:studio
# 访问 https://local.drizzle.studio
```

### 3. 测试认证流程
- 访问 http://localhost:3000
- 应该自动重定向到 `/login`
- 注册新用户
- 登录成功后访问 `/dashboard`

## 🎯 下一步

1. **创建登录页面** - 参考 README.md 第 22.5 节
2. **实现 Server Actions** - 参考第 22.6 节
3. **添加用户菜单** - 参考第 22.8 节
4. **数据隔离** - 参考第 22.9 节

## 🔧 故障排除

### 问题 1: 数据库连接失败
- 检查 `.env.local` 中的 `DATABASE_URL`
- 确保 PostgreSQL 服务已启动
- 验证连接字符串格式

### 问题 2: 迁移失败
```bash
# 删除旧迁移
rm -rf db/migrations

# 重新生成
pnpm db:generate
pnpm db:migrate
```

### 问题 3: Auth.js 报错
- 确保 `AUTH_SECRET` 已配置
- 检查 `auth.ts` 配置是否正确
- 验证 API 路由是否创建

## 📚 参考

- [README.md - 第 21 节：数据库集成](../../../README.md#21-数据库集成-drizzle-orm--postgresql)
- [README.md - 第 22 节：认证授权](../../../README.md#22-认证授权-authjs-v5--nextauthjs)
- [database-auth-guide.md](./database-auth-guide.md)

---

完成以上步骤后，你的 TODO 应用将拥有完整的数据库和认证功能！

