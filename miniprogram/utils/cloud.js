const db = wx.cloud.database();
const _ = db.command;

// 获取当前用户 openid（优先从 globalData 获取）
async function getMyId() {
  const userInfo = getApp().globalData.userInfo;
  if (userInfo && userInfo.openid) {
    return userInfo.openid;
  }
  const res = await wx.cloud.callFunction({
    name: 'login',
    data: { action: 'getOpenId' },
  });
  return res.result.openid;
}

// 通用云函数调用封装（带超时）
function callFunction(name, data = {}, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error('请求超时'));
    }, timeout);

    wx.cloud.callFunction({ name, data })
      .then(res => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch(err => {
        clearTimeout(timer);
        reject(err);
      });
  });
}

// 分页查询封装
function paginate(collection, query = {}, page = 1, pageSize = 20, orderBy = 'createdAt', order = 'desc') {
  return db.collection(collection)
    .where(query)
    .orderBy(orderBy, order)
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .get();
}

module.exports = {
  db,
  _,
  getMyId,
  callFunction,
  paginate,
};
