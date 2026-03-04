class Utils {
	getUserInfo() {
		uni.login({
			success: (res) => {
				console.log(res)
			}
		})
	}
}

export default new Utils()
