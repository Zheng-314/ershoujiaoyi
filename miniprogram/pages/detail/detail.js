const cloud = require('../../utils/cloud');

Page({
  data: {
    product: {},
    seller: {},
    isOwner: false,
    favored: false,
    productId: '',
    loading: true,
  },

  onLoad(options) {
    this.setData({ productId: options.id });
    this.loadDetail();
  },

  async loadDetail() {
    this.setData({ loading: true });
    try {
      const res = await cloud.callFunction('product', {
        action: 'detail',
        productId: this.data.productId,
      });

      const userInfo = getApp().globalData.userInfo;
      const myId = userInfo ? userInfo.openid : await cloud.getMyId();

      this.setData({
        product: res.result.product,
        seller: res.result.seller,
        isOwner: res.result.product.sellerId === myId,
      });
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
    this.setData({ loading: false });
  },

  previewImage(e) {
    wx.previewImage({
      urls: this.data.product.images,
      current: this.data.product.images[e.currentTarget.dataset.index],
    });
  },

  async onFavorite() {
    try {
      const res = await cloud.callFunction('product', {
        action: 'favorite',
        productId: this.data.productId,
      });
      this.setData({ favored: res.result.favorited });
      wx.showToast({ title: res.result.favorited ? '已收藏' : '已取消', icon: 'none' });
    } catch (e) {
      wx.showToast({ title: '操作失败', icon: 'none' });
    }
  },

  onShareAppMessage() {
    return {
      title: this.data.product.title,
      path: `/pages/detail/detail?id=${this.data.productId}`,
    };
  },

  onWant() {
    wx.navigateTo({
      url: `/pages/chat/chat?userId=${this.data.seller.openid}&productId=${this.data.productId}`,
    });
  },

  async onMarkSold() {
    const res = await wx.showModal({
      title: '确认',
      content: '确定标记为已售出？',
    });
    if (res.confirm) {
      try {
        await cloud.callFunction('product', {
          action: 'sold',
          productId: this.data.productId,
        });
        wx.showToast({ title: '已标记售出', icon: 'success' });
        getApp().globalData.needRefresh = true;
        this.loadDetail();
      } catch (e) {
        wx.showToast({ title: '操作失败', icon: 'none' });
      }
    }
  },

  async onDelete() {
    const res = await wx.showModal({
      title: '确认删除',
      content: '确定要删除此商品？删除后不可恢复。',
    });
    if (res.confirm) {
      try {
        await cloud.callFunction('product', {
          action: 'sold',
          productId: this.data.productId,
        });
        getApp().globalData.needRefresh = true;
        wx.showToast({ title: '已删除', icon: 'success' });
        setTimeout(() => wx.navigateBack(), 1000);
      } catch (e) {
        wx.showToast({ title: '删除失败', icon: 'none' });
      }
    }
  },
});
