/* ============================================================================
 *  BUENOS AIRES — Maqueta 3D Completa del Edificio (Jr. Montemar 137, Surco)
 *  Geometría real del terreno (Anteproyecto P04–P09 + Cortes P10–P13 + Elev P14)
 *  Exteriores fieles a fachada: Ladrillo caravista P1-P2, beige+cornisas P3-P6,
 *  barandas metálicas negras con barrotes + jardineras + cielo raso madera LED,
 *  Azotea con cristal templado. Raycasting sobre los 34 departamentos.
 * ============================================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const VALID_KEYS = new Set(['BA137', 'BUENOSAIRES']);
const FLOOR_H = 2.70; // Corte 1-1 a 4-4: 2.45 libre + 0.25 losa

// Catálogo de los 34 departamentos
const UNITS = [
  // Piso 1 (Fase 2)
  { id: '101', floor: 1, block: 'Frontal Sur', dorms: '1 Dorm.', view: 'Jr. Montemar', phase: 2 },
  { id: '102', floor: 1, block: 'Frontal Centro', dorms: '2 Dorm.', view: 'Corredor / Jardín', phase: 2 },
  { id: '103', floor: 1, block: 'Posterior Norte', dorms: '2 Dorm.', view: 'Jardín Interno', phase: 2 },
  { id: '104', floor: 1, block: 'Posterior NE', dorms: '1 Dorm.', view: 'Terraza Esquina', phase: 2 },
  { id: '105', floor: 1, block: 'Posterior SE', dorms: '2 Dorm.', view: 'Patio / Terraza', phase: 2 },
  // Piso 2 (201 Fase 2; 202–205 usan tipología típica Fase 1)
  { id: '201', floor: 2, block: 'Frontal Completo', dorms: '3 Dorm. + Estar', view: 'Jr. Montemar', phase: 2 },
  { id: '202', floor: 2, block: 'Posterior Centro', dorms: '2 Dorm.', view: 'Patio Interno', phase: 1, ar: 'ar-303.html', img: 'assets/ba-303-comercial.webp' },
  { id: '203', floor: 2, block: 'Posterior Norte', dorms: '2 Dorm.', view: 'Terraza Angular', phase: 1, ar: 'ar-304.html', img: 'assets/ba-304-comercial.webp' },
  { id: '204', floor: 2, block: 'Posterior NE', dorms: '1 Dorm.', view: 'Esquina NE', phase: 1, ar: 'ar-305.html', img: 'assets/ba-305-comercial.webp' },
  { id: '205', floor: 2, block: 'Posterior SE', dorms: '2 Dorm.', view: 'Sur-Este', phase: 1, ar: 'ar-306.html', img: 'assets/ba-306-comercial.webp' },
];
// Pisos 3, 4, 5 (18 dptos — TODOS activos en Fase 1)
const TYP_META = [
  ['1', 'Frontal Sur', '3 Dorm.', 'Jr. Montemar', 'ar-301.html', 'assets/ba-301-comercial.webp'],
  ['2', 'Frontal Norte', '3 Dorm.', 'Jr. Montemar', 'ar-302.html', 'assets/ba-302-comercial.webp'],
  ['3', 'Posterior Centro', '2 Dorm.', 'Patio Interno', 'ar-303.html', 'assets/ba-303-comercial.webp'],
  ['4', 'Posterior Norte', '2 Dorm.', 'Terraza Angular', 'ar-304.html', 'assets/ba-304-comercial.webp'],
  ['5', 'Posterior NE', '1 Dorm.', 'Esquina NE', 'ar-305.html', 'assets/ba-305-comercial.webp'],
  ['6', 'Posterior SE', '2 Dorm.', 'Sur-Este', 'ar-306.html', 'assets/ba-306-comercial.webp'],
];
for (const fl of [3, 4, 5]) {
  for (const [n, block, dorms, view, ar, img] of TYP_META) {
    UNITS.push({ id: `${fl}0${n}`, floor: fl, block, dorms, view, phase: 1, ar, img });
  }
}
// Piso 6 (6 Dúplex con Azotea — Fase 3)
for (const [n, block, dorms, view] of TYP_META) {
  UNITS.push({ id: `60${n}`, floor: 6, block: `${block} (Dúplex)`, dorms: `${dorms} + Azotea`, view, phase: 3 });
}

function ensureAuth() {
  if (sessionStorage.getItem('ba_auth') === '1' || new URLSearchParams(location.search).get('preview') === '1') {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const ov = document.createElement('div');
    ov.className = 'auth-overlay';
    ov.innerHTML = `
      <div class="auth-card">
        <img src="assets/logo-decal-white.webp" alt="DECAL Inmobiliaria" />
        <h2>Proyecto Buenos Aires 3D</h2>
        <p>Maqueta interactiva · Jr. Montemar 137<br/>Urb. Chacarilla del Estanque, Santiago de Surco</p>
        <input id="baKeyInput" type="password" placeholder="CLAVE DE ACCESO" autocomplete="off" />
        <button id="baKeyBtn" type="button">Ingresar</button>
        <div class="auth-err" id="baKeyErr"></div>
      </div>`;
    document.body.appendChild(ov);
    const inp = ov.querySelector('#baKeyInput');
    const btn = ov.querySelector('#baKeyBtn');
    const err = ov.querySelector('#baKeyErr');
    const check = () => {
      if (VALID_KEYS.has((inp.value || '').trim().toUpperCase())) {
        sessionStorage.setItem('ba_auth', '1');
        ov.remove();
        resolve();
      } else {
        err.textContent = 'Clave incorrecta. Solicita acceso a tu asesor DECAL.';
      }
    };
    btn.addEventListener('click', check);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    setTimeout(() => inp.focus(), 50);
  });
}

function makeTex(size, fn, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  fn(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export async function startMaqueta() {
  await ensureAuth();

  const container = document.getElementById('viewport');
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xc8d8ea);
  scene.fog = new THREE.Fog(0xc8d8ea, 85, 195);

  const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.2, 260);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minDistance = 14;
  controls.maxDistance = 105;

  // Iluminación Día / Noche
  const hemi = new THREE.HemisphereLight(0xf6f9ff, 0x8d8272, 1.05);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff4df, 1.35);
  sun.position.set(-34, 42, 28);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -40; sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 38; sun.shadow.camera.bottom = -38;
  sun.shadow.camera.far = 140;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xbfd3ee, 0.45);
  fill.position.set(38, 22, -28);
  scene.add(fill);

  // Texturas fachada Buenos Aires
  const brickTex = makeTex(512, (ctx, S) => {
    ctx.fillStyle = '#6c6258'; ctx.fillRect(0, 0, S, S);
    const rows = 14, cols = 4, rh = S / rows, cw = S / cols;
    const tones = ['#7d5642', '#684735', '#8c634b', '#5d4133', '#966f55', '#724c3a'];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * cw * 0.5;
      for (let c = -1; c <= cols; c++) {
        ctx.fillStyle = tones[(r * 7 + c * 5 + 20) % tones.length];
        ctx.fillRect(c * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
      }
    }
  }, 3, 2);

  const woodTex = makeTex(256, (ctx, S) => {
    ctx.fillStyle = '#8b5c34'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = i % 2 ? '#98663b' : '#80532e';
      ctx.fillRect(0, i * (S / 10), S, S / 10 - 2);
      ctx.fillStyle = 'rgba(30,15,5,0.45)';
      ctx.fillRect(0, i * (S / 10) + S / 10 - 2, S, 2);
    }
  }, 2, 1);

  const mats = {
    brick: new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.90 }),
    beige: new THREE.MeshStandardMaterial({ color: 0xc8c0b3, roughness: 0.86 }),
    cornice: new THREE.MeshStandardMaterial({ color: 0xd8d2c6, roughness: 0.80 }),
    darkTrim: new THREE.MeshStandardMaterial({ color: 0x20242a, roughness: 0.38, metalness: 0.65 }),
    woodSoffit: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.66 }),
    winDay: new THREE.MeshPhysicalMaterial({ color: 0x7694a8, roughness: 0.14, metalness: 0.35, transparent: true, opacity: 0.80 }),
    winWarm: new THREE.MeshStandardMaterial({ color: 0xffd79e, emissive: 0xffaa44, emissiveIntensity: 0.0, roughness: 0.2, visible: false }),
    azoteaGlass: new THREE.MeshPhysicalMaterial({ color: 0xbad9e8, roughness: 0.08, transparent: true, opacity: 0.38, side: THREE.DoubleSide }),
    grass: new THREE.MeshStandardMaterial({ color: 0x457135, roughness: 0.94 }),
    foliage: new THREE.MeshStandardMaterial({ color: 0x3b682e, roughness: 0.85 }),
    foliageLight: new THREE.MeshStandardMaterial({ color: 0x568d3e, roughness: 0.82 }),
    planter: new THREE.MeshStandardMaterial({ color: 0x33373d, roughness: 0.8 }),
    asphalt: new THREE.MeshStandardMaterial({ color: 0x363940, roughness: 0.92 }),
    sidewalk: new THREE.MeshStandardMaterial({ color: 0xbcbab5, roughness: 0.88 }),
    neighbor: new THREE.MeshStandardMaterial({ color: 0xe6e4de, roughness: 0.92 }),
    ledWarm: new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffbe60, emissiveIntensity: 0.25, roughness: 0.2 }),
    roofSlab: new THREE.MeshStandardMaterial({ color: 0xb4afa6, roughness: 0.9 }),
    trunk: new THREE.MeshStandardMaterial({ color: 0x5b422d, roughness: 0.92 }),
    highlight: new THREE.MeshStandardMaterial({ color: 0xd9a952, emissive: 0xd9a952, emissiveIntensity: 0.55, transparent: true, opacity: 0.38, depthWrite: false }),
  };

  // Centrar terreno real: SW=(0,0) → shift (-21, 0, +13)
  const world = new THREE.Group();
  world.position.set(-20.5, 0, 13.5);
  scene.add(world);

  // Terreno real + calle Jr. Montemar (al Oeste, X < 0)
  const ground = new THREE.Mesh(new THREE.BoxGeometry(190, 0.2, 190), mats.grass);
  ground.position.set(20, -0.18, -14);
  ground.receiveShadow = true;
  world.add(ground);

  const road = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.08, 120), mats.asphalt);
  road.position.set(-8.0, -0.06, -12);
  road.receiveShadow = true;
  world.add(road);
  // Líneas de pista
  for (let z = -60; z < 40; z += 5.5) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.09, 2.6), new THREE.MeshStandardMaterial({ color: 0xeae8e2 }));
    dash.position.set(-8.0, -0.05, z);
    world.add(dash);
  }
  const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 120), mats.sidewalk);
  sidewalk.position.set(-1.15, -0.03, -12);
  sidewalk.receiveShadow = true;
  world.add(sidewalk);

  // Losa base trapezoidal del terreno real (Anteproyecto P06)
  const lotPts = [[0, 0], [36.2, 0], [44.8, -35.1], [0, -14.9]];
  const lotShape = new THREE.Shape();
  lotPts.forEach(([x, z], i) => i ? lotShape.lineTo(x, -z) : lotShape.moveTo(x, -z));
  lotShape.closePath();
  const lotGeo = new THREE.ExtrudeGeometry(lotShape, { depth: 0.12, bevelEnabled: false });
  lotGeo.rotateX(-Math.PI / 2);
  const lotMesh = new THREE.Mesh(lotGeo, mats.sidewalk);
  lotMesh.position.y = -0.06;
  lotMesh.receiveShadow = true;
  world.add(lotMesh);

  // Volúmenes blancos vecinos referenciales (más bajos/atrás para lucir Ladrillo P1 y Lobby)
  const neighSouth = new THREE.Mesh(new THREE.BoxGeometry(31, 3.0, 9), mats.neighbor);
  neighSouth.position.set(19.5, 1.5, 5.0);
  neighSouth.receiveShadow = true;
  world.add(neighSouth);
  const neighNorth = new THREE.Mesh(new THREE.BoxGeometry(10, 3.2, 11), mats.neighbor);
  neighNorth.position.set(5, 1.6, -22.5);
  neighNorth.rotation.y = 0.42;
  world.add(neighNorth);

  // Corredor peatonal ajardinado + Jardín delantero (P1)
  const frontGarden = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.35, 3.6), mats.grass);
  frontGarden.position.set(4.5, 0.18, -11.5);
  frontGarden.rotation.y = 0.25;
  world.add(frontGarden);

  function addTree(x, z, h = 5.4, r = 1.9) {
    const g = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, h * 0.55, 8), mats.trunk);
    tr.position.y = h * 0.275; tr.castShadow = true; g.add(tr);
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(new THREE.DodecahedronGeometry(r * (0.72 + (i % 2) * 0.22), 1), i % 2 ? mats.foliageLight : mats.foliage);
      f.position.set(Math.cos(i * 1.5) * 0.6, h * 0.62 + (i % 2) * 0.5, Math.sin(i * 1.5) * 0.6);
      f.castShadow = true; g.add(f);
    }
    g.position.set(x, 0, z);
    world.add(g);
  }
  addTree(2.0, -10.2, 5.6, 1.85);
  addTree(-4.5, 11.5, 8.2, 3.1);
  addTree(-4.5, -24.5, 7.6, 2.8);

  // Helper baranda metálica negra con barrotes verticales + jardinera colgante
  function addMetalBalcony(parent, x1, z1, x2, z2, y, planter = true) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const g = new THREE.Group();
    g.position.set((x1 + x2) * 0.5, y, (z1 + z2) * 0.5);
    g.rotation.y = -Math.atan2(dz, dx);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(len, 0.05, 0.06), mats.darkTrim);
    rail.position.y = 1.05; g.add(rail);
    const n = Math.max(3, Math.floor(len / 0.24));
    for (let i = 0; i <= n; i++) {
      const bx = -len * 0.5 + (i / n) * len;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.96, 0.025), mats.darkTrim);
      bar.position.set(bx, 0.56, 0); g.add(bar);
    }
    if (planter) {
      const pL = len * 0.78;
      const pBox = new THREE.Mesh(new THREE.BoxGeometry(pL, 0.24, 0.30), mats.planter);
      pBox.position.set(0, 0.88, 0.14); g.add(pBox);
      const bushes = Math.max(3, Math.floor(pL / 0.65));
      for (let i = 0; i < bushes; i++) {
        const bx = -pL * 0.42 + (i / (bushes - 1 || 1)) * pL * 0.84;
        const lf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + (i % 2) * 0.06, 0), i % 2 ? mats.foliageLight : mats.foliage);
        lf.position.set(bx, 1.08, 0.18);
        lf.scale.set(1.2, 0.85, 0.9);
        g.add(lf);
      }
    }
    parent.add(g);
  }

  // Helper cielo raso de madera + spots LED cálidos bajo balcones
  function addBalconySoffit(parent, cx, cz, w, d, y, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(cx, y, cz); g.rotation.y = rotY;
    const sf = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, d), mats.woodSoffit);
    g.add(sf);
    const n = Math.max(2, Math.floor(Math.max(w, d) / 2.2));
    for (let i = 0; i < n; i++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.09, 10), mats.ledWarm);
      if (w >= d) sp.position.set(-w * 0.32 + (i / (n - 1 || 1)) * w * 0.64, -0.02, 0);
      else sp.position.set(0, -0.02, -d * 0.32 + (i / (n - 1 || 1)) * d * 0.64);
      g.add(sp);
    }
    parent.add(g);
  }

  // Malla interactiva por departamento (para raycasting + resaltado)
  const hitMeshes = [];
  const unitHighlightMap = new Map();
  function registerUnitBox(unitId, cx, cy, cz, w, h, d, rotY = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.highlight.clone());
    m.position.set(cx, cy, cz);
    m.rotation.y = rotY;
    m.material.opacity = 0;
    m.userData = { unitId };
    world.add(m);
    hitMeshes.push(m);
    if (!unitHighlightMap.has(unitId)) unitHighlightMap.set(unitId, []);
    unitHighlightMap.get(unitId).push(m);
  }

  // =========================================================================
  // 1. BLOQUE FRONTAL (Pisos 1–6 + Azotea, fiel a fachada-dia.webp)
  // =========================================================================
  const frontGroup = new THREE.Group();
  world.add(frontGroup);
  for (let fl = 1; fl <= 6; fl++) {
    const y0 = (fl - 1) * FLOOR_H;
    const mat = fl <= 2 ? mats.brick : mats.beige;
    // Cuerpo principal frontal
    const body = new THREE.Mesh(new THREE.BoxGeometry(19.6, FLOOR_H, 10.6), mat);
    body.position.set(13.0, y0 + FLOOR_H * 0.5, -5.3);
    body.castShadow = true; body.receiveShadow = true;
    frontGroup.add(body);
    // Ala retranqueada norte (x=10..22.5, z=-12.5..-10.6)
    const wing = new THREE.Mesh(new THREE.BoxGeometry(12.2, FLOOR_H, 2.2), mat);
    wing.position.set(16.6, y0 + FLOOR_H * 0.5, -11.6);
    wing.castShadow = true; wing.receiveShadow = true;
    frontGroup.add(wing);

    // Cornisa / borde de losa
    const slab = new THREE.Mesh(new THREE.BoxGeometry(20.4, fl === 2 || fl === 6 ? 0.34 : 0.22, 11.4), mats.cornice);
    slab.position.set(12.8, y0 + FLOOR_H, -5.3);
    slab.castShadow = true; slab.receiveShadow = true;
    frontGroup.add(slab);

    // Fachada Oeste (Jr. Montemar): 3 vanos de balcones con cielo raso de madera + barandas negras
    if (fl >= 2) {
      // Losa balcón
      const bSlab = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 10.8), mat);
      bSlab.position.set(2.45, y0 + 0.11, -5.3);
      frontGroup.add(bSlab);
      // Columnas divisorias de los 3 tramos
      for (const pz of [-10.5, -6.9, -3.3, -0.1]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.45, FLOOR_H, 0.42), mat);
        col.position.set(1.78, y0 + FLOOR_H * 0.5, pz);
        col.castShadow = true; frontGroup.add(col);
      }
      // Ventanales interiores iluminables + cielos rasos madera + barandas negras
      for (const bz of [-8.7, -5.1, -1.7]) {
        const wPane = new THREE.Mesh(new THREE.PlaneGeometry(3.15, 2.15), mats.winDay);
        wPane.position.set(3.18, y0 + 1.25, bz);
        wPane.rotation.y = -Math.PI / 2;
        frontGroup.add(wPane);
        const wGlow = new THREE.Mesh(new THREE.PlaneGeometry(3.05, 2.05), mats.winWarm);
        wGlow.position.set(3.14, y0 + 1.25, bz);
        wGlow.rotation.y = -Math.PI / 2;
        frontGroup.add(wGlow);
        addBalconySoffit(frontGroup, 2.48, bz, 1.45, 3.25, y0 + FLOOR_H - 0.12);
      }
      addMetalBalcony(frontGroup, 1.72, -10.3, 1.72, -7.1, y0 + 0.18, fl % 2 === 1);
      addMetalBalcony(frontGroup, 1.72, -6.7, 1.72, -3.5, y0 + 0.18, true);
      addMetalBalcony(frontGroup, 1.72, -3.1, 1.72, -0.3, y0 + 0.18, fl % 2 === 0);
    } else {
      // Piso 1: Lobby cálido en madera + ingreso vehicular oscuro + reja lateral
      const lobbyGlow = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.35, 4.1), mats.winWarm);
      lobbyGlow.position.set(3.15, 1.2, -5.0); frontGroup.add(lobbyGlow);
      const lobbyWood = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 4.3), mats.woodSoffit);
      lobbyWood.position.set(2.45, 2.48, -5.0); frontGroup.add(lobbyWood);
      const garage = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.35, 3.0), new THREE.MeshStandardMaterial({ color: 0x16191e, roughness: 0.9 }));
      garage.position.set(2.9, 1.18, -1.6); frontGroup.add(garage);
      addMetalBalcony(frontGroup, 1.72, -10.3, 1.72, -7.1, 0.18, false);
    }

    // Volúmenes clicables Bloque Frontal
    if (fl === 1) {
      registerUnitBox('101', 7.5, y0 + 1.35, -3.8, 9.2, 2.55, 6.2);
      registerUnitBox('102', 17.5, y0 + 1.35, -8.0, 9.6, 2.55, 6.5);
    } else if (fl === 2) {
      registerUnitBox('201', 12.2, y0 + 1.35, -5.5, 19.8, 2.55, 11.2);
    } else {
      registerUnitBox(`${fl}01`, 12.2, y0 + 1.35, -2.5, 20.0, 2.55, 5.2);
      registerUnitBox(`${fl}02`, 12.2, y0 + 1.35, -8.2, 20.0, 2.55, 5.4);
    }
  }

  // Azotea Frontal (Cristal templado + vegetación perimetral)
  const roofY = 6 * FLOOR_H;
  const frGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.22, 11.0), mats.azoteaGlass);
  frGlass.position.set(2.05, roofY + 0.72, -5.3); frontGroup.add(frGlass);
  const frGlassN = new THREE.Mesh(new THREE.BoxGeometry(19.6, 1.22, 0.08), mats.azoteaGlass);
  frGlassN.position.set(12.2, roofY + 0.72, -10.8); frontGroup.add(frGlassN);
  for (let i = 0; i < 9; i++) {
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + (i % 2) * 0.16, 0), i % 2 ? mats.foliageLight : mats.foliage);
    bush.position.set(2.9, roofY + 0.65, -9.8 + i * 1.15);
    frontGroup.add(bush);
  }
  const frStar1 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.3, 4.8), mats.beige);
  frStar1.position.set(10.5, roofY + 1.15, -3.5); frStar1.castShadow = true; frontGroup.add(frStar1);
  const frStar2 = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.3, 4.5), mats.beige);
  frStar2.position.set(14.5, roofY + 1.15, -9.0); frStar2.castShadow = true; frontGroup.add(frStar2);

  // =========================================================================
  // 2. BLOQUE POSTERIOR (Pisos 1–6 + Azotea, geometría real + ángulo -24.89°)
  // =========================================================================
  const backGroup = new THREE.Group();
  world.add(backGroup);
  const ANG_N = -24.89 * Math.PI / 180;
  for (let fl = 1; fl <= 6; fl++) {
    const y0 = (fl - 1) * FLOOR_H;
    const mat = fl <= 2 ? mats.brick : mats.beige;

    // Cuerpo Sur-Centro (303 + 306)
    const bc1 = new THREE.Mesh(new THREE.BoxGeometry(15.2, FLOOR_H, 16.5), mat);
    bc1.position.set(31.2, y0 + FLOOR_H * 0.5, -8.5);
    bc1.castShadow = true; bc1.receiveShadow = true;
    backGroup.add(bc1);
    const bcSlab1 = new THREE.Mesh(new THREE.BoxGeometry(15.8, fl === 2 || fl === 6 ? 0.34 : 0.22, 17.0), mats.cornice);
    bcSlab1.position.set(31.2, y0 + FLOOR_H, -8.5);
    backGroup.add(bcSlab1);

    // Ala Norte angulada -24.89° (304 + 305)
    const wingN = new THREE.Mesh(new THREE.BoxGeometry(16.2, FLOOR_H, 9.2), mat);
    wingN.position.set(32.5, y0 + FLOOR_H * 0.5, -24.5);
    wingN.rotation.y = -ANG_N;
    wingN.castShadow = true; wingN.receiveShadow = true;
    backGroup.add(wingN);
    const wingNSlab = new THREE.Mesh(new THREE.BoxGeometry(16.8, fl === 2 || fl === 6 ? 0.34 : 0.22, 9.8), mats.cornice);
    wingNSlab.position.set(32.5, y0 + FLOOR_H, -24.5);
    wingNSlab.rotation.y = -ANG_N;
    backGroup.add(wingNSlab);

    // Ventanas + barandas negras lado Oeste y Este Bloque Posterior
    if (fl >= 2) {
      for (const bz of [-14.2, -10.5, -6.5]) {
        const wP = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.05), mats.winDay);
        wP.position.set(23.54, y0 + 1.25, bz); wP.rotation.y = -Math.PI / 2; backGroup.add(wP);
        const wG = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.9), mats.winWarm);
        wG.position.set(23.50, y0 + 1.25, bz); wG.rotation.y = -Math.PI / 2; backGroup.add(wG);
        const wE = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.65), mats.winDay);
        wE.position.set(38.84, y0 + 1.35, bz); wE.rotation.y = Math.PI / 2; backGroup.add(wE);
      }
      // Ventanas Norte ala angulada (304/305)
      for (const off of [-5.2, -0.5, 4.2]) {
        const wx = 32.5 + off * Math.cos(ANG_N) + 4.65 * Math.sin(ANG_N);
        const wz = -24.5 + off * Math.sin(ANG_N) - 4.65 * Math.cos(ANG_N);
        const wN = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 1.65), mats.winDay);
        wN.position.set(wx, y0 + 1.32, wz);
        wN.rotation.y = -ANG_N + Math.PI;
        backGroup.add(wN);
      }
      addMetalBalcony(backGroup, 23.1, -16.2, 23.1, -12.6, y0 + 0.18, true);
      addMetalBalcony(backGroup, 24.4, -27.2, 26.8, -22.2, y0 + 0.18, true);
    }

    // Volúmenes clicables Bloque Posterior
    if (fl === 1) {
      registerUnitBox('103', 29.0, y0 + 1.35, -21.5, 9.5, 2.55, 7.0, -ANG_N);
      registerUnitBox('104', 36.5, y0 + 1.35, -26.0, 7.8, 2.55, 7.2, -ANG_N);
      registerUnitBox('105', 32.5, y0 + 1.35, -7.8, 11.2, 2.55, 9.5);
    } else {
      const n3 = fl === 2 ? '202' : `${fl}03`;
      const n4 = fl === 2 ? '203' : `${fl}04`;
      const n5 = fl === 2 ? '204' : `${fl}05`;
      const n6 = fl === 2 ? '205' : `${fl}06`;
      registerUnitBox(n3, 29.2, y0 + 1.35, -14.8, 11.6, 2.55, 6.2);
      registerUnitBox(n4, 30.2, y0 + 1.35, -24.5, 11.0, 2.55, 6.6, -ANG_N);
      registerUnitBox(n5, 37.8, y0 + 1.35, -24.0, 7.2, 2.55, 8.2, 0.24);
      registerUnitBox(n6, 33.2, y0 + 1.35, -6.5, 10.6, 2.55, 10.2);
    }
  }

  // Azotea Posterior (Cristal templado + estar)
  const bGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.22, 16.5), mats.azoteaGlass);
  bGlass.position.set(23.8, roofY + 0.72, -8.5); backGroup.add(bGlass);
  const bStar = new THREE.Mesh(new THREE.BoxGeometry(8.5, 2.3, 6.5), mats.beige);
  bStar.position.set(32.5, roofY + 1.15, -16.5); bStar.castShadow = true; backGroup.add(bStar);

  // =========================================================================
  // 3. UI Interactiva: Pisos, Selección, Día/Noche, Foto Fachada
  // =========================================================================
  let currentFloor = 3;
  let selectedUnit = null;
  let isNight = false;

  const floorTabs = document.getElementById('floorTabs');
  const unitList = document.getElementById('unitList');
  const unitPopup = document.getElementById('unitPopup');
  const sidePanel = document.getElementById('sidePanel');

  function setNight(night) {
    isNight = night;
    document.getElementById('btnNight').classList.toggle('is-active', night);
    if (night) {
      scene.background = new THREE.Color(0x16223c);
      scene.fog = new THREE.Fog(0x16223c, 80, 190);
      hemi.intensity = 0.42; sun.intensity = 0.30; fill.intensity = 0.30;
      mats.winWarm.emissiveIntensity = 1.65;
      mats.winWarm.opacity = 0.92; mats.winWarm.transparent = true;
      mats.winWarm.visible = true;
      mats.ledWarm.emissiveIntensity = 2.8;
      renderer.toneMappingExposure = 1.15;
    } else {
      scene.background = new THREE.Color(0xc8d8ea);
      scene.fog = new THREE.Fog(0xc8d8ea, 85, 195);
      hemi.intensity = 1.05; sun.intensity = 1.35; fill.intensity = 0.45;
      mats.winWarm.emissiveIntensity = 0.0;
      mats.winWarm.visible = false;
      mats.ledWarm.emissiveIntensity = 0.25;
      renderer.toneMappingExposure = 1.05;
    }
  }

  function highlightUnit(unitId) {
    for (const [id, meshes] of unitHighlightMap.entries()) {
      for (const m of meshes) m.material.opacity = id === unitId ? 0.55 : 0;
    }
  }

  function selectUnit(u) {
    selectedUnit = u;
    if (!u) { highlightUnit(null); unitPopup.hidden = true; return; }
    if (currentFloor !== u.floor) { currentFloor = u.floor; renderFloorTabs(); renderUnitList(); }
    highlightUnit(u.id);
    unitList.querySelectorAll('.unit-card').forEach((c) => c.classList.toggle('is-selected', c.dataset.id === u.id));
    const imgEl = unitPopup.querySelector('#popupImg');
    if (u.img) { imgEl.src = u.img; imgEl.hidden = false; } else { imgEl.hidden = true; }
    unitPopup.querySelector('#popupTitle').textContent = `Dpto. ${u.id}`;
    unitPopup.querySelector('#popupMeta').textContent = `${u.block} · ${u.dorms} · ${u.view}`;
    const btn = unitPopup.querySelector('#popupEnter');
    if (u.phase === 1 && u.ar) {
      btn.href = `${u.ar}?unit=${u.id}`;
      btn.textContent = 'Ingresar al Dpto. 3D / AR →';
      btn.classList.remove('is-disabled');
    } else {
      btn.removeAttribute('href');
      btn.textContent = `En preparación (Fase ${u.phase})`;
      btn.classList.add('is-disabled');
    }
    unitPopup.hidden = false;
  }

  function renderFloorTabs() {
    floorTabs.innerHTML = '';
    for (let fl = 1; fl <= 6; fl++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ftab' + (fl === currentFloor ? ' is-active' : '');
      b.textContent = `P${fl}`;
      b.addEventListener('click', () => { currentFloor = fl; renderFloorTabs(); renderUnitList(); });
      floorTabs.appendChild(b);
    }
  }

  function renderUnitList() {
    unitList.innerHTML = '';
    for (const u of UNITS.filter((x) => x.floor === currentFloor)) {
      const c = document.createElement('button');
      c.type = 'button';
      c.className = 'unit-card' + (selectedUnit?.id === u.id ? ' is-selected' : '');
      c.dataset.id = u.id;
      c.innerHTML = `<div><strong>Dpto. ${u.id}</strong><small>${u.block} · ${u.dorms}</small></div>
        <span class="badge ${u.phase === 1 ? 'ok' : 'soon'}">${u.phase === 1 ? '3D / AR' : 'Fase ' + u.phase}</span>`;
      c.addEventListener('click', () => selectUnit(u));
      unitList.appendChild(c);
    }
  }

  renderFloorTabs();
  renderUnitList();

  // Raycasting clic en edificio
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let downX = 0, downY = 0;
  renderer.domElement.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
    ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
    ptr.y = -(e.clientY / window.innerHeight) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    const hits = ray.intersectObjects(hitMeshes, false);
    if (hits.length) {
      const u = UNITS.find((x) => x.id === hits[0].object.userData.unitId);
      if (u) selectUnit(u);
    }
  });

  // Cámara presets
  function setPreset(name) {
    if (name === 'front') { camera.position.set(-45, 11.5, 18); controls.target.set(0, 8.6, 5); }
    else if (name === 'aerial') { camera.position.set(-34, 42, 34); controls.target.set(2, 5, 0); }
    else if (name === 'back') { camera.position.set(42, 26, -34); controls.target.set(9, 7, -2); }
    controls.update();
  }
  setPreset('front');

  document.getElementById('btnFront').addEventListener('click', () => setPreset('front'));
  document.getElementById('btnAerial').addEventListener('click', () => setPreset('aerial'));
  document.getElementById('btnBack').addEventListener('click', () => setPreset('back'));
  document.getElementById('btnNight').addEventListener('click', () => setNight(!isNight));
  document.getElementById('btnPanel').addEventListener('click', () => sidePanel.classList.toggle('is-collapsed'));
  unitPopup.querySelector('#popupClose').addEventListener('click', () => selectUnit(null));

  const photoModal = document.getElementById('photoModal');
  const photoImg = document.getElementById('photoImg');
  document.getElementById('btnPhoto').addEventListener('click', () => {
    photoImg.src = isNight ? 'assets/fachada-noche.webp' : 'assets/fachada-dia.webp';
    photoModal.hidden = false;
  });
  document.getElementById('photoClose').addEventListener('click', () => { photoModal.hidden = true; });
  photoModal.addEventListener('click', (e) => { if (e.target === photoModal) photoModal.hidden = true; });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  // Hook de verificación en Edge Headless
  window.__BA_MAQUETA_DEBUG__ = {
    setPreset,
    setNight,
    selectUnit: (id) => selectUnit(UNITS.find((x) => x.id === id) || null),
    setPanelCollapsed: (v) => sidePanel.classList.toggle('is-collapsed', !!v),
  };
}
