<template>
	<view>
		<navbar></navbar>
		<notice></notice>
	</view>
</template>

<script setup>
console.log(getApp().globalData.utils.getUserInfo())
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
