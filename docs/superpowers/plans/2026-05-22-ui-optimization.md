# UI 优化实施计划 — 深大二手小程序

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 对所有页面进行渐进式 UI 优化，建立统一设计系统（配色、圆角、阴影、间距），核心变化：双列瀑布流商品卡片、暖橙色价格、文字色块图标替代 emoji。

**Architecture:** 纯 CSS/WXML 改动，不改 JS 逻辑。按模块逐步修改，每个模块独立可验证。全局样式先行，再逐页优化。

**Tech Stack:** 微信小程序 WXML + WXSS，无第三方 UI 库。

---

## 文件清单

| 文件 | 职责 |
|------|------|
| `miniprogram/app.wxss` | 全局设计系统变量注释 |
| `miniprogram/components/product-card/product-card.wxml` | 商品卡片模板（改为瀑布流） |
| `miniprogram/components/product-card/product-card.wxss` | 商品卡片样式 |
| `miniprogram/pages/index/index.wxml` | 首页模板 |
| `miniprogram/pages/index/index.wxss` | 首页样式 |
| `miniprogram/pages/detail/detail.wxml` | 商品详情模板 |
| `miniprogram/pages/detail/detail.wxss` | 商品详情样式 |
| `miniprogram/pages/publish/publish.wxml` | 发布页模板 |
| `miniprogram/pages/publish/publish.wxss` | 发布页样式 |
| `miniprogram/pages/chat-list/chat-list.wxml` | 消息列表模板 |
| `miniprogram/pages/chat-list/chat-list.wxss` | 消息列表样式 |
| `miniprogram/pages/profile/profile.wxml` | 个人中心模板 |
| `miniprogram/pages/profile/profile.wxss` | 个人中心样式 |
| `miniprogram/pages/transactions/transactions.wxss` | 交易记录样式（价格色更新） |

---

### Task 1: 全局样式系统 (app.wxss)

**Files:**
- Modify: `miniprogram/app.wxss`

- [ ] **Step 1: 添加设计系统注释和全局基础样式**

替换 `app.wxss` 内容：

```css
/* ===== 设计系统 ===== */
/* 配色: 主色 #07C160, 价格 #FF6B35, 警告 #FF4444 */
/* 圆角: 卡片 16rpx, 按钮 40rpx, 输入框 12rpx, 胶囊 32rpx */
/* 阴影: 卡片 0 2rpx 12rpx rgba(0,0,0,0.06) */
/* 间距: 页面边距 24rpx, 卡片间距 16rpx */

page {
  background-color: #f5f5f5;
  font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica,
    'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 28rpx;
  color: #333333;
  box-sizing: border-box;
}

.container {
  padding: 20rpx;
}
```

- [ ] **Step 2: 提交**

```bash
git add miniprogram/app.wxss
git commit -m "style: add design system reference to global stylesheet"
```

---

### Task 2: 商品卡片组件改为瀑布流

**Files:**
- Modify: `miniprogram/components/product-card/product-card.wxml`
- Modify: `miniprogram/components/product-card/product-card.wxss`

- [ ] **Step 1: 重写卡片模板为瀑布流布局（图片在上，信息在下）**

替换 `product-card.wxml`：

```xml
<view class="product-card" bindtap="onTap">
  <image class="product-image" src="{{item.images[0]}}" mode="aspectFill" />
  <view class="product-info">
    <text class="product-title">{{item.title}}</text>
    <view class="product-meta">
      <text class="product-price">¥{{item.price}}</text>
      <text class="product-campus">{{item.campus}}</text>
    </view>
    <text class="product-time">{{timeAgo}}</text>
  </view>
</view>
```

- [ ] **Step 2: 重写卡片样式为瀑布流卡片**

替换 `product-card.wxss`：

```css
.product-card {
  background: #ffffff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.product-image {
  width: 100%;
  height: 320rpx;
}

.product-info {
  padding: 16rpx;
}

.product-title {
  font-size: 26rpx;
  font-weight: 500;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

.product-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 12rpx;
}

.product-price {
  font-size: 34rpx;
  font-weight: bold;
  color: #ff6b35;
}

.product-campus {
  font-size: 20rpx;
  color: #999;
  background: #f5f5f5;
  padding: 4rpx 12rpx;
  border-radius: 16rpx;
}

.product-time {
  font-size: 20rpx;
  color: #ccc;
  margin-top: 8rpx;
  display: block;
}
```

