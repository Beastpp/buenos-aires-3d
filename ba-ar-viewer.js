/* ============================================================================
 *  BUENOS AIRES — Visor Interactivo 3D / 1ra Persona / Hoja AR Impresa
 *  Incluye: Clave de acceso (BA137 / BUENOSAIRES), comparador PLANO 2D flotante
 *  movible y redimensionable (portaled a body, z-index 95), etiquetas toggle,
 *  modo maqueta y modo 1ra persona con techo + spots LED 3000K.
 * ============================================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createMaterials } from './ba-ar-common.js';

const VALID_KEYS = new Set(['BA137', 'BUENOSAIRES']);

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
        <p>Jr. Montemar 137 · Chacarilla del Estanque, Surco.<br/>Ingresa tu clave de acceso comercial.</p>
        <input id="baKeyInput" type="password" placeholder="CLAVE DE ACCESO" autocomplete="off" />
        <button id="baKeyBtn" type="button">Ingresar</button>
        <div class="auth-err" id="baKeyErr"></div>
      </div>`;
    document.body.appendChild(ov);
    const inp = ov.querySelector('#baKeyInput');
    const btn = ov.querySelector('#baKeyBtn');
    const err = ov.querySelector('#baKeyErr');
    const check = () => {
      const val = (inp.value || '').trim().toUpperCase();
      if (VALID_KEYS.has(val)) {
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

function makeDraggablePlano(el) {
  const hdr = el.querySelector('.plano-hdr');
  const rh = el.querySelector('.plano-resize');
  let mode = null, sx = 0, sy = 0, sl = 0, st = 0, sw = 0, sh = 0;

  const startDrag = (e) => {
    if (e.target.closest('button')) return;
    e.stopPropagation();
    const r = el.getBoundingClientRect();
    el.style.left = r.left + 'px';
    el.style.top = r.top + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    mode = 'drag'; sx = e.clientX; sy = e.clientY; sl = r.left; st = r.top;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };
  const startResize = (e) => {
    e.stopPropagation();
    const r = el.getBoundingClientRect();
    el.classList.remove('is-big');
    el.style.left = r.left + 'px';
    el.style.top = r.top + 'px';
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    mode = 'resize'; sx = e.clientX; sy = e.clientY; sw = r.width; sh = r.height;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };
  const onMove = (e) => {
    if (mode === 'drag') {
      const nl = Math.max(4, Math.min(window.innerWidth - 100, sl + (e.clientX - sx)));
      const nt = Math.max(58, Math.min(window.innerHeight - 60, st + (e.clientY - sy)));
      el.style.left = nl + 'px';
      el.style.top = nt + 'px';
    } else if (mode === 'resize') {
      const nw = Math.max(220, Math.min(window.innerWidth - 20, sw + (e.clientX - sx)));
      const nh = Math.max(160, Math.min(window.innerHeight - 80, sh + (e.clientY - sy)));
      el.style.width = nw + 'px';
      el.style.height = nh + 'px';
    }
  };
  const onUp = () => {
    mode = null;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  };
  hdr.addEventListener('pointerdown', startDrag);
  rh.addEventListener('pointerdown', startResize);
}

export async function mountBAUnitViewer(config, buildFn) {
  await ensureAuth();

  const params = new URLSearchParams(location.search);
  const unitDisplay = params.get('unit') || config.defaultUnit;
  document.title = `Dpto. ${unitDisplay} · Maqueta 3D / AR | Proyecto Buenos Aires`;

  // Construir DOM base
  document.body.innerHTML = `
    <div id="viewport"></div>
    <div id="labelsLayer"></div>
    <header class="hud-top">
      <div class="brand-pill">
        <img src="assets/logo-decal-mark.webp" alt="DECAL" />
        <div class="brand-copy">
          <strong>BUENOS AIRES · DPTO. ${unitDisplay}</strong>
          <span>${config.subtitle}</span>
        </div>
      </div>
      <div class="hud-actions">
        <a class="pill-btn" href="index.html">← Maqueta</a>
        <button class="pill-btn is-gold" id="btnPlanoToggle" type="button">Plano 2D</button>
        <button class="pill-btn" id="btnSheet" type="button">Hoja AR</button>
      </div>
    </header>
    <div class="fp-hint" id="fpHint" hidden>1ra Persona · Arrastra para mirar · W/A/S/D o Flechas para caminar</div>
    <nav class="hud-dock">
      <button class="dock-btn is-active" data-mode="maqueta" type="button">Maqueta 3D</button>
      <button class="dock-btn" data-mode="fp" type="button">1ra Persona</button>
      <button class="dock-btn is-active" id="btnLabels" type="button">Etiquetas</button>
      <button class="dock-btn" id="btnRoof" type="button">Techo</button>
      <button class="dock-btn" id="btnReset" type="button">Centrar</button>
    </nav>
  `;

  // Portal de ventana flotante PLANO 2D directamente en document.body (z-index 95)
  const planoEl = document.createElement('aside');
  planoEl.className = 'plano-float';
  planoEl.id = 'planoFloat';
  planoEl.hidden = true;
  planoEl.innerHTML = `
    <div class="plano-hdr">
      <span>PLANO 2D · DPTO. ${unitDisplay}</span>
      <div class="plano-hdr-btns">
        <button class="plano-mini-btn is-active" data-plan="comercial" type="button">Comercial</button>
        <button class="plano-mini-btn" data-plan="acotado" type="button">Acotado</button>
        <button class="plano-mini-btn" id="btnPlanoSize" type="button">50%</button>
        <button class="plano-mini-btn" id="btnPlanoClose" type="button">×</button>
      </div>
    </div>
    <div class="plano-body">
      <img id="planoImg" src="${config.comercialImg}" alt="Plano 2D ${unitDisplay}" />
    </div>
    <div class="plano-resize" title="Arrastra para redimensionar"></div>
  `;
  document.body.appendChild(planoEl);
  makeDraggablePlano(planoEl);

  const planoImg = planoEl.querySelector('#planoImg');
  planoEl.querySelectorAll('[data-plan]').forEach((b) => {
    b.addEventListener('click', () => {
      planoEl.querySelectorAll('[data-plan]').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
      planoImg.src = b.dataset.plan === 'acotado' ? config.acotadoImg : config.comercialImg;
    });
  });
  planoEl.querySelector('#btnPlanoSize').addEventListener('click', () => planoEl.classList.toggle('is-big'));
  planoEl.querySelector('#btnPlanoClose').addEventListener('click', () => { planoEl.hidden = true; });
  document.getElementById('btnPlanoToggle').addEventListener('click', () => { planoEl.hidden = !planoEl.hidden; });

  // Modal Hoja AR (2D impresa)
  document.getElementById('btnSheet').addEventListener('click', () => {
    const m = document.createElement('div');
    m.className = 'ar-sheet-modal';
    m.innerHTML = `
      <div class="ar-sheet-card">
        <header>
          <div>
            <strong style="font-size:15px;">Hoja AR Impresa 2D · Dpto. ${unitDisplay}</strong>
            <div style="font-size:11px;color:#475569;">Proyecto Buenos Aires · Jr. Montemar 137, Surco</div>
          </div>
          <div style="display:flex;gap:8px;">
            <button id="arPrintBtn" style="padding:7px 12px;border-radius:8px;border:none;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;">Imprimir</button>
            <button id="arCloseBtn" style="padding:7px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer;">Cerrar</button>
          </div>
        </header>
        <img src="${config.comercialImg}" alt="Hoja AR ${unitDisplay}" />
        <p style="font-size:11px;color:#475569;margin-top:10px;">Tip: Imprime en formato A4 horizontal para usar como lámina comercial sobre mesa y visualizar la maqueta 3D junto al plano 2D.</p>
      </div>`;
    document.body.appendChild(m);
    m.querySelector('#arCloseBtn').addEventListener('click', () => m.remove());
    m.querySelector('#arPrintBtn').addEventListener('click', () => window.print());
    m.addEventListener('click', (e) => { if (e.target === m) m.remove(); });
  });

  // Escena Three.js
  const container = document.getElementById('viewport');
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xedf0f4);

  const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.08, 180);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minDistance = 2.0;
  controls.maxDistance = 42.0;

  // Iluminación limpia de estudio (sin sombras solares falsas sobre pisos interiores)
  const hemi = new THREE.HemisphereLight(0xfcfdff, 0xe2dbd0, 1.38);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfffaf2, 0.72);
  keyLight.position.set(6, 32, 8);
  keyLight.castShadow = false;
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xdce8f8, 0.45);
  fillLight.position.set(-14, 14, -12);
  scene.add(fillLight);

  // Construir el departamento
  const mats = createMaterials();
  const built = buildFn(mats);
  scene.add(built.root);
  built.ceilingGroup.visible = false; // maqueta abierta por defecto

  // Base blanca limpia estilo maqueta sobre hoja
  const box = new THREE.Box3().setFromObject(built.root);
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.z);
  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(size.x + 3.2, 0.08, size.z + 3.2),
    new THREE.MeshStandardMaterial({ color: 0xf7f8fa, roughness: 0.92 })
  );
  pad.position.set(center.x, -0.10, center.z);
  pad.receiveShadow = true;
  scene.add(pad);

  // Encuadre inicial cenital-elevado frontal
  function resetView() {
    camera.fov = 44;
    camera.updateProjectionMatrix();
    camera.position.set(center.x, Math.max(13.5, maxDim * 1.24), center.z + maxDim * 0.78);
    controls.target.set(center.x, 0.4, center.z);
    controls.enabled = true;
    controls.update();
  }
  resetView();

  // Etiquetas de ambientes
  const labelsLayer = document.getElementById('labelsLayer');
  let showLabels = true;
  const tagEls = built.labels.map((lb) => {
    const d = document.createElement('div');
    d.className = 'room-tag';
    d.innerHTML = `<strong>${lb.text}</strong>${lb.sub ? `<span>${lb.sub}</span>` : ''}`;
    labelsLayer.appendChild(d);
    return { el: d, pos: new THREE.Vector3(...lb.pos) };
  });

  // Navegación 1ra Persona
  let mode = 'maqueta';
  let fpYaw = config.fpYaw ?? 0;
  let fpPitch = -0.05;
  const keys = new Set();
  const fpStart = config.fpStart ?? [center.x, center.z];
  const fpHint = document.getElementById('fpHint');
  const btnRoof = document.getElementById('btnRoof');

  function setMode(m) {
    mode = m;
    document.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('is-active', b.dataset.mode === m));
    if (m === 'fp') {
      controls.enabled = false;
      built.ceilingGroup.visible = true;
      btnRoof.classList.add('is-active');
      fpHint.hidden = false;
      camera.fov = 62;
      camera.updateProjectionMatrix();
      camera.position.set(fpStart[0], 1.62, fpStart[1]);
      fpYaw = config.fpYaw ?? 0;
      fpPitch = -0.04;
      updateFPLook();
    } else {
      fpHint.hidden = true;
      built.ceilingGroup.visible = false;
      btnRoof.classList.remove('is-active');
      resetView();
    }
  }
  function updateFPLook() {
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(fpPitch, fpYaw, 0, 'YXZ'));
    camera.quaternion.copy(q);
  }
  let fpDragging = false, lastX = 0, lastY = 0;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (mode !== 'fp') return;
    fpDragging = true; lastX = e.clientX; lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (mode !== 'fp' || !fpDragging) return;
    fpYaw -= (e.clientX - lastX) * 0.004;
    fpPitch = Math.max(-0.9, Math.min(0.7, fpPitch - (e.clientY - lastY) * 0.003));
    lastX = e.clientX; lastY = e.clientY;
    updateFPLook();
  });
  window.addEventListener('pointerup', () => { fpDragging = false; });
  window.addEventListener('keydown', (e) => keys.add(e.key.toLowerCase()));
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.mode)));
  document.getElementById('btnLabels').addEventListener('click', (e) => {
    showLabels = !showLabels;
    e.currentTarget.classList.toggle('is-active', showLabels);
    labelsLayer.hidden = !showLabels;
  });
  btnRoof.addEventListener('click', () => {
    built.ceilingGroup.visible = !built.ceilingGroup.visible;
    btnRoof.classList.toggle('is-active', built.ceilingGroup.visible);
  });
  document.getElementById('btnReset').addEventListener('click', () => {
    if (mode === 'fp') setMode('fp'); else resetView();
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  const tmpV = new THREE.Vector3();
  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (mode === 'fp') {
      const fwd = new THREE.Vector3(-Math.sin(fpYaw), 0, -Math.cos(fpYaw));
      const right = new THREE.Vector3(Math.cos(fpYaw), 0, -Math.sin(fpYaw));
      const spd = 2.6 * dt;
      if (keys.has('w') || keys.has('arrowup')) camera.position.addScaledVector(fwd, spd);
      if (keys.has('s') || keys.has('arrowdown')) camera.position.addScaledVector(fwd, -spd);
      if (keys.has('d') || keys.has('arrowright')) camera.position.addScaledVector(right, spd);
      if (keys.has('a') || keys.has('arrowleft')) camera.position.addScaledVector(right, -spd);
    } else {
      controls.update();
    }
    renderer.render(scene, camera);
    if (showLabels && mode === 'maqueta') {
      const w = window.innerWidth, h = window.innerHeight;
      for (const t of tagEls) {
        tmpV.copy(t.pos).project(camera);
        if (tmpV.z > 1 || tmpV.z < -1) { t.el.style.display = 'none'; continue; }
        t.el.style.display = 'block';
        t.el.style.left = ((tmpV.x * 0.5 + 0.5) * w) + 'px';
        t.el.style.top = ((-tmpV.y * 0.5 + 0.5) * h) + 'px';
      }
    } else if (mode === 'fp') {
      for (const t of tagEls) t.el.style.display = 'none';
    }
  }
  animate();

  // Hook de auditoría y capturas automatizadas en Edge Headless
  window.__BA_AR_DEBUG__ = {
    setView: (pos, target) => {
      if (mode !== 'maqueta') setMode('maqueta');
      camera.position.set(pos[0], pos[1], pos[2]);
      controls.target.set(target[0], target[1], target[2]);
      controls.update();
    },
    setTopView: (hScale = 1.68) => {
      if (mode !== 'maqueta') setMode('maqueta');
      camera.position.set(center.x, maxDim * hScale, center.z + 0.35);
      controls.target.set(center.x, 0, center.z);
      controls.update();
    },
    setMode,
    setLabels: (v) => { showLabels = !!v; labelsLayer.hidden = !showLabels; },
    setPlanoOpen: (v, tab = 'comercial') => {
      planoEl.hidden = !v;
      if (v) {
        planoImg.src = tab === 'acotado' ? config.acotadoImg : config.comercialImg;
      }
    },
    getBounds: () => ({ center: [center.x, center.y, center.z], size: [size.x, size.y, size.z] }),
    getAudit: () => built.runStrictAudit(),
  };
}
