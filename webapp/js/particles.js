// ============================================================
// particles.js — Фоновая система частиц (Three.js)
// ============================================================

const canvas = document.getElementById('bg-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 30;

// --- Частицы ---
const particleCount = 800;
const geometry = new THREE.BufferGeometry();
const positions = new Float32Array(particleCount * 3);
const sizes = new Float32Array(particleCount);
const colors = new Float32Array(particleCount * 3);

const purple1 = new THREE.Color(0x7c5cff);
const purple2 = new THREE.Color(0xa78bfa);
const purple3 = new THREE.Color(0x5b21b6);

for (let i = 0; i < particleCount; i++) {
  positions[i * 3]     = (Math.random() - 0.5) * 80;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 60;

  sizes[i] = Math.random() * 2 + 0.5;

  const colorChoice = Math.random();
  const color = colorChoice < 0.4 ? purple1 : colorChoice < 0.7 ? purple2 : purple3;
  colors[i * 3]     = color.r;
  colors[i * 3 + 1] = color.g;
  colors[i * 3 + 2] = color.b;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const vertexShader = `
  attribute float size;
  varying vec3 vColor;
  void main() {
    vColor = color;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (200.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = 1.0 - smoothstep(0.2, 0.5, dist);
    gl_FragColor = vec4(vColor, alpha * 0.7);
  }
`;

const material = new THREE.ShaderMaterial({
  vertexShader,
  fragmentShader,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexColors: true,
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);

// --- Свечение (большие мягкие точки) ---
const glowCount = 20;
const glowGeometry = new THREE.BufferGeometry();
const glowPositions = new Float32Array(glowCount * 3);
const glowSizes = new Float32Array(glowCount);

for (let i = 0; i < glowCount; i++) {
  glowPositions[i * 3]     = (Math.random() - 0.5) * 50;
  glowPositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
  glowPositions[i * 3 + 2] = -10 - Math.random() * 20;
  glowSizes[i] = Math.random() * 8 + 4;
}

glowGeometry.setAttribute('position', new THREE.BufferAttribute(glowPositions, 3));
glowGeometry.setAttribute('size', new THREE.BufferAttribute(glowSizes, 1));

const glowVertexShader = `
  attribute float size;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = size * (300.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const glowFragmentShader = `
  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
    gl_FragColor = vec4(0.47, 0.31, 1.0, alpha * 0.15);
  }
`;

const glowMaterial = new THREE.ShaderMaterial({
  vertexShader: glowVertexShader,
  fragmentShader: glowFragmentShader,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
});

const glowParticles = new THREE.Points(glowGeometry, glowMaterial);
scene.add(glowParticles);

// --- Анимация ---
let mouseX = 0, mouseY = 0;
let targetRotX = 0, targetRotY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

document.addEventListener('touchmove', (e) => {
  const touch = e.touches[0];
  mouseX = (touch.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (touch.clientY / window.innerHeight - 0.5) * 2;
}, { passive: true });

function animate() {
  requestAnimationFrame(animate);

  targetRotX += (mouseY * 0.3 - targetRotX) * 0.02;
  targetRotY += (mouseX * 0.3 - targetRotY) * 0.02;

  particles.rotation.x += (targetRotX - particles.rotation.x) * 0.02;
  particles.rotation.y += (0.001 + targetRotY * 0.001 - particles.rotation.y) * 0.02;

  glowParticles.rotation.x = particles.rotation.x * 0.5;
  glowParticles.rotation.y = particles.rotation.y * 0.5;

  // Пульсация частиц
  const time = Date.now() * 0.001;
  const sizesAttr = geometry.getAttribute('size');
  for (let i = 0; i < particleCount; i++) {
    const s = sizes[i] + Math.sin(time + i * 0.1) * 0.3;
    sizesAttr.array[i] = s;
  }
  sizesAttr.needsUpdate = true;

  renderer.render(scene, camera);
}

animate();

// --- Resize ---
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
