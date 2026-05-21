# 深大校园二手交易平台 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a campus second-hand trading mini program for Shenzhen University with product listing, chat, transaction tracking, and user profile features.

**Architecture:** WeChat Mini Program frontend with WeChat Cloud Development backend (cloud functions + cloud database + cloud storage). No payment service — all transactions are offline between users.

**Tech Stack:** WeChat Mini Program (WXML/WXSS/JS), WeChat Cloud Development (Cloud Functions, Cloud Database, Cloud Storage)

---

## File Structure

```
ershoupingtai/
├── miniprogram/
│   ├── app.js
│   ├── app.json
│   ├── app.wxss
│   ├── pages/
│   │   ├── index/
│   │   │   ├── index.js
│   │   │   ├── index.json
│   │   │   ├── index.wxml
│   │   │   └── index.wxss
│   │   ├── detail/
│   │   │   ├── detail.js
│   │   │   ├── detail.json
│   │   │   ├── detail.wxml
│   │   │   └── detail.wxss
│   │   ├── publish/
│   │   │   ├── publish.js
│   │   │   ├── publish.json
│   │   │   ├── publish.wxml
│   │   │   └── publish.wxss
│   │   ├── chat-list/
│   │   │   ├── chat-list.js
│   │   │   ├── chat-list.json
│   │   │   ├── chat-list.wxml
│   │   │   └── chat-list.wxss
│   │   ├── chat/
│   │   │   ├── chat.js
│   │   │   ├── chat.json
│   │   │   ├── chat.wxml
│   │   │   └── chat.wxss
│   │   ├── transactions/
│   │   │   ├── transactions.js
│   │   │   ├── transactions.json
│   │   │   ├── transactions.wxml
│   │   │   └── transactions.wxss
│   │   └── profile/
│   │       ├── profile.js
│   │       ├── profile.json
│   │       ├── profile.wxml
│   │       └── profile.wxss
│   ├── components/
│   │   ├── product-card/
│   │   │   ├── product-card.js
│   │   │   ├── product-card.json
│   │   │   ├── product-card.wxml
│   │   │   └── product-card.wxss
│   │   └── message-bubble/
│   │       ├── message-bubble.js
│   │       ├── message-bubble.json
│   │       ├── message-bubble.wxml
│   │       └── message-bubble.wxss
│   └── utils/
│       ├── cloud.js
│       └── util.js
├── cloudfunctions/
│   ├── login/
│   │   ├── index.js
│   │   └── package.json
│   ├── product/
│   │   ├── index.js
│   │   └── package.json
│   ├── chat/
│   │   ├── index.js
│   │   └── package.json
│   └── transaction/
│       ├── index.js
│       └── package.json
├── project.config.json
└── cloudbaserc.json
```

---

## Task 1: Project Initialization

**Files:**
- Create: `project.config.json`
- Create: `cloudbaserc.json`
- Create: `miniprogram/app.js`
- Create: `miniprogram/app.json`
- Create: `miniprogram/app.wxss`

- [ ] **Step 1: Create project.config.json**

```json
{
  "miniprogramRoot": "miniprogram/",
  "cloudfunctionRoot": "cloudfunctions/",
  "setting": {
    "urlCheck": false,
    "es6": true,
    "enhance": true,
    "postcss": true,
    "preloadBackgroundData": false,
    "minified": true,
    "newFeature": true,
    "autoAudits": false,
    "checkSiteMap": true,
    "babelSetting": {
      "ignore": [],
      "disablePlugins": [],
      "outputPath": ""
    }
  },
  "appid": "YOUR_APPID_HERE",
  "projectname": "ershoupingtai",
  "libVersion": "3.3.4",
  "cloudfunctionTemplateRoot": "cloudfunctionTemplate/",
  "condition": {}
}
```

- [ ] **Step 2: Create cloudbaserc.json**

```json
{
  "envId": "YOUR_CLOUD_ENV_ID",
  "functionRoot": "cloudfunctions",
  "functionIgnoreRule": []
}
```

- [ ] **Step 3: Create miniprogram/app.js**

```js
App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
      return;
    }
    wx.cloud.init({
      traceUser: true,
    });
  },
  globalData: {
    userInfo: null,
  },
});
```

- [ ] **Step 4: Create miniprogram/app.json**

```json
{
  "pages": [
    "pages/index/index",
    "pages/detail/detail",
    "pages/publish/publish",
    "pages/chat-list/chat-list",
    "pages/chat/chat",
    "pages/transactions/transactions",
    "pages/profile/profile"
  ],
  "window": {
    "navigationBarBackgroundColor": "#ffffff",
    "navigationBarTitleText": "深大二手",
    "navigationBarTextStyle": "black",
    "backgroundColor": "#f5f5f5"
  },
  "tabBar": {
    "color": "#999999",
    "selectedColor": "#07c160",
    "backgroundColor": "#ffffff",
    "list": [
      {
        "pagePath": "pages/index/index",
        "text": "首页",
        "iconPath": "images/home.png",
        "selectedIconPath": "images/home-active.png"
      },
      {
        "pagePath": "pages/chat-list/chat-list",
        "text": "消息",
        "iconPath": "images/message.png",
        "selectedIconPath": "images/message-active.png"
      },
      {
        "pagePath": "pages/profile/profile",
        "text": "我的",
        "iconPath": "images/profile.png",
        "selectedIconPath": "images/profile-active.png"
      }
    ]
  },
  "sitemapLocation": "sitemap.json"
}
```

- [ ] **Step 5: Create miniprogram/app.wxss**

```css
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

- [ ] **Step 6: Initialize git and create placeholder tabBar images**

```bash
cd d:/my_project/ershoupingtai
git init
mkdir -p miniprogram/images
# Create placeholder icon files (1KB white PNGs for tabBar icons)
# In real deployment, replace with proper icons
```

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "feat: initialize project structure"
```

---

## Task 2: Cloud Infrastructure — Database Collections & Utility Modules

