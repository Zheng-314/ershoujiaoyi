App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
      return;
    }
    wx.cloud.init({
      traceUser: true,
    });

    this.login();
  },

  async login() {
    try {
      const res = await wx.cloud.callFunction({
        name: 'login',
        data: { action: 'login' },
      });
      this.globalData.userInfo = res.result.user;
      this.globalData.isNewUser = res.result.isNew;
    } catch (e) {
      console.error('登录失败', e);
    }
  },

  globalData: {
    userInfo: null,
    isNewUser: false,
    needRefresh: false,
  },
});
