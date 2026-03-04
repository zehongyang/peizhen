"use strict";
const common_vendor = require("../../common/vendor.js");
const common_js_utils = require("../../common/js/utils.js");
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
    common_vendor.onLoad(() => {
      getBanner();
    });
    const getBanner = async () => {
      var _a, _b;
      let res = await common_js_utils.utils.getInitInfo();
      let id = ((_b = (_a = res == null ? void 0 : res.data) == null ? void 0 : _a.area) == null ? void 0 : _b.id) || "1";
      let indexRes = await common_js_utils.utils.getIndexInfo(id);
      common_vendor.index.__f__("log", "at pages/index/index.vue:25", indexRes);
    };
    return (_ctx, _cache) => {
      return {};
    };
  }
};
wx.createPage(_sfc_main);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