**Files:**
- Create: `miniprogram/utils/cloud.js`
- Create: `miniprogram/utils/util.js`

- [ ] **Step 1: Create miniprogram/utils/cloud.js**

```js
const db = wx.cloud.database();
const _ = db.command;

// 获取当前用户 openid
function getOpenId() {
  return wx.cloud.callFunction({
    name: 'login',
    data: { action: 'getOpenId' },
  });
}

// 通用云函数调用封装
function callFunction(name, data = {}) {
  return wx.cloud.callFunction({ name, data });
}

// 分页查询封装
function paginate(collection, query = {}, page = 1, pageSize = 20, orderBy = 'createdAt', order = 'desc') {
  return db.collection(collection)
    .where(query)
    .orderBy(orderBy, order)
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .get();
}

module.exports = {
  db,
  _,
  getOpenId,
  callFunction,
  paginate,
};
```

- [ ] **Step 2: Create miniprogram/utils/util.js**

```js
// 格式化时间
function formatTime(date) {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hour = String(d.getHours()).padStart(2, '0');
  const minute = String(d.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day} ${hour}:${minute}`;
}

// 相对时间（刚刚 / x分钟前 / x小时前 / x天前）
function timeAgo(date) {
  const now = Date.now();
  const diff = now - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return '刚刚';
  if (minutes < 60) return `${minutes}分钟前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}小时前`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}天前`;
  return formatTime(date);
}

module.exports = { formatTime, timeAgo };
```

- [ ] **Step 3: Commit**

```bash
git add miniprogram/utils/
git commit -m "feat: add cloud and utility helper modules"
```

---

## Task 3: Login Cloud Function & User System

**Files:**
- Create: `cloudfunctions/login/index.js`
- Create: `cloudfunctions/login/package.json`
- Create: `cloudfunctions/login/config.json`

- [ ] **Step 1: Create cloudfunctions/login/package.json**

```json
{
  "name": "login",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "wx-server-sdk": "~2.6.3"
  }
}
```

- [ ] **Step 2: Create cloudfunctions/login/index.js**

```js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action, userInfo } = event;

  if (action === 'getOpenId') {
    return { openid: OPENID };
  }

  if (action === 'login') {
    // 查询用户是否已存在
    const { data } = await db.collection('users').where({ openid: OPENID }).get();

    if (data.length === 0) {
      // 首次登录，创建用户记录
      const newUser = {
        openid: OPENID,
        nickName: userInfo.nickName || '深大用户',
        avatarUrl: userInfo.avatarUrl || '',
        campus: '',
        contact: '',
        credit: 100,
        createdAt: db.serverDate(),
      };
      await db.collection('users').add({ data: newUser });
      return { user: newUser, isNew: true };
    }

    return { user: data[0], isNew: false };
  }

  if (action === 'updateProfile') {
    const { nickName, avatarUrl, campus, contact } = event;
    await db.collection('users').where({ openid: OPENID }).update({
      data: {
        nickName,
        avatarUrl,
        campus,
        contact,
      },
    });
    return { success: true };
  }

  return { error: 'unknown action' };
};
```

- [ ] **Step 3: Commit**

```bash
git add cloudfunctions/login/
git commit -m "feat: add login cloud function with user registration"
```

---

## Task 4: Product Cloud Function

**Files:**
- Create: `cloudfunctions/product/index.js`
- Create: `cloudfunctions/product/package.json`

- [ ] **Step 1: Create cloudfunctions/product/package.json**

```json
{
  "name": "product",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "wx-server-sdk": "~2.6.3"
  }
}
```

- [ ] **Step 2: Create cloudfunctions/product/index.js**

```js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action } = event;

  if (action === 'list') {
    const { page = 1, pageSize = 20, category = '', keyword = '' } = event;
    let query = { status: 'on_sale' };

    if (category) {
      query.category = category;
    }

    if (keyword) {
      query.title = db.RegExp({
        regexp: keyword,
        options: 'i',
      });
    }

    const { data } = await db.collection('products')
      .where(query)
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    const { total } = await db.collection('products').where(query).count();

    return { list: data, total, page, pageSize };
  }

  if (action === 'detail') {
    const { productId } = event;

    // 自增浏览量
    await db.collection('products').doc(productId).update({
      data: { viewCount: _.inc(1) },
    });

    const { data } = await db.collection('products').doc(productId).get();

    // 获取卖家信息
    const sellerRes = await db.collection('users')
      .where({ openid: data.sellerId })
      .get();

    return {
      product: data,
      seller: sellerRes.data[0] || {},
    };
  }

  if (action === 'create') {
    const { title, description, price, originalPrice, category, images, condition, campus } = event;

    if (!OPENID) {
      return { error: '未登录' };
    }

    const product = {
      title,
      description,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : 0,
      category,
      images,
      sellerId: OPENID,
      status: 'on_sale',
      condition,
      campus,
      viewCount: 0,
      createdAt: db.serverDate(),
    };

    const res = await db.collection('products').add({ data: product });
    return { id: res._id, success: true };
  }

  if (action === 'update') {
    const { productId, ...updateData } = event;

    // 校验是否为卖家
    const { data } = await db.collection('products').doc(productId).get();
    if (data.sellerId !== OPENID) {
      return { error: '无权修改' };
    }

    await db.collection('products').doc(productId).update({
      data: updateData,
    });
    return { success: true };
  }

  if (action === 'sold') {
    const { productId } = event;

    const { data } = await db.collection('products').doc(productId).get();
    if (data.sellerId !== OPENID) {
      return { error: '无权操作' };
    }

    await db.collection('products').doc(productId).update({
      data: { status: 'sold' },
    });
    return { success: true };
  }

  if (action === 'favorite') {
    const { productId } = event;

    // 查询是否已收藏
    const { data } = await db.collection('favorites')
      .where({ userId: OPENID, productId })
      .get();

    if (data.length > 0) {
      // 取消收藏
      await db.collection('favorites').where({ userId: OPENID, productId }).remove();
      return { favorited: false };
    } else {
      // 添加收藏
      await db.collection('favorites').add({
        data: { userId: OPENID, productId, createdAt: db.serverDate() },
      });
      return { favorited: true };
    }
  }

  if (action === 'myListings') {
    const { page = 1, pageSize = 20 } = event;

    const { data } = await db.collection('products')
      .where({ sellerId: OPENID })
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    return { list: data };
  }

  return { error: 'unknown action' };
};
```

