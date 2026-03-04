"use strict";
const common_vendor = require("../vendor.js");
class Utils {
  getUserInfo() {
    common_vendor.index.login({
      success: (res) => {
        common_vendor.index.__f__("log", "at common/js/utils.js:5", res);
      }
    });
  }
}
const utils = new Utils();
exports.utils = utils;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/common/js/utils.js.map
