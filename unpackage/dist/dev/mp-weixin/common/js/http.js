"use strict";
const common_vendor = require("../vendor.js");
const js_sdk_luchRequest_luchRequest_core_Request = require("../../js_sdk/luch-request/luch-request/core/Request.js");
const http = new js_sdk_luchRequest_luchRequest_core_Request.Request();
http.setConfig((config) => {
  config.baseURL = "http://159.75.169.224:7300/pz";
  config.timeout = 1e4;
  return config;
});
http.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.statusCode === 401) {
      common_vendor.index.navigateTo({ url: "/pages/login/login" });
    }
    return Promise.reject(error);
  }
);
exports.http = http;
//# sourceMappingURL=../../../.sourcemap/mp-weixin/common/js/http.js.map
