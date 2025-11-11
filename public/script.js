const video = document.getElementById('videoFeed');
const canvas = document.getElementById('canvas');
const baseURL = document.getElementById('baseURL');
const instructionText = document.getElementById('instructionText');
const responseText = document.getElementById('responseText');
const intervalSelect = document.getElementById('intervalSelect');
const startButton = document.getElementById('toggleButton');

let stream;
let intervalId;
let isProcessing = false;

async function initCamera() {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    responseText.value = "✅ Camera ready";
  } catch (err) {
    alert("❌ Camera access error: " + err.message);
    responseText.value = "Camera error: " + err.message;
  }
}

function captureImage() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0);
  return canvas.toDataURL('image/jpeg', 0.8);
}

async function sendData() {
  if (!isProcessing) return;

  const instruction = instructionText.value;
  const imageBase64URL = captureImage();

  try {
    const response = await fetch(`${baseURL.value}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ instruction, imageBase64URL })
    });

    const data = await response.json();
    responseText.value = data.response || "No response from server.";
  } catch (error) {
    responseText.value = "⚠️ Error: " + error.message;
  }
}

function handleStart() {
  if (!stream) {
    alert("Camera not initialized.");
    return;
  }

  isProcessing = true;
  startButton.textContent = "Stop";
  startButton.classList.remove('start');
  startButton.classList.add('stop');

  instructionText.disabled = true;
  intervalSelect.disabled = true;

  responseText.value = "🟡 Processing started...";

  sendData(); // First immediate send
  const intervalMs = parseInt(intervalSelect.value, 10);
  intervalId = setInterval(sendData, intervalMs);
}

function handleStop() {
  isProcessing = false;
  clearInterval(intervalId);

  startButton.textContent = "Start";
  startButton.classList.remove('stop');
  startButton.classList.add('start');

  instructionText.disabled = false;
  intervalSelect.disabled = false;

  responseText.value = "🔴 Processing stopped.";
}

startButton.addEventListener('click', () => {
  isProcessing ? handleStop() : handleStart();
});

window.addEventListener('DOMContentLoaded', initCamera);
window.addEventListener('beforeunload', () => {
  if (stream) stream.getTracks().forEach(track => track.stop());
  clearInterval(intervalId);
});
