"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_navbar2 = common_vendor.resolveComponent("navbar");
  const _easycom_notice2 = common_vendor.resolveComponent("notice");
  (_easycom_navbar2 + _easycom_notice2)();
}
const _easycom_navbar = () => "../../components/navbar/navbar.js";
const _easycom_notice = () => "../../components/notice/notice.js";
if (!Math) {
  (_easycom_navbar + _easycom_notice)();
}
const _sfc_main = {
  __name: "index",
  setup(__props) {
    common_vendor.index.__f__("log", "at pages/index/index.vue:9", getApp().globalData.utils.getUserInfo());
    return (_ctx, _cache) => {
      return {};
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
