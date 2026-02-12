export function attachViewportControls({ viewportEl, mapEl }) {
  let scale = 1;
  let originX = -100;
  let originY = -100;
  let startX = 0, startY = 0;
  let isPanning = false;
  let lastDistance = 0;

  if (!viewportEl || !mapEl) return () => {};

  const apply = () => {
    mapEl.style.transform = `translate(${originX}px, ${originY}px) scale(${scale})`;
    mapEl.style.setProperty("--zoom", String(scale));
  };

  apply();

  const onMouseDown = (e) => {
    if (e.shiftKey) return;
    isPanning = true;
    startX = e.clientX - originX;
    startY = e.clientY - originY;
    viewportEl.style.cursor = "grabbing";
  };

  const onMouseMove = (e) => {
    if (!isPanning) return;
    originX = e.clientX - startX;
    originY = e.clientY - startY;
    apply();
  };

  const onMouseUp = () => {
    isPanning = false;
    viewportEl.style.cursor = "grab";
  };

  const onWheel = (e) => {
    e.preventDefault();

    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    const rect = mapEl.getBoundingClientRect();

    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    originX -= offsetX * (zoomFactor - 1);
    originY -= offsetY * (zoomFactor - 1);
    scale *= zoomFactor;

    apply();
  };

  const getDistance = (t1, t2) => {
    const dx = t1.clientX - t2.clientX;
    const dy = t1.clientY - t2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 1) {
      isPanning = true;
      startX = e.touches[0].clientX - originX;
      startY = e.touches[0].clientY - originY;
    } else if (e.touches.length === 2) {
      isPanning = false;
      lastDistance = getDistance(e.touches[0], e.touches[1]);
    }
  };

  const onTouchMove = (e) => {
    e.preventDefault();

    if (isPanning && e.touches.length === 1) {
      originX = e.touches[0].clientX - startX;
      originY = e.touches[0].clientY - startY;
      apply();
    }

    if (e.touches.length === 2) {
      const newDistance = getDistance(e.touches[0], e.touches[1]);
      const zoomFactor = newDistance / lastDistance;
      scale *= zoomFactor;

      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      const rect = mapEl.getBoundingClientRect();

      const offsetX = midX - rect.left;
      const offsetY = midY - rect.top;

      originX -= offsetX * (zoomFactor - 1);
      originY -= offsetY * (zoomFactor - 1);

      apply();
      lastDistance = newDistance;
    }
  };

  viewportEl.addEventListener("mousedown", onMouseDown);
  viewportEl.addEventListener("mousemove", onMouseMove);
  viewportEl.addEventListener("mouseup", onMouseUp);
  viewportEl.addEventListener("mouseleave", onMouseUp);
  viewportEl.addEventListener("wheel", onWheel, { passive: false });

  viewportEl.addEventListener("touchstart", onTouchStart, { passive: false });
  viewportEl.addEventListener("touchmove", onTouchMove, { passive: false });
  viewportEl.addEventListener("touchend", onMouseUp);

  return () => {
    viewportEl.removeEventListener("mousedown", onMouseDown);
    viewportEl.removeEventListener("mousemove", onMouseMove);
    viewportEl.removeEventListener("mouseup", onMouseUp);
    viewportEl.removeEventListener("mouseleave", onMouseUp);
    viewportEl.removeEventListener("wheel", onWheel);

    viewportEl.removeEventListener("touchstart", onTouchStart);
    viewportEl.removeEventListener("touchmove", onTouchMove);
    viewportEl.removeEventListener("touchend", onMouseUp);
  };
}
