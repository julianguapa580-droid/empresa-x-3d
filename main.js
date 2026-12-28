import * as THREE from 'three';

// ========== DESTINATION DATA ==========
const DESTINATIONS = {
  cusco: {
    id: 'cusco',
    title: 'Cusco & Machu Picchu',
    region: 'América del Sur',
    duration: '5 días / 4 noches',
    price: 'USD 1,290',
    season: 'Mejor época: Abr – Oct',
    flight: '1h 20m desde Lima',
    lat: -13.53,
    lon: -71.97,
    img: 'assets/cusco.jpg',
    summary: 'Una travesía cuidadosamente curada entre casonas coloniales de Cusco, paisajes del Valle Sagrado y una visita privilegiada a Machu Picchu.',
    days: [
      'Día 1: Llegada a Cusco, recepción privada y traslado a hotel boutique en el Centro Histórico.',
      'Día 2: Recorrido por el Valle Sagrado, Pisac, almuerzo campestre y noche en Urubamba.',
      'Día 3: Salineras de Maras, Moray y tren panorámico Vistadome rumbo a Aguas Calientes.',
      'Día 4: Ingreso matutino guiado a Machu Picchu con tiempo libre y retorno a Cusco.',
      'Día 5: Mañana libre para compras artesanales y traslado privado al aeropuerto.'
    ],
    includes: [
      '4 noches en hoteles boutique 4★–5★',
      'Desayunos diarios y 2 almuerzos',
      'Tren panorámico ida y vuelta',
      'Entradas y guía privado en español',
      'Traslados privados en todo el recorrido',
      'Asistencia 24/7 en ruta'
    ]
  },
  patagonia: {
    id: 'patagonia',
    title: 'Patagonia & Torres del Paine',
    region: 'América del Sur',
    duration: '7 días / 6 noches',
    price: 'USD 2,480',
    season: 'Mejor época: Nov – Mar',
    flight: '6h 15m desde Lima (vía Santiago)',
    lat: -50.94,
    lon: -73.41,
    img: 'assets/patagonia.jpg',
    summary: 'Explora los paisajes más imponentes del sur de Chile combinando estancias frente a los macizos de granito, navegación glaciar y gastronomía patagónica.',
    days: [
      'Día 1: Vuelo a Puerto Natales y traslado escénico al lodge con vista al fiordo.',
      'Día 2: Ingreso al Parque Nacional Torres del Paine, miradores y lago Nordenskjöld.',
      'Día 3: Excursión guiada a Base Las Torres o sendero panorámico alternativo.',
      'Día 4: Navegación por el lago Grey frente a los hielos milenarios.',
      'Día 5: Día de estepa, avistamiento de fauna y atardecer junto al lago Pehoé.',
      'Día 6: Experiencia en estancia tradicional con cordero patagónico.',
      'Día 7: Traslado al aeropuerto de Puerto Natales para vuelo de regreso.'
    ],
    includes: [
      '6 noches en lodge de montaña',
      'Régimen de comidas seleccionadas',
      'Navegación glaciar lago Grey',
      'Guías naturalistas certificados',
      'Traslados terrestres privados',
      'Asistencia 24/7 en ruta'
    ]
  },
  paris: {
    id: 'paris',
    title: 'París & Valle del Loira',
    region: 'Europa',
    duration: '8 días / 7 noches',
    price: 'USD 2,690',
    season: 'Mejor época: Abr – Oct',
    flight: '12h 10m vuelo directo desde Lima',
    lat: 48.86,
    lon: 2.35,
    img: 'assets/paris.jpg',
    summary: 'Descubre la elegancia clásica de París desde barrios históricos y suma dos días recorriendo castillos renacentistas y viñedos en el Valle del Loira.',
    days: [
      'Día 1: Llegada a París, recepción privada y check-in en hotel boutique en Saint-Germain.',
      'Día 2: Recorrido privado por Île de la Cité, Le Marais y crucero al atardecer por el Sena.',
      'Día 3: Acceso preferente al Museo del Louvre y tarde libre en Jardines de las Tullerías.',
      'Día 4: Montmartre, degustación en pastelería artesanal y vistas panorámicas.',
      'Día 5: Excursión al Palacio y jardines de Versalles con guía especializado.',
      'Día 6: Salida privada al Valle del Loira, visita a Chambord y Chenonceau.',
      'Día 7: Cata de vinos en bodega histórica y retorno vespertino a París.',
      'Día 8: Mañana libre y traslado privado al aeropuerto Charles de Gaulle.'
    ],
    includes: [
      '7 noches en hoteles 4★–5★ con desayuno',
      'Crucero al atardecer por el Sena',
      'Entradas sin fila a Louvre y Versalles',
      'Excursión privada al Valle del Loira',
      'Traslados aeropuerto ida y vuelta',
      'Asistencia 24/7 en español'
    ]
  },
  santorini: {
    id: 'santorini',
    title: 'Santorini & Islas Cícladas',
    region: 'Europa · Luna de miel',
    duration: '9 días / 8 noches',
    price: 'USD 2,950',
    season: 'Mejor época: May – Oct',
    flight: '15h 40m con conexión europea',
    lat: 36.39,
    lon: 25.46,
    img: 'assets/santorini.jpg',
    summary: 'Un equilibrio perfecto entre historia antigua en Atenas, playas cristalinas en Milos o Mykonos y atardeceres inolvidables desde la caldera de Santorini.',
    days: [
      'Día 1–2: Atenas histórica, visita privada a la Acrópolis y cena en Plaka.',
      'Día 3: Vuelo corto o ferry en clase ejecutiva hacia Santorini.',
      'Día 4: Check-in en suite con vista a la caldera y tarde de piscina infinita.',
      'Día 5: Navegación privada en catamarán al atardecer con cena a bordo.',
      'Día 6: Recorrido por bodegas volcánicas en Pyrgos y Oia.',
      'Día 7–8: Días de descanso, playa privada y cena romántica panorámica.',
      'Día 9: Traslado privado al aeropuerto para conexión internacional.'
    ],
    includes: [
      '8 noches en hoteles boutique seleccionados',
      'Suite en caldera con desayuno incluido',
      'Ferry ejecutivos / vuelos internos',
      'Catamarán al atardecer con cena',
      'Cata guiada de vinos locales',
      'Traslados privados en cada isla'
    ]
  },
  kyoto: {
    id: 'kyoto',
    title: 'Kioto & Tokio Esencial',
    region: 'Asia',
    duration: '11 días / 10 noches',
    price: 'USD 3,420',
    season: 'Mejor época: Mar – May / Oct – Nov',
    flight: '22h con 1 conexión',
    lat: 35.01,
    lon: 135.77,
    img: 'assets/kyoto.jpg',
    summary: 'Contrasta la energía contemporánea de Tokio con la calma ancestral de templos, jardines zen y una noche auténtica en ryokan tradicional en Kioto.',
    days: [
      'Día 1–4: Tokio moderno y clásico — Meiji, Asakusa, Ginza, Shibuya y guía local.',
      'Día 5: Excursión de día completo a Hakone con vista al Monte Fuji.',
      'Día 6: Viaje en tren bala Shinkansen rumbo a Kioto.',
      'Día 7: Fushimi Inari al amanecer, Higashiyama y ceremonia privada del té.',
      'Día 8: Bosque de bambú de Arashiyama y noche en ryokan con onsen.',
      'Día 9: Excursión a Nara y cena kaiseki tradicional.',
      'Día 10–11: Día libre de despedida en Kioto y traslado al aeropuerto de Kansai.'
    ],
    includes: [
      '9 noches en hoteles 4★–5★ + 1 en ryokan',
      'Boletos Shinkansen clase reservada',
      'Desayunos diarios y cena kaiseki',
      'Ceremonia del té privada',
      'Guías en español en días clave',
      'Soporte 24/7 y conectividad Wi-Fi'
    ]
  },
  maldives: {
    id: 'maldives',
    title: 'Maldivas en Villa Privada',
    region: 'Islas & Playa',
    duration: '6 días / 5 noches',
    price: 'USD 3,890',
    season: 'Mejor época: Nov – Abr',
    flight: '23h con conexión en Europa o Medio Oriente',
    lat: 4.17,
    lon: 73.51,
    img: 'assets/maldives.jpg',
    summary: 'Desconexión total sobre una laguna turquesa con acceso en hidroavión, villa privada con piscina infinita y experiencias náuticas a medida.',
    days: [
      'Día 1: Llegada a Malé, recepción VIP y traslado panorámico en hidroavión.',
      'Día 2: Mañana de snorkel guiado en arrecife coralino y tarde libre en tu villa.',
      'Día 3: Tratamiento de spa frente al océano y crucero para ver delfines al atardecer.',
      'Día 4: Excursión en lancha a banco de arena privado con picnic gourmet.',
      'Día 5: Día de descanso y cena romántica bajo las estrellas en la playa.',
      'Día 6: Desayuno flotante opcional y regreso en hidroavión a Malé.'
    ],
    includes: [
      '5 noches en villa sobre el agua',
      'Traslado ida y vuelta en hidroavión',
      'Plan todo incluido gourmet',
      'Snorkel y deportes no motorizados',
      'Crucero al atardecer incluido',
      'Asistencia 24/7 en destino'
    ]
  }
};

