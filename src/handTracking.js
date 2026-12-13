
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';

let handLandmarker;

export async function initializeHandTracking() {
  const vision = await FilesetResolver.forVisionTasks(
    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
  );

  handLandmarker = await HandLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
      delegate: 'GPU'
    },
    runningMode: 'VIDEO',
    numHands: 1
  });

  return handLandmarker;
}

export function detectHand(video) {
  if (!handLandmarker || video.readyState < 2) return null;

  return handLandmarker.detectForVideo(video, performance.now());
}
