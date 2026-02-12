import { Config } from "./config";

export function renderGalaxies({
  data,
  galaxyContainerEl,
  config,
  t,
  getCurrentEmpireColor,
  getCurrentAlpha,
  onDataChange,
  requestRender,
}) {
  if (!galaxyContainerEl) return;

  galaxyContainerEl.innerHTML = "";

  data.forEach((g) => {
    const wrapper = document.createElement("div");
    wrapper.className = "galaxy-wrapper";
    wrapper.style.left = `${g.x}px`;
    wrapper.style.top = `${g.y}px`;
    wrapper.style.transform = `scale(${g.scale})`;
    wrapper.style.background = g.background;

    const img = document.createElement("img");
    img.src = g.image;
    img.className = "galaxy";
    img.style.transform = `rotate(${g.rotation}deg)`;
    img.draggable = false;

    const label = document.createElement("div");
    label.className = "galaxy-name";
    g.view || g.war ? label.textContent = t(`${g.name}`) : label.textContent = g.name;
    if (g.galaxyName) label.textContent += (" " + g.galaxyName);
    if (g.view) label.classList.add("always-visible");
    if (g.war) label.classList.add("war-visible");

    if (config.develop) {
      wrapper.addEventListener("click", (e) => {
        if (e.shiftKey) return;

        const color = getCurrentEmpireColor?.();
        const alpha = getCurrentAlpha?.();

        if (!color) return;

        g.background = Config.getRgba(color, alpha ?? 0.5);

        // данные мутируются как и раньше, просто просим перерендерить
        onDataChange?.(data);
        requestRender?.();
      });
    }

    wrapper.appendChild(img);
    wrapper.appendChild(label);
    galaxyContainerEl.appendChild(wrapper);
  });
}