- [ ] **Step 3: 提交**

```bash
git add miniprogram/components/product-card/product-card.wxml miniprogram/components/product-card/product-card.wxss
git commit -m "style: redesign product card to waterfall layout with orange pricing"
```

---

### Task 3: 首页双列瀑布流 + 搜索栏 + 分类标签

**Files:**
- Modify: `miniprogram/pages/index/index.wxml`
- Modify: `miniprogram/pages/index/index.wxss`

- [ ] **Step 1: 更新首页模板（商品列表改为双列）**

替换 `index.wxml`：

```xml
<view class="container">
  <view class="search-bar">
    <view class="search-icon"> </view>
    <input class="search-input" placeholder="搜索校园好物" bindinput="onSearchInput" bindconfirm="onSearch" value="{{keyword}}" />
  </view>

  <scroll-view class="category-scroll" scroll-x>
    <view class="category-list">
      <view
        class="category-item {{currentCategory === '' ? 'active' : ''}}"
        bindtap="onCategoryTap"
        data-category=""
      >全部</view>
      <view
        wx:for="{{categories}}"
        wx:key="name"
        class="category-item {{currentCategory === item.name ? 'active' : ''}}"
        bindtap="onCategoryTap"
        data-category="{{item.name}}"
      >{{item.name}}</view>
    </view>
  </scroll-view>

  <view class="product-grid">
    <view class="product-col">
      <view wx:for="{{products}}" wx:key="_id" wx:if="{{index % 2 === 0}}">
        <product-card item="{{item}}" bind:tap="onProductTap" />
      </view>
    </view>
    <view class="product-col">
      <view wx:for="{{products}}" wx:key="_id" wx:if="{{index % 2 === 1}}">
        <product-card item="{{item}}" bind:tap="onProductTap" />
      </view>
    </view>
  </view>

  <view class="empty" wx:if="{{products.length === 0 && !loading && !firstLoad}}">
    <text class="empty-icon"> </text>
    <text class="empty-text">{{keyword ? '没有找到相关商品' : '暂无商品，快去发布吧~'}}</text>
  </view>

  <view class="loading-more" wx:if="{{loading}}">
    <text>加载中...</text>
  </view>

  <view class="loading-more" wx:if="{{!hasMore && products.length > 0 && !loading}}">
    <text>— 没有更多了 —</text>
  </view>

  <view class="publish-btn" bindtap="goPublish">
    <text>+</text>
  </view>
</view>
```

- [ ] **Step 2: 更新首页样式**

替换 `index.wxss`：

```css
.container {
  padding: 0;
}

/* 搜索栏 */
.search-bar {
  padding: 16rpx 24rpx;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 10;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
  display: flex;
  align-items: center;
}

.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
}

.search-input {
  flex: 1;
  background: #f5f5f5;
  border-radius: 32rpx;
  padding: 16rpx 24rpx;
  font-size: 26rpx;
}

/* 分类标签 */
.category-scroll {
  background: #fff;
  white-space: nowrap;
  padding: 16rpx 24rpx;
}

.category-list {
  display: inline-flex;
  gap: 20rpx;
}

.category-item {
  display: inline-block;
  padding: 10rpx 28rpx;
  font-size: 24rpx;
  color: #666;
  border-radius: 32rpx;
  background: #f5f5f5;
  transition: all 0.2s;
}

.category-item.active {
  color: #fff;
  background: #07c160;
  font-weight: 500;
}

/* 双列瀑布流 */
.product-grid {
  display: flex;
  padding: 16rpx 12rpx;
  gap: 16rpx;
}

.product-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

/* 空状态 */
.empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 200rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}

/* 加载更多 */
.loading-more {
  text-align: center;
  padding: 24rpx;
  color: #ccc;
  font-size: 24rpx;
}

/* 发布按钮 */
.publish-btn {
  position: fixed;
  right: 40rpx;
  bottom: 200rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #07c160, #06ad56);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 20rpx rgba(7, 193, 96, 0.4);
  z-index: 100;
}

.publish-btn text {
  color: #fff;
  font-size: 48rpx;
  font-weight: bold;
}
```

