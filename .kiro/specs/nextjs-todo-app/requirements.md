# Requirements Document

## Introduction

一个基于 Next.js 15 最新技术栈的 TODO 应用，旨在帮助开发者学习和实践 App Router、React Server Components (RSC)、Server Actions、乐观更新、嵌套路由、动态路由、页面导航等现代 React/Next.js 核心概念。应用将实现完整的 CRUD 功能，展示服务端与客户端组件的协作模式，并遵循生产级代码规范。

## Glossary

- **Todo_App**: 待办事项管理应用系统
- **Todo_Item**: 单个待办事项实体，包含 id、title、description、completed、createdAt、priority、category 属性
- **Todo_List**: 待办事项列表展示组件
- **Todo_Form**: 待办事项添加/编辑表单组件
- **Todo_Detail**: 待办事项详情页面
- **Category**: 待办事项分类，用于组织和筛选任务
- **Server_Action**: Next.js 服务端操作函数，用于处理数据变更
- **RSC**: React Server Component，在服务端渲染的 React 组件
- **Client_Component**: 需要客户端交互能力的 React 组件（使用 'use client' 指令）
- **Data_Layer**: 数据访问层，封装所有数据读写操作
- **Dynamic_Route**: 动态路由，使用 [param] 语法匹配动态 URL 段
- **Nested_Layout**: 嵌套布局，子路由共享父级布局组件
- **Parallel_Routes**: 并行路由，同时渲染多个页面内容
- **Route_Group**: 路由组，使用 (folder) 语法组织路由而不影响 URL

## Requirements

### Requirement 1: 查看待办事项列表

**User Story:** As a 用户, I want 查看所有待办事项, so that 我可以了解当前需要完成的任务。

#### Acceptance Criteria

1. WHEN 用户访问应用首页 THEN THE Todo_App SHALL 显示所有待办事项列表
2. WHEN 待办事项列表为空 THEN THE Todo_App SHALL 显示友好的空状态提示
3. THE Todo_List SHALL 使用 React Server Component 在服务端获取并渲染数据
4. WHEN 待办事项存在 THEN THE Todo_Item SHALL 显示标题、完成状态和创建时间
5. THE 待办事项列表 SHALL 按创建时间倒序排列（最新的在前）

### Requirement 2: 添加新待办事项

**User Story:** As a 用户, I want 添加新的待办事项, so that 我可以记录需要完成的任务。

#### Acceptance Criteria

1. WHEN 用户输入待办事项标题并提交 THEN THE Server_Action SHALL 创建新的待办事项并持久化存储
2. WHEN 用户尝试添加空白标题的待办事项 THEN THE Todo_App SHALL 阻止提交并显示验证错误
3. WHEN 新待办事项添加成功 THEN THE Todo_App SHALL 清空输入框并刷新列表显示新项目
4. THE 添加功能 SHALL 使用 Server Action 处理表单提交
5. THE Server_Action SHALL 返回操作结果状态（成功/失败及错误信息）

### Requirement 3: 切换待办事项完成状态

**User Story:** As a 用户, I want 标记待办事项为已完成或未完成, so that 我可以追踪任务进度。

#### Acceptance Criteria

1. WHEN 用户点击待办事项的完成复选框 THEN THE Server_Action SHALL 切换该项目的完成状态
2. WHEN 待办事项状态变更成功 THEN THE Todo_App SHALL 更新 UI 反映新状态
3. THE 已完成的待办事项 SHALL 显示视觉区分（删除线样式和降低透明度）

### Requirement 4: 删除待办事项

**User Story:** As a 用户, I want 删除不需要的待办事项, so that 我可以保持列表整洁。

#### Acceptance Criteria

1. WHEN 用户点击删除按钮 THEN THE Server_Action SHALL 从存储中移除该待办事项
2. WHEN 删除操作成功 THEN THE Todo_App SHALL 从列表中移除该项目

### Requirement 5: 数据持久化

**User Story:** As a 用户, I want 待办事项数据被持久化保存, so that 刷新页面后数据不会丢失。

#### Acceptance Criteria

1. THE Data_Layer SHALL 使用 JSON 文件作为数据存储方案
2. WHEN 任何数据变更操作执行后 THEN THE Data_Layer SHALL 立即将数据写入存储
3. WHEN 应用启动或页面刷新 THEN THE Data_Layer SHALL 从存储中读取并恢复所有待办事项
4. IF 存储文件不存在 THEN THE Data_Layer SHALL 自动创建空的初始文件
5. THE Data_Layer SHALL 封装为独立模块，与 Server Actions 解耦

### Requirement 6: 交互体验优化

**User Story:** As a 用户, I want 操作能够立即在界面上反应, so that 我感觉应用响应迅速。

#### Acceptance Criteria

1. THE Todo_App SHALL 使用 useOptimistic hook 实现乐观更新
2. WHEN 用户执行切换完成或删除操作 THEN THE UI SHALL 立即更新，不需要等待 Server_Action 完成
3. IF Server_Action 失败 THEN THE UI SHALL 自动回滚到操作前的状态
4. WHEN 表单正在提交时 THEN THE 提交按钮 SHALL 显示加载状态并禁用
5. THE Todo_Form SHALL 使用 useActionState 管理表单状态和服务端返回的错误信息

### Requirement 7: 代码质量与项目结构

**User Story:** As a 学习者, I want 代码结构清晰且符合生产规范, so that 我可以学习到正确的 Next.js 开发模式。

#### Acceptance Criteria

