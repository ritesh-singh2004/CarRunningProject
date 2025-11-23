// Buttons 
const startButton = document.getElementById("startButton"); 
const stopButton = document.getElementById("stopButton");

// Audio
var audio = new Audio('carvoice.wav');
audio.loop = true;
audio.volume = 1;

let audioStarted = false;

function startAudioOnce() {
  if (!audioStarted) {
    audio.play().catch(err => console.log("Autoplay blocked:", err));
    audioStarted = true;

    document.removeEventListener("click", startAudioOnce);
    document.removeEventListener("touchstart", startAudioOnce);
  }
}

document.removeEventListener("click", startAudioOnce);
document.removeEventListener("touchstart", startAudioOnce);

// Start Game
startButton.addEventListener("click", () => {
  startGame();
  audio.play();

  startButton.disabled = true;
  stopButton.disabled = false;
});

// Stop Game
stopButton.addEventListener("click", () => {
  stopGame();
  audio.pause();
  audio.currentTime = 0;

  startButton.disabled = false;
  stopButton.disabled = true;
});

//Functions
function startGame() {
  track.style.animationPlayState = "running";
  trees.style.animationPlayState = "running";
  sky.style.animationPlayState = "running";

  wheels.forEach(w => w.style.animationPlayState = "running");
}

function stopGame() {
  track.style.animationPlayState = "paused";
  trees.style.animationPlayState = "paused";
  sky.style.animationPlayState = "paused";

  wheels.forEach(w => w.style.animationPlayState = "paused");
}