- [ ] **Step 3: 提交**

```bash
git add miniprogram/pages/index/index.wxml miniprogram/pages/index/index.wxss
git commit -m "style: dual-column waterfall layout for homepage with improved search bar and categories"
```

---

### Task 4: 商品详情页优化

**Files:**
- Modify: `miniprogram/pages/detail/detail.wxml`
- Modify: `miniprogram/pages/detail/detail.wxss`

- [ ] **Step 1: 更新详情页模板（添加轮播计数器、彩色标签、信用进度条）**

替换 `detail.wxml`：

```xml
<view class="container">
  <view class="swiper-wrap">
    <swiper class="image-swiper" indicator-dots circular>
      <swiper-item wx:for="{{product.images}}" wx:key="*this">
        <image class="swiper-image" src="{{item}}" mode="aspectFill" bindtap="previewImage" data-index="{{index}}" />
      </swiper-item>
    </swiper>
    <view class="swiper-counter" wx:if="{{product.images.length > 1}}">{{product.images.length}} 图</view>
  </view>

  <view class="info-section">
    <view class="price-row">
      <text class="price">¥{{product.price}}</text>
      <text class="original-price" wx:if="{{product.originalPrice}}">原价 ¥{{product.originalPrice}}</text>
    </view>
    <text class="title">{{product.title}}</text>
    <view class="tags">
      <text class="tag tag-condition">{{product.condition}}</text>
      <text class="tag tag-category">{{product.category}}</text>
      <text class="tag tag-campus">{{product.campus}}</text>
    </view>
    <text class="description">{{product.description}}</text>
    <text class="view-count">{{product.viewCount}} 人浏览</text>
  </view>

  <view class="seller-section">
    <view class="seller-avatar-wrap">
      <image class="seller-avatar" src="{{seller.avatarUrl}}" />
    </view>
    <view class="seller-info">
      <text class="seller-name">{{seller.nickName}}</text>
      <text class="seller-campus">{{seller.campus || '未设置校区'}}</text>
    </view>
    <view class="credit-wrap">
      <text class="seller-credit">{{seller.credit}}分</text>
      <view class="credit-bar">
        <view class="credit-bar-fill" style="width: {{seller.credit}}%"></view>
      </view>
    </view>
  </view>

  <view class="action-bar">
    <view class="action-icon" bindtap="onFavorite" wx:if="{{!isOwner}}">
      <text>{{favored ? '★' : '☆'}}</text>
    </view>
    <view class="action-icon" bindtap="onShare">
      <text>↗</text>
    </view>
    <view class="action-btn primary" bindtap="onWant" wx:if="{{!isOwner && product.status === 'on_sale'}}">
      <text>我想要</text>
    </view>
    <view class="action-btn sold" bindtap="onMarkSold" wx:if="{{isOwner && product.status === 'on_sale'}}">
      <text>标记已售出</text>
    </view>
    <view class="action-btn delete" bindtap="onDelete" wx:if="{{isOwner}}">
      <text>删除</text>
    </view>
  </view>
</view>
```

- [ ] **Step 2: 更新详情页样式**

替换 `detail.wxss`：

