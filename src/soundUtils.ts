import { pauseIconPath } from "./constants";

let currentAudio: HTMLAudioElement | null = null;
let currentButton: HTMLButtonElement | null = null;

export function handleSound(
  button: HTMLButtonElement,
  volumeInput: HTMLInputElement
) {
  const audioSrc = button.dataset.audio!;
  const bg = button.dataset.bg!;

  if (currentAudio && currentAudio.src.includes(audioSrc)) {
    if (currentAudio.paused) {
      currentAudio.play();
      updateButtonIcon(button, true);
    } else {
      currentAudio.pause();
      updateButtonIcon(button, false);
    }
    return;
  }

  if (currentAudio && currentButton) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    updateButtonIcon(currentButton, false);
  }

  currentAudio = new Audio(audioSrc);
  currentAudio.loop = true;
  currentAudio.volume = parseFloat(volumeInput.value);
  currentAudio.play();

  const bgDiv = document.querySelector<HTMLDivElement>(".background")!;
  bgDiv.style.backgroundImage = `url(${bg})`;

  updateButtonIcon(button, true);
  currentButton = button;
}

function updateButtonIcon(button: HTMLButtonElement, isPlaying: boolean) {
  const img = button.querySelector<HTMLImageElement>("img")!;
  if (isPlaying) {
    img.src = pauseIconPath;
  } else {
    img.src = button.dataset.icon!;
  }
}

export function connectVolumeControl(volumeInput: HTMLInputElement) {
  volumeInput.addEventListener("input", () => {
    if (currentAudio) currentAudio.volume = parseFloat(volumeInput.value);
  });
}
