const video = document.getElementById("video-player");
let currentIndex = 0;
let videoList = [];

async function loadVideos() {
  const res = await fetch("/api/videos");
  videoList = await res.json();
  if (videoList.length > 0) playNext();
}

function playNext() {
  video.src = videoList[currentIndex];
  video.play();
  currentIndex = (currentIndex + 1) % videoList.length;
  video.onended = playNext;
}

loadVideos();

// WebSocket pentru popup
const ws = new WebSocket(`ws://${location.host}`);
const popup = document.getElementById("popup");
const popupText = document.getElementById("popup-text");
const ding = new Audio("/sounds/ding.mp3");

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === "popup") {
    popupText.textContent = data.text;
    popup.style.display = "flex";
    ding.play();
    setTimeout(() => popup.style.display = "none", data.duration || 10000);
  }
};