```css
.container {
  padding-bottom: 140rpx;
}

/* 轮播图 */
.swiper-wrap {
  position: relative;
}

.image-swiper {
  width: 100%;
  height: 750rpx;
}

.swiper-image {
  width: 100%;
  height: 100%;
}

.swiper-counter {
  position: absolute;
  right: 24rpx;
  bottom: 24rpx;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 20rpx;
}

/* 信息区 */
.info-section {
  background: #fff;
  padding: 24rpx;
  margin-top: 16rpx;
}

.price-row {
  display: flex;
  align-items: baseline;
}

.price {
  font-size: 52rpx;
  font-weight: bold;
  color: #ff6b35;
}

.original-price {
  font-size: 24rpx;
  color: #999;
  text-decoration: line-through;
  margin-left: 16rpx;
}

.title {
  display: block;
  font-size: 32rpx;
  font-weight: 500;
  color: #333;
  margin-top: 16rpx;
  line-height: 1.5;
}

.tags {
  display: flex;
  gap: 12rpx;
  margin-top: 16rpx;
}

.tag {
  font-size: 22rpx;
  padding: 6rpx 16rpx;
  border-radius: 16rpx;
}

.tag-condition {
  color: #07c160;
  background: #e8f8ee;
}

.tag-category {
  color: #1e80ff;
  background: #e8f0ff;
}

.tag-campus {
  color: #999;
  background: #f5f5f5;
}

.description {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-top: 20rpx;
  line-height: 1.8;
}

.view-count {
  display: block;
  font-size: 22rpx;
  color: #ccc;
  margin-top: 16rpx;
}

/* 卖家信息 */
.seller-section {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 24rpx;
  margin-top: 16rpx;
}

.seller-avatar-wrap {
  margin-right: 16rpx;
}

.seller-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.seller-info {
  flex: 1;
}

.seller-name {
  display: block;
  font-size: 28rpx;
  font-weight: 500;
}

.seller-campus {
  display: block;
  font-size: 22rpx;
  color: #999;
  margin-top: 4rpx;
}

.credit-wrap {
  text-align: right;
}

.seller-credit {
  display: block;
  font-size: 22rpx;
  color: #07c160;
  font-weight: 500;
}

.credit-bar {
  width: 100rpx;
  height: 6rpx;
  background: #e8f8ee;
  border-radius: 3rpx;
  margin-top: 6rpx;
  overflow: hidden;
}

.credit-bar-fill {
  height: 100%;
  background: #07c160;
  border-radius: 3rpx;
}

/* 底部操作栏 */
.action-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  background: #fff;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.action-icon {
  width: 80rpx;
  text-align: center;
  font-size: 40rpx;
  color: #666;
}

.action-btn {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  border-radius: 44rpx;
  margin-left: 16rpx;
  height: 80rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-btn text {
  color: #fff;
  font-size: 30rpx;
  font-weight: 500;
}

.action-btn.primary {
  background: linear-gradient(135deg, #07c160, #06ad56);
}

.action-btn.sold {
  background: #ff9500;
}

.action-btn.delete {
  background: #f5f5f5;
}

.action-btn.delete text {
  color: #999;
}
```

- [ ] **Step 3: 提交**

```bash
git add miniprogram/pages/detail/detail.wxml miniprogram/pages/detail/detail.wxss
git commit -m "style: enhance detail page with swiper counter, colored tags, credit bar"
```

---

### Task 5: 发布页优化

**Files:**
- Modify: `miniprogram/pages/publish/publish.wxml`
- Modify: `miniprogram/pages/publish/publish.wxss`

- [ ] **Step 1: 更新发布页模板（增加图片上传提示文案）**

替换 `publish.wxml`：

```xml
<view class="container">
  <view class="section">
    <text class="section-title">商品图片（最多9张）</text>
    <view class="image-list">
      <view class="image-item" wx:for="{{images}}" wx:key="*this">
        <image class="preview-img" src="{{item}}" mode="aspectFill" />
        <view class="delete-btn" catchtap="deleteImage" data-index="{{index}}">×</view>
      </view>
      <view class="add-image" wx:if="{{images.length < 9}}" bindtap="chooseImage">
        <text class="add-icon">+</text>
        <text class="add-hint">添加图片</text>
      </view>
    </view>
  </view>

  <view class="section">
    <view class="form-item">
      <text class="label">标题</text>
      <input class="input" placeholder="请输入商品标题" value="{{title}}" bindinput="onInput" data-field="title" maxlength="30" />
    </view>
    <view class="form-item">
      <text class="label">描述</text>
      <textarea class="textarea" placeholder="详细描述商品状况" value="{{description}}" bindinput="onInput" data-field="description" maxlength="500" />
    </view>
    <view class="form-item">
      <text class="label">价格</text>
      <input class="input" type="digit" placeholder="¥0.00" value="{{price}}" bindinput="onInput" data-field="price" />
    </view>
    <view class="form-item">
      <text class="label">原价（选填）</text>
      <input class="input" type="digit" placeholder="¥0.00" value="{{originalPrice}}" bindinput="onInput" data-field="originalPrice" />
    </view>
  </view>

  <view class="section">
    <view class="form-item">
      <text class="label">分类</text>
      <picker mode="selector" range="{{categoryNames}}" bindchange="onCategoryChange">
        <view class="picker-value">{{category || '请选择分类'}}</view>
      </picker>
    </view>
    <view class="form-item">
      <text class="label">新旧程度</text>
      <picker mode="selector" range="{{conditions}}" bindchange="onConditionChange">
        <view class="picker-value">{{condition || '请选择'}}</view>
      </picker>
    </view>
    <view class="form-item">
      <text class="label">交易校区</text>
      <picker mode="selector" range="{{campuses}}" bindchange="onCampusChange">
        <view class="picker-value">{{campus || '请选择校区'}}</view>
      </picker>
    </view>
  </view>

  <view class="publish-action">
    <button class="publish-btn" bindtap="onPublish" disabled="{{publishing}}">
      {{publishing ? '发布中...' : '发布'}}
    </button>
  </view>
</view>
```

