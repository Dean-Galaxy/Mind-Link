// 云函数：测试连接
// 用于验证前端可以调用后端

const cloud = require('wx-server-sdk')

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()

  return {
    success: true,
    message: 'Hello from CloudBase!',
    openid: wxContext.OPENID,
    appid: wxContext.APPID,
    unionid: wxContext.UNIONID,
    timestamp: new Date().toISOString()
  }
}
