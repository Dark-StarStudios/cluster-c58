import { Config } from "./config";
import { generateGalaxyData } from "./generation";
import { renderGalaxies } from "./render";
import { attachViewportControls } from "./viewport";

export function initMap({
  viewportEl,
  mapEl,
  galaxyContainerEl,
  initialData = null,
  jsonUrl = null,
  develop = false,
  t
}) {
  const config = new Config();
  config.develop = develop;

  const state = {
    galaxyData: initialData ?? generateGalaxyData(config),
    currentEmpireColor: "#000000",
    currentAlpha: 0.5,
  };

  // пан/зум + cleanup
  const detachViewport = attachViewportControls({ viewportEl, mapEl });

  // рендер
  renderGalaxies({
    data: state.galaxyData,
    galaxyContainerEl,
    config,
    t,
    getCurrentEmpireColor: () => state.currentEmpireColor,
    getCurrentAlpha: () => state.currentAlpha,
    onDataChange: (next) => {
      state.galaxyData = next;
    },
    requestRender: () => {
      renderGalaxies({
        data: state.galaxyData,
        galaxyContainerEl,
        config,
        t,
        getCurrentEmpireColor: () => state.currentEmpireColor,
        getCurrentAlpha: () => state.currentAlpha,
        onDataChange: (next) => (state.galaxyData = next),
        requestRender: () => {},
      });
    },
  });

  // если нужно подгрузить JSON (как у тебя было fetch('3187.json'))
  let aborted = false;
  if (!initialData && jsonUrl) {
    fetch(jsonUrl)
      .then((r) => r.json())
      .then((data) => {
        if (aborted) return;
        state.galaxyData = data;
        renderGalaxies({
          data: state.galaxyData,
          galaxyContainerEl,
          config,
          t,
          getCurrentEmpireColor: () => state.currentEmpireColor,
          getCurrentAlpha: () => state.currentAlpha,
          onDataChange: (next) => (state.galaxyData = next),
          requestRender: () => {},
        });
      })
      .catch((e) => console.error("Ошибка загрузки JSON:", e));
  }

  // cleanup
  return () => {
    aborted = true;
    detachViewport?.();
    if (galaxyContainerEl) galaxyContainerEl.innerHTML = "";
  };
}