const LIMA_HUB = { lat: -12.04, lon: -77.04 };

const TESTIMONIALS = [
  {
    quote: '“Organizaron nuestra luna de miel en Santorini y Atenas con un nivel de detalle increíble. Desde los traslados privados hasta la cena sobre la caldera, todo salió exactamente como lo imaginamos.”',
    name: 'Camila & Diego Morales',
    trip: 'Luna de miel · Santorini & Atenas'
  },
  {
    quote: '“Viajar con mis padres a Kioto y Tokio parecía complicado, pero el equipo diseñó un ritmo cómodo, hoteles impecables y trenes perfectamente coordinados. Fue nuestro mejor viaje familiar.”',
    name: 'Rodrigo Salazar',
    trip: 'Viaje familiar · Japón'
  },
  {
    quote: '“Necesitábamos coordinar vuelos y hospedajes para un congreso en París con varios cambios de agenda. Su respuesta por WhatsApp fue inmediata y resolvieron todo en minutos.”',
    name: 'Andrea Villalobos',
    trip: 'Viaje corporativo · París'
  }
];

// ========== LOADER HELPER ==========
function hideLoader() {
  const loader = document.getElementById('loader');
  if (loader && !loader.classList.contains('done')) {
    loader.classList.add('done');
  }
}

// Always guarantee loader dismisses quickly
setTimeout(hideLoader, 900);

