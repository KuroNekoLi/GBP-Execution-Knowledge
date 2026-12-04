'use strict';

function createCanvas(viewport, world, zoomLabel) {
  let zoom = 1;
  let x = 0;
  let y = 0;
  let drag = null;

  function paint() {
    world.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
    zoomLabel.textContent = Math.round(zoom * 100) + '%';
  }

  function reset() {
    const gutter = Math.max(16, Math.min(84, viewport.clientWidth * .065));
    zoom = Math.min(1, (viewport.clientWidth - 2 * gutter) / GraphLayout.width);
    x = gutter;
    y = 58;
    paint();
  }

  function setZoom(next, centerX = viewport.clientWidth / 2, centerY = viewport.clientHeight / 2) {
    const previous = zoom;
    zoom = Math.max(.075, Math.min(2.5, next));
    const ratio = zoom / previous;
    x = centerX + (x - centerX) * ratio;
    y = centerY + (y - centerY) * ratio;
    paint();
  }

  function show(node, focus = true) {
    const px = x + node.x * zoom;
    const py = y + node.y * zoom;
    const margin = 18;
    const fitsX = px >= margin && px + node.width * zoom <= viewport.clientWidth - margin;
    const fitsY = py >= margin && py + node.height * zoom <= viewport.clientHeight - margin - 36;
    if (!fitsX) x = Math.max(margin, (viewport.clientWidth - node.width * zoom) / 2) - node.x * zoom;
    if (!fitsY) y = Math.max(margin, (viewport.clientHeight - node.height * zoom) * .33) - node.y * zoom;
    paint();
    if (focus) node.element.querySelector('.node-action').focus({ preventScroll: true });
  }

  function fitBranch(items) {
    const margin = 20;
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    for (const item of items) {
      left = Math.min(left, item.x);
      right = Math.max(right, item.x + item.width);
      top = Math.min(top, item.y);
      bottom = Math.max(bottom, item.y + item.height);
    }
    const frameWidth = viewport.clientWidth;
    const frameHeight = viewport.clientHeight - 48;
    const horizontalZoom = (frameWidth - 2 * margin) / (right - left);
    if (horizontalZoom < Math.min(zoom, .8)) {
      show(items[1], false);
      return;
    }
    zoom = Math.min(zoom, horizontalZoom);
    const minX = margin - left * zoom;
    const maxX = frameWidth - margin - right * zoom;
    x = Math.max(minX, Math.min(maxX, x));

    const minY = margin - top * zoom;
    const maxY = frameHeight - margin - bottom * zoom;
    y = Math.max(minY, Math.min(maxY, y));
    paint();
  }

  viewport.addEventListener('wheel', event => {
    event.preventDefault();
    if (event.ctrlKey || event.metaKey) {
      const frame = viewport.getBoundingClientRect();
      setZoom(zoom * Math.exp(-event.deltaY * .006),
        event.clientX - frame.left, event.clientY - frame.top);
    } else {
      const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? viewport.clientHeight : 1;
      x -= unit * (event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX);
      if (!event.shiftKey || event.deltaX) y -= unit * event.deltaY;
      paint();
    }
  }, { passive: false });

  viewport.addEventListener('pointerdown', event => {
    if (drag || event.button !== 0 || event.target.closest('button, a, select, .system-tools')) return;
    drag = { id: event.pointerId, x: event.clientX - x, y: event.clientY - y };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('dragging');
  });
  viewport.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    x = event.clientX - drag.x;
    y = event.clientY - drag.y;
    paint();
  });
  viewport.addEventListener('lostpointercapture', () => {
    drag = null;
    viewport.classList.remove('dragging');
  });

  viewport.addEventListener('keydown', event => {
    if (event.target !== viewport) return;
    const offset = { ArrowLeft: [55, 0], ArrowRight: [-55, 0], ArrowUp: [0, 55], ArrowDown: [0, -55] }[event.key];
    if (!offset) return;
    event.preventDefault();
    x += offset[0];
    y += offset[1];
    paint();
  });

  function keepPosition(before, after) {
    x += (before.x - after.x) * zoom;
    y += (before.y - after.y) * zoom;
    paint();
  }

  return { reset, show, fitBranch, keepPosition, zoomBy: factor => setZoom(zoom * factor) };
}