- [ ] **Step 2: 更新发布页样式**

替换 `publish.wxss`：

```css
.container {
  padding: 24rpx;
}

.section {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.section-title {
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
  margin-bottom: 16rpx;
  display: block;
}

.image-list {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.image-item {
  position: relative;
  width: 160rpx;
  height: 160rpx;
}

.preview-img {
  width: 100%;
  height: 100%;
  border-radius: 12rpx;
}

.delete-btn {
  position: absolute;
  top: -12rpx;
  right: -12rpx;
  width: 36rpx;
  height: 36rpx;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
}

.add-image {
  width: 160rpx;
  height: 160rpx;
  background: #fafafa;
  border-radius: 12rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2rpx dashed #e0e0e0;
}

.add-icon {
  font-size: 64rpx;
  color: #ccc;
  line-height: 1;
}

.add-hint {
  font-size: 20rpx;
  color: #ccc;
  margin-top: 4rpx;
}

.form-item {
  display: flex;
  align-items: flex-start;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.form-item:last-child {
  border-bottom: none;
}

.label {
  width: 140rpx;
  font-size: 28rpx;
  color: #333;
  flex-shrink: 0;
  text-align: right;
  padding-right: 16rpx;
}

.input,
.textarea,
.picker-value {
  flex: 1;
  font-size: 28rpx;
}

.textarea {
  height: 160rpx;
  width: 100%;
}

.picker-value {
  color: #333;
}

.publish-action {
  padding: 24rpx 0 40rpx;
}

.publish-btn {
  background: linear-gradient(135deg, #07c160, #06ad56);
  color: #fff;
  border-radius: 40rpx;
  font-size: 34rpx;
  font-weight: 500;
  height: 88rpx;
  line-height: 88rpx;
  box-shadow: 0 4rpx 16rpx rgba(7, 193, 96, 0.3);
}
```

- [ ] **Step 3: 提交**

```bash
git add miniprogram/pages/publish/publish.wxml miniprogram/pages/publish/publish.wxss
git commit -m "style: polish publish page with card sections, gradient button, improved upload area"
```

---

### Task 6: 消息列表页优化

**Files:**
- Modify: `miniprogram/pages/chat-list/chat-list.wxml`
- Modify: `miniprogram/pages/chat-list/chat-list.wxss`

- [ ] **Step 1: 更新消息列表模板（增加空状态图标）**

替换 `chat-list.wxml`：

```xml
<view class="container">
  <view
    class="chat-item"
    wx:for="{{conversations}}"
    wx:key="conversationId"
    bindtap="openChat"
    data-user-id="{{item.otherUser.openid}}"
  >
    <view class="avatar-wrap">
      <image class="avatar" src="{{item.otherUser.avatarUrl || '/images/default-avatar.png'}}" />
      <view class="unread-badge" wx:if="{{item.unreadCount > 0}}">{{item.unreadCount > 99 ? '99+' : item.unreadCount}}</view>
    </view>
    <view class="chat-info">
      <view class="chat-header">
        <text class="chat-name">{{item.otherUser.nickName}}</text>
        <text class="chat-time">{{item.lastTimeStr}}</text>
      </view>
      <text class="chat-last">{{item.lastMessage}}</text>
    </view>
  </view>

  <view class="empty" wx:if="{{conversations.length === 0 && !loading}}">
    <text class="empty-icon"> </text>
    <text class="empty-text">暂无消息</text>
  </view>
</view>
```