- [ ] **Step 3: Commit**

```bash
git add cloudfunctions/product/
git commit -m "feat: add product cloud function with CRUD, search, favorites"
```

---

## Task 5: Chat Cloud Function

**Files:**
- Create: `cloudfunctions/chat/index.js`
- Create: `cloudfunctions/chat/package.json`

- [ ] **Step 1: Create cloudfunctions/chat/package.json**

```json
{
  "name": "chat",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "wx-server-sdk": "~2.6.3"
  }
}
```

- [ ] **Step 2: Create cloudfunctions/chat/index.js**

```js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action } = event;

  if (action === 'send') {
    const { toUserId, content, type = 'text', productId = '' } = event;
    const ids = [OPENID, toUserId].sort();
    const conversationId = ids.join('_');

    const message = {
      conversationId,
      senderId: OPENID,
      content,
      type,
      productId,
      read: false,
      createdAt: db.serverDate(),
    };

    await db.collection('messages').add({ data: message });
    return { success: true };
  }

  if (action === 'list') {
    // 获取我的所有会话列表
    const { data: messages } = await db.collection('messages')
      .where(
        _.or([
          { senderId: OPENID },
          { receiverId: OPENID },
        ])
      )
      .orderBy('createdAt', 'desc')
      .limit(500)
      .get();

    // 按 conversationId 分组，取最新一条
    const convMap = {};
    for (const msg of messages) {
      if (!convMap[msg.conversationId]) {
        convMap[msg.conversationId] = {
          conversationId: msg.conversationId,
          lastMessage: msg.content,
          lastTime: msg.createdAt,
          unreadCount: 0,
        };
      }
      if (!msg.read && msg.senderId !== OPENID) {
        convMap[msg.conversationId].unreadCount++;
      }
    }

    const conversations = Object.values(convMap);

    // 获取对方用户信息
    for (const conv of conversations) {
      const otherId = conv.conversationId
        .split('_')
        .find(id => id !== OPENID);
      const { data: users } = await db.collection('users')
        .where({ openid: otherId })
        .get();
      conv.otherUser = users[0] || { nickName: '未知用户', avatarUrl: '' };
    }

    return { conversations };
  }

  if (action === 'history') {
    const { conversationId, page = 1, pageSize = 50 } = event;

    const { data } = await db.collection('messages')
      .where({ conversationId })
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    return { messages: data.reverse() };
  }

  if (action === 'read') {
    const { conversationId } = event;

    await db.collection('messages').where({
      conversationId,
      senderId: _.neq(OPENID),
      read: false,
    }).update({
      data: { read: true },
    });

    return { success: true };
  }

  return { error: 'unknown action' };
};
```

- [ ] **Step 3: Commit**

```bash
git add cloudfunctions/chat/
git commit -m "feat: add chat cloud function with messaging and conversation list"
```

---

## Task 6: Transaction Cloud Function

**Files:**
- Create: `cloudfunctions/transaction/index.js`
- Create: `cloudfunctions/transaction/package.json`

- [ ] **Step 1: Create cloudfunctions/transaction/package.json**

```json
{
  "name": "transaction",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "wx-server-sdk": "~2.6.3"
  }
}
```

- [ ] **Step 2: Create cloudfunctions/transaction/index.js**

```js
const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action } = event;

  if (action === 'create') {
    const { productId, meetingNote = '' } = event;

    // 获取商品信息
    const { data: product } = await db.collection('products').doc(productId).get();

    if (product.status !== 'on_sale') {
      return { error: '商品已售出或已下架' };
    }

    if (product.sellerId === OPENID) {
      return { error: '不能购买自己的商品' };
    }

    const transaction = {
      productId,
      buyerId: OPENID,
      sellerId: product.sellerId,
      price: product.price,
      status: 'dealing',
      meetingNote,
      buyerConfirmed: false,
      sellerConfirmed: false,
      createdAt: db.serverDate(),
    };

    const res = await db.collection('transactions').add({ data: transaction });
    return { id: res._id, success: true };
  }

  if (action === 'confirm') {
    const { transactionId } = event;

    const { data: txn } = await db.collection('transactions').doc(transactionId).get();

    if (txn.status !== 'dealing') {
      return { error: '交易状态异常' };
    }

    let updateData = {};

    if (txn.buyerId === OPENID) {
      updateData.buyerConfirmed = true;
    } else if (txn.sellerId === OPENID) {
      updateData.sellerConfirmed = true;
    } else {
      return { error: '无权操作' };
    }

    await db.collection('transactions').doc(transactionId).update({
      data: updateData,
    });

    // 检查双方是否都确认
    const { data: updated } = await db.collection('transactions').doc(transactionId).get();
    if (updated.buyerConfirmed && updated.sellerConfirmed) {
      await db.collection('transactions').doc(transactionId).update({
        data: { status: 'completed' },
      });
      // 商品标记为已售出
      await db.collection('products').doc(txn.productId).update({
        data: { status: 'sold' },
      });
      return { success: true, completed: true };
    }

    return { success: true, completed: false };
  }

  if (action === 'cancel') {
    const { transactionId } = event;

    const { data: txn } = await db.collection('transactions').doc(transactionId).get();

    if (txn.buyerId !== OPENID && txn.sellerId !== OPENID) {
      return { error: '无权操作' };
    }

    await db.collection('transactions').doc(transactionId).update({
      data: { status: 'cancelled' },
    });
    return { success: true };
  }

  if (action === 'list') {
    const { page = 1, pageSize = 20, status = '' } = event;

    let query = _.or([
      { buyerId: OPENID },
      { sellerId: OPENID },
    ]);

    if (status) {
      query = _.and([query, { status }]);
    }

    const { data } = await db.collection('transactions')
      .where(query)
      .orderBy('createdAt', 'desc')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .get();

    // 关联商品和对方用户信息
    for (const txn of data) {
      const { data: products } = await db.collection('products')
        .doc(txn.productId).get();
      txn.product = products;

      const otherId = txn.buyerId === OPENID ? txn.sellerId : txn.buyerId;
      const { data: users } = await db.collection('users')
        .where({ openid: otherId }).get();
      txn.otherUser = users[0] || { nickName: '未知' };
    }

    return { list: data };
  }

  return { error: 'unknown action' };
};
```

