"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  __name: "navbar",
  setup(__props) {
    const navStatusBarHeight = common_vendor.ref(0);
    const navTitleHeight = common_vendor.ref(0);
    const navTitleWidth = common_vendor.ref(0);
    const diff = common_vendor.ref(0);
    common_vendor.onLoad((options) => {
      getSize();
    });
    const getSize = () => {
      const { statusBarHeight } = common_vendor.index.getSystemInfoSync();
      navStatusBarHeight.value = statusBarHeight;
      const menuButton = common_vendor.index.getMenuButtonBoundingClientRect();
      diff.value = menuButton.top - statusBarHeight;
      navTitleHeight.value = (menuButton.top - statusBarHeight) * 2 + menuButton.height;
      navTitleWidth.value = menuButton.left - 5;
    };
    return (_ctx, _cache) => {
      return {
        a: navStatusBarHeight.value + "px",
        b: common_assets._imports_0,
        c: common_vendor.t(">"),
        d: navTitleHeight.value + "px",
        e: navTitleWidth.value + "px",
        f: diff.value + "px",
        g: diff.value + "px",
        h: navStatusBarHeight.value + navTitleHeight.value + "px"
      };
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-eaf4c2e5"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/navbar/navbar.js.map