- [ ] **Step 2: 更新消息列表样式**

替换 `chat-list.wxss`：

```css
.chat-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
}

.chat-item:active {
  background: #f8f8f8;
}

.avatar-wrap {
  position: relative;
  margin-right: 20rpx;
}

.avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);
}

.unread-badge {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  min-width: 36rpx;
  height: 36rpx;
  background: #ff4444;
  color: #fff;
  font-size: 20rpx;
  border-radius: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.chat-info {
  flex: 1;
  overflow: hidden;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-name {
  font-size: 30rpx;
  font-weight: 500;
  color: #333;
}

.chat-time {
  font-size: 22rpx;
  color: #ccc;
}

.chat-last {
  display: block;
  font-size: 26rpx;
  color: #999;
  margin-top: 8rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.empty {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 200rpx 0;
}

.empty-icon {
  font-size: 80rpx;
  margin-bottom: 16rpx;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}
```

- [ ] **Step 3: 提交**

```bash
git add miniprogram/pages/chat-list/chat-list.wxml miniprogram/pages/chat-list/chat-list.wxss
git commit -m "style: enhance chat list with avatar shadow, active state, improved empty state"
```

---

### Task 7: 个人中心页优化

**Files:**
- Modify: `miniprogram/pages/profile/profile.wxml`
- Modify: `miniprogram/pages/profile/profile.wxss`

- [ ] **Step 1: 更新个人中心模板（emoji 替换为文字色块图标）**

替换 `profile.wxml`：

```xml
<view class="container">
  <view class="user-card">
    <image class="avatar" src="{{user.avatarUrl || '/images/default-avatar.png'}}" />
    <view class="user-info">
      <text class="nick-name">{{user.nickName || '深大用户'}}</text>
      <text class="campus">{{user.campus || '未设置校区'}}</text>
    </view>
    <view class="credit-badge">
      <text class="credit-num">{{user.credit}}</text>
      <text class="credit-label">信用分</text>
    </view>
  </view>

  <view class="menu-section">
    <view class="menu-item" bindtap="goMyListings">
      <view class="menu-icon icon-green"><text>发</text></view>
      <text class="menu-text">我的发布</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item" bindtap="goTransactions">
      <view class="menu-icon icon-blue"><text>记</text></view>
      <text class="menu-text">交易记录</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item" bindtap="goFavorites">
      <view class="menu-icon icon-orange"><text>收</text></view>
      <text class="menu-text">我的收藏</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>

  <view class="menu-section">
    <view class="menu-item" bindtap="editProfile">
      <view class="menu-icon icon-gray"><text>编</text></view>
      <text class="menu-text">编辑资料</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>

  <view class="menu-section">
    <view class="menu-item" bindtap="goPrivacy">
      <view class="menu-icon icon-gray"><text>隐</text></view>
      <text class="menu-text">隐私保护指引</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item" bindtap="goAgreement">
      <view class="menu-icon icon-gray"><text>协</text></view>
      <text class="menu-text">用户协议</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>

  <text class="footer-text">深大二手交易平台 v1.0.0</text>
</view>

<view class="modal-mask" wx:if="{{showEdit}}" bindtap="closeEdit">
  <view class="modal-content" catchtap="noop">
    <text class="modal-title">编辑资料</text>
    <view class="edit-item">
      <text class="edit-label">昵称</text>
      <input class="edit-input" value="{{editForm.nickName}}" bindinput="onEditInput" data-field="nickName" />
    </view>
    <view class="edit-item">
      <text class="edit-label">校区</text>
      <picker mode="selector" range="{{campuses}}" bindchange="onCampusPick">
        <view class="edit-picker">{{editForm.campus || '请选择校区'}}</view>
      </picker>
    </view>
    <view class="edit-item">
      <text class="edit-label">联系方式</text>
      <input class="edit-input" value="{{editForm.contact}}" bindinput="onEditInput" data-field="contact" placeholder="微信号/QQ/手机号" />
    </view>
    <button class="save-btn" bindtap="saveProfile">保存</button>
  </view>
</view>
```