- [ ] **Step 3: Commit**

```bash
git add cloudfunctions/transaction/
git commit -m "feat: add transaction cloud function with create, confirm, cancel, list"
```

---

## Task 7: Product Card Component

**Files:**
- Create: `miniprogram/components/product-card/product-card.js`
- Create: `miniprogram/components/product-card/product-card.json`
- Create: `miniprogram/components/product-card/product-card.wxml`
- Create: `miniprogram/components/product-card/product-card.wxss`

- [ ] **Step 1: Create miniprogram/components/product-card/product-card.json**

```json
{
  "component": true,
  "usingComponents": {}
}
```

- [ ] **Step 2: Create miniprogram/components/product-card/product-card.wxml**

```html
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

- [ ] **Step 3: Create miniprogram/components/product-card/product-card.wxss**

```css
.product-card {
  display: flex;
  background: #ffffff;
  border-radius: 16rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.product-image {
  width: 220rpx;
  height: 220rpx;
  flex-shrink: 0;
}

.product-info {
  flex: 1;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.product-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-meta {
  display: flex;
  align-items: center;
  gap: 16rpx;
  margin-top: 12rpx;
}

.product-price {
  font-size: 36rpx;
  font-weight: bold;
  color: #ff4444;
}

.product-campus {
  font-size: 22rpx;
  color: #999;
  background: #f5f5f5;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
}

.product-time {
  font-size: 22rpx;
  color: #bbb;
  margin-top: 8rpx;
}
```

- [ ] **Step 4: Create miniprogram/components/product-card/product-card.js**

```js
const util = require('../../utils/util');

Component({
  properties: {
    item: {
      type: Object,
      value: {},
    },
  },

  data: {
    timeAgo: '',
  },

  observers: {
    'item.createdAt'(val) {
      if (val) {
        this.setData({ timeAgo: util.timeAgo(val) });
      }
    },
  },

  methods: {
    onTap() {
      this.triggerEvent('tap', { id: this.data.item._id });
    },
  },
});
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/components/product-card/
git commit -m "feat: add product-card component"
```

---

## Task 8: Home Page (Product List)

**Files:**
- Create: `miniprogram/pages/index/index.js`
- Create: `miniprogram/pages/index/index.json`
- Create: `miniprogram/pages/index/index.wxml`
- Create: `miniprogram/pages/index/index.wxss`

- [ ] **Step 1: Create miniprogram/pages/index/index.json**

```json
{
  "usingComponents": {
    "product-card": "../../components/product-card/product-card"
  },
  "enablePullDownRefresh": true
}
```

- [ ] **Step 2: Create miniprogram/pages/index/index.wxml**

```html
<view class="container">
  <!-- 搜索栏 -->
  <view class="search-bar">
    <input class="search-input" placeholder="搜索二手好物" bindinput="onSearchInput" bindconfirm="onSearch" value="{{keyword}}" />
  </view>

  <!-- 分类标签 -->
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

  <!-- 商品列表 -->
  <view class="product-list">
    <product-card
      wx:for="{{products}}"
      wx:key="_id"
      item="{{item}}"
      bind:tap="onProductTap"
    />
  </view>

  <!-- 空状态 -->
  <view class="empty" wx:if="{{products.length === 0 && !loading}}">
    <text class="empty-text">暂无商品，快去发布吧~</text>
  </view>

  <!-- 加载状态 -->
  <view class="loading-more" wx:if="{{loading}}">
    <text>加载中...</text>
  </view>

  <!-- 发布按钮 -->
  <view class="publish-btn" bindtap="goPublish">
    <text>+</text>
  </view>
</view>
```

- [ ] **Step 3: Create miniprogram/pages/index/index.wxss**

```css
.container {
  padding: 0;
}

.search-bar {
  padding: 16rpx 24rpx;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 10;
}

.search-input {
  background: #f5f5f5;
  border-radius: 32rpx;
  padding: 16rpx 24rpx;
  font-size: 28rpx;
}

.category-scroll {
  background: #fff;
  white-space: nowrap;
  padding: 12rpx 24rpx;
}

.category-list {
  display: inline-flex;
  gap: 16rpx;
}

.category-item {
  display: inline-block;
  padding: 8rpx 24rpx;
  font-size: 26rpx;
  color: #666;
  border-radius: 24rpx;
  background: #f5f5f5;
}

.category-item.active {
  color: #fff;
  background: #07c160;
}

.product-list {
  padding: 20rpx 24rpx;
}

.empty {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 200rpx 0;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}

.loading-more {
  text-align: center;
  padding: 20rpx;
  color: #999;
  font-size: 24rpx;
}

.publish-btn {
  position: fixed;
  right: 40rpx;
  bottom: 200rpx;
  width: 100rpx;
  height: 100rpx;
  background: #07c160;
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

- [ ] **Step 4: Create miniprogram/pages/index/index.js**

```js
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
  },

  onLoad() {
    this.loadProducts();
  },

  onShow() {
    // 从发布页返回时刷新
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

      const newProducts = res.result.list;
      this.setData({
        products: this.data.page === 1 ? newProducts : this.data.products.concat(newProducts),
        page: this.data.page + 1,
        hasMore: newProducts.length >= 20,
      });
    } catch (e) {
      console.error('加载商品失败', e);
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
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/index/
git commit -m "feat: add home page with product list, search, and category filter"
```

---

## Task 9: Product Detail Page

**Files:**
- Create: `miniprogram/pages/detail/detail.js`
- Create: `miniprogram/pages/detail/detail.json`
- Create: `miniprogram/pages/detail/detail.wxml`
- Create: `miniprogram/pages/detail/detail.wxss`

- [ ] **Step 1: Create miniprogram/pages/detail/detail.json**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "商品详情"
}
```

- [ ] **Step 2: Create miniprogram/pages/detail/detail.wxml**

```html
<view class="container">
  <!-- 图片轮播 -->
  <swiper class="image-swiper" indicator-dots circular>
    <swiper-item wx:for="{{product.images}}" wx:key="*this">
      <image class="swiper-image" src="{{item}}" mode="aspectFill" bindtap="previewImage" data-index="{{index}}" />
    </swiper-item>
  </swiper>

  <!-- 商品信息 -->
  <view class="info-section">
    <text class="price">¥{{product.price}}</text>
    <text class="original-price" wx:if="{{product.originalPrice}}">原价 ¥{{product.originalPrice}}</text>
    <text class="title">{{product.title}}</text>
    <view class="tags">
      <text class="tag">{{product.condition}}</text>
      <text class="tag">{{product.category}}</text>
      <text class="tag">{{product.campus}}</text>
    </view>
    <text class="description">{{product.description}}</text>
    <text class="view-count">{{product.viewCount}} 人浏览</text>
  </view>

  <!-- 卖家信息 -->
  <view class="seller-section">
    <image class="seller-avatar" src="{{seller.avatarUrl}}" />
    <view class="seller-info">
      <text class="seller-name">{{seller.nickName}}</text>
      <text class="seller-campus">{{seller.campus || '未设置校区'}}</text>
    </view>
    <text class="seller-credit">信用 {{seller.credit}}分</text>
  </view>

  <!-- 底部操作栏 -->
  <view class="action-bar">
    <view class="action-icon" bindtap="onFavorite">
      <text>{{favored ? '★' : '☆'}}</text>
    </view>
    <view class="action-icon" bindtap="onShare">
      <text>↗</text>
    </view>
    <view class="action-btn primary" bindtap="onWant" wx:if="{{!isOwner}}">
      <text>我想要</text>
    </view>
    <view class="action-btn sold" bindtap="onMarkSold" wx:if="{{isOwner && product.status === 'on_sale'}}">
      <text>标记已售出</text>
    </view>
  </view>
</view>
```

- [ ] **Step 3: Create miniprogram/pages/detail/detail.wxss**

```css
.image-swiper {
  width: 100%;
  height: 750rpx;
}

.swiper-image {
  width: 100%;
  height: 100%;
}

.info-section {
  background: #fff;
  padding: 24rpx;
  margin-top: 16rpx;
}

.price {
  font-size: 48rpx;
  font-weight: bold;
  color: #ff4444;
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
}

.tags {
  display: flex;
  gap: 12rpx;
  margin-top: 16rpx;
}

.tag {
  font-size: 22rpx;
  color: #07c160;
  background: #e8f8ee;
  padding: 4rpx 16rpx;
  border-radius: 8rpx;
}

.description {
  display: block;
  font-size: 28rpx;
  color: #666;
  margin-top: 20rpx;
  line-height: 1.6;
}

.view-count {
  display: block;
  font-size: 22rpx;
  color: #bbb;
  margin-top: 16rpx;
}

.seller-section {
  display: flex;
  align-items: center;
  background: #fff;
  padding: 24rpx;
  margin-top: 16rpx;
}

.seller-avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  margin-right: 16rpx;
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

.seller-credit {
  font-size: 22rpx;
  color: #07c160;
}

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
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.05);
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
  border-radius: 40rpx;
  margin-left: 16rpx;
}

