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

    await db.collection('products').doc(productId).update({
      data: { viewCount: _.inc(1) },
    });

    const { data } = await db.collection('products').doc(productId).get();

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

    const { data } = await db.collection('favorites')
      .where({ userId: OPENID, productId })
      .get();

    if (data.length > 0) {
      await db.collection('favorites').where({ userId: OPENID, productId }).remove();
      return { favorited: false };
    } else {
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
