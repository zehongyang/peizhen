import Request from '../../js_sdk/luch-request/luch-request/index.js'
const http = new Request()
// 全局配置
http.setConfig((config) => {
	config.baseURL = 'http://159.75.169.224:7300/pz'
	config.timeout = 10000
	return config
})

// 请求拦截器
// http.interceptors.request.use((config) => {
// 	config.header = {
// 		...config.header,
// 		Authorization: uni.getStorageSync('token')
// 	}
// 	return config
// })

// 响应拦截器
http.interceptors.response.use(
	(response) => {
		// 只返回业务数据部分
		return response.data
	},
	(error) => {
		if (error.statusCode === 401) {
			uni.navigateTo({ url: '/pages/login/login' })
		}
		return Promise.reject(error)
	}
)

export default http