.action-btn text {
  color: #fff;
  font-size: 30rpx;
  font-weight: 500;
}

.action-btn.primary {
  background: #07c160;
}

.action-btn.sold {
  background: #ff9500;
}

.container {
  padding-bottom: 140rpx;
}
```

- [ ] **Step 4: Create miniprogram/pages/detail/detail.js**

```js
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

  onShare() {
    // 小程序自带分享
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
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/detail/
git commit -m "feat: add product detail page with image preview, favorites, and contact seller"
```

---

## Task 10: Publish Page

**Files:**
- Create: `miniprogram/pages/publish/publish.js`
- Create: `miniprogram/pages/publish/publish.json`
- Create: `miniprogram/pages/publish/publish.wxml`
- Create: `miniprogram/pages/publish/publish.wxss`

- [ ] **Step 1: Create miniprogram/pages/publish/publish.json**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "发布商品"
}
```

- [ ] **Step 2: Create miniprogram/pages/publish/publish.wxml**

```html
<view class="container">
  <!-- 图片上传 -->
  <view class="section">
    <text class="section-title">商品图片（最多9张）</text>
    <view class="image-list">
      <view class="image-item" wx:for="{{images}}" wx:key="*this">
        <image class="preview-img" src="{{item}}" mode="aspectFill" />
        <view class="delete-btn" catchtap="deleteImage" data-index="{{index}}">×</view>
      </view>
      <view class="add-image" wx:if="{{images.length < 9}}" bindtap="chooseImage">
        <text class="add-icon">+</text>
      </view>
    </view>
  </view>

  <!-- 商品信息 -->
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

  <!-- 分类和属性 -->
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

  <!-- 发布按钮 -->
  <view class="publish-action">
    <button class="publish-btn" bindtap="onPublish" disabled="{{publishing}}">
      {{publishing ? '发布中...' : '发布'}}
    </button>
  </view>
</view>
```

- [ ] **Step 3: Create miniprogram/pages/publish/publish.wxss**

```css
.container {
  padding: 0 24rpx;
}

.section {
  background: #fff;
  border-radius: 16rpx;
  padding: 24rpx;
  margin-bottom: 16rpx;
}

.section-title {
  font-size: 28rpx;
  color: #333;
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
  border-radius: 8rpx;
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
  background: #f5f5f5;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2rpx dashed #ddd;
}

.add-icon {
  font-size: 60rpx;
  color: #ccc;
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
  width: 160rpx;
  font-size: 28rpx;
  color: #333;
  flex-shrink: 0;
}

.input, .textarea, .picker-value {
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
  padding: 40rpx 0;
}

.publish-btn {
  background: #07c160;
  color: #fff;
  border-radius: 40rpx;
  font-size: 32rpx;
  font-weight: 500;
}
```

- [ ] **Step 4: Create miniprogram/pages/publish/publish.js**

```js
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
      // 上传图片到云存储
      const fileIDs = [];
      for (const img of images) {
        const ext = img.split('.').pop();
        const uploadRes = await wx.cloud.uploadFile({
          cloudPath: `products/${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`,
          filePath: img,
        });
        fileIDs.push(uploadRes.fileID);
      }

      // 创建商品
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
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/publish/
git commit -m "feat: add publish page with image upload and product form"
```

---

## Task 11: Chat List Page

**Files:**
- Create: `miniprogram/pages/chat-list/chat-list.js`
- Create: `miniprogram/pages/chat-list/chat-list.json`
- Create: `miniprogram/pages/chat-list/chat-list.wxml`
- Create: `miniprogram/pages/chat-list/chat-list.wxss`

- [ ] **Step 1: Create miniprogram/pages/chat-list/chat-list.json**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "消息"
}
```

- [ ] **Step 2: Create miniprogram/pages/chat-list/chat-list.wxml**

```html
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
    <text class="empty-text">暂无消息</text>
  </view>
</view>
```

- [ ] **Step 3: Create miniprogram/pages/chat-list/chat-list.wxss**

```css
.chat-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
}

