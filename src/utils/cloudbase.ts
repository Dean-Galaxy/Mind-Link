// CloudBase utility functions

/**
 * Initialize CloudBase
 */
export const initCloudBase = () => {
  if (!wx.cloud) {
    console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    return false
  }

  // 初始化云开发环境
  // 注意：需要在 project.config.json 中配置 cloudfunctionRoot
  wx.cloud.init({
    env: 'your-env-id', // 替换为实际的云环境 ID
    traceUser: true
  })

  return true
}

/**
 * Call cloud function
 */
export const callCloudFunction = <T = any>(
  name: string,
  data?: any
): Promise<T> => {
  return new Promise((resolve, reject) => {
    wx.cloud.callFunction({
      name,
      data: data || {},
      success: (res) => {
        resolve(res.result as T)
      },
      fail: (err) => {
        console.error(`调用云函数 ${name} 失败:`, err)
        reject(err)
      }
    })
  })
}

/**
 * Test connection to CloudBase
 */
export const testConnection = async (): Promise<boolean> => {
  try {
    const result = await callCloudFunction<{
      success: boolean
      message: string
    }>('test_connection')
    console.log('CloudBase 连接测试成功:', result)
    return result.success
  } catch (error) {
    console.error('CloudBase 连接测试失败:', error)
    return false
  }
}
