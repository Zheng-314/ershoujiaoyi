const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action } = event;

  if (action === 'send') {
    const { toUserId, content, type = 'text', productId = '' } = event;
    const ids = [OPENID, toUserId].sort();
    const conversationId = ids.join('_');

    const message = {
      conversationId,
      senderId: OPENID,
      content,
      type,
      productId,
      read: false,
      createdAt: db.serverDate(),
    };

    await db.collection('messages').add({ data: message });
    return { success: true };
  }

  if (action === 'list') {
    const { data: messages } = await db.collection('messages')
      .where(
        _.or([
          { senderId: OPENID },
          { receiverId: OPENID },
        ])
      )
      .orderBy('createdAt', 'desc')
      .limit(500)
      .get();

    const convMap = {};
    for (const msg of messages) {
      if (!convMap[msg.conversationId]) {
        convMap[msg.conversationId] = {
          conversationId: msg.conversationId,
          lastMessage: msg.content,
          lastTime: msg.createdAt,
          unreadCount: 0,
        };
      }
      if (!msg.read && msg.senderId !== OPENID) {
        convMap[msg.conversationId].unreadCount++;
      }
    }

    const conversations = Object.values(convMap);

    for (const conv of conversations) {
      const otherId = conv.conversationId
        .split('_')
        .find(id => id !== OPENID);
      const { data: users } = await db.collection('users')
        .where({ openid: otherId })
        .get();
      conv.otherUser = users[0] || { nickName: '未知用户', avatarUrl: '' };
    }

    return { conversations };
  }

  if (action === 'history') {
    const { conversationId, page = 1, pageSize = 50 } = event;

    const { data } = await db.collection('messages')
      .where({ conversationId })
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    return { messages: data.reverse() };
  }

  if (action === 'read') {
    const { conversationId } = event;

    await db.collection('messages').where({
      conversationId,
      senderId: _.neq(OPENID),
      read: false,
    }).update({
      data: { read: true },
    });

    return { success: true };
  }

  return { error: 'unknown action' };
};