.avatar-wrap {
  position: relative;
  margin-right: 20rpx;
}

.avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
}

.unread-badge {
  position: absolute;
  top: -8rpx;
  right: -8rpx;
  min-width: 32rpx;
  height: 32rpx;
  background: #ff4444;
  color: #fff;
  font-size: 20rpx;
  border-radius: 16rpx;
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
  color: #bbb;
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
  justify-content: center;
  align-items: center;
  padding: 200rpx 0;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}
```

- [ ] **Step 4: Create miniprogram/pages/chat-list/chat-list.js**

```js
const cloud = require('../../utils/cloud');
const util = require('../../utils/util');

Page({
  data: {
    conversations: [],
    loading: false,
  },

  onShow() {
    this.loadConversations();
  },

  async loadConversations() {
    this.setData({ loading: true });
    try {
      const res = await cloud.callFunction('chat', { action: 'list' });
      const conversations = res.result.conversations.map(c => ({
        ...c,
        lastTimeStr: util.timeAgo(c.lastTime),
      }));
      this.setData({ conversations });
    } catch (e) {
      console.error('加载会话列表失败', e);
    }
    this.setData({ loading: false });
  },

  openChat(e) {
    const userId = e.currentTarget.dataset.userId;
    wx.navigateTo({ url: `/pages/chat/chat?userId=${userId}` });
  },
});
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/chat-list/
git commit -m "feat: add chat list page with conversation list and unread badges"
```

---

## Task 12: Chat Detail Page

**Files:**
- Create: `miniprogram/pages/chat/chat.js`
- Create: `miniprogram/pages/chat/chat.json`
- Create: `miniprogram/pages/chat/chat.wxml`
- Create: `miniprogram/pages/chat/chat.wxss`

- [ ] **Step 1: Create miniprogram/pages/chat/chat.json**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "聊天"
}
```

- [ ] **Step 2: Create miniprogram/pages/chat/chat.wxml**

```html
<view class="container">
  <scroll-view class="message-list" scroll-y scroll-into-view="{{lastMsgId}}" scroll-with-animation>
    <view
      wx:for="{{messages}}"
      wx:key="_id"
      id="msg-{{index}}"
      class="message-item {{item.senderId === myId ? 'self' : 'other'}}"
    >
      <image class="msg-avatar" src="{{item.senderId === myId ? myAvatar : otherAvatar}}" />
      <view class="msg-bubble">
        <image wx:if="{{item.type === 'image'}}" class="msg-image" src="{{item.content}}" mode="widthFix" bindtap="previewMsgImage" data-src="{{item.content}}" />
        <text wx:else class="msg-text">{{item.content}}</text>
      </view>
    </view>
  </scroll-view>

  <!-- 输入栏 -->
  <view class="input-bar">
    <view class="input-action" bindtap="sendImage">
      <text> </text>
    </view>
    <input
      class="msg-input"
      placeholder="输入消息"
      value="{{inputValue}}"
      bindinput="onInput"
      bindconfirm="sendText"
      confirm-type="send"
    />
    <view class="send-btn" bindtap="sendText">
      <text>发送</text>
    </view>
  </view>
</view>
```

- [ ] **Step 3: Create miniprogram/pages/chat/chat.wxss**

