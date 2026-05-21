const cloud = require('../../utils/cloud');
const util = require('../../utils/util');

Page({
  data: {
    conversations: [],
    loading: false,
  },

  onShow() {
    this.loadConversations();
  },

  async loadConversations() {
    this.setData({ loading: true });
    try {
      const res = await cloud.callFunction('chat', { action: 'list' });
      const conversations = res.result.conversations.map(c => ({
        ...c,
        lastTimeStr: util.timeAgo(c.lastTime),
      }));
      this.setData({ conversations });
    } catch (e) {
      console.error('加载会话列表失败', e);
    }
    this.setData({ loading: false });
  },

  openChat(e) {
    const userId = e.currentTarget.dataset.userId;
    wx.navigateTo({ url: `/pages/chat/chat?userId=${userId}` });
  },
});
