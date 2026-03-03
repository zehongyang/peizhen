"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "navbar",
  setup(__props) {
    common_vendor.onLoad((options) => {
      getSize();
    });
    const getSize = () => {
      const { statusBarHeight, osName } = common_vendor.index.getSystemInfoSync();
      common_vendor.index.__f__("log", "at components/navbar/navbar.vue:16", statusBarHeight, osName);
    };
    return (_ctx, _cache) => {
      return {};
    };
  }
};
wx.createComponent(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/navbar/navbar.js.map