- [ ] **Step 2: 更新个人中心样式（文字色块图标 + 整体优化）**

替换 `profile.wxss`：

```css
.user-card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #07c160, #06ad56);
  padding: 40rpx 32rpx;
  margin: 24rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(7, 193, 96, 0.3);
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.6);
}

.user-info {
  flex: 1;
  margin-left: 24rpx;
}

.nick-name {
  display: block;
  font-size: 34rpx;
  font-weight: bold;
  color: #fff;
}

.campus {
  display: block;
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-top: 8rpx;
}

.credit-badge {
  text-align: center;
}

.credit-num {
  display: block;
  font-size: 40rpx;
  font-weight: bold;
  color: #fff;
}

.credit-label {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.8);
}

.menu-section {
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 28rpx 24rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background: #f8f8f8;
}

.menu-icon {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.menu-icon text {
  color: #fff;
  font-size: 26rpx;
  font-weight: 500;
}

.icon-green {
  background: #07c160;
}

.icon-blue {
  background: #1e80ff;
}

.icon-orange {
  background: #ff6b35;
}

.icon-gray {
  background: #999;
}

.menu-text {
  flex: 1;
  font-size: 30rpx;
  color: #333;
}

.menu-arrow {
  font-size: 36rpx;
  color: #ccc;
}

.modal-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  width: 600rpx;
  background: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
}

.modal-title {
  font-size: 32rpx;
  font-weight: bold;
  display: block;
  margin-bottom: 32rpx;
}

.edit-item {
  display: flex;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.edit-label {
  width: 120rpx;
  font-size: 28rpx;
  color: #666;
}

.edit-input,
.edit-picker {
  flex: 1;
  font-size: 28rpx;
}

.save-btn {
  margin-top: 32rpx;
  background: linear-gradient(135deg, #07c160, #06ad56);
  color: #fff;
  border-radius: 40rpx;
  font-size: 30rpx;
  height: 88rpx;
  line-height: 88rpx;
}

.footer-text {
  display: block;
  text-align: center;
  font-size: 22rpx;
  color: #ccc;
  padding: 40rpx 0;
}
```

- [ ] **Step 3: 提交**

```bash
git add miniprogram/pages/profile/profile.wxml miniprogram/pages/profile/profile.wxss
git commit -m "style: replace emoji icons with colored text-block icons in profile page"
```

---

### Task 8: 交易记录价格色更新

**Files:**
- Modify: `miniprogram/pages/transactions/transactions.wxss`

- [ ] **Step 1: 更新交易记录价格颜色为暖橙色**

编辑 `transactions.wxss` 中 `.txn-price` 样式：

将：
```css
.txn-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #ff4444;
  margin-top: 8rpx;
}
```

改为：
```css
.txn-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #ff6b35;
  margin-top: 8rpx;
}
```

同时给 `.txn-card` 增加阴影：
```css
.txn-card {
  display: flex;
  background: #fff;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.06);
}
```

- [ ] **Step 2: 提交**

```bash
git add miniprogram/pages/transactions/transactions.wxss
git commit -m "style: update transaction price color to warm orange with card shadow"
```

---

### Task 9: 最终验收与整体提交检查

- [ ] **Step 1: 在微信开发者工具中逐页检查渲染**

依次打开以下页面，确认无渲染错误、无样式溢出：
- 首页（双列布局、搜索栏、分类标签）
- 商品详情页（轮播计数器、彩色标签、信用条）
- 发布页（卡片布局、渐变按钮、上传区域）
- 消息列表（头像阴影、badge、空状态）
- 个人中心（色块图标、菜单卡片阴影）
- 交易记录（价格色、卡片阴影）

- [ ] **Step 2: 检查 git 状态确认所有改动已提交**

```bash
git status
git log --oneline -10
```

预期：工作区干净，最近 8 个 commit 均为 UI 优化相关。

- [ ] **Step 3: 完成**

```bash
git add -A
git commit -m "style: complete UI optimization across all pages"
# 仅在有遗漏文件时执行
```
