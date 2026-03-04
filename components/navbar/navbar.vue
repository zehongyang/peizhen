<template>
	<view>
		<view class="navbar">
			<view :style="{ height: navStatusBarHeight + 'px' }"></view>
			<view
				class="navbar-title"
				:style="{
					height: navTitleHeight + 'px',
					width: navTitleWidth + 'px',
					paddingTop: diff + 'px',
					paddingBottom: diff + 'px'
				}"
				><image src="/static/resource/images/map.png" />
				<text> 中部地区 {{ '>' }} </text>
				<navigator class="navbar-search" url="/pages/search/index">
					<text> 找医院 </text>
				</navigator>
			</view>
		</view>
		<view :style="{ height: navStatusBarHeight + navTitleHeight + 'px' }"></view>
	</view>
</template>

<script setup>
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'

const navStatusBarHeight = ref(0)
const navTitleHeight = ref(0)
const navTitleWidth = ref(0)
const diff = ref(0)

onLoad((options) => {
	getSize()
})

const getSize = () => {
	const { statusBarHeight } = uni.getSystemInfoSync()
	navStatusBarHeight.value = statusBarHeight
	const menuButton = uni.getMenuButtonBoundingClientRect()
	// 胶囊按钮右侧到屏幕边缘的距离
	diff.value = menuButton.top - statusBarHeight
	navTitleHeight.value = (menuButton.top - statusBarHeight) * 2 + menuButton.height
	// 导航栏宽度 = 胶囊按钮左侧坐标
	navTitleWidth.value = menuButton.left - 5
}
</script>

<style scoped>
.navbar {
	position: fixed;
	top: 0;
	left: 0;
	z-index: 999;
	width: 100%;
}
.navbar-title {
	display: flex;
	gap: 8rpx;
	align-items: center;
	text-align: center;
	padding-left: 20rpx;
}

.navbar-title image {
	width: 48rpx;
	height: 48rpx;
	border-radius: 50%;
	margin-right: 10rpx;
	display: block;
}

.navbar-title text {
	font-size: 28rpx;
}

.navbar-title .navbar-search {
	display: flex;
	justify-content: center;
	align-items: center;
	height: 100%;
	flex: 1;
	border: 1rpx solid #ccc;
	border-radius: 1000rpx;
}

.navbar-search text {
	font-size: 24rpx;
	color: gray;
}
</style>
