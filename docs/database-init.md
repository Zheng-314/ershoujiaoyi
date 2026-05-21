# 数据库初始化

在微信云开发控制台手动创建以下集合：

## 集合列表

| 集合名 | 权限 | 说明 |
|--------|------|------|
| users | 仅创建者可读写 | 用户信息 |
| products | 所有用户可读，仅创建者可写 | 商品信息 |
| transactions | 仅创建者可读写 | 交易记录 |
| messages | 仅创建者可读写 | 聊天消息 |
| favorites | 仅创建者可读写 | 收藏记录 |

## 索引配置

### products 表
- `createdAt` (倒序) — 按发布时间排序
- `category` — 分类筛选
- `status` — 商品状态筛选
- `sellerId` — 我的发布查询

### messages 表
- `conversationId` + `createdAt` (组合索引) — 聊天历史查询
- `senderId` — 发送者查询

### transactions 表
- `buyerId` — 买家查询
- `sellerId` — 卖家查询
- `status` — 状态筛选

## 云函数部署

在微信开发者工具中：
1. 右键 `cloudfunctions/login` → 上传并部署（云端安装依赖）
2. 右键 `cloudfunctions/product` → 上传并部署（云端安装依赖）
3. 右键 `cloudfunctions/chat` → 上传并部署（云端安装依赖）
4. 右键 `cloudfunctions/transaction` → 上传并部署（云端安装依赖）

## 使用前配置

1. 在 `project.config.json` 中替换 `YOUR_APPID_HERE` 为你的小程序 AppID
2. 在 `cloudbaserc.json` 中替换 `YOUR_CLOUD_ENV_ID` 为你的云开发环境 ID
3. 在微信云开发控制台开通云开发服务
