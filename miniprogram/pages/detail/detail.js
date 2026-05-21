const cloud = require('../../utils/cloud');

Page({
  data: {
    product: {},
    seller: {},
    isOwner: false,
    favored: false,
    productId: '',
  },

  onLoad(options) {
    this.setData({ productId: options.id });
    this.loadDetail();
  },

  async loadDetail() {
    const res = await cloud.callFunction('product', {
      action: 'detail',
      productId: this.data.productId,
    });

    const { openid } = await cloud.getOpenId();

    this.setData({
      product: res.result.product,
      seller: res.result.seller,
      isOwner: res.result.product.sellerId === openid,
    });
  },

  previewImage(e) {
    wx.previewImage({
      urls: this.data.product.images,
      current: this.data.product.images[e.currentTarget.dataset.index],
    });
  },

  async onFavorite() {
    const res = await cloud.callFunction('product', {
      action: 'favorite',
      productId: this.data.productId,
    });
    this.setData({ favored: res.result.favorited });
    wx.showToast({ title: res.result.favorited ? '已收藏' : '已取消', icon: 'none' });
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
      await cloud.callFunction('product', {
        action: 'sold',
        productId: this.data.productId,
      });
      wx.showToast({ title: '已标记售出', icon: 'success' });
      this.loadDetail();
    }
  },
});
