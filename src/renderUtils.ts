import { SoundItem } from "./constants";

export function renderBackground(defaultImage: string) {
  const bg = document.createElement("div");
  bg.className = "background";
  bg.style.backgroundImage = `url(${defaultImage})`;
  document.body.appendChild(bg);
  return bg;
}

export function renderHeading(container: HTMLElement, text: string) {
  const heading = document.createElement("h1");
  heading.textContent = text;
  heading.className = "heading";
  container.appendChild(heading);
}

export function renderSoundButtonsList(container: HTMLElement, sounds: SoundItem[]) {
  const controls = document.createElement("div");
  controls.className = "controls";

  sounds.forEach(({ key, label, bg, audio, icon }) => {
    const btn = document.createElement("button");
    btn.dataset.key = key;
    btn.dataset.audio = audio;
    btn.dataset.bg = bg;
    btn.dataset.icon = icon;
    btn.className = "change-sound-btn";
    btn.style.backgroundImage = `url(${bg})`;

    const img = document.createElement("img");
    img.src = icon;
    img.alt = label;
    btn.appendChild(img);

    controls.appendChild(btn);
  });

  container.appendChild(controls);
}

export function renderVolumeControl(container: HTMLElement) {
  const volume = document.createElement("input");
  volume.type = "range";
  volume.min = "0";
  volume.max = "1";
  volume.step = "0.01";
  volume.value = "0.5";
  volume.className = "volume-control";
  container.appendChild(volume);
  return volume;
}
