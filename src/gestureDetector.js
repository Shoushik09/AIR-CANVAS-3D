
export function isDrawingGesture(landmarks) {
  if (!landmarks) return false;

  const indexFinger = landmarks[8];
  const middleFinger = landmarks[12];

  return indexFinger.y < landmarks[6].y &&
         middleFinger.y > landmarks[10].y;
}
