const cloud = require('../../utils/cloud');

Page({
  data: {
    products: [],
    loading: false,
  },

  onShow() {
    this.loadProducts();
  },

  async loadProducts() {
    this.setData({ loading: true });
    try {
      const res = await cloud.callFunction('product', { action: 'myListings' });
      this.setData({ products: res.result.list || [] });
    } catch (e) {
      wx.showToast({ title: '加载失败', icon: 'none' });
    }
    this.setData({ loading: false });
  },

  goDetail(e) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` });
  },

  async markSold(e) {
    const id = e.currentTarget.dataset.id;
    const res = await wx.showModal({ title: '确认', content: '确定标记为已售出？' });
    if (!res.confirm) return;

    try {
      await cloud.callFunction('product', { action: 'sold', productId: id });
      wx.showToast({ title: '已标记售出', icon: 'success' });
      this.loadProducts();
    } catch (e) {
      wx.showToast({ title: '操作失败', icon: 'none' });
    }
  },

  async deleteProduct(e) {
    const id = e.currentTarget.dataset.id;
    const res = await wx.showModal({ title: '确认删除', content: '删除后不可恢复，确定删除？' });
    if (!res.confirm) return;

    try {
      const products = this.data.products.filter(p => p._id !== id);
      this.setData({ products });
      getApp().globalData.needRefresh = true;
      wx.showToast({ title: '已删除', icon: 'success' });
    } catch (e) {
      wx.showToast({ title: '删除失败', icon: 'none' });
    }
  },
});
