const cloud = require('../../utils/cloud');

Page({
  data: {
    messages: [],
    inputValue: '',
    otherUserId: '',
    otherAvatar: '',
    myId: '',
    myAvatar: '',
    lastMsgId: '',
    productId: '',
  },

  async onLoad(options) {
    this.setData({ otherUserId: options.userId, productId: options.productId || '' });

    const { openid } = await cloud.getOpenId();
    this.setData({ myId: openid });

    const userRes = await cloud.db.collection('users').where({ openid }).get();
    if (userRes.data.length > 0) {
      this.setData({ myAvatar: userRes.data[0].avatarUrl });
    }

    const otherRes = await cloud.db.collection('users').where({ openid: options.userId }).get();
    if (otherRes.data.length > 0) {
      this.setData({ otherAvatar: otherRes.data[0].avatarUrl });
      wx.setNavigationBarTitle({ title: otherRes.data[0].nickName });
    }

    this.loadMessages();
    this.markAsRead();

    this.pollTimer = setInterval(() => this.loadMessages(), 3000);
  },

  onUnload() {
    if (this.pollTimer) clearInterval(this.pollTimer);
  },

  async loadMessages() {
    const ids = [this.data.myId, this.data.otherUserId].sort();
    const conversationId = ids.join('_');

    const res = await cloud.callFunction('chat', {
      action: 'history',
      conversationId,
    });

    this.setData({
      messages: res.result.messages,
      lastMsgId: `msg-${res.result.messages.length - 1}`,
    });
  },

  async markAsRead() {
    const ids = [this.data.myId, this.data.otherUserId].sort();
    const conversationId = ids.join('_');
    await cloud.callFunction('chat', { action: 'read', conversationId });
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  async sendText() {
    const content = this.data.inputValue.trim();
    if (!content) return;

    this.setData({ inputValue: '' });

    await cloud.callFunction('chat', {
      action: 'send',
      toUserId: this.data.otherUserId,
      content,
      type: 'text',
      productId: this.data.productId,
    });

    this.loadMessages();
  },

  async sendImage() {
    const res = await wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
    });

    const filePath = res.tempFiles[0].tempFilePath;
    const ext = filePath.split('.').pop();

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

    this.loadMessages();
  },

  previewMsgImage(e) {
    wx.previewImage({ urls: [e.currentTarget.dataset.src] });
  },
});