```css
.container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.message-list {
  flex: 1;
  padding: 20rpx;
  background: #f5f5f5;
}

.message-item {
  display: flex;
  margin-bottom: 24rpx;
  align-items: flex-start;
}

.message-item.self {
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  flex-shrink: 0;
}

.msg-bubble {
  max-width: 60%;
  margin: 0 16rpx;
  padding: 16rpx 24rpx;
  border-radius: 16rpx;
  word-break: break-all;
}

.message-item.other .msg-bubble {
  background: #fff;
  border-top-left-radius: 4rpx;
}

.message-item.self .msg-bubble {
  background: #07c160;
  border-top-right-radius: 4rpx;
}

.msg-text {
  font-size: 28rpx;
  line-height: 1.5;
  color: #333;
}

.message-item.self .msg-text {
  color: #fff;
}

.msg-image {
  width: 300rpx;
  border-radius: 8rpx;
}

.input-bar {
  display: flex;
  align-items: center;
  padding: 16rpx 24rpx;
  padding-bottom: calc(16rpx + env(safe-area-inset-bottom));
  background: #fff;
  border-top: 1rpx solid #f0f0f0;
}

.input-action {
  font-size: 48rpx;
  margin-right: 16rpx;
}

.msg-input {
  flex: 1;
  background: #f5f5f5;
  border-radius: 32rpx;
  padding: 16rpx 24rpx;
  font-size: 28rpx;
}

.send-btn {
  margin-left: 16rpx;
  background: #07c160;
  padding: 12rpx 24rpx;
  border-radius: 32rpx;
}

.send-btn text {
  color: #fff;
  font-size: 28rpx;
}
```

- [ ] **Step 4: Create miniprogram/pages/chat/chat.js**

```js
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

    // 获取双方头像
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

    // 定时拉取新消息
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
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/chat/
git commit -m "feat: add chat detail page with text/image messaging and auto-polling"
```

---

## Task 13: Transactions Page

**Files:**
- Create: `miniprogram/pages/transactions/transactions.js`
- Create: `miniprogram/pages/transactions/transactions.json`
- Create: `miniprogram/pages/transactions/transactions.wxml`
- Create: `miniprogram/pages/transactions/transactions.wxss`

- [ ] **Step 1: Create miniprogram/pages/transactions/transactions.json**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "交易记录"
}
```

- [ ] **Step 2: Create miniprogram/pages/transactions/transactions.wxml**

```html
<view class="container">
  <view class="tab-bar">
    <view
      class="tab-item {{currentTab === '' ? 'active' : ''}}"
      bindtap="switchTab"
      data-status=""
    >全部</view>
    <view
      class="tab-item {{currentTab === 'dealing' ? 'active' : ''}}"
      bindtap="switchTab"
      data-status="dealing"
    >交易中</view>
    <view
      class="tab-item {{currentTab === 'completed' ? 'active' : ''}}"
      bindtap="switchTab"
      data-status="completed"
    >已完成</view>
    <view
      class="tab-item {{currentTab === 'cancelled' ? 'active' : ''}}"
      bindtap="switchTab"
      data-status="cancelled"
    >已取消</view>
  </view>

  <view class="transaction-list">
    <view class="txn-card" wx:for="{{transactions}}" wx:key="_id">
      <image class="txn-image" src="{{item.product.images[0]}}" mode="aspectFill" bindtap="goDetail" data-id="{{item.productId}}" />
      <view class="txn-info">
        <text class="txn-title">{{item.product.title}}</text>
        <text class="txn-price">¥{{item.price}}</text>
        <view class="txn-meta">
          <text class="txn-role">{{item.buyerId === myId ? '我买的' : '我卖的'}}</text>
          <text class="txn-status status-{{item.status}}">{{item.status === 'dealing' ? '交易中' : item.status === 'completed' ? '已完成' : '已取消'}}</text>
        </view>
        <view class="txn-actions" wx:if="{{item.status === 'dealing'}}">
          <button class="action-btn complete-btn" catchtap="confirmTransaction" data-id="{{item._id}}">确认完成</button>
          <button class="action-btn cancel-btn" catchtap="cancelTransaction" data-id="{{item._id}}">取消交易</button>
        </view>
      </view>
    </view>
  </view>

  <view class="empty" wx:if="{{transactions.length === 0 && !loading}}">
    <text class="empty-text">暂无交易记录</text>
  </view>
</view>
```

- [ ] **Step 3: Create miniprogram/pages/transactions/transactions.wxss**

```css
.tab-bar {
  display: flex;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 10;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 24rpx 0;
  font-size: 28rpx;
  color: #666;
  border-bottom: 4rpx solid transparent;
}

.tab-item.active {
  color: #07c160;
  border-bottom-color: #07c160;
}

.transaction-list {
  padding: 16rpx 24rpx;
}

.txn-card {
  display: flex;
  background: #fff;
  border-radius: 16rpx;
  padding: 20rpx;
  margin-bottom: 16rpx;
}

.txn-image {
  width: 160rpx;
  height: 160rpx;
  border-radius: 12rpx;
  flex-shrink: 0;
  margin-right: 20rpx;
}

