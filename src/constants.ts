import rainAudio from "./assets/sounds/rain.mp3";
import summerAudio from "./assets/sounds/summer.mp3";
import winterAudio from "./assets/sounds/winter.mp3";

import defaultBg from "./assets/default-bg.webp";
import rainBg from "./assets/rainy-bg.webp";
import summerBg from "./assets/summer-bg.webp";
import winterBg from "./assets/winter-bg.webp";

import rainIcon from "./assets/icons/cloud-rain.svg";
import summerIcon from "./assets/icons/sun.svg";
import winterIcon from "./assets/icons/cloud-snow.svg";
import pauseIcon from "./assets/icons/pause.svg";

export const defaultBgPath = defaultBg;
export const pauseIconPath = pauseIcon;

export interface SoundItem {
  key: string;
  label: string;
  bg: string;
  audio: string;
  icon: string;
}

export const sounds: SoundItem[] = [
  { key: "rain", label: "Rain", bg: rainBg, audio: rainAudio, icon: rainIcon },
  {
    key: "summer",
    label: "Summer",
    bg: summerBg,
    audio: summerAudio,
    icon: summerIcon,
  },
  {
    key: "winter",
    label: "Winter",
    bg: winterBg,
    audio: winterAudio,
    icon: winterIcon,
  },
];
