const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

// Soft orange / peach / warm-white color stops
const COLORS = [
  { r: 244, g: 162, b:  97 }, // soft orange
  { r: 253, g: 220, b: 188 }, // peach
  { r: 255, g: 250, b: 245 }, // warm white
  { r: 253, g: 220, b: 188 }, // peach
];

// A few large, slow-moving blobs
const blobs = [
  { x: 0.15, y: 0.2,  r: 0.55, speed: 0.00018, angle: 0.3,  colorIdx: 0 },
  { x: 0.75, y: 0.7,  r: 0.50, speed: 0.00013, angle: 2.1,  colorIdx: 1 },
  { x: 0.5,  y: 0.5,  r: 0.45, speed: 0.00010, angle: 4.7,  colorIdx: 2 },
  { x: 0.9,  y: 0.15, r: 0.40, speed: 0.00015, angle: 1.0,  colorIdx: 0 },
  { x: 0.1,  y: 0.85, r: 0.42, speed: 0.00012, angle: 3.5,  colorIdx: 1 },
];

function resize() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// Mouse influence — subtle pull toward cursor
let mouse = { x: 0.5, y: 0.5 };
window.addEventListener('mousemove', e => {
  mouse.x = e.clientX / window.innerWidth;
  mouse.y = e.clientY / window.innerHeight;
});

function lerp(a, b, t) { return a + (b - a) * t; }

function draw(ts) {
  const W = canvas.width;
  const H = canvas.height;

  // Base: warm white
  ctx.fillStyle = '#FFFAF5';
  ctx.fillRect(0, 0, W, H);

  for (const blob of blobs) {
    // Drift in a gentle circular path, nudged slightly by mouse
    blob.angle += blob.speed * 16;
    const driftX = Math.cos(blob.angle) * 0.12;
    const driftY = Math.sin(blob.angle * 0.7) * 0.10;
    const mx = (mouse.x - 0.5) * 0.06;
    const my = (mouse.y - 0.5) * 0.06;

    const cx = (blob.x + driftX + mx) * W;
    const cy = (blob.y + driftY + my) * H;
    const radius = blob.r * Math.max(W, H);

    const c = COLORS[blob.colorIdx];
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0,   `rgba(${c.r},${c.g},${c.b}, 0.55)`);
    grad.addColorStop(0.5, `rgba(${c.r},${c.g},${c.b}, 0.18)`);
    grad.addColorStop(1,   `rgba(${c.r},${c.g},${c.b}, 0)`);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
  }

  requestAnimationFrame(draw);
}

requestAnimationFrame(draw);
