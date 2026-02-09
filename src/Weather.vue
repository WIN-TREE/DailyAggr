<script setup>
import { ref, onMounted } from 'vue'

let todayWeatherString = ref("今日天气：获取中")
let HighTempString = ref("今日最高温度：获取中")
let LowTempString = ref("今日最低温度：获取中")
let WindDirectionString = ref("今日风向：获取中")
let FeelTempString = ref("体感温度：获取中")
let AISugString = ref("AI建议：获取中")

const fetchWeather = async () => {
    try {
        // 获取 IP
        const ipRes = await fetch("/uapi/network/myip")
        if (!ipRes.ok) throw new Error('网络响应错误')
        const ipData = await ipRes.json()
        const ip = ipData.ip

        // 获取天气数据
        const weatherRes = await fetch(`/api/weather?ip=${ip}`)
        if (!weatherRes.ok) throw new Error('网络响应错误')
        const weatherData = await weatherRes.json()
        const todayWeatherJson = weatherData.data.forecast[0]
        // 更新数据
        if(todayWeatherJson.weather_day == todayWeatherJson.weather_night){
            todayWeatherString.value = `今日天气：${todayWeatherJson.weather_day}`
        }else{
            todayWeatherString.value = `今日天气：${todayWeatherJson.weather_day}转${todayWeatherJson.weather_night}`
        }

        HighTempString.value = `今日最高温度：${todayWeatherJson.temp_max}°C`
        LowTempString.value = `今日最低温度：${todayWeatherJson.temp_min}°C`
        WindDirectionString.value = `今日风向：${todayWeatherJson.wind_dir_day}`
        FeelTempString.value = `体感温度：${weatherData.data.feels_like}°C`
        const sugRes = await fetch("/api/aisug",{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(weatherData)
        })
        if (!sugRes.ok) throw new Error('网络响应错误')
        const aisug = await sugRes.json()
        AISugString.value = `AI建议：${aisug.data.content}`
    } catch (err) {
        console.error('获取失败:', err)
    }
}

onMounted(fetchWeather)
</script>
<template>
<var-card id="weather-card" title="今日天气☁">
<div id="wcdiv">
    <span v-html="todayWeatherString"></span><br/>
    <span v-html="HighTempString"></span><br/>
    <span v-html="LowTempString"></span><br/>
    <span v-html="WindDirectionString"></span><br/>
    <span v-html="FeelTempString"></span><br/>
    <span v-html="AISugString"></span>
</div>
</var-card>
</template>
<style>
#weather-card{
    width: 500px;
    position: relative;
    height: 400px;
    top: 65px;
    left: 150px;
    font-family: 'segoemj','JetbrainsMono','Misans-m';
}

#weather-card span{
    font-size: 130% !important;
}

#wcdiv{
    line-height: 2.3
}
</style>