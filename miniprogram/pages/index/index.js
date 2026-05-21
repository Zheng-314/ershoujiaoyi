const cloud = require('../../utils/cloud');

Page({
  data: {
    products: [],
    categories: [
      { name: '电子产品' },
      { name: '书籍教材' },
      { name: '生活用品' },
      { name: '服饰鞋包' },
      { name: '运动健身' },
      { name: '美妆护肤' },
      { name: '宿舍家具' },
      { name: '其他' },
    ],
    currentCategory: '',
    keyword: '',
    page: 1,
    loading: false,
    hasMore: true,
    firstLoad: true,
  },

  onLoad() {
    this.loadProducts();
  },

  onShow() {
    if (getApp().globalData.needRefresh) {
      getApp().globalData.needRefresh = false;
      this.setData({ page: 1, products: [], hasMore: true });
      this.loadProducts();
    }
  },

  onPullDownRefresh() {
    this.setData({ page: 1, products: [], hasMore: true });
    this.loadProducts().then(() => wx.stopPullDownRefresh());
  },

  onReachBottom() {
    if (this.data.hasMore && !this.data.loading) {
      this.loadProducts();
    }
  },

  async loadProducts() {
    if (this.data.loading) return;
    this.setData({ loading: true });

    try {
      const res = await cloud.callFunction('product', {
        action: 'list',
        page: this.data.page,
        category: this.data.currentCategory,
        keyword: this.data.keyword,
      });

      const newProducts = res.result.list || [];
      this.setData({
        products: this.data.page === 1 ? newProducts : this.data.products.concat(newProducts),
        page: this.data.page + 1,
        hasMore: newProducts.length >= 20,
        firstLoad: false,
      });
    } catch (e) {
      console.error('加载商品失败', e);
      if (this.data.products.length === 0) {
        this.setData({ firstLoad: false });
      }
      wx.showToast({ title: '加载失败，请下拉刷新', icon: 'none' });
    }

    this.setData({ loading: false });
  },

  onCategoryTap(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ currentCategory: category, page: 1, products: [], hasMore: true });
    this.loadProducts();
  },

  onSearchInput(e) {
    this.setData({ keyword: e.detail.value });
  },

  onSearch() {
    this.setData({ page: 1, products: [], hasMore: true });
    this.loadProducts();
  },

  onProductTap(e) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.detail.id}` });
  },

  goPublish() {
    wx.navigateTo({ url: '/pages/publish/publish' });
  },
});
