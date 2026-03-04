"use strict";
const common_js_http = require("./http.js");
class Utils {
  getUserInfo() {
    return common_js_http.http.get("/auth/wxLogin", {
      params: {
        code: "1234"
      }
    });
  }
  getInitInfo() {
    return common_js_http.http.get("/app/init", {
      params: {
        aid: "1"
      }
    });
  }
  getIndexInfo(id) {
    return common_js_http.http.get("/Index/index", {
      params: {
        aid: id
      }
    });
  }
}
const utils = new Utils();
exports.utils = utils;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/common/js/utils.js.map
