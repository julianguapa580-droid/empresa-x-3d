import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// ========== SCENE SETUP ==========
const canvas = document.getElementById('canvas3d');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x050508, 0.035);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 200);
camera.position.set(0, 1.5, 8);

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setClearColor(0x050508, 1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Controls
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false;
controls.minDistance = 4;
controls.maxDistance = 16;
controls.maxPolarAngle = Math.PI * 0.85;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.6;

// ========== LIGHTS ==========
const ambient = new THREE.AmbientLight(0x404060, 0.6);
scene.add(ambient);

const keyLight = new THREE.DirectionalLight(0x7c5cff, 1.8);
keyLight.position.set(5, 8, 6);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 0.5;
keyLight.shadow.camera.far = 30;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x00e5c7, 0.9);
fillLight.position.set(-5, 3, -4);
scene.add(fillLight);

const rimLight = new THREE.PointLight(0xff4d8d, 1.2, 20);
rimLight.position.set(0, -2, 5);
scene.add(rimLight);

const floor = new THREE.Mesh(
  new THREE.CircleGeometry(8.5, 64),
  new THREE.MeshPhysicalMaterial({
    color: 0x090912,
    metalness: 0.25,
    roughness: 0.38,
    transparent: true,
    opacity: 0.9
  })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -2.48;
floor.receiveShadow = true;
scene.add(floor);

// ========== CENTRAL LOGO "X" ==========
const logoGroup = new THREE.Group();
scene.add(logoGroup);

// Create X from two crossing boxes + core sphere
function createXLogo() {
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x7c5cff,
    metalness: 0.85,
    roughness: 0.15,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: 0x3a20aa,
    emissiveIntensity: 0.25
  });

  const armGeo = new THREE.BoxGeometry(0.45, 3.2, 0.45);
  
  const arm1 = new THREE.Mesh(armGeo, material);
  arm1.rotation.z = Math.PI / 4;
  arm1.castShadow = true;
  logoGroup.add(arm1);

  const arm2 = new THREE.Mesh(armGeo, material.clone());
  arm2.material.color.set(0x00e5c7);
  arm2.material.emissive.set(0x007a6a);
  arm2.rotation.z = -Math.PI / 4;
  arm2.castShadow = true;
  logoGroup.add(arm2);

  // Core glowing sphere
  const coreGeo = new THREE.SphereGeometry(0.55, 32, 32);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0.3,
    roughness: 0.1,
    emissive: 0x7c5cff,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.95
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.castShadow = true;
  logoGroup.add(core);

  // Outer ring
  const ringGeo = new THREE.TorusGeometry(2.1, 0.04, 16, 100);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x7c5cff,
    transparent: true,
    opacity: 0.5
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  logoGroup.add(ring);

  // Second ring (tilted)
  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.4, 0.025, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0x00e5c7, transparent: true, opacity: 0.35 })
  );
  ring2.rotation.x = Math.PI / 3;
  ring2.rotation.y = Math.PI / 6;
  logoGroup.add(ring2);

  return { core, ring, ring2, arm1, arm2 };
}

const logoParts = createXLogo();
logoGroup.position.y = 0.3;
logoGroup.scale.setScalar(1.18);

// ========== FLOATING PARTICLES ==========
const particleCount = 1200;
const positions = new Float32Array(particleCount * 3);
const colors = new Float32Array(particleCount * 3);
const sizes = new Float32Array(particleCount);

const colorPalette = [
  new THREE.Color(0x7c5cff),
  new THREE.Color(0x00e5c7),
  new THREE.Color(0xff4d8d),
  new THREE.Color(0xffffff),
  new THREE.Color(0x5a3fd4)
];

for (let i = 0; i < particleCount; i++) {
  const i3 = i * 3;
  const radius = 3 + Math.random() * 12;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);

  positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
  positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
  positions[i3 + 2] = radius * Math.cos(phi);

  const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
  colors[i3] = col.r;
  colors[i3 + 1] = col.g;
  colors[i3 + 2] = col.b;

  sizes[i] = 0.02 + Math.random() * 0.06;
}

const particleGeo = new THREE.BufferGeometry();
particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