// ========== INTERACTIVE 3D GLOBE ==========
let focusDestinationFn = () => {};

function latLonToVec3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Simplified, recognizable world continent polygons in [lon, lat]
const CONTINENTS = [
  // North America
  [[-168,66],[-156,71],[-135,70],[-112,68],[-96,70],[-82,64],[-78,56],[-64,58],[-55,51],[-64,45],[-70,42],[-76,35],[-81,25],[-83,29],[-90,29],[-97,26],[-96,19],[-88,21],[-86,15],[-83,9],[-78,8],[-82,8],[-89,13],[-94,16],[-104,19],[-110,24],[-115,31],[-120,34],[-124,42],[-125,49],[-136,57],[-148,61],[-162,55],[-166,61]],
  // Greenland
  [[-52,60],[-44,60],[-34,68],[-20,76],[-24,82],[-48,83],[-64,80],[-72,76],[-58,72],[-54,65]],
  // South America
  [[-78,9],[-74,11],[-66,10],[-60,8],[-51,2],[-40,-3],[-35,-6],[-38,-14],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-43],[-68,-52],[-72,-55],[-75,-46],[-73,-36],[-71,-23],[-70,-18],[-76,-14],[-81,-5],[-79,2]],
  // Europe
  [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[8,54],[10,58],[5,61],[11,64],[18,69],[28,71],[36,68],[42,64],[40,56],[36,48],[29,46],[28,41],[24,38],[20,40],[15,44],[18,40],[15,38],[10,44],[4,43],[-1,38],[-6,36]],
  // UK & Ireland
  [[-6,50],[-1,51],[1,53],[-2,58],[-6,58],[-6,54]],
  // Iceland
  [[-24,64],[-18,63],[-14,65],[-16,66],[-22,66]],
  // Africa
  [[-17,15],[-12,24],[-6,35],[3,37],[11,36],[15,32],[25,31],[33,31],[40,18],[44,12],[51,11],[48,2],[41,-4],[40,-15],[35,-24],[28,-33],[18,-34],[14,-23],[12,-10],[9,4],[0,5],[-8,5],[-15,10]],
  // Madagascar
  [[44,-25],[47,-25],[50,-15],[49,-12],[46,-16],[44,-20]],
  // Asia (mainland)
  [[27,41],[37,43],[42,41],[49,38],[54,41],[60,55],[46,68],[68,72],[96,74],[125,72],[152,69],[170,66],[162,59],[150,59],[140,52],[135,44],[128,39],[126,35],[122,40],[120,33],[122,25],[116,22],[108,21],[106,12],[101,13],[103,2],[99,8],[96,17],[90,22],[85,19],[80,8],[73,16],[68,24],[60,25],[52,27],[48,30],[44,26],[40,21],[36,30],[35,36],[29,37]],
  // Japan
  [[130,31],[134,34],[139,35],[141,39],[145,44],[141,44],[138,38],[132,34]],
  // Philippines
  [[120,18],[123,18],[126,8],[122,7],[120,14]],
  // Indonesia / Sumatra / Borneo / Java
  [[96,5],[105,-5],[103,-6],[95,2]],
  [[109,1],[116,6],[119,1],[116,-4],[110,-3]],
  [[106,-6],[115,-8],[114,-9],[106,-7]],
  // Sri Lanka
  [[80,9],[82,7],[80,6],[79,8]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[136,-13],[142,-11],[146,-18],[153,-26],[151,-34],[146,-38],[138,-35],[129,-32],[120,-34],[115,-34],[114,-27]],
  // New Zealand
  [[167,-46],[172,-41],[176,-36],[178,-38],[174,-42],[170,-46]],
  // Cuba & Caribbean hint
  [[-84,22],[-79,23],[-74,20],[-78,20],[-82,21]]
];

