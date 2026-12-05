/** Composite document layers in logical canvas coordinates, without editor overlays. */
export function composeDrawing({ canvas, backgroundColor, fill, scene, sketch }) {
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas rendering is unavailable.');
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = backgroundColor;
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (const layer of [fill, scene, sketch]) {
    if (layer) context.drawImage(layer, 0, 0);
  }
  return canvas;
}
