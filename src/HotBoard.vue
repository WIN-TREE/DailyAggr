<script setup>
import { ref,onMounted } from 'vue'

let HotBoards = ref([])
const fetchHotBoard = async () => {
    try{
        const HBRes = await fetch("/api/hotboard?type=netease-news")
        if(!HBRes.ok) throw new Error('网络响应错误')
        const HotBoardRes = await HBRes.json()
        HotBoards.value = HotBoardRes.data.slice(0,8)
    } catch (err) {
        console.error('获取失败:', err)
    }
}
onMounted(fetchHotBoard)
</script>
<template>
<var-card id="hotboard-card" title="今日热搜🔥">
<div id="hbdiv" v-for="HotBoard in HotBoards">
    <a v-bind:href="HotBoard.url" target="_blank">{{ HotBoards.indexOf(HotBoard) + 1 }}.  {{ HotBoard.title }}</a>
</div>
</var-card>
</template>
<style>
#hotboard-card{
    width: 500px;
    position: absolute;
    height: 400px;
    bottom: 440px;
    left: 800px;
    font-family: 'segoemj','JetbrainsMono','Misans-m';
}

#hbdiv{
    font-size: 130%;
    line-height: 1.8;
}
a {
    text-decoration: none; /* 删除下划线 */
    color: inherit; /* 继承父级元素的文本颜色 */
    font-weight: inherit; /* 继承父级元素的字体粗细 */
    font-style: inherit; /* 继承父级元素的字体样式 */
}
</style>