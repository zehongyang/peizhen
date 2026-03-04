"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  __name: "notice",
  props: {
    leftIcon: {
      type: String,
      default: "/static/resource/images/ic_myapp.png"
    },
    noticeContent: {
      type: String,
      default: "点击右上角“添加我的小程序”，方便下次找到！"
    },
    rightIcon: {
      type: String,
      default: "/static/resource/images/modal_closer.png"
    }
  },
  setup(__props) {
    const isShow = common_vendor.ref(true);
    const close = () => {
      isShow.value = false;
    };
    return (_ctx, _cache) => {
      return common_vendor.e({
        a: isShow.value
      }, isShow.value ? {
        b: __props.leftIcon,
        c: common_vendor.t(__props.noticeContent),
        d: __props.rightIcon,
        e: common_vendor.o(close)
      } : {});
    };
  }
};
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7ce0267d"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/notice/notice.js.map