const particleMat = new THREE.PointsMaterial({
  size: 0.08,
  vertexColors: true,
  transparent: true,
  opacity: 0.75,
  sizeAttenuation: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

// ========== ORBITING SPHERES ==========
const orbitSpheres = [];
const orbitData = [
  { radius: 3.5, speed: 0.4, size: 0.12, color: 0x7c5cff, y: 0.5 },
  { radius: 4.2, speed: -0.25, size: 0.09, color: 0x00e5c7, y: -0.3 },
  { radius: 5.0, speed: 0.18, size: 0.15, color: 0xff4d8d, y: 0.8 },
  { radius: 3.8, speed: -0.35, size: 0.07, color: 0xffffff, y: -0.6 }
];

orbitData.forEach((d, i) => {
  const geo = new THREE.SphereGeometry(d.size, 24, 24);
  const mat = new THREE.MeshPhysicalMaterial({
    color: d.color,
    metalness: 0.7,
    roughness: 0.2,
    emissive: d.color,
    emissiveIntensity: 0.4
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData = { ...d, angle: (i / orbitData.length) * Math.PI * 2 };
  scene.add(mesh);
  orbitSpheres.push(mesh);
});

// ========== FLOOR GRID (subtle) ==========
const gridHelper = new THREE.GridHelper(30, 40, 0x7c5cff, 0x1a1a2e);
gridHelper.position.y = -2.5;
gridHelper.material.opacity = 0.15;
gridHelper.material.transparent = true;
scene.add(gridHelper);

// ========== ANIMATION ==========
const clock = new THREE.Clock();
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
});

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  // Logo rotation & float
  logoGroup.rotation.y = t * 0.25;
  logoGroup.position.y = 0.3 + Math.sin(t * 0.8) * 0.15;
  logoParts.ring.rotation.z = t * 0.3;
  logoParts.ring2.rotation.z = -t * 0.2;
  logoParts.core.scale.setScalar(1 + Math.sin(t * 2) * 0.06);

  // Particles subtle drift
  const pos = particles.geometry.attributes.position.array;
  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    pos[i3 + 1] += Math.sin(t * 0.5 + i) * 0.0008;
  }
  particles.geometry.attributes.position.needsUpdate = true;
  particles.rotation.y = t * 0.02;

  // Orbiting spheres
  orbitSpheres.forEach((s) => {
    const d = s.userData;
    d.angle += d.speed * 0.01;
    s.position.x = Math.cos(d.angle) * d.radius;
    s.position.z = Math.sin(d.angle) * d.radius;
    s.position.y = d.y + Math.sin(t + d.angle) * 0.3;
  });

  // Subtle camera parallax from mouse
  camera.position.x += (mouseX * 0.8 - camera.position.x) * 0.02;
  camera.position.y += (mouseY * 0.5 + 1.5 - camera.position.y) * 0.02;

  controls.update();
  renderer.render(scene, camera);
}

// ========== RESIZE ==========
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ========== UI LOGIC ==========
const loader = document.getElementById('loader');
const sections = document.querySelectorAll('.hidden-section');
const navLinks = document.querySelectorAll('.nav-links a');
const ctaBtn = document.getElementById('ctaBtn');
const exploreBtn = document.getElementById('exploreBtn');
const scrollBtn = document.getElementById('scrollBtn');
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modalClose');
const contactForm = document.getElementById('contactForm');
const modalForm = document.getElementById('modalForm');

// Hide loader after short delay
setTimeout(() => {
  loader.classList.add('done');
  animate();
}, 2000);

// Intersection Observer for sections
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Update active nav
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((s) => observer.observe(s));

// Also observe hero for nav
const heroObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === 'inicio');
        });
      }
    });
  },
  { threshold: 0.5 }
);
heroObserver.observe(document.getElementById('inicio'));

// Smooth scroll for nav
navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(link.dataset.section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// CTA & Modal
function openModal() {
  modal.classList.remove('hidden');
}
function closeModal() {
  modal.classList.add('hidden');
}

ctaBtn?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modal.querySelector('.modal-backdrop')?.addEventListener('click', closeModal);

// Explore button — stop auto-rotate briefly and focus
exploreBtn?.addEventListener('click', () => {
  controls.autoRotate = false;
  // Smooth zoom in
  const start = camera.position.z;
  const target = 5.5;
  let progress = 0;
  const zoomIn = () => {
    progress += 0.03;
    if (progress < 1) {
      camera.position.z = start + (target - start) * easeOutCubic(progress);
      requestAnimationFrame(zoomIn);
    } else {
      setTimeout(() => { controls.autoRotate = true; }, 3000);
    }
  };
  zoomIn();
});

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

scrollBtn?.addEventListener('click', () => {
  document.getElementById('servicios')?.scrollIntoView({ behavior: 'smooth' });
});

// Forms (demo only)
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('¡Mensaje enviado! (Demo — no se envía realmente)\nGracias por contactar con Empresa X.');
  contactForm.reset();
});

modalForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('¡Solicitud recibida! Te contactaremos pronto.');
  modalForm.reset();
  closeModal();
});

// Mobile menu (simple)
const menuToggle = document.getElementById('menuToggle');
menuToggle?.addEventListener('click', () => {
  const links = document.querySelector('.nav-links');
  if (links.style.display === 'flex') {
    links.style.display = 'none';
  } else {
    links.style.display = 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '70px';
    links.style.right = '1.5rem';
    links.style.background = 'rgba(12,12,18,0.95)';
    links.style.padding = '1.5rem';
    links.style.borderRadius = '12px';
    links.style.border = '1px solid rgba(255,255,255,0.08)';
    links.style.gap = '1rem';
  }
});

// Subtle pointer tilt for interface cards
const depthCards = document.querySelectorAll('.card, .project-card');
depthCards.forEach((card) => {
  card.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${y * -8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});
