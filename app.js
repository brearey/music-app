const catalog = document.getElementById("catalog")

const progress = document.getElementById("progress")
const currentTimeEl = document.getElementById("currentTime")
const durationEl = document.getElementById("duration")

let audio = new Audio()
let currentTrack = null

function renderCatalog(){

catalog.innerHTML=""

tracks.forEach(track=>{

const div = document.createElement("div")
div.className="track"

div.innerHTML = `
<span>${track.artist} - ${track.title}</span>

<button onclick="playTrack(${track.id})">Холбоо</button>
`

catalog.appendChild(div)

})

}

function playTrack(id){

const track = tracks.find(t=>t.id===id)

audio.src = track.file
audio.play()

currentTrack = track

document.getElementById("nowPlaying").innerText =
track.artist + " - " + track.title

document.getElementById("words").innerText =
track.words

}

document.getElementById("playBtn").onclick=()=>{
if(currentTrack) audio.play()
}

document.getElementById("pauseBtn").onclick=()=>{
audio.pause()
}

audio.addEventListener("timeupdate",()=>{

const progressPercent = (audio.currentTime / audio.duration) * 100
progress.value = progressPercent || 0

currentTimeEl.textContent = formatTime(audio.currentTime)
durationEl.textContent = formatTime(audio.duration)

})

progress.addEventListener("input",()=>{

const time = (progress.value / 100) * audio.duration
audio.currentTime = time

})

function formatTime(time){

if(!time) return "0:00"

const minutes = Math.floor(time/60)
const seconds = Math.floor(time%60)

return minutes + ":" + (seconds<10?"0"+seconds:seconds)

}

renderCatalog()