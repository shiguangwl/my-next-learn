# Implementation Plan: Next.js TODO App (扩展版)

## Overview

本实现计划在原有 TODO 应用基础上扩展，新增嵌套路由、动态路由、页面导航、加载状态、分类管理和统计仪表盘功能。任务按依赖关系排序，确保增量开发的稳定性。

## Tasks

### Phase 1: 数据模型与存储层扩展（已完成基础）

- [x] 1. 项目初始化与基础配置
  - [x] 1.1 创建 Next.js 15 项目并配置 TypeScript 和 Tailwind CSS
  - [x] 1.2 创建类型定义文件

- [x] 2. 数据层实现（基础）
  - [x] 2.1 实现 todo-store 数据访问模块
  - [x] 2.2 编写数据层属性测试

- [x] 3. Server Actions 实现（基础）
  - [x] 3.1 实现 addTodo Server Action
  - [x] 3.2 实现 toggleTodo 和 deleteTodo Server Actions
  - [x] 3.3 编写 Server Actions 属性测试

- [x] 4. Checkpoint - 数据层和 Actions 验证

- [x] 5. 基础组件实现
  - [x] 5.1 实现 TodoItem 组件
  - [x] 5.2 实现 SubmitButton 组件
  - [x] 5.3 编写组件渲染属性测试

- [x] 6. 表单与列表组件实现
  - [x] 6.1 实现 TodoForm 组件
  - [x] 6.2 实现 TodoList 组件（含乐观更新）
  - [x] 6.3 编写乐观更新单元测试

- [x] 7. 页面集成（基础）
  - [x] 7.1 实现首页 page.tsx
  - [x] 7.2 实现根布局 layout.tsx
  - [x] 7.3 实现空状态显示

- [x] 8. Final Checkpoint - 基础功能验证

### Phase 2: 数据模型扩展

- [x] 9. 扩展类型定义
  - [x] 9.1 更新 Todo 接口，添加 description、priority、category、updatedAt 字段
    - 在 `types/todo.ts` 添加 Priority 和 Category 类型
    - 添加 CATEGORIES 和 PRIORITIES 常量配置
    - 添加 TodoStats 统计接口
    - _Requirements: 14.1, 14.2, 14.3_
  - [x] 9.2 创建常量配置文件
    - 在 `lib/constants.ts` 定义分类和优先级的标签、颜色配置
    - _Requirements: 11.1_

- [x] 10. 扩展数据访问层
  - [x] 10.1 更新 createTodo 支持扩展属性
    - 支持 description、priority、category 参数
    - 设置默认值：priority='medium', category='other'
    - _Requirements: 14.1, 14.2, 14.3_
  - [x] 10.2 实现 getTodoById 函数
    - 根据 ID 获取单个 Todo
    - 不存在时返回 null
    - _Requirements: 10.2_
  - [x] 10.3 实现 getTodosByCategory 函数
    - 根据分类筛选 Todo 列表
    - 保持按创建时间倒序
    - _Requirements: 11.2, 11.5_
  - [x] 10.4 实现 getStats 统计函数
    - 计算 total、completed、pending
    - 按分类和优先级统计数量
    - _Requirements: 15.2, 15.3, 15.4_
  - [x] 10.5 实现 updateTodo 函数
    - 支持部分字段更新
    - 自动更新 updatedAt 时间戳
    - _Requirements: 10.4_
  - [x] 10.6 编写扩展数据层属性测试
    - **Property 9: 分类筛选正确性**
    - **Property 10: 统计数据一致性**
    - **Property 11: 更新操作数据完整性**
    - **Validates: Requirements 11.2, 15.2, 10.4**

- [x] 11. Checkpoint - 扩展数据层验证
  - 确保所有数据层测试通过
  - 如有问题请向用户确认

### Phase 3: Server Actions 扩展

- [x] 12. 扩展 Server Actions
  - [x] 12.1 更新 addTodo 支持扩展属性
    - 从 FormData 获取 description、priority、category
    - 添加字段验证
    - _Requirements: 14.5, 11.4_
  - [x] 12.2 实现 updateTodo Server Action
    - 支持编辑 title、description、priority、category
    - 返回 redirectTo 用于导航
    - 调用 revalidatePath 刷新相关页面
    - _Requirements: 10.4, 10.5_
  - [x] 12.3 编写扩展 Actions 属性测试
    - **Property 2: 数据持久化 Round-Trip（扩展版）**
    - **Property 7: Action 返回结构一致性（扩展版）**
    - **Validates: Requirements 2.1, 14.1, 14.2, 14.3, 2.5**

- [x] 13. Checkpoint - Server Actions 验证
  - 确保所有 Server Actions 测试通过
  - 如有问题请向用户确认

### Phase 4: 路由结构重构

- [x] 14. 创建 Route Group 和嵌套布局
  - [x] 14.1 创建 `app/(dashboard)` Route Group 目录结构
    - 创建 `app/(dashboard)/layout.tsx` 带侧边栏布局
    - 创建 `app/(dashboard)/dashboard/page.tsx` 仪表盘页面
    - 创建 `app/(dashboard)/todos/page.tsx` 待办列表页面
    - _Requirements: 9.1, 9.2, 9.5_
  - [x] 14.2 更新根页面重定向
    - `app/page.tsx` 重定向到 `/dashboard`
    - _Requirements: 9.1_

