const cloud = require('../../utils/cloud');

Page({
  data: {
    transactions: [],
    currentTab: '',
    loading: false,
    myId: '',
  },

  async onLoad() {
    const { openid } = await cloud.getOpenId();
    this.setData({ myId: openid });
    this.loadTransactions();
  },

  onShow() {
    this.loadTransactions();
  },

  async loadTransactions() {
    this.setData({ loading: true });
    try {
      const res = await cloud.callFunction('transaction', {
        action: 'list',
        status: this.data.currentTab,
      });
      this.setData({ transactions: res.result.list });
    } catch (e) {
      console.error('加载交易记录失败', e);
    }
    this.setData({ loading: false });
  },

  switchTab(e) {
    this.setData({ currentTab: e.currentTarget.dataset.status });
    this.loadTransactions();
  },

  goDetail(e) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` });
  },

  async confirmTransaction(e) {
    const txnId = e.currentTarget.dataset.id;
    const res = await wx.showModal({
      title: '确认',
      content: '确认交易已完成？双方确认后商品将标记为已售出。',
    });
    if (res.confirm) {
      const result = await cloud.callFunction('transaction', {
        action: 'confirm',
        transactionId: txnId,
      });
      if (result.result.completed) {
        wx.showToast({ title: '交易完成', icon: 'success' });
      } else {
        wx.showToast({ title: '已确认，等待对方确认', icon: 'none' });
      }
      this.loadTransactions();
    }
  },

  async cancelTransaction(e) {
    const txnId = e.currentTarget.dataset.id;
    const res = await wx.showModal({
      title: '确认',
      content: '确定取消此交易？',
    });
    if (res.confirm) {
      await cloud.callFunction('transaction', {
        action: 'cancel',
        transactionId: txnId,
      });
      wx.showToast({ title: '已取消', icon: 'success' });
      this.loadTransactions();
    }
  },
});
