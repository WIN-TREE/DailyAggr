<script setup>
import { ref, onMounted } from 'vue'

let EpicFreeGameTitle = ref("")
let EpicFreeGameDesc = ref("")
let EpicFreeGameCover = ref("")
const fetchEpicFreeGame = async () => {
    try {
        const EFGRes = await fetch("/api/epicfreegame")
        if(!EFGRes.ok) throw new Error('网络响应错误')
        const EFGData = await EFGRes.json()
        EpicFreeGameTitle.value = EFGData.data[0].title
        EpicFreeGameDesc.value = EFGData.data[0].description
        EpicFreeGameCover.value = EFGData.data[0].cover
    } catch (err) {
        console.error('获取失败:', err)
    }
}
onMounted(fetchEpicFreeGame)
</script>
<template>
<var-card :title="EpicFreeGameTitle" :src="EpicFreeGameCover" id="efg-card"><span id="descspan">{{ EpicFreeGameDesc }}</span></var-card>
</template>
<style>
#efg-card{
    width: 500px;
    position: absolute;
    height: 400px;
    bottom: 440px;
    left: 1450px;
    font-family: 'segoemj','JetbrainsMono','Misans-m';
}
#descspan{
    font-size: 130%;
}
</style>