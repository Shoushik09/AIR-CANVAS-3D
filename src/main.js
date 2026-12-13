import { initializeHandTracking, detectHand } from './handtracking.js';
import { drawFinger, resetDrawing } from './drawingCanvas.js';
import { isDrawingGesture } from './gestureDetector.js';
import './style.css';
document.querySelector('#app').innerHTML = `
  <nav class="navbar">
    <h2>✦ AIR CANVAS <span>3D</span></h2>
    <div class="nav-status">● SYSTEM ONLINE</div>
  </nav>

  <main class="container">

    <section class="hero">
      <p class="tag">NEXT GENERATION CREATIVE STUDIO</p>

      <h1>Draw Beyond<br>
      <span>Boundaries.</span></h1>

      <p class="description">
        Transform your hand gestures into beautiful digital art.
        Create in the air. Explore in 3D.
      </p>

      <button id="startBtn">START DRAWING →</button>
    </section>

    <section class="workspace">
      <div class="workspace-header">
        <span>✦ CREATIVE WORKSPACE</span>
        <span id="status">READY</span>
      </div>

      <div class="canvas-area">
        <canvas id="drawingCanvas"></canvas>

        <div class="canvas-message" id="message">
          <div class="symbol">✧</div>
          <h2>Your canvas awaits</h2>
          <p>Start your creative journey.</p>
        </div>
      </div>

      <div class="tools">
        <button id="clearBtn">CLEAR</button>
        <button id="colorBtn">CHANGE COLOR</button>
      </div>
    </section>

  </main>

  <footer>AIR CANVAS 3D · HAND GESTURE CREATIVE STUDIO</footer>
`;

const canvas = document.querySelector('#drawingCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);


document.querySelector('#startBtn').onclick = async () => {
  const button = document.querySelector('#startBtn');
  const status = document.querySelector('#status');
  const video = document.querySelector('#webcam');
  const message = document.querySelector('#message');

  try {
    button.disabled = true;
    status.textContent = 'STARTING CAMERA...';

    const stream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    video.srcObject = stream;
    await video.play();

    await initializeHandTracking();

    message.style.display = 'none';
    status.textContent = 'HAND TRACKING ACTIVE';

    function animate() {
      const result = detectHand(video);

      if (result?.landmarks?.length) {
        const hand = result.landmarks[0];
        const finger = hand[8];

        const x = (1 - finger.x) * canvas.width;
        const y = finger.y * canvas.height;

        drawFinger(canvas, x, y, isDrawingGesture(hand));
      } else {
        resetDrawing();
      }

      requestAnimationFrame(animate);
    }

    animate();

  } catch (error) {
    console.error(error);
    status.textContent = 'CAMERA ERROR';
    button.disabled = false;
    alert('Camera or hand tracking failed. Check permissions and internet.');
  }
};

document.querySelector('#clearBtn').onclick = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
};

document.querySelector('#colorBtn').onclick = () => {
  alert('Color selection will be added next!');
};
