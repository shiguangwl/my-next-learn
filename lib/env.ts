/**
 * 环境变量配置管理
 * 
 * 统一管理所有环境变量，提供类型安全和运行时验证。
 * 
 * Next.js 环境变量规则：
 * 1. NEXT_PUBLIC_ 前缀的变量可以在客户端访问
 * 2. 无前缀的变量只能在服务端访问
 * 3. 环境变量在构建时被内联到代码中
 * 
 * 环境文件优先级（从高到低）：
 * - .env.local (所有环境，被 git 忽略)
 * - .env.development / .env.production (特定环境)
 * - .env (默认配置，提交到 git)
 */

/**
 * 验证必需的环境变量是否存在
 * 
 * @param key - 环境变量名
 * @param value - 环境变量值
 * @returns 验证后的值
 * @throws 如果必需的环境变量未设置
 */
function getEnvVar(key: string, value: string | undefined): string {
  if (!value) {
    throw new Error(`环境变量 ${key} 未设置`);
  }
  return value;
}

/**
 * 获取可选的环境变量
 * 
 * @param value - 环境变量值
 * @param defaultValue - 默认值
 * @returns 环境变量值或默认值
 */
function getOptionalEnvVar(value: string | undefined, defaultValue: string): string {
  return value || defaultValue;
}

/**
 * 环境变量配置对象
 * 
 * 使用 as const 确保类型推导的准确性
 */
export const ENV = {
  /**
   * 应用基础配置
   */
  APP: {
    /** 应用名称 */
    NAME: getOptionalEnvVar(process.env.NEXT_PUBLIC_APP_NAME, 'Next.js TODO App'),
    /** 应用 URL (客户端可访问) */
    URL: getOptionalEnvVar(process.env.NEXT_PUBLIC_APP_URL, 'http://localhost:3000'),
    /** 应用版本 */
    VERSION: getOptionalEnvVar(process.env.NEXT_PUBLIC_APP_VERSION, '1.0.0'),
  },

  /**
   * 运行环境
   */
  NODE_ENV: process.env.NODE_ENV || 'development',
  
  /**
   * 环境判断工具
   */
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production',
  isTest: process.env.NODE_ENV === 'test',

  /**
   * API 配置 (示例)
   * 如果项目需要调用外部 API，在这里配置
   */
  API: {
    /** API 基础 URL (客户端可访问) */
    BASE_URL: getOptionalEnvVar(
      process.env.NEXT_PUBLIC_API_BASE_URL,
      'https://api.example.com'
    ),
    /** API 超时时间(毫秒) */
    TIMEOUT: parseInt(
      getOptionalEnvVar(process.env.NEXT_PUBLIC_API_TIMEOUT, '10000'),
      10
    ),
  },

  /**
   * 数据库配置 (仅服务端可访问)
   * 注意：这些变量没有 NEXT_PUBLIC_ 前缀，客户端无法访问
   */
  DATABASE: {
    /** 数据库 URL (如果使用真实数据库) */
    URL: process.env.DATABASE_URL || '',
  },

  /**
   * 功能开关 (Feature Flags)
   * 用于控制功能的开启/关闭
   */
  FEATURES: {
    /** 是否启用调试模式 */
    DEBUG: process.env.NEXT_PUBLIC_ENABLE_DEBUG === 'true',
    /** 是否启用分析功能 */
    ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true',
  },
} as const;

/**
 * 类型导出
 * 允许在其他文件中引用环境配置的类型
 */
export type EnvConfig = typeof ENV;

/**
 * 在开发环境下打印环境配置（调试用）
 */
if (ENV.isDevelopment && typeof window === 'undefined') {
  console.log('📋 环境配置已加载:', {
    NODE_ENV: ENV.NODE_ENV,
    APP_NAME: ENV.APP.NAME,
    APP_URL: ENV.APP.URL,
    DEBUG: ENV.FEATURES.DEBUG,
  });
}

