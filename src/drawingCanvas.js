
let previousPoint = null;
let drawingColor = '#a27aff';

export function drawFinger(canvas, x, y, isDrawing) {
  const ctx = canvas.getContext('2d');

  if (!isDrawing) {
    previousPoint = null;
    return;
  }

  if (previousPoint) {
    ctx.beginPath();
    ctx.moveTo(previousPoint.x, previousPoint.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = drawingColor;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  previousPoint = { x, y };
}

export function resetDrawing() {
  previousPoint = null;
}

export function clearCanvas(canvas) {
  canvas.getContext('2d').clearRect(
    0, 0, canvas.width, canvas.height
  );
}
