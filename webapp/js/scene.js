// ============================================================
// scene.js — 3D-сцена: вращающаяся карточка (Three.js)
// ============================================================

(function () {
  const canvas = document.getElementById('profile-card');
  if (!canvas) return;

  // Сцена
  const scene3d = new THREE.Scene();

  // Камера
  const camera3d = new THREE.PerspectiveCamera(
    50,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
  );
  camera3d.position.z = 5;

  // Рендерер
  const renderer3d = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer3d.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer3d.setSize(canvas.clientWidth, canvas.clientHeight);
  canvas.appendChild(renderer3d.domElement);

  // --- Освещение ---
  const ambientLight = new THREE.AmbientLight(0x404060, 0.6);
  scene3d.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x7c5cff, 2, 20);
  pointLight1.position.set(3, 3, 3);
  scene3d.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0xa78bfa, 1.5, 20);
  pointLight2.position.set(-3, -2, 2);
  scene3d.add(pointLight2);

  // --- Карточка ---
  const cardWidth = 3.2;
  const cardHeight = 4.2;
  const cardDepth = 0.08;

  // Основная геометрия карточки
  const cardGeo = new THREE.BoxGeometry(cardWidth, cardHeight, cardDepth, 1, 1, 1);

  // Материалы для каждой грани
  const faceMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x0f0f1a,
    metalness: 0.3,
    roughness: 0.4,
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
    transparent: true,
    opacity: 0.95,
  });

  const edgeMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x7c5cff,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x3a1a8a,
    emissiveIntensity: 0.3,
  });

  // 6 граней: +x, -x, +y, -y, +z, -z
  const cardMesh = new THREE.Mesh(cardGeo, [
    edgeMaterial, // right
    edgeMaterial, // left
    edgeMaterial, // top
    edgeMaterial, // bottom
    faceMaterial, // front
    faceMaterial, // back
  ]);

  // --- Рамка вокруг карточки ---
  const frameGeo = new THREE.EdgesGeometry(
    new THREE.BoxGeometry(cardWidth + 0.04, cardHeight + 0.04, cardDepth + 0.04)
  );
  const frameMat = new THREE.LineBasicMaterial({
    color: 0x7c5cff,
    transparent: true,
    opacity: 0.4,
  });
  const frame = new THREE.LineSegments(frameGeo, frameMat);
  cardMesh.add(frame);

  // --- Плавающие декоративные элементы ---
  // Маленькие орбитальные сферы
  const orbGroup = new THREE.Group();

  for (let i = 0; i < 5; i++) {
    const orbGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: i % 2 === 0 ? 0x7c5cff : 0xa78bfa,
      emissive: i % 2 === 0 ? 0x3a1a8a : 0x5b21b6,
      emissiveIntensity: 0.5,
      metalness: 0.5,
      roughness: 0.3,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    const angle = (i / 5) * Math.PI * 2;
    const radius = 2.2 + Math.random() * 0.5;
    orb.userData = { angle, radius, speed: 0.3 + Math.random() * 0.2, yOffset: (Math.random() - 0.5) * 2 };
    orbGroup.add(orb);
  }
  scene3d.add(orbGroup);

  // Кольцо вокруг карточки
  const torusGeo = new THREE.TorusGeometry(2.8, 0.015, 8, 64);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0x7c5cff,
    transparent: true,
    opacity: 0.2,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.rotation.x = Math.PI * 0.5;
  scene3d.add(torus);

  cardMesh.add(orbGroup);
  scene3d.add(cardMesh);

  // --- Взаимодействие с мышью/тачем ---
  let isDragging = false;
  let prevMouseX = 0;
  let prevMouseY = 0;
  let rotVelX = 0;
  let rotVelY = 0;

  function onStart(x, y) {
    isDragging = true;
    prevMouseX = x;
    prevMouseY = y;
  }

  function onMove(x, y) {
    if (!isDragging) return;
    const dx = x - prevMouseX;
    const dy = y - prevMouseY;
    rotVelY += dx * 0.005;
    rotVelX += dy * 0.005;
    prevMouseX = x;
    prevMouseY = y;
  }

  function onEnd() {
    isDragging = false;
  }

  canvas.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY));
  canvas.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
  canvas.addEventListener('mouseup', onEnd);
  canvas.addEventListener('mouseleave', onEnd);

  canvas.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    onStart(t.clientX, t.clientY);
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    const t = e.touches[0];
    onMove(t.clientX, t.clientY);
  }, { passive: true });
  canvas.addEventListener('touchend', onEnd);

  // --- Анимация ---
  let time = 0;

  function animate() {
    requestAnimationFrame(animate);
    time += 0.016;

    if (!isDragging) {
      // Автоматическое медленное вращение
      rotVelY += (0.003 - rotVelY) * 0.01;
      rotVelX *= 0.98;
    }

    cardMesh.rotation.x += rotVelX;
    cardMesh.rotation.y += rotVelY;

    // Ограничение угла по X
    cardMesh.rotation.x = Math.max(-1.2, Math.min(1.2, cardMesh.rotation.x));

    // Плавное возвращение к нулевой скорости
    if (!isDragging) {
      rotVelY *= 0.98;
    }

    // Анимация орбитальных сфер
    orbGroup.children.forEach((orb) => {
      const d = orb.userData;
      d.angle += d.speed * 0.01;
      orb.position.x = Math.cos(d.angle) * d.radius;
      orb.position.z = Math.sin(d.angle) * d.radius;
      orb.position.y = d.yOffset + Math.sin(time * d.speed) * 0.3;
    });

    // Пульсация кольца
    torus.scale.setScalar(1 + Math.sin(time * 0.8) * 0.03);
    torus.rotation.z = time * 0.1;

    // Движение источников света
    pointLight1.position.x = Math.sin(time * 0.5) * 4;
    pointLight1.position.y = Math.cos(time * 0.3) * 3;
    pointLight2.position.x = Math.cos(time * 0.4) * 3;
    pointLight2.position.y = Math.sin(time * 0.6) * 4;

    // Свечение рамки
    frameMat.opacity = 0.3 + Math.sin(time * 1.5) * 0.15;

    renderer3d.render(scene3d, camera3d);
  }

  animate();

  // --- Resize ---
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera3d.aspect = w / h;
    camera3d.updateProjectionMatrix();
    renderer3d.setSize(w, h);
  });
})();
