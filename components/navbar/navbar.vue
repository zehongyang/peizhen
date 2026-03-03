<template>
	<view>
		<view>导航栏</view>
	</view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app'

onLoad((options) => {
	getSize()
})

const getSize = () => {
	const { statusBarHeight, osName } = uni.getSystemInfoSync()
	console.log(statusBarHeight, osName)
}
</script>

<style></style>
