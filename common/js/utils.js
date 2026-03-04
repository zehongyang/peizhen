import http from './http.js'

class Utils {
	getUserInfo() {
		return http.get('/auth/wxLogin', {
			params: {
				code: '1234'
			}
		})
	}
	getInitInfo() {
		return http.get('/app/init', {
			params: {
				aid: '1'
			}
		})
	}
	getIndexInfo(id) {
		return http.get('/Index/index', {
			params: {
				aid: id
			}
		})
	}
}

export default new Utils()
