const cloud = require('../../utils/cloud');

Page({
  data: {
    user: {},
    showEdit: false,
    editForm: { nickName: '', campus: '', contact: '' },
    campuses: ['粤海校区', '丽湖校区'],
  },

  onShow() {
    this.loadUser();
  },

  async loadUser() {
    const openid = await cloud.getMyId();
    const res = await cloud.db.collection('users').where({ openid }).get();
    if (res.data.length > 0) {
      this.setData({ user: res.data[0] });
      getApp().globalData.userInfo = res.data[0];
    }
  },

  goMyListings() {
    wx.navigateTo({ url: '/pages/index/index?myListings=true' });
  },

  goTransactions() {
    wx.navigateTo({ url: '/pages/transactions/transactions' });
  },

  goFavorites() {
    wx.showToast({ title: '收藏功能开发中', icon: 'none' });
  },

  goPrivacy() {
    wx.navigateTo({ url: '/pages/privacy/privacy' });
  },

  goAgreement() {
    wx.navigateTo({ url: '/pages/agreement/agreement' });
  },

  editProfile() {
    this.setData({
      showEdit: true,
      editForm: {
        nickName: this.data.user.nickName || '',
        campus: this.data.user.campus || '',
        contact: this.data.user.contact || '',
      },
    });
  },

  closeEdit() {
    this.setData({ showEdit: false });
  },

  noop() {},

  onEditInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [`editForm.${field}`]: e.detail.value });
  },

  onCampusPick(e) {
    this.setData({ 'editForm.campus': this.data.campuses[e.detail.value] });
  },

  async saveProfile() {
    const { nickName, campus, contact } = this.data.editForm;

    await cloud.callFunction('login', {
      action: 'updateProfile',
      nickName,
      campus,
      contact,
    });

    wx.showToast({ title: '保存成功', icon: 'success' });
    this.setData({ showEdit: false });
    this.loadUser();
  },
});
