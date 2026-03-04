<template>
	<view class="notice" v-if="isShow">
		<image :src="leftIcon" />
		<text>{{ noticeContent }}</text>
		<image :src="rightIcon" @click="close" />
	</view>
</template>

<script setup>
import { ref, defineProps, onMounted } from 'vue'

const props = defineProps({
	leftIcon: {
		type: String,
		default: '/static/resource/images/ic_myapp.png'
	},
	noticeContent: {
		type: String,
		default: '点击右上角“添加我的小程序”，方便下次找到！'
	},
	rightIcon: {
		type: String,
		default: '/static/resource/images/modal_closer.png'
	}
})

const isShow = ref(true)

const close = () => {
	isShow.value = false
}
</script>

<style scoped>
.notice {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 10rpx 20rpx;
}
.notice text {
	color: orange;
	flex: 1;
	font-size: 24rpx;
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;
	margin: 0 10rpx;
}

.notice image {
	width: 32rpx;
	height: 32rpx;
}
</style>