- [x] 15. 实现导航组件
  - [x] 15.1 实现 Sidebar 侧边栏组件
    - 使用 usePathname 高亮当前路由
    - 显示分类列表及待办数量
    - 使用 Link 组件实现导航
    - _Requirements: 9.3, 11.3, 12.1, 12.3_
  - [x] 15.2 实现 Breadcrumb 面包屑组件
    - 使用 usePathname 解析当前路径
    - 显示页面层级导航
    - _Requirements: 12.4_
  - [x] 15.3 编写导航组件单元测试
    - 测试 Sidebar 路由高亮逻辑
    - 测试 Breadcrumb 路径解析
    - **Validates: Requirements 9.3, 12.4**

### Phase 5: 动态路由页面

- [x] 16. 实现待办详情页（动态路由）
  - [x] 16.1 创建 `app/(dashboard)/todos/[id]/page.tsx`
    - 使用 params 获取动态 id 参数
    - 调用 getTodoById 获取数据
    - 不存在时调用 notFound()
    - _Requirements: 10.1, 10.2, 10.3_
  - [x] 16.2 创建 `app/(dashboard)/todos/[id]/not-found.tsx`
    - 显示友好的 404 提示
    - 提供返回列表的链接
    - _Requirements: 10.6_
  - [x] 16.3 实现 TodoEditForm 编辑表单组件
    - 使用 useActionState 管理表单状态
    - 支持编辑 title、description、priority、category
    - 使用 useRouter 实现保存后返回
    - _Requirements: 10.4, 10.5, 12.5_
  - [x] 16.4 编写动态路由属性测试
    - **Property 8: 动态路由参数获取正确性**
    - **Validates: Requirements 10.2, 10.3**

- [x] 17. 实现分类筛选页（动态路由）
  - [x] 17.1 创建 `app/(dashboard)/categories/[category]/page.tsx`
    - 使用 params 获取动态 category 参数
    - 调用 getTodosByCategory 获取筛选数据
    - 复用 TodoList 组件展示
    - _Requirements: 11.2, 11.5_
  - [x] 17.2 编写分类筛选单元测试
    - 测试无效分类参数处理
    - **Validates: Requirements 11.2**

### Phase 6: 加载状态与骨架屏

- [x] 18. 实现加载状态
  - [x] 18.1 创建骨架屏组件
    - 在 `app/components/skeletons/` 创建 TodoListSkeleton
    - 在 `app/components/skeletons/` 创建 TodoDetailSkeleton
    - 使用 Tailwind animate-pulse 实现动画
    - _Requirements: 13.2_
  - [x] 18.2 创建 loading.tsx 文件
    - `app/(dashboard)/todos/loading.tsx` 使用 TodoListSkeleton
    - `app/(dashboard)/todos/[id]/loading.tsx` 使用 TodoDetailSkeleton
    - `app/(dashboard)/dashboard/loading.tsx` 使用仪表盘骨架屏
    - _Requirements: 13.1, 13.3_

### Phase 7: 统计仪表盘

- [x] 19. 实现统计仪表盘
  - [x] 19.1 实现 StatsCard 统计卡片组件
    - 显示标题、数值、图标
    - 支持不同颜色主题
    - _Requirements: 15.2_
  - [x] 19.2 实现 Dashboard 页面
    - 调用 getStats 获取统计数据
    - 显示总任务数、已完成数、待完成数
    - 按分类和优先级显示分布
    - _Requirements: 15.1, 15.2, 15.3, 15.4, 15.5_
  - [x] 19.3 编写统计数据属性测试
    - **Property 10: 统计数据一致性**
    - **Validates: Requirements 15.2, 15.3, 15.4**

### Phase 8: 组件更新与集成

- [x] 20. 更新现有组件支持扩展属性
  - [x] 20.1 更新 TodoItem 组件
    - 显示优先级标识（PriorityBadge）
    - 显示分类标签
    - 添加点击跳转详情页链接
    - _Requirements: 14.4, 10.1_
  - [x] 20.2 更新 TodoForm 组件
    - 添加 description 文本域
    - 添加 priority 选择器
    - 添加 category 选择器
    - _Requirements: 14.5, 11.4_
  - [x] 20.3 实现 PriorityBadge 组件
    - 根据优先级显示不同颜色
    - _Requirements: 14.4_
  - [x] 20.4 编写组件渲染属性测试（扩展版）
    - **Property 1: Todo 渲染完整性（扩展版）**
    - **Validates: Requirements 1.4, 14.4**

- [x] 21. 实现全局错误处理
  - [x] 21.1 创建 `app/error.tsx` 全局错误边界
    - 显示友好的错误提示
    - 提供重试按钮
    - _Requirements: 8.1_
  - [x] 21.2 更新数据层错误处理
    - 数据损坏时自动备份并重置
    - _Requirements: 8.2_

- [x] 22. Final Checkpoint - 完整功能验证
  - 确保所有测试通过
  - 验证完整的路由导航流程
  - 验证 CRUD + 分类筛选 + 统计功能
  - 如有问题请向用户确认

## Notes

- Phase 1 (任务 1-8) 为已完成的基础功能
- Phase 2-8 (任务 9-22) 为新增的扩展功能
- 所有任务均为必做，包括完整的属性测试和单元测试
- 每个 Checkpoint 用于阶段性验证，确保增量开发稳定
- 属性测试使用 fast-check 库，每个测试运行 100 次迭代
- 所有新组件需添加中文注释，解释 Next.js 路由特性
