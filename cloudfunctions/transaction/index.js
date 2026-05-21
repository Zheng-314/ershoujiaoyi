const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();
const _ = db.command;

exports.main = async (event, context) => {
  const { OPENID } = cloud.getWXContext();
  const { action } = event;

  if (action === 'create') {
    const { productId, meetingNote = '' } = event;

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

    const { data: updated } = await db.collection('transactions').doc(transactionId).get();
    if (updated.buyerConfirmed && updated.sellerConfirmed) {
      await db.collection('transactions').doc(transactionId).update({
        data: { status: 'completed' },
      });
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
