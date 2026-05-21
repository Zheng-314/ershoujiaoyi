const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action, userInfo } = event;

  if (action === 'getOpenId') {
    return { openid: OPENID };
  }

  if (action === 'login') {
    const { data } = await db.collection('users').where({ openid: OPENID }).get();

    if (data.length === 0) {
      const newUser = {
        openid: OPENID,
        nickName: userInfo.nickName || '深大用户',
        avatarUrl: userInfo.avatarUrl || '',
        campus: '',
        contact: '',
        credit: 100,
        createdAt: db.serverDate(),
      };
      await db.collection('users').add({ data: newUser });
      return { user: newUser, isNew: true };
    }

    return { user: data[0], isNew: false };
  }

  if (action === 'updateProfile') {
    const { nickName, avatarUrl, campus, contact } = event;
    await db.collection('users').where({ openid: OPENID }).update({
      data: {
        nickName,
        avatarUrl,
        campus,
        contact,
      },
    });
    return { success: true };
  }

  return { error: 'unknown action' };
};