function createGlobeTextures() {
  const width = 2048;
  const height = 1024;

  // Color map
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');

  // Deep maritime ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#0a2034');
  oceanGrad.addColorStop(0.25, '#0d2b45');
  oceanGrad.addColorStop(0.5, '#0f3352');
  oceanGrad.addColorStop(0.75, '#0c2841');
  oceanGrad.addColorStop(1, '#091b2c');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Delicate latitude & longitude graticule
  ctx.strokeStyle = 'rgba(198, 154, 85, 0.11)';
  ctx.lineWidth = 1;
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Equator highlight
  ctx.strokeStyle = 'rgba(198, 154, 85, 0.22)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  // Bump map
  const b = document.createElement('canvas');
  b.width = width;
  b.height = height;
  const bctx = b.getContext('2d');
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, width, height);

  // Draw continents on both maps
  const drawPoly = (targetCtx, poly, fill, stroke) => {
    targetCtx.beginPath();
    poly.forEach(([lon, lat], i) => {
      const x = ((lon + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (i === 0) targetCtx.moveTo(x, y);
      else targetCtx.lineTo(x, y);
    });
    targetCtx.closePath();
    targetCtx.fillStyle = fill;
    targetCtx.fill();
    if (stroke) {
      targetCtx.strokeStyle = stroke;
      targetCtx.lineWidth = 1.8;
      targetCtx.stroke();
    }
  };

  // Subtle continental coastal glow
  ctx.save();
  ctx.shadowColor = 'rgba(198, 154, 85, 0.28)';
  ctx.shadowBlur = 12;
  CONTINENTS.forEach((poly) => {
    drawPoly(ctx, poly, '#253c52', 'rgba(214, 178, 114, 0.52)');
  });
  ctx.restore();

  // Subtle inner cartographic texture fill
  CONTINENTS.forEach((poly) => {
    drawPoly(ctx, poly, 'rgba(34, 59, 80, 0.96)', 'rgba(218, 182, 118, 0.65)');
    drawPoly(bctx, poly, '#d0d0d0', '#ffffff');
  });

  // Antarctica strip (subtle)
  ctx.fillStyle = 'rgba(32, 54, 74, 0.75)';
  ctx.fillRect(0, height * 0.92, width, height * 0.08);
  bctx.fillStyle = '#909090';
  bctx.fillRect(0, height * 0.92, width, height * 0.08);

  const colorTex = new THREE.CanvasTexture(c);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.anisotropy = 4;

  const bumpTex = new THREE.CanvasTexture(b);
  bumpTex.anisotropy = 2;

  return { colorTex, bumpTex };
}

function initGlobe() {
  const canvas = document.getElementById('canvas3d');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL no disponible, usando vista alternativa.', err);
    return;
  }

  const scene = new THREE.Scene();
  const radius = 2.08;

  const getSize = () => ({
    w: canvas.parentElement?.clientWidth || window.innerWidth,
    h: canvas.parentElement?.clientHeight || window.innerHeight
  });

  const initialSize = getSize();
  const camera = new THREE.PerspectiveCamera(40, initialSize.w / initialSize.h, 0.1, 100);
  camera.position.set(0, 0.2, 8.6);

  const updateViewOffset = () => {
    const { w, h } = getSize();
    camera.aspect = w / h;
    if (w >= 960) {
      // Shift globe gracefully to the right lane with clear breathing room above the search bar
      camera.setViewOffset(w, h, -w * 0.2, h * 0.06, w, h);
    } else if (w >= 640) {
      camera.setViewOffset(w, h, -w * 0.08, -h * 0.06, w, h);
    } else {
      camera.clearViewOffset();
    }
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  updateViewOffset();

  // Warm luxury lighting
  scene.add(new THREE.AmbientLight(0xdbe8f5, 0.85));

  const sunLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
  sunLight.position.set(5, 4, 6);
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x4ba8c2, 1.1);
  rimLight.position.set(-6, 2, -4);
  scene.add(rimLight);

  const warmFill = new THREE.PointLight(0xc69a55, 0.9, 18);
  warmFill.position.set(-2, -3, 5);
  scene.add(warmFill);

  // Subtle distant stars
  const starCount = 520;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 14 + Math.random() * 18;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
    starPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
    starPos[i * 3 + 2] = r * Math.cos(p);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xf4ead8, size: 0.055, transparent: true, opacity: 0.5 })
  );
  scene.add(stars);

  // Main rotatable globe container
  const globeGroup = new THREE.Group();
  scene.add(globeGroup);

  const { colorTex, bumpTex } = createGlobeTextures();
  const globeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 72, 72),
    new THREE.MeshPhysicalMaterial({
      map: colorTex,
      bumpMap: bumpTex,
      bumpScale: 0.032,
      roughness: 0.52,
      metalness: 0.16,
      clearcoat: 0.25,
      clearcoatRoughness: 0.45
    })
  );
  globeGroup.add(globeMesh);

  // Delicate outer Fresnel atmosphere glow (fades seamlessly to 0 at outer edge)
  const atmosphereMat = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: { value: new THREE.Color(0x52a8cc) }
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        float rim = clamp(dot(-vNormal, normalize(vViewPosition)), 0.0, 1.0);
        float intensity = pow(rim, 4.2) * 0.9;
        gl_FragColor = vec4(glowColor, intensity);
      }
    `,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false
  });
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.24, 64, 64), atmosphereMat);
  globeGroup.add(atmosphere);

  // Fine compass ring around the globe
  const brassRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 1.19, 0.008, 12, 128),
    new THREE.MeshBasicMaterial({ color: 0xc69a55, transparent: true, opacity: 0.3 })
  );
  brassRing.rotation.x = Math.PI * 0.42;
  brassRing.rotation.y = 0.22;
  globeGroup.add(brassRing);

  // Destination pins & flight arcs
  const pinMap = new Map();
  const pulses = [];
  const routes = [
    [LIMA_HUB, DESTINATIONS.cusco],
    [LIMA_HUB, DESTINATIONS.patagonia],
    [LIMA_HUB, DESTINATIONS.paris],
    [DESTINATIONS.paris, DESTINATIONS.santorini],
    [DESTINATIONS.paris, DESTINATIONS.kyoto],
    [DESTINATIONS.santorini, DESTINATIONS.maldives],
    [DESTINATIONS.maldives, DESTINATIONS.kyoto]
  ];

  // Create destination pins
  Object.values(DESTINATIONS).forEach((dest) => {
    const pos = latLonToVec3(dest.lat, dest.lon, radius + 0.018);
    const normal = pos.clone().normalize();

    const pinGroup = new THREE.Group();
    pinGroup.position.copy(pos);
    pinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);

    const headMat = new THREE.MeshBasicMaterial({ color: 0xe9c888 });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 16), headMat);
    head.position.y = 0.02;
    pinGroup.add(head);

    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc69a55,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.055, 0.088, 28), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.005;
    pinGroup.add(ring);

    globeGroup.add(pinGroup);
    pinMap.set(dest.id, { head, ring, headMat, ringMat, basePhase: Math.random() * Math.PI * 2 });
  });

  // Hub pin (Lima)
  const limaPos = latLonToVec3(LIMA_HUB.lat, LIMA_HUB.lon, radius + 0.02);
  const limaDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  limaDot.position.copy(limaPos);
  globeGroup.add(limaDot);

  // Create great-circle Bezier arcs + moving tracers
  const tracerMat = new THREE.MeshBasicMaterial({ color: 0xfff3d4 });
  routes.forEach(([from, to], idx) => {
    const start = latLonToVec3(from.lat, from.lon, radius + 0.015);
    const end = latLonToVec3(to.lat, to.lon, radius + 0.015);
    const distance = start.distanceTo(end);
    const mid = start.clone().add(end).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(radius + Math.min(0.95, distance * 0.34));

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = curve.getPoints(56);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xd6ad66,
      transparent: true,
      opacity: 0.52
    });
    const arc = new THREE.Line(lineGeo, lineMat);
    globeGroup.add(arc);

    const tracer = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), tracerMat);
    globeGroup.add(tracer);
    pulses.push({
      curve,
      tracer,
      speed: 0.12 + (idx % 3) * 0.04,
      offset: idx * 0.19
    });
  });

  // Rotation / drag state
  let activeDestId = 'cusco';
  let targetRotY = 0;
  let targetRotX = 0.24;
  let currentRotY = 0;
  let currentRotX = 0.24;
  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let pauseAutoUntil = 0;

  const computeRotationForLatLon = (lat, lon) => {
    const v = latLonToVec3(lat, lon, 1).normalize();
    const rotY = Math.atan2(-v.x, v.z);
    const rotX = Math.asin(THREE.MathUtils.clamp(v.y, -0.82, 0.82));
    return { rotY, rotX };
  };

  // Start facing Americas / Cusco
  const initRot = computeRotationForLatLon(-8, -62);
  currentRotY = targetRotY = initRot.rotY;
  currentRotX = targetRotX = initRot.rotX;

  const updateReadout = (destId) => {
    const d = DESTINATIONS[destId];
    if (!d) return;
    document.getElementById('readoutRegion').textContent = d.region;
    document.getElementById('readoutCity').textContent = d.title;
    document.getElementById('readoutSeason').textContent = d.season;
    document.getElementById('readoutFlight').textContent = d.flight;

    document.querySelectorAll('.globe-chips .chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.dest === destId);
    });
  };

  focusDestinationFn = (destId, scrollTop = false) => {
    const d = DESTINATIONS[destId];
    if (!d) return;
    activeDestId = destId;
    const { rotY, rotX } = computeRotationForLatLon(d.lat, d.lon);

    // Choose shortest angular path on Y
    let delta = rotY - targetRotY;
    while (delta > Math.PI) delta -= Math.PI * 2;
    while (delta < -Math.PI) delta += Math.PI * 2;
    targetRotY += delta;
    targetRotX = THREE.MathUtils.clamp(rotX, -0.65, 0.72);
    pauseAutoUntil = performance.now() + 7000;

    updateReadout(destId);
    if (scrollTop) {
      document.getElementById('inicio')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Pointer drag controls
  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    pauseAutoUntil = performance.now() + 5000;
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    targetRotY += dx * 0.0055;
    targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.0045, -0.78, 0.85);
    pauseAutoUntil = performance.now() + 5000;
  });

  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  // Pause rendering when hero is scrolled well out of view for battery/perf
  let heroVisible = true;
  const visObs = new IntersectionObserver(
    (entries) => {
      heroVisible = entries[0].isIntersecting;
    },
    { threshold: 0 }
  );
  visObs.observe(document.getElementById('inicio'));

  window.addEventListener('resize', updateViewOffset);

  const clock = new THREE.Clock();
  updateReadout(activeDestId);

  function animate() {
    requestAnimationFrame(animate);
    if (!heroVisible) return;

    const t = clock.getElapsedTime();
    const now = performance.now();

    if (!isDragging && now > pauseAutoUntil) {
      targetRotY += 0.0014;
    }

    currentRotY += (targetRotY - currentRotY) * 0.065;
    currentRotX += (targetRotX - currentRotX) * 0.065;

    globeGroup.rotation.y = currentRotY;
    globeGroup.rotation.x = currentRotX;
    stars.rotation.y = t * 0.008;

    // Pulse destination rings
    pinMap.forEach((pin, id) => {
      const isSelected = id === activeDestId;
      const pulse = (Math.sin(t * 2.8 + pin.basePhase) + 1) * 0.5;
      pin.ring.scale.setScalar(isSelected ? 1.15 + pulse * 0.9 : 0.85 + pulse * 0.45);
      pin.ringMat.opacity = isSelected ? 0.9 - pulse * 0.35 : 0.42 - pulse * 0.18;
      pin.head.scale.setScalar(isSelected ? 1.35 : 1.0);
      pin.headMat.color.setHex(isSelected ? 0xfff1cc : 0xdcb36e);
    });

    // Move route tracer pulses
    pulses.forEach((p) => {
      const u = (t * p.speed + p.offset) % 1;
      p.curve.getPointAt(u, p.tracer.position);
      const fade = Math.sin(u * Math.PI);
      p.tracer.scale.setScalar(0.65 + fade * 0.6);
    });

    renderer.render(scene, camera);
  }

  hideLoader();
  animate();
}

// ========== UI & INTERACTIONS ==========
function initUI() {
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const menuToggle = document.getElementById('menuToggle');
  const navAnchors = document.querySelectorAll('.nav-links a');

  // Sticky navbar transition on scroll
  const onScroll = () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  menuToggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navAnchors.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Active section highlight
  const sections = document.querySelectorAll('main section[id]');
  const secObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach((a) => a.classList.toggle('active', a.dataset.section === id));
        }
      });
    },
    { threshold: 0.3, rootMargin: '-80px 0px -30% 0px' }
  );
  sections.forEach((s) => secObs.observe(s));

  // Gentle scroll reveal on non-filtered editorial blocks
  document.querySelectorAll('.service-card, .step-item, .testimonial-card, .form-card').forEach((el) => {
    el.classList.add('reveal');
  });
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

  // Globe hero chips
  document.querySelectorAll('.globe-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => focusDestinationFn(chip.dataset.dest));
  });

  // Destination filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const destCards = document.querySelectorAll('.dest-card');
  const applyFilter = (region) => {
    filterBtns.forEach((btn) => {
      const active = btn.dataset.filter === region;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    destCards.forEach((card) => {
      const show = region === 'all' || card.dataset.region === region;
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('visible');
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  document.querySelectorAll('[data-quick-filter]').forEach((link) => {
    link.addEventListener('click', () => applyFilter(link.dataset.quickFilter));
  });

  // Modals helpers
  const openModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not(.hidden)').forEach((m) => closeModal(m.id));
    }
  });

  // Quote modal trigger & pre-fill
  const quoteFormWrap = document.getElementById('quoteModalFormWrap');
  const quoteSuccess = document.getElementById('quoteModalSuccess');
  const openQuoteModal = ({ dest = '', travelers = '', date = '' } = {}) => {
    quoteFormWrap.classList.remove('hidden');
    quoteSuccess.classList.add('hidden');
    document.getElementById('mDest').value = dest;
    document.getElementById('mTravelers').value = travelers;
    document.getElementById('mDate').value = date;
    openModal('quoteModal');
  };

  document.getElementById('ctaBtn')?.addEventListener('click', () => openQuoteModal());
  document.getElementById('heroPlanBtn')?.addEventListener('click', () => openQuoteModal());

  // Hero search bar -> opens pre-filled quote modal
  document.getElementById('heroSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = document.getElementById('searchDest').value || 'Asesoría general';
    const date = document.getElementById('searchDate').value;
    const travelers = document.getElementById('searchTravelers').value;
    const style = document.getElementById('searchType').value;
    const note = [date ? `Fecha: ${date}` : '', style].filter(Boolean).join(' · ');
    openQuoteModal({ dest, travelers, date: note });
  });

  // Itinerary detail modal
  let currentItinDest = '';
  const openItinerary = (destId) => {
    const d = DESTINATIONS[destId];
    if (!d) return;
    currentItinDest = d.title;
    const img = document.getElementById('itinImg');
    img.src = d.img;
    img.alt = d.title;
    document.getElementById('itinRegion').textContent = d.region;
    document.getElementById('itinPrice').textContent = `Desde ${d.price}`;
    document.getElementById('itinDuration').textContent = `${d.duration} · ${d.season}`;
    document.getElementById('itinTitle').textContent = d.title;
    document.getElementById('itinSummary').textContent = d.summary;

    const daysList = document.getElementById('itinDays');
    daysList.innerHTML = d.days.map((item) => `<li>${item}</li>`).join('');

    const incList = document.getElementById('itinIncludes');
    incList.innerHTML = d.includes.map((item) => `<li>${item}</li>`).join('');

    openModal('itineraryModal');
  };

  document.getElementById('itinQuoteBtn')?.addEventListener('click', () => {
    closeModal('itineraryModal');
    openQuoteModal({ dest: currentItinDest, travelers: '2 viajeros' });
  });

  document.querySelectorAll('[data-action="itinerary"]').forEach((btn) => {
    btn.addEventListener('click', () => openItinerary(btn.dataset.target));
  });

  document.querySelectorAll('[data-action="globe"]').forEach((btn) => {
    btn.addEventListener('click', () => focusDestinationFn(btn.dataset.target, true));
  });

  // Testimonials carousel
  let tIdx = 0;
  const tQuote = document.getElementById('testimonialQuote');
  const tName = document.getElementById('testimonialName');
  const tTrip = document.getElementById('testimonialTrip');
  const dotsWrap = document.getElementById('testimonialDots');

  const renderDots = () => {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = TESTIMONIALS.map(
      (_, i) => `<button type="button" class="testimonial-dot ${i === tIdx ? 'active' : ''}" aria-label="Ver testimonio ${i + 1}" data-idx="${i}"></button>`
    ).join('');
    dotsWrap.querySelectorAll('.testimonial-dot').forEach((dot) => {
      dot.addEventListener('click', () => setTestimonial(Number(dot.dataset.idx)));
    });
  };

  const setTestimonial = (next) => {
    tIdx = (next + TESTIMONIALS.length) % TESTIMONIALS.length;
    const item = TESTIMONIALS[tIdx];
    tQuote.style.opacity = '0';
    setTimeout(() => {
      tQuote.textContent = item.quote;
      tName.textContent = item.name;
      tTrip.textContent = item.trip;
      tQuote.style.opacity = '1';
    }, 140);
    renderDots();
  };

  document.getElementById('prevTestimonial')?.addEventListener('click', () => setTestimonial(tIdx - 1));
  document.getElementById('nextTestimonial')?.addEventListener('click', () => setTestimonial(tIdx + 1));
  renderDots();

  // Contact form inline validation & feedback (no alert!)
  const contactForm = document.getElementById('contactForm');
  const feedback = document.getElementById('contactFeedback');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailOk || !message) {
      feedback.textContent = 'Por favor completa tu nombre, un correo válido y los detalles de tu viaje.';
      feedback.classList.remove('hidden');
      feedback.classList.add('error');
      return;
    }

    feedback.classList.remove('hidden', 'error');
    feedback.textContent = `Gracias, ${name}. Tu solicitud de demostración para ${document.getElementById('destination').value} fue registrada correctamente.`;
    contactForm.reset();
  });

  // Modal quote form
  document.getElementById('modalForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('mName').value.trim();
    const email = document.getElementById('mEmail').value.trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById('mEmail').focus();
      return;
    }
    quoteFormWrap.classList.add('hidden');
    quoteSuccess.classList.remove('hidden');
    e.target.reset();
  });
}

// Initialize everything
initUI();
initGlobe();
