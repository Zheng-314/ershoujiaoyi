# 深大校园二手交易平台 — 设计文档

## 项目概述

为深圳大学校园打造的二手交易平台，基于微信小程序 + 微信云开发。平台定位为信息发布 + 即时沟通的撮合平台，不涉及任何资金流转和支付服务，买卖双方自行在线下完成交易。

## 技术方案

- **前端：** 微信小程序原生开发
- **后端：** 微信云开发（云函数 + 云数据库 + 云存储）
- **认证：** 微信登录（openid）
- **无支付服务：** 纯线下交易，平台仅提供信息展示和聊天沟通

## 目录结构

```
ershoupingtai/
├── miniprogram/
│   ├── pages/
│   │   ├── index/            # 首页 - 商品列表
│   │   ├── detail/           # 商品详情
│   │   ├── publish/          # 发布商品
│   │   ├── chat/             # 聊天详情
│   │   ├── chat-list/        # 聊天列表
│   │   ├── transactions/     # 交易记录
│   │   └── profile/          # 个人中心
│   ├── components/           # 公共组件
│   │   ├── product-card/     # 商品卡片
│   │   └── message-bubble/   # 聊天气泡
│   ├── utils/
│   │   ├── cloud.js          # 云开发工具封装
│   │   └── util.js           # 通用工具
│   └── app.js / app.json / app.wxss
├── cloudfunctions/
│   ├── login/                # 用户登录注册
│   ├── product/              # 商品 CRUD
│   ├── chat/                 # 聊天消息
│   └── transaction/          # 交易记录
├── project.config.json
└── cloudbaserc.json
```

## 数据模型

### users 用户表

| 字段       | 类型   | 说明                         |
| ---------- | ------ | ---------------------------- |
| _id        | string | 自动生成                     |
| openid     | string | 微信 openid                  |
| nickName   | string | 昵称                         |
| avatarUrl  | string | 头像                         |
| campus     | string | 校区（粤海/丽湖）            |
| contact    | string | 联系方式（微信号/QQ/手机号） |
| credit     | number | 信用分，默认 100             |
| createdAt  | date   | 注册时间                     |

### products 商品表

| 字段         | 类型   | 说明                        |
| ------------ | ------ | --------------------------- |
| _id          | string | 自动生成                    |
| title        | string | 标题                        |
| description  | string | 详细描述                    |
| price        | number | 价格                        |
| originalPrice| number | 原价                        |
| category     | string | 分类                        |
| images       | array  | 图片列表（云存储 fileID）   |
| sellerId     | string | 卖家 openid                 |
| status       | string | on_sale / sold / reserved   |
| condition    | string | 新旧程度                    |
| campus       | string | 交易校区                    |
| viewCount    | number | 浏览量                      |
| createdAt    | date   | 发布时间                    |

### transactions 交易记录表

| 字段        | 类型   | 说明                                      |
| ----------- | ------ | ----------------------------------------- |
| _id         | string | 自动生成                                  |
| productId   | string | 商品 ID                                   |
| buyerId     | string | 买家 openid                               |
| sellerId    | string | 卖家 openid                               |
| status      | string | dealing（交易中）/ completed / cancelled   |
| meetingNote | string | 约定的交易地点/时间备注                   |
| createdAt   | date   | 创建时间                                  |

### messages 聊天消息表

| 字段           | 类型   | 说明                               |
| -------------- | ------ | ---------------------------------- |
| _id            | string | 自动生成                           |
| conversationId | string | 会话 ID（两方 openid 排序拼接）    |
| senderId       | string | 发送者 openid                      |
| content        | string | 消息内容                           |
| type           | string | text / image                       |
| read           | boolean| 是否已读                           |
| createdAt      | date   | 发送时间                           |

### categories 分类表

| 字段  | 类型   | 说明                     |
| ----- | ------ | ------------------------ |
| _id   | string | 自动生成                 |
| name  | string | 分类名                   |
| icon  | string | 图标                     |
| sort  | number | 排序权重                 |

预设分类：电子产品、书籍教材、生活用品、服饰鞋包、运动健身、美妆护肤、宿舍家具、其他

## 页面设计

### 1. 首页（商品列表）

- 顶部搜索栏
- 分类标签横向滚动
- 商品卡片列表（图片、标题、价格、卖家校区、发布时间）
- 下拉刷新 + 触底加载更多（每页 20 条）
- 点击卡片 → 进入商品详情

### 2. 商品详情页

- 顶部图片轮播
- 价格、标题、详细描述、新旧程度
- 卖家信息（昵称、校区、信用分）
- 底部操作栏：「我想要」→ 进入与卖家的聊天
- 右上角收藏按钮
- 分享按钮

### 3. 发布页

- 图片上传（最多 9 张，支持拍照和相册）
- 表单字段：标题、描述、价格、原价（选填）、分类、新旧程度、交易校区
- 发布后跳转首页

### 4. 聊天列表页

- 显示所有对话，每条显示对方头像、昵称、最后一条消息、时间
- 未读消息数红点提示
- 点击进入聊天详情

### 5. 聊天详情页

- 消息气泡展示（区分发送/接收）
- 支持文字和图片消息
- 底部输入框 + 发送按钮 + 图片发送
- 通过云函数写入数据库，前端定时拉取新消息

### 6. 交易记录页

- Tab 切换：全部 / 交易中 / 已完成 / 已取消
- 交易卡片显示商品缩略图、价格、对方昵称、状态
- 卖家可标记「已完成」，买家可确认「已完成」
- 双方均完成确认后，商品状态变为 sold

### 7. 个人中心

- 用户头像、昵称
- 我的发布 / 我的交易记录 / 我的收藏
- 修改联系方式、校区
- 信用分展示

## 业务流程

```
发布商品 → 浏览搜索 → 点击「我想要」→ 聊天协商
→ 双方约定交易地点时间 → 线下交易
→ 双方在平台标记「已完成」→ 商品状态变为 sold
```

核心原则：
- 平台不涉及任何资金流转
- 不提供在线支付功能
- 买卖双方自行商议交易地点，线下当面交易
- 平台仅作为信息发布和沟通桥梁

## 云函数设计

### login
- 微信登录获取 openid
- 首次登录自动创建用户记录
- 返回用户信息

### product
- list：分页查询商品，支持分类筛选和关键词搜索
- detail：获取商品详情，自增浏览量
- create：创建商品（校验登录状态）
- update：更新商品信息（仅卖家可操作）
- delete：下架商品（仅卖家可操作）
- favorite：收藏/取消收藏

### chat
- send：发送消息（文字/图片）
- list：获取会话列表及未读数
- history：获取聊天历史（分页）
- read：标记消息已读

### transaction
- create：创建交易记录（买家发起）
- complete：标记交易完成（买卖双方均可操作）
- cancel：取消交易
- list：获取我的交易记录
