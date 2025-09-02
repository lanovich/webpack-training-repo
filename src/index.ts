import "./index.scss";
import {
  renderSoundButtonsList,
  renderVolumeControl,
  renderHeading,
  renderBackground,
} from "./renderUtils";
import { handleSound, connectVolumeControl } from "./soundUtils";
import { defaultBgPath, sounds } from "./constants";

function initApp() {
  const app = document.getElementById("app")!;
  renderBackground(defaultBgPath);

  renderHeading(app, "Weather Sounds");
  renderSoundButtonsList(app, sounds);

  const volumeControl = renderVolumeControl(app);
  connectVolumeControl(volumeControl);

  app.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
      ".change-sound-btn"
    );
    if (btn) handleSound(btn, volumeControl);
  });
}

initApp();
