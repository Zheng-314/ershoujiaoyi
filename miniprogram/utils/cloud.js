const db = wx.cloud.database();
const _ = db.command;

// 获取当前用户 openid
function getOpenId() {
  return wx.cloud.callFunction({
    name: 'login',
    data: { action: 'getOpenId' },
  });
}

// 通用云函数调用封装
function callFunction(name, data = {}) {
  return wx.cloud.callFunction({ name, data });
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
  getOpenId,
  callFunction,
  paginate,
};