1. THE 项目结构 SHALL 遵循 Next.js App Router 推荐的目录组织方式
2. THE Server_Action SHALL 放置在 `app/actions/` 目录并使用 'use server' 指令
3. THE Data_Layer SHALL 放置在 `lib/` 目录作为独立的数据访问模块
4. THE 组件 SHALL 放置在 `app/components/` 目录，按功能命名
5. THE 类型定义 SHALL 放置在 `types/` 目录，使用 TypeScript 接口定义数据结构
6. THE Client_Component SHALL 在文件顶部使用 'use client' 指令明确标识
7. THE UI SHALL 使用 Tailwind CSS 进行样式编写
8. THE 代码 SHALL 包含关键概念的中文注释，解释 RSC、Server Actions、乐观更新等技术点

### Requirement 8: 容错处理

**User Story:** As a 用户, I want 应用能优雅处理错误, so that 即使出现问题也不会影响使用体验。

#### Acceptance Criteria

1. THE Todo_App SHALL 实现 global-error.tsx 或 error.tsx 以优雅捕获服务端组件渲染时的意外错误
2. WHEN 数据文件损坏 THEN THE Data_Layer SHALL 自动备份坏文件并重置为空列表，防止应用无法启动

### Requirement 9: 嵌套路由与页面布局

**User Story:** As a 用户, I want 应用有清晰的页面结构和导航, so that 我可以方便地在不同功能之间切换。

#### Acceptance Criteria

1. THE Todo_App SHALL 实现嵌套路由结构，包含首页、分类页、详情页等多个层级
2. THE Todo_App SHALL 使用 Route Group `(dashboard)` 组织主要功能页面，共享侧边栏布局
3. WHEN 用户在 dashboard 区域导航 THEN THE 侧边栏 SHALL 保持可见且高亮当前页面
4. THE 嵌套布局 SHALL 展示 Next.js layout.tsx 的组合特性
5. THE Todo_App SHALL 在 `app/(dashboard)/layout.tsx` 实现带侧边栏的布局

### Requirement 10: 动态路由与待办详情页

**User Story:** As a 用户, I want 点击待办事项查看详细信息, so that 我可以查看和编辑完整的任务内容。

#### Acceptance Criteria

1. WHEN 用户点击待办事项 THEN THE Todo_App SHALL 导航到 `/todos/[id]` 详情页
2. THE 详情页 SHALL 使用动态路由 `[id]` 参数获取对应的待办事项
3. THE 详情页 SHALL 显示待办事项的完整信息（标题、描述、优先级、分类、创建时间、完成状态）
4. THE 详情页 SHALL 提供编辑功能，允许修改标题、描述、优先级和分类
5. WHEN 用户保存编辑 THEN THE Server_Action SHALL 更新待办事项并导航回列表页
6. IF 访问不存在的待办 ID THEN THE Todo_App SHALL 显示 not-found 页面

### Requirement 11: 分类管理与筛选

**User Story:** As a 用户, I want 按分类组织和筛选待办事项, so that 我可以更好地管理不同类型的任务。

#### Acceptance Criteria

1. THE Todo_App SHALL 支持预定义分类：工作、个人、学习、其他
2. WHEN 用户访问 `/categories/[category]` THEN THE Todo_App SHALL 显示该分类下的所有待办事项
3. THE 侧边栏 SHALL 显示所有分类及其待办数量
4. WHEN 用户添加待办事项 THEN THE Todo_Form SHALL 允许选择分类
5. THE 分类页面 SHALL 使用动态路由 `[category]` 参数进行筛选

### Requirement 12: 页面导航与链接

**User Story:** As a 用户, I want 在页面之间流畅导航, so that 我可以快速访问不同功能。

#### Acceptance Criteria

1. THE Todo_App SHALL 使用 Next.js Link 组件实现客户端导航
2. WHEN 用户点击导航链接 THEN THE 页面 SHALL 无刷新切换（SPA 体验）
3. THE 导航组件 SHALL 使用 usePathname 高亮当前活动路由
4. THE Todo_App SHALL 实现面包屑导航，显示当前页面层级
5. WHEN 用户在详情页点击返回 THEN THE Todo_App SHALL 使用 useRouter 返回上一页

### Requirement 13: 加载状态与流式渲染

**User Story:** As a 用户, I want 页面加载时看到加载指示, so that 我知道内容正在加载。

#### Acceptance Criteria

1. THE Todo_App SHALL 在每个路由段实现 loading.tsx 显示加载骨架屏
2. WHEN 页面数据加载中 THEN THE loading.tsx SHALL 显示与实际内容布局一致的骨架屏
3. THE Todo_App SHALL 使用 Suspense 边界实现流式渲染
4. WHEN 详情页加载 THEN THE 页面 SHALL 先显示布局框架，再流式填充内容

### Requirement 14: 待办事项扩展属性

**User Story:** As a 用户, I want 待办事项有更丰富的属性, so that 我可以更详细地描述和管理任务。

#### Acceptance Criteria

1. THE Todo_Item SHALL 包含 description 字段用于详细描述
2. THE Todo_Item SHALL 包含 priority 字段（high、medium、low）表示优先级
3. THE Todo_Item SHALL 包含 category 字段关联分类
4. THE 列表页 SHALL 显示优先级标识（颜色或图标区分）
5. THE Todo_Form SHALL 支持设置优先级和分类

### Requirement 15: 统计仪表盘

**User Story:** As a 用户, I want 查看待办事项的统计信息, so that 我可以了解任务完成情况。

#### Acceptance Criteria

1. THE Todo_App SHALL 在 `/dashboard` 页面显示统计仪表盘
2. THE 仪表盘 SHALL 显示总任务数、已完成数、待完成数
3. THE 仪表盘 SHALL 按分类显示任务分布
4. THE 仪表盘 SHALL 按优先级显示任务分布
5. THE 统计数据 SHALL 使用 Server Component 在服务端计算