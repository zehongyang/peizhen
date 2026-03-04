<template>
	<view>
		<navbar></navbar>
		<notice></notice>
	</view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app'
import utils from '../../common/js/utils.js'

onLoad(() => {
	getBanner()
})

const getUserInfo = async () => {
	const res = await utils.getUserInfo()
	console.log(res)
}

const getBanner = async () => {
	let res = await utils.getInitInfo()
	let id = res?.data?.area?.id || '1'
	let indexRes = await utils.getIndexInfo(id)
	console.log(indexRes)
}
</script>

<style>
.text-area {
	display: flex;
	justify-content: center;
}

.title {
	font-size: 36rpx;
	color: #8f8f94;
}
</style>
