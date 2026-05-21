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
