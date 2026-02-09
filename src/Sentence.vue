<script setup>
import { ref,onMounted } from 'vue';
const sent = ref("加载中")
const isCannotClientSnackBarShow = ref(false)

function FlushSentence(){
    fetch(`/api/sentence`)
    .then(response => {
        if (!response.ok) {
            throw new Error('网络响应错误')
        }
        return response.json()
    })
    .then(resl => {

        // 检查数据结构
        if (!resl || typeof resl !== 'object') {
            console.error('resl 不是对象:', resl)
            sent.value = "数据格式错误"
            return
        }

        // 尝试不同的数据结构
        let sentence, from_who
        sentence = resl.data.sentence
        from_who = resl.data.from_who

        if (sentence === undefined || sentence === null) {
            sent.value = "句子内容为空"
            return
        }

        sent.value = `${sentence}——————${from_who || ''}`
    })
    .catch(error => {
        console.error('获取失败:', error)
        isCannotClientSnackBarShow.value = true
        sent.value = "获取失败"
        setTimeout(() => {
            isCannotClientSnackBarShow.value = false
        },2000)
    })
}
FlushSentence()
</script>
<template>
    <var-snackbar :show="isCannotClientSnackBarShow" type="error" position="bottom">连接api失败</var-snackbar>
    <div id="sent-div">
        <var-card id="sent-card" @click="FlushSentence()">{{ sent }}</var-card>
    </div>
</template>
<style>
#sent-card{
    width: 95%;
    height: 55px;
    margin: auto;
    margin-top: 30px;
    font-family: 'Misans-m','JetbrainsMono';
    text-align: center;
}
</style>