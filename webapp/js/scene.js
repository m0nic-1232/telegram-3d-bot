// ============================================================
// scene.js — 3D-сцена: вращающаяся карточка с картинкой
// ============================================================

(function () {
  const container = document.getElementById('profile-card');
  if (!container) return;

  const scene3d = new THREE.Scene();
  const camera3d = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
  camera3d.position.set(0, 0, 6);

  const renderer3d = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer3d.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer3d.setClearColor(0x000000, 0);
  container.appendChild(renderer3d.domElement);

  // --- Освещение ---
  scene3d.add(new THREE.AmbientLight(0x404060, 0.8));

  const light1 = new THREE.PointLight(0x7c5cff, 3, 15);
  light1.position.set(3, 3, 4);
  scene3d.add(light1);

  const light2 = new THREE.PointLight(0xa78bfa, 2, 15);
  light2.position.set(-3, -2, 3);
  scene3d.add(light2);

  const light3 = new THREE.PointLight(0x5b21b6, 1.5, 10);
  light3.position.set(0, 3, -2);
  scene3d.add(light3);

  // --- Группа карточки ---
  const cardGroup = new THREE.Group();
  scene3d.add(cardGroup);

  // --- Плоская карточка с текстурой ---
  const cardW = 2.8;
  const cardH = 3.8;

  // Создаём canvas-текстуру для карточки
  function createCardTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 700;
    const ctx = c.getContext('2d');

    // Фон
    const grad = ctx.createLinearGradient(0, 0, 512, 700);
    grad.addColorStop(0, '#1a1a2e');
    grad.addColorStop(0.5, '#16213e');
    grad.addColorStop(1, '#0f0f1a');
    ctx.fillStyle = grad;
    roundRect(ctx, 0, 0, 512, 700, 40);
    ctx.fill();

    // Рамка
    ctx.strokeStyle = 'rgba(120, 80, 255, 0.4)';
    ctx.lineWidth = 4;
    roundRect(ctx, 8, 8, 496, 684, 36);
    ctx.stroke();

    // Верхняя светящаяся линия
    const lineGrad = ctx.createLinearGradient(60, 0, 452, 0);
    lineGrad.addColorStop(0, 'transparent');
    lineGrad.addColorStop(0.3, '#7c5cff');
    lineGrad.addColorStop(0.7, '#a78bfa');
    lineGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, 100);
    ctx.lineTo(452, 100);
    ctx.stroke();

    // Аватар — круг
    ctx.save();
    ctx.beginPath();
    ctx.arc(256, 200, 80, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    // Градиент аватара
    const avatarGrad = ctx.createRadialGradient(256, 200, 0, 256, 200, 80);
    avatarGrad.addColorStop(0, '#2a2a4a');
    avatarGrad.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = avatarGrad;
    ctx.fillRect(176, 120, 160, 160);

    // Буквы "m0"
    ctx.fillStyle = '#a78bfa';
    ctx.font = 'bold 64px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('m0', 256, 200);
    ctx.restore();

    // Кольцо вокруг аватара
    ctx.strokeStyle = '#7c5cff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(256, 200, 86, 0, Math.PI * 2);
    ctx.stroke();

    // Имя
    ctx.fillStyle = '#e0e0ff';
    ctx.font = 'bold 42px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('m0nic', 256, 330);

    // Подзаголовок
    ctx.fillStyle = 'rgba(167, 139, 250, 0.7)';
    ctx.font = '18px Segoe UI, sans-serif';
    ctx.letterSpacing = '3px';
    ctx.fillText('DEVELOPER', 256, 370);

    // Разделитель
    const divGrad = ctx.createLinearGradient(80, 0, 432, 0);
    divGrad.addColorStop(0, 'transparent');
    divGrad.addColorStop(0.5, 'rgba(120, 80, 255, 0.5)');
    divGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(80, 400);
    ctx.lineTo(432, 400);
    ctx.stroke();

    // Навыки
    const skills = ['Programming', 'Web Dev', 'Creative', 'Design'];
    let sx = 80;
    ctx.font = '16px Segoe UI, sans-serif';
    skills.forEach((skill) => {
      const metrics = ctx.measureText(skill);
      const sw = metrics.width + 28;
      ctx.fillStyle = 'rgba(120, 80, 255, 0.15)';
      roundRect(ctx, sx, 420, sw, 32, 16);
      ctx.fill();
      ctx.strokeStyle = 'rgba(120, 80, 255, 0.4)';
      ctx.lineWidth = 1;
      roundRect(ctx, sx, 420, sw, 32, 16);
      ctx.stroke();
      ctx.fillStyle = '#c4b5fd';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(skill, sx + sw / 2, 437);
      sx += sw + 10;
    });

    // Разделитель 2
    ctx.beginPath();
    ctx.moveTo(80, 480);
    ctx.lineTo(432, 480);
    ctx.strokeStyle = divGrad;
    ctx.stroke();

    // Контакты
    ctx.textAlign = 'left';
    ctx.font = '14px Courier New, monospace';
    ctx.fillStyle = 'rgba(200, 200, 220, 0.6)';
    ctx.fillText('✉ contact@email.com', 80, 520);
    ctx.fillText('💬 @m0nic', 80, 550);
    ctx.fillText('🌐 github.com/m0nic', 80, 580);

    // Нижняя линия
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(60, 630);
    ctx.lineTo(452, 630);
    ctx.stroke();

    // Подпись
    ctx.fillStyle = 'rgba(120, 80, 255, 0.3)';
    ctx.font = '12px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦ 3D PROFILE ✦', 256, 660);

    return new THREE.CanvasTexture(c);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  const cardTexture = createCardTexture();
  cardTexture.minFilter = THREE.LinearFilter;
  cardTexture.magFilter = THREE.LinearFilter;

  // Передняя грань
  const frontGeo = new THREE.PlaneGeometry(cardW, cardH);
  const frontMat = new THREE.MeshStandardMaterial({
    map: cardTexture,
    roughness: 0.5,
    metalness: 0.1,
  });
  const frontMesh = new THREE.Mesh(frontGeo, frontMat);
  frontMesh.position.z = 0.03;
  cardGroup.add(frontMesh);

  // Задняя грань
  const backMat = new THREE.MeshStandardMaterial({
    color: 0x0f0f1a,
    roughness: 0.6,
    metalness: 0.2,
  });
  const backMesh = new THREE.Mesh(frontGeo, backMat);
  backMesh.position.z = -0.03;
  backMesh.rotation.y = Math.PI;
  cardGroup.add(backMesh);

  // Торец карточки (рамка)
  const edgeGeo = new THREE.BoxGeometry(cardW + 0.04, cardH + 0.04, 0.06);
  const edgeMat = new THREE.MeshPhysicalMaterial({
    color: 0x7c5cff,
    metalness: 0.8,
    roughness: 0.2,
    emissive: 0x3a1a8a,
    emissiveIntensity: 0.3,
    transparent: true,
    opacity: 0.6,
  });
  const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
  cardGroup.add(edgeMesh);

  // --- Орбитальные сферы ---
  const orbs = [];
  for (let i = 0; i < 8; i++) {
    const orbGeo = new THREE.SphereGeometry(0.05, 16, 16);
    const orbMat = new THREE.MeshPhysicalMaterial({
      color: i % 2 === 0 ? 0x7c5cff : 0xa78bfa,
      emissive: i % 2 === 0 ? 0x3a1a8a : 0x5b21b6,
      emissiveIntensity: 0.8,
      metalness: 0.5,
      roughness: 0.3,
    });
    const orb = new THREE.Mesh(orbGeo, orbMat);
    const angle = (i / 8) * Math.PI * 2;
    const radius = 2.5 + Math.random() * 0.4;
    orb.userData = { angle, radius, speed: 0.2 + Math.random() * 0.15, yOffset: (Math.random() - 0.5) * 1.5 };
    cardGroup.add(orb);
    orbs.push(orb);
  }

  // Кольцо
  const torusGeo = new THREE.TorusGeometry(2.6, 0.012, 8, 64);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0x7c5cff,
    transparent: true,
    opacity: 0.25,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.rotation.x = Math.PI * 0.5;
  cardGroup.add(torus);

  // --- Фиксированный размер ---
  const fixedW = 320;
  const fixedH = 440;
  renderer3d.setSize(fixedW, fixedH);
  camera3d.aspect = fixedW / fixedH;
  camera3d.updateProjectionMatrix();
  container.style.width = fixedW + 'px';
  container.style.height = fixedH + 'px';
  container.style.position = 'relative';
  container.style.margin = '0 auto';

  // --- Убираем взаимодействие с мышью/тачем ---
  // Карточка вращается сама

  // --- Анимация ---
  let time = 0;

  function animate() {
    requestAnimationFrame(animate);
    time += 0.016;

    // Авто-вращение по Y
    cardGroup.rotation.y += 0.008;

    // Лёгкое покачивание по X
    cardGroup.rotation.x = Math.sin(time * 0.5) * 0.08;

    // Орбитальные сферы
    orbs.forEach((orb) => {
      const d = orb.userData;
      d.angle += d.speed * 0.012;
      orb.position.x = Math.cos(d.angle) * d.radius;
      orb.position.z = Math.sin(d.angle) * d.radius;
      orb.position.y = d.yOffset + Math.sin(time * d.speed * 2) * 0.25;
    });

    // Кольцо
    torus.rotation.z = time * 0.15;
    torus.scale.setScalar(1 + Math.sin(time * 0.8) * 0.03);

    // Свет
    light1.position.x = Math.sin(time * 0.5) * 4;
    light1.position.y = Math.cos(time * 0.3) * 3;
    light2.position.x = Math.cos(time * 0.4) * 3;
    light2.position.y = Math.sin(time * 0.6) * 4;

    // Свечение рамки
    edgeMat.emissiveIntensity = 0.3 + Math.sin(time * 1.5) * 0.15;

    renderer3d.render(scene3d, camera3d);
  }

  animate();
})();
