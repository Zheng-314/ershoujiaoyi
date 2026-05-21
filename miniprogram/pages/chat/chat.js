const cloud = require('../../utils/cloud');

Page({
  data: {
    messages: [],
    inputValue: '',
    otherUserId: '',
    otherAvatar: '',
    otherNickName: '',
    myId: '',
    myAvatar: '',
    lastMsgId: '',
    productId: '',
    sending: false,
  },

  async onLoad(options) {
    const userInfo = getApp().globalData.userInfo;
    const myId = userInfo ? userInfo.openid : await cloud.getMyId();
    const myAvatar = userInfo ? userInfo.avatarUrl : '';

    this.setData({
      otherUserId: options.userId,
      productId: options.productId || '',
      myId,
      myAvatar,
    });

    const otherRes = await cloud.db.collection('users').where({ openid: options.userId }).get();
    if (otherRes.data.length > 0) {
      this.setData({
        otherAvatar: otherRes.data[0].avatarUrl,
        otherNickName: otherRes.data[0].nickName,
      });
      wx.setNavigationBarTitle({ title: otherRes.data[0].nickName });
    }

    this.loadMessages();
    this.markAsRead();

    this.pollTimer = setInterval(() => this.loadMessages(), 5000);
  },

  onHide() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  },

  onShow() {
    if (!this.pollTimer) {
      this.pollTimer = setInterval(() => this.loadMessages(), 5000);
    }
  },

  onUnload() {
    if (this.pollTimer) clearInterval(this.pollTimer);
  },

  async loadMessages() {
    try {
      const ids = [this.data.myId, this.data.otherUserId].sort();
      const conversationId = ids.join('_');

      const res = await cloud.callFunction('chat', {
        action: 'history',
        conversationId,
      });

      if (res.result && res.result.messages) {
        this.setData({
          messages: res.result.messages,
          lastMsgId: `msg-${res.result.messages.length - 1}`,
        });
      }
    } catch (e) {
      // 静默处理轮询失败
    }
  },

  async markAsRead() {
    try {
      const ids = [this.data.myId, this.data.otherUserId].sort();
      const conversationId = ids.join('_');
      await cloud.callFunction('chat', { action: 'read', conversationId });
    } catch (e) {
      // 忽略已读标记失败
    }
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  async sendText() {
    const content = this.data.inputValue.trim();
    if (!content || this.data.sending) return;

    this.setData({ sending: true, inputValue: '' });

    try {
      await cloud.callFunction('chat', {
        action: 'send',
        toUserId: this.data.otherUserId,
        content,
        type: 'text',
        productId: this.data.productId,
      });
      this.loadMessages();
    } catch (e) {
      wx.showToast({ title: '发送失败', icon: 'none' });
    }

    this.setData({ sending: false });
  },

  async sendImage() {
    if (this.data.sending) return;

    try {
      const res = await wx.chooseMedia({
        count: 1,
        mediaType: ['image'],
        sourceType: ['album', 'camera'],
        sizeType: ['compressed'],
      });

      this.setData({ sending: true });
      wx.showLoading({ title: '发送中...' });

      const filePath = res.tempFiles[0].tempFilePath;
      const ext = filePath.split('.').pop() || 'jpg';

      const uploadRes = await wx.cloud.uploadFile({
        cloudPath: `chat/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`,
        filePath,
      });

      await cloud.callFunction('chat', {
        action: 'send',
        toUserId: this.data.otherUserId,
        content: uploadRes.fileID,
        type: 'image',
      });

      wx.hideLoading();
      this.loadMessages();
    } catch (e) {
      wx.hideLoading();
      wx.showToast({ title: '发送失败', icon: 'none' });
    }

    this.setData({ sending: false });
  },

  previewMsgImage(e) {
    wx.previewImage({ urls: [e.currentTarget.dataset.src] });
  },
});
