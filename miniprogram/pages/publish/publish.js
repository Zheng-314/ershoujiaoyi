const cloud = require('../../utils/cloud');

Page({
  data: {
    images: [],
    title: '',
    description: '',
    price: '',
    originalPrice: '',
    category: '',
    condition: '',
    campus: '',
    publishing: false,
    categoryNames: ['电子产品', '书籍教材', '生活用品', '服饰鞋包', '运动健身', '美妆护肤', '宿舍家具', '其他'],
    conditions: ['全新', '几乎全新', '轻微使用痕迹', '明显使用痕迹', '功能正常'],
    campuses: ['粤海校区', '丽湖校区'],
  },

  onInput(e) {
    const field = e.currentTarget.dataset.field;
    this.setData({ [field]: e.detail.value });
  },

  onCategoryChange(e) {
    this.setData({ category: this.data.categoryNames[e.detail.value] });
  },

  onConditionChange(e) {
    this.setData({ condition: this.data.conditions[e.detail.value] });
  },

  onCampusChange(e) {
    this.setData({ campus: this.data.campuses[e.detail.value] });
  },

  chooseImage() {
    const remaining = 9 - this.data.images.length;
    wx.chooseMedia({
      count: remaining,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const newImages = res.tempFiles.map(f => f.tempFilePath);
        this.setData({ images: this.data.images.concat(newImages) });
      },
    });
  },

  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = this.data.images;
    images.splice(index, 1);
    this.setData({ images });
  },

  async onPublish() {
    const { images, title, description, price, category, condition, campus } = this.data;

    if (!title) return wx.showToast({ title: '请输入标题', icon: 'none' });
    if (!price) return wx.showToast({ title: '请输入价格', icon: 'none' });
    if (!category) return wx.showToast({ title: '请选择分类', icon: 'none' });
    if (images.length === 0) return wx.showToast({ title: '请上传图片', icon: 'none' });

    this.setData({ publishing: true });

    try {
      const fileIDs = [];
      for (const img of images) {
        const ext = img.split('.').pop();
        const uploadRes = await wx.cloud.uploadFile({
          cloudPath: `products/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`,
          filePath: img,
        });
        fileIDs.push(uploadRes.fileID);
      }

      await cloud.callFunction('product', {
        action: 'create',
        title,
        description,
        price,
        originalPrice: this.data.originalPrice,
        category,
        images: fileIDs,
        condition,
        campus,
      });

      getApp().globalData.needRefresh = true;
      wx.showToast({ title: '发布成功', icon: 'success' });
      setTimeout(() => wx.navigateBack(), 1500);
    } catch (e) {
      console.error('发布失败', e);
      wx.showToast({ title: '发布失败，请重试', icon: 'none' });
    }

    this.setData({ publishing: false });
  },
});