.txn-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.txn-title {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.txn-price {
  font-size: 32rpx;
  font-weight: bold;
  color: #ff4444;
  margin-top: 8rpx;
}

.txn-meta {
  display: flex;
  gap: 16rpx;
  margin-top: 8rpx;
}

.txn-role {
  font-size: 22rpx;
  color: #999;
}

.txn-status {
  font-size: 22rpx;
  padding: 2rpx 12rpx;
  border-radius: 8rpx;
}

.status-dealing {
  color: #ff9500;
  background: #fff5e6;
}

.status-completed {
  color: #07c160;
  background: #e8f8ee;
}

.status-cancelled {
  color: #999;
  background: #f5f5f5;
}

.txn-actions {
  display: flex;
  gap: 16rpx;
  margin-top: 12rpx;
}

.action-btn {
  font-size: 22rpx;
  padding: 8rpx 20rpx;
  border-radius: 16rpx;
  margin: 0;
  line-height: 1.5;
}

.complete-btn {
  background: #07c160;
  color: #fff;
}

.cancel-btn {
  background: #f5f5f5;
  color: #666;
}

.empty {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 200rpx 0;
}

.empty-text {
  color: #999;
  font-size: 28rpx;
}
```

- [ ] **Step 4: Create miniprogram/pages/transactions/transactions.js**

```js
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
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/transactions/
git commit -m "feat: add transactions page with tab filter and confirm/cancel actions"
```

---

## Task 14: Profile Page

**Files:**
- Create: `miniprogram/pages/profile/profile.js`
- Create: `miniprogram/pages/profile/profile.json`
- Create: `miniprogram/pages/profile/profile.wxml`
- Create: `miniprogram/pages/profile/profile.wxss`

- [ ] **Step 1: Create miniprogram/pages/profile/profile.json**

```json
{
  "usingComponents": {},
  "navigationBarTitleText": "个人中心"
}
```

- [ ] **Step 2: Create miniprogram/pages/profile/profile.wxml**

```html>
<view class="container">
  <!-- 用户信息卡片 -->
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

  <!-- 功能菜单 -->
  <view class="menu-section">
    <view class="menu-item" bindtap="goMyListings">
      <text class="menu-icon"> </text>
      <text class="menu-text">我的发布</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item" bindtap="goTransactions">
      <text class="menu-icon"> </text>
      <text class="menu-text">交易记录</text>
      <text class="menu-arrow">›</text>
    </view>
    <view class="menu-item" bindtap="goFavorites">
      <text class="menu-icon">⭐</text>
      <text class="menu-text">我的收藏</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>

  <!-- 设置 -->
  <view class="menu-section">
    <view class="menu-item" bindtap="editProfile">
      <text class="menu-icon">⚙️</text>
      <text class="menu-text">编辑资料</text>
      <text class="menu-arrow">›</text>
    </view>
  </view>
</view>

<!-- 编辑资料弹窗 -->
<view class="modal-mask" wx:if="{{showEdit}}" bindtap="closeEdit">
  <view class="modal-content" catchtap="">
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

- [ ] **Step 3: Create miniprogram/pages/profile/profile.wxss**

```css
.user-card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #07c160, #06ad56);
  padding: 40rpx 32rpx;
  margin: 24rpx;
  border-radius: 20rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.5);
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
  font-size: 36rpx;
  font-weight: bold;
  color: #fff;
}

.credit-label {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.8);
}

.menu-section {
  margin: 24rpx;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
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

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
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

.edit-input, .edit-picker {
  flex: 1;
  font-size: 28rpx;
}

.save-btn {
  margin-top: 32rpx;
  background: #07c160;
  color: #fff;
  border-radius: 40rpx;
  font-size: 30rpx;
}
```

- [ ] **Step 4: Create miniprogram/pages/profile/profile.js**

```js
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
    const { openid } = await cloud.getOpenId();
    const res = await cloud.db.collection('users').where({ openid }).get();
    if (res.data.length > 0) {
      this.setData({ user: res.data[0] });
      getApp().globalData.userInfo = res.data[0];
    }
  },

  goMyListings() {
    // 我的发布 - 复用首页但带筛选
    wx.navigateTo({ url: '/pages/index/index?myListings=true' });
  },

  goTransactions() {
    wx.navigateTo({ url: '/pages/transactions/transactions' });
  },

  goFavorites() {
    wx.showToast({ title: '收藏功能开发中', icon: 'none' });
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
```

- [ ] **Step 5: Commit**

```bash
git add miniprogram/pages/profile/
git commit -m "feat: add profile page with user info display and edit modal"
```

---

## Task 15: Seed Data & Final Integration

**Files:**
- Create: `miniprogram/pages/detail/detail.json` (already exists — ensure share config)
- Modify: `miniprogram/app.json` (add share config)

- [ ] **Step 1: Update app.json to enable share menu**

Add to `miniprogram/app.json`:
```json
"openDataContext": "",
"rendererOptions": {},
"lazyCodeLoading": "requiredComponents"
```

- [ ] **Step 2: Enable share for detail page**

Update `miniprogram/pages/detail/detail.json`:
```json
{
  "usingComponents": {},
  "navigationBarTitleText": "商品详情",
  "enableShareAppMessage": true
}
```

Add to `miniprogram/pages/detail/detail.js`:
```js
onShareAppMessage() {
  return {
    title: this.data.product.title,
    path: `/pages/detail/detail?id=${this.data.productId}`,
  };
},
```

- [ ] **Step 3: Create database collection init script (manual step documented)**

Create `docs/database-init.md` with instructions:
```markdown
# 数据库初始化

在微信云开发控制台手动创建以下集合：

1. users — 用户表（权限：仅创建者可读写）
2. products — 商品表（权限：所有用户可读，仅创建者可写）
3. transactions — 交易记录表（权限：仅创建者可读写）
4. messages — 消息表（权限：仅创建者可读写）
5. favorites — 收藏表（权限：仅创建者可读写）

为 products 表创建索引：
- createdAt（倒序）
- category
- status
- sellerId

为 messages 表创建索引：
- conversationId + createdAt（组合索引）
- senderId

为 transactions 表创建索引：
- buyerId
- sellerId
- status
```

- [ ] **Step 4: Deploy cloud functions**

```bash
# 在微信开发者工具中：
# 1. 右键 cloudfunctions/login → 上传并部署
# 2. 右键 cloudfunctions/product → 上传并部署
# 3. 右键 cloudfunctions/chat → 上传并部署
# 4. 右键 cloudfunctions/transaction → 上传并部署
```

- [ ] **Step 5: Final commit**

```bash
git add .
git commit -m "feat: final integration with share config and database setup docs"
```

---

## Verification Checklist

After all tasks are complete, verify in WeChat DevTools:

- [ ] 首页商品列表正常加载、下拉刷新、分类筛选、搜索
- [ ] 商品详情页图片轮播、卖家信息、收藏功能正常
- [ ] 发布页图片上传、表单校验、发布成功后跳转首页
- [ ] 聊天列表显示对话、未读红点
- [ ] 聊天详情文字/图片消息收发正常
- [ ] 交易记录创建、确认、取消流程正常
- [ ] 个人中心信息展示和编辑正常
- [ ] 微信分享商品详情给好友正常
