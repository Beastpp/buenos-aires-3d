/* ============================================================================
 *  BUENOS AIRES (DECAL Properties S.A.C.) — Motor Geométrico 3D Compartido
 *  Soporta muros, zócalos, puertas, ventanas, mamparas y barandas en CUALQUIER
 *  ángulo (esencial para unidades 304, 305 y 306 del Jr. Montemar 137).
 *  Acabados Exteriores: Buenos Aires (ladrillo caravista P1-2, beige P3-6,
 *    barandas metálicas negras con barrotes + cielo raso madera + jardineras)
 *  Acabados Interiores: Estándar MIAMI (SPC roble, porcelanato gris 60x60,
 *    cerámico marfil 60x60, melamina madera + cuarzo blanco + muebles altos
 *    blancos 0.24 m solo sobre mostradores, NUNCA sobre refrigerador).
 * ============================================================================ */
import * as THREE from 'three';

export const WALL_H = 2.45;       // Corte 1-1 a 4-4: altura libre P1-P6 = 2.45 m
export const SLAB_T = 0.25;       // Losa = 0.25 m (piso a piso = 2.70 m)
export const EXT_T = 0.15;        // Muro exterior CAD = 0.15 m
export const INT_T = 0.12;        // Tabique interior CAD = 0.12 m
export const ZOC_H = 0.09;        // Zócalo h = 9 cm
export const ZOC_T = 0.015;       // Espesor zócalo = 1.5 cm
export const ZOC_GAP = 0.001;     // Holgura mínima 1 mm: zócalo 100% pegado al muro sin z-fighting

// ----------------------------------------------------------------------------
// 1. Generadores de Texturas Procedurales Limpias (sin artefactos ni manchas)
// ----------------------------------------------------------------------------
function makeCanvasTex(size, drawFn, repX = 1, repY = 1, isSRGB = true) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  drawFn(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repX, repY);
  if (isSRGB) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function createMaterials() {
  // Piso SPC Roble Cálido (Sala-Comedor, Pasillos, Dormitorios)
  const spcTex = makeCanvasTex(512, (ctx, S) => {
    ctx.fillStyle = '#c9a679';
    ctx.fillRect(0, 0, S, S);
    const rows = 8;
    const rh = S / rows;
    const shades = ['#cca87c', '#c39e71', '#d1b085', '#bc9669', '#cba77a', '#c5a073'];
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      const offset = (r % 3) * 170;
      for (let b = -1; b < 3; b++) {
        const x = b * 256 + offset;
        ctx.fillStyle = shades[(r * 3 + b + 6) % shades.length];
        ctx.fillRect(x, y, 256, rh);
        // vetas sutiles
        for (let g = 0; g < 16; g++) {
          ctx.fillStyle = g % 2 ? 'rgba(95,62,32,0.06)' : 'rgba(255,240,210,0.05)';
          ctx.fillRect(x, y + (g * rh) / 16, 256, 2);
        }
        ctx.strokeStyle = 'rgba(85,56,30,0.22)';
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x + 0.5, y + 0.5, 255, rh - 1);
      }
    }
  }, 2.2, 2.2);

  // Porcelanato Gris 60x60 (Baños y Terrazas)
  const grayTileTex = makeCanvasTex(512, (ctx, S) => {
    ctx.fillStyle = '#b4b8bc';
    ctx.fillRect(0, 0, S, S);
    const n = 2; const tw = S / n;
    const tones = ['#b9bdc1', '#afb4b8', '#b5b9bd', '#b1b5b9'];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        ctx.fillStyle = tones[(r * 2 + c) % 4];
        ctx.fillRect(c * tw + 2, r * tw + 2, tw - 4, tw - 4);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.moveTo(c * tw + (i * 42) % tw, r * tw + 6);
          ctx.quadraticCurveTo(c * tw + tw * 0.5, r * tw + tw * 0.4 + i * 12, c * tw + tw - 8, r * tw + (i * 38 + 40) % tw);
          ctx.stroke();
        }
      }
    }
    ctx.strokeStyle = '#7e8388';
    ctx.lineWidth = 3;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * tw, 0); ctx.lineTo(i * tw, S); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * tw); ctx.lineTo(S, i * tw); ctx.stroke();
    }
  }, 2.6, 2.6);

  // Cerámico Marfil 60x60 (Cocina / Lavandería)
  const ivoryTileTex = makeCanvasTex(512, (ctx, S) => {
    ctx.fillStyle = '#ebe5d9';
    ctx.fillRect(0, 0, S, S);
    const n = 2; const tw = S / n;
    const tones = ['#efeae0', '#e8e1d4', '#ece6da', '#e6dfd1'];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        ctx.fillStyle = tones[(r * 2 + c) % 4];
        ctx.fillRect(c * tw + 2, r * tw + 2, tw - 4, tw - 4);
      }
    }
    ctx.strokeStyle = '#c8bfb0';
    ctx.lineWidth = 2.6;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * tw, 0); ctx.lineTo(i * tw, S); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * tw); ctx.lineTo(S, i * tw); ctx.stroke();
    }
  }, 2.6, 2.6);

  // Melamina Madera (Muebles bajos cocina, closet, veladores, vanitorios)
  const melamineTex = makeCanvasTex(256, (ctx, S) => {
    ctx.fillStyle = '#9c7148';
    ctx.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? 'rgba(65,42,20,0.12)' : 'rgba(220,185,140,0.08)';
      ctx.fillRect(0, y, S, 2);
    }
  }, 1, 1);

  // Ladrillo Caravista (Fachada exterior Buenos Aires P1-P2)
  const brickTex = makeCanvasTex(512, (ctx, S) => {
    ctx.fillStyle = '#6f655c';
    ctx.fillRect(0, 0, S, S);
    const rows = 12, cols = 4;
    const rh = S / rows, cw = S / cols;
    const tones = ['#7d5642', '#6a4836', '#8d644c', '#5e4234', '#946e54', '#724d3b'];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        ctx.fillStyle = tones[(r * 7 + c * 3 + 12) % tones.length];
        ctx.fillRect(c * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
      }
    }
  }, 2, 2);

  // Cielo Raso Madera (balcones Buenos Aires)
  const woodSoffitTex = makeCanvasTex(256, (ctx, S) => {
    ctx.fillStyle = '#8b5e38';
    ctx.fillRect(0, 0, S, S);
    const slats = 12; const sw = S / slats;
    for (let i = 0; i < slats; i++) {
      ctx.fillStyle = i % 2 ? '#91633c' : '#835733';
      ctx.fillRect(i * sw + 1, 0, sw - 2, S);
      ctx.fillStyle = 'rgba(40,22,8,0.45)';
      ctx.fillRect(i * sw, 0, 2, S);
    }
  }, 2, 2);

  // Pasto Natural (jardineras)
  const grassTex = makeCanvasTex(256, (ctx, S) => {
    ctx.fillStyle = '#3f6a34';
    ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 650; i++) {
      const x = (i * 73) % S, y = (i * 137) % S;
      ctx.fillStyle = i % 3 === 0 ? '#558742' : i % 3 === 1 ? '#2f5327' : '#65964a';
      ctx.fillRect(x, y, 4, 8);
    }
  }, 2, 2);

  // Alfombra suave sala
  const rugTex = makeCanvasTex(256, (ctx, S) => {
    ctx.fillStyle = '#dcd5c8';
    ctx.fillRect(0, 0, S, S);
    for (let y = 0; y < S; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(130,118,100,0.08)' : 'rgba(255,252,245,0.09)';
      ctx.fillRect(0, y, S, 2);
    }
    ctx.strokeStyle = 'rgba(120,108,92,0.28)';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, S - 20, S - 20);
  }, 1, 1);

  // Cerámico Blanco/Gris suave de muros de baño
  const bathWallTex = makeCanvasTex(256, (ctx, S) => {
    ctx.fillStyle = '#eceef0';
    ctx.fillRect(0, 0, S, S);
    const rows = 4, cols = 2, rh = S / rows, cw = S / cols;
    ctx.strokeStyle = '#d3d7dc';
    ctx.lineWidth = 2;
    for (let r = 0; r <= rows; r++) {
      ctx.beginPath(); ctx.moveTo(0, r * rh); ctx.lineTo(S, r * rh); ctx.stroke();
    }
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cw + off;
        ctx.beginPath(); ctx.moveTo(x, r * rh); ctx.lineTo(x, (r + 1) * rh); ctx.stroke();
      }
    }
  }, 2, 2);

  return {
    floorSPC: new THREE.MeshStandardMaterial({ map: spcTex, roughness: 0.56, metalness: 0.04 }),
    floorBath: new THREE.MeshStandardMaterial({ map: grayTileTex, roughness: 0.44, metalness: 0.06 }),
    floorKitchen: new THREE.MeshStandardMaterial({ map: ivoryTileTex, roughness: 0.38, metalness: 0.04 }),
    floorTerrace: new THREE.MeshStandardMaterial({ map: grayTileTex, roughness: 0.62, metalness: 0.02 }),
    wallInt: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.88, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }),
    wallExtBeige: new THREE.MeshStandardMaterial({ color: 0xc8c0b4, roughness: 0.86, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 }),
    wallExtBrick: new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.90, metalness: 0.02 }),
    wallCutTop: new THREE.MeshStandardMaterial({ color: 0x3b3f46, roughness: 0.85, metalness: 0.0 }),
    wallTileBath: new THREE.MeshStandardMaterial({ map: bathWallTex, roughness: 0.38, metalness: 0.02 }),
    ceiling: new THREE.MeshStandardMaterial({ color: 0xfaf8f4, roughness: 0.92, side: THREE.DoubleSide }),
    woodSoffit: new THREE.MeshStandardMaterial({ map: woodSoffitTex, roughness: 0.68 }),
    zocalo: new THREE.MeshStandardMaterial({ color: 0x8b6239, roughness: 0.52 }),
    doorWood: new THREE.MeshStandardMaterial({ color: 0x8a5d38, roughness: 0.50 }),
    doorMain: new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.46 }),
    frameBlack: new THREE.MeshStandardMaterial({ color: 0x1b1e23, roughness: 0.36, metalness: 0.65 }),
    metalDark: new THREE.MeshStandardMaterial({ color: 0x22262c, roughness: 0.38, metalness: 0.72 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd4d8dd, roughness: 0.20, metalness: 0.88 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0xc8e1ec, roughness: 0.08, metalness: 0.05,
      transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide
    }),
    showerGlass: new THREE.MeshPhysicalMaterial({
      color: 0xd4e9f0, roughness: 0.06, metalness: 0.05,
      transparent: true, opacity: 0.40, depthWrite: false, side: THREE.DoubleSide
    }),
    mirror: new THREE.MeshStandardMaterial({ color: 0xdde5ea, roughness: 0.08, metalness: 0.92 }),
    ledWarm: new THREE.MeshStandardMaterial({ color: 0xfff0c8, emissive: 0xffc870, emissiveIntensity: 1.5, roughness: 0.2 }),
    melamine: new THREE.MeshStandardMaterial({ map: melamineTex, roughness: 0.52 }),
    quartz: new THREE.MeshStandardMaterial({ color: 0xf7f6f2, roughness: 0.22, metalness: 0.05 }),
    cabinetWhite: new THREE.MeshStandardMaterial({ color: 0xf3f2ee, roughness: 0.36, metalness: 0.02 }),
    closetWhite: new THREE.MeshStandardMaterial({ color: 0xece9e2, roughness: 0.55 }),
    sofaFabric: new THREE.MeshStandardMaterial({ color: 0xdfd8cd, roughness: 0.92 }),
    sofaAccent: new THREE.MeshStandardMaterial({ color: 0x6c776b, roughness: 0.90 }),
    bedSheet: new THREE.MeshStandardMaterial({ color: 0xf5f3ee, roughness: 0.90 }),
    bedDuvet: new THREE.MeshStandardMaterial({ color: 0xc4b8a6, roughness: 0.92 }),
    bedThrow: new THREE.MeshStandardMaterial({ color: 0x6b7268, roughness: 0.92 }),
    headboard: new THREE.MeshStandardMaterial({ color: 0x8d8274, roughness: 0.88 }),
    ceramicWhite: new THREE.MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.16, metalness: 0.04 }),
    applianceSteel: new THREE.MeshStandardMaterial({ color: 0xb8c0c8, roughness: 0.28, metalness: 0.45 }),
    grass: new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.94 }),
    foliage: new THREE.MeshStandardMaterial({ color: 0x3f6e33, roughness: 0.85 }),
    foliageBright: new THREE.MeshStandardMaterial({ color: 0x568d3e, roughness: 0.82 }),
    rug: new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.96 }),
    slabEdge: new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.85 }),
    ductDark: new THREE.MeshStandardMaterial({ color: 0xd6dae0, roughness: 0.92 }),
    planter: new THREE.MeshStandardMaterial({ color: 0x3a3e44, roughness: 0.78 }),
    screenDark: new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.18, metalness: 0.3 }),
  };
}

// ----------------------------------------------------------------------------
// 2. Contexto de Construcción y Registro para Auditoría Geométrica
// ----------------------------------------------------------------------------
export function createUnitBuilder(mats) {
  const root = new THREE.Group();
  const shell = new THREE.Group();       // pisos + muros + zócalos + carpintería
  const ceilingGroup = new THREE.Group(); // techo (visible en 1ra persona)
  const furniture = new THREE.Group();   // muebles
  const labels = [];                     // { text, sub, pos:[x,y,z] }
  const audit = { walls: [], zocalos: [], doors: [], windows: [], mamparas: [], rooms: [] };
  const spcPolys = [];
  const wetPolys = [];
  root.add(shell, ceilingGroup, furniture);

  function addFloorPoly(pts, mat, y = 0, thick = 0.06, name = '') {
    const shape = new THREE.Shape();
    pts.forEach(([x, z], i) => {
      // Three.js Shape está en XY; al rotar -PI/2 en X, y_shape -> -z_world!
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false });
    geom.rotateX(-Math.PI / 2);
    // Asignar UVs en metros reales (1 tile cada ~1.2m)
    const pos = geom.attributes.position;
    const uv = new Float32Array(pos.count * 2);
    for (let i = 0; i < pos.count; i++) {
      uv[i * 2] = pos.getX(i) * 0.45;
      uv[i * 2 + 1] = pos.getZ(i) * 0.45;
    }
    geom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.y = y - thick;
    mesh.receiveShadow = true;
    shell.add(mesh);
    if (mat === mats.floorSPC) spcPolys.push({ name, pts });
    else wetPolys.push({ name, pts });
    if (name) audit.rooms.push({ name, pts, type: mat === mats.floorSPC ? 'SPC' : 'WET' });
    return mesh;
  }

  function addCeilingPoly(pts, y = WALL_H) {
    const shape = new THREE.Shape();
    pts.forEach(([x, z], i) => {
      if (i === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    const geom = new THREE.ShapeGeometry(shape);
    geom.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geom, mats.ceiling);
    mesh.position.y = y;
    ceilingGroup.add(mesh);
    return mesh;
  }

  function addLedSpot(x, z, y = WALL_H - 0.015) {
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.02, 16), mats.cabinetWhite);
    ring.position.set(x, y, z);
    const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.024, 16), mats.ledWarm);
    bulb.position.set(x, y - 0.004, z);
    ceilingGroup.add(ring, bulb);
  }

  // Segmento genérico orientado de (x1,z1) a (x2,z2)
  function segTransform(x1, z1, x2, z2) {
    const dx = x2 - x1, dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const ang = -Math.atan2(dz, dx); // rotateY(ang) maps local +X to (dx,dz)
    const cx = (x1 + x2) * 0.5, cz = (z1 + z2) * 0.5;
    // Normal izquierda (unit perpendicular): (-dz/L, dx/L)
    const nx = -dz / len, nz = dx / len;
    return { len, ang, cx, cz, nx, nz, ux: dx / len, uz: dz / len };
  }

  function addWallAB(x1, z1, x2, z2, opts = {}) {
    const h = opts.h ?? WALL_H;
    const t = opts.t ?? INT_T;
    const y0 = opts.y0 ?? 0;
    const mat = opts.mat ?? mats.wallInt;
    const { len, ang, cx, cz } = segTransform(x1, z1, x2, z2);
    if (len < 0.02) return null;
    // Extensión de esquina para empalmes L/T sin rendijas ni z-fighting
    const ext = opts.extend ?? Math.max(0, t * 0.5 - 0.002);
    const drawLen = len + ext * 2;
    const g = new THREE.Group();
    g.position.set(cx, y0, cz);
    g.rotation.y = ang;
    const body = new THREE.Mesh(new THREE.BoxGeometry(drawLen, h, t), mat);
    body.position.y = h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    if (opts.cap !== false && h >= 0.4) {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(drawLen, 0.02, t + 0.002), mats.wallCutTop);
      cap.position.y = h + 0.011;
      g.add(cap);
    }
    shell.add(g);
    audit.walls.push({ x1, z1, x2, z2, h, t, len: +len.toFixed(3) });
    return g;
  }

  // Zócalo orientado sobre una cara del muro (side: +1 = normal izquierda, -1 = derecha)
  function addZocaloAB(x1, z1, x2, z2, side = 1, wallT = INT_T) {
    const { len, ang, cx, cz, nx, nz } = segTransform(x1, z1, x2, z2);
    if (len < 0.12) return null;
    const off = side * (wallT * 0.5 + ZOC_T * 0.5 + ZOC_GAP);
    const px = cx + nx * off, pz = cz + nz * off;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len - 0.02, ZOC_H, ZOC_T), mats.zocalo);
    mesh.position.set(px, ZOC_H * 0.5 + 0.002, pz);
    mesh.rotation.y = ang;
    mesh.receiveShadow = true;
    shell.add(mesh);
    audit.zocalos.push({ x1, z1, x2, z2, side, wallT, px, pz, nx, nz, len: +len.toFixed(3) });
    return mesh;
  }

  // Zócalo infalible: orienta automáticamente hacia el punto interior (towardX, towardZ)
  function addZocaloToward(x1, z1, x2, z2, towardX, towardZ, wallT = INT_T) {
    const { cx, cz, nx, nz } = segTransform(x1, z1, x2, z2);
    const dot = (towardX - cx) * nx + (towardZ - cz) * nz;
    const side = dot >= 0 ? 1 : -1;
    return addZocaloAB(x1, z1, x2, z2, side, wallT);
  }

  // Puerta abierta 90° (hingeAtStart: true=bisagra en P1, false=bisagra en P2; swingSide: +1 o -1)
  function addDoorAB(x1, z1, x2, z2, opts = {}) {
    const h = opts.h ?? 2.10;
    const t = opts.t ?? INT_T;
    const swingSide = opts.swingSide ?? 1;
    const hingeAtStart = opts.hingeAtStart ?? true;
    const openAngle = opts.openAngle ?? (Math.PI * 0.49); // 88° limpia pegada al muro
    const isMain = !!opts.main;
    const { len, ang, cx, cz, ux, uz, nx, nz } = segTransform(x1, z1, x2, z2);

    const g = new THREE.Group();
    // Dintel superior hasta techo
    if (WALL_H - h > 0.05) {
      const dintel = new THREE.Mesh(new THREE.BoxGeometry(len, WALL_H - h, t), opts.wallMat ?? mats.wallInt);
      dintel.position.set(cx, h + (WALL_H - h) * 0.5, cz);
      dintel.rotation.y = ang;
      g.add(dintel);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.02, t + 0.004), mats.wallCutTop);
      cap.position.set(cx, WALL_H + 0.01, cz);
      cap.rotation.y = ang;
      g.add(cap);
    }
    // Jambas marco (blanco satinado al ras en puertas interiores — solo el zócalo inferior es madera)
    const jMat = isMain ? mats.doorMain : mats.doorWood;
    const frameMat = isMain ? mats.doorMain : mats.cabinetWhite;
    for (const end of [-1, 1]) {
      const jx = cx + end * ux * (len * 0.5 - 0.02);
      const jz = cz + end * uz * (len * 0.5 - 0.02);
      const j = new THREE.Mesh(new THREE.BoxGeometry(0.04, h, t + 0.008), frameMat);
      j.position.set(jx, h * 0.5, jz);
      j.rotation.y = ang;
      g.add(j);
    }
    // Hoja pivotando desde la bisagra
    const leafLen = Math.max(0.45, len - 0.07);
    const pivot = new THREE.Group();
    const hx = hingeAtStart ? x1 + ux * 0.035 : x2 - ux * 0.035;
    const hz = hingeAtStart ? z1 + uz * 0.035 : z2 - uz * 0.035;
    pivot.position.set(hx, 0, hz);
    const dir = hingeAtStart ? 1 : -1;
    // Ángulo base alineado con el vano
    pivot.rotation.y = ang + (dir === -1 ? Math.PI : 0);
    // Rotación de apertura hacia swingSide
    const localSign = hingeAtStart ? -swingSide : swingSide;
    pivot.rotation.y += localSign * openAngle;

    const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafLen, h - 0.02, 0.042), jMat);
    leaf.position.set(leafLen * 0.5, (h - 0.02) * 0.5, 0);
    leaf.castShadow = true;
    pivot.add(leaf);
    // Manijas acero
    const handle1 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 0.035), mats.chrome);
    handle1.position.set(leafLen - 0.09, 0.98, 0.034);
    const handle2 = handle1.clone();
    handle2.position.z = -0.034;
    pivot.add(handle1, handle2);

    g.add(pivot);
    shell.add(g);
    audit.doors.push({ x1, z1, x2, z2, swingSide, hingeAtStart, len: +len.toFixed(3), main: isMain });
    return g;
  }

  // Ventana aluminio negro con alféizar exacto
  function addWindowAB(x1, z1, x2, z2, opts = {}) {
    const sill = opts.sill ?? 0.95;
    const head = opts.head ?? 2.15;
    const t = opts.t ?? EXT_T;
    const wallMat = opts.wallMat ?? mats.wallInt;
    const { len, ang, cx, cz } = segTransform(x1, z1, x2, z2);
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = ang;
    if (sill > 0.02) {
      const bot = new THREE.Mesh(new THREE.BoxGeometry(len, sill, t), wallMat);
      bot.position.y = sill * 0.5;
      bot.receiveShadow = true;
      g.add(bot);
    }
    if (WALL_H - head > 0.02) {
      const top = new THREE.Mesh(new THREE.BoxGeometry(len, WALL_H - head, t), wallMat);
      top.position.y = head + (WALL_H - head) * 0.5;
      g.add(top);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.02, t + 0.004), mats.wallCutTop);
      cap.position.y = WALL_H + 0.01;
      g.add(cap);
    }
    const wh = head - sill;
    const fT = 0.04;
    const frBot = new THREE.Mesh(new THREE.BoxGeometry(len, fT, 0.06), mats.frameBlack);
    frBot.position.y = sill + fT * 0.5;
    const frTop = new THREE.Mesh(new THREE.BoxGeometry(len, fT, 0.06), mats.frameBlack);
    frTop.position.y = head - fT * 0.5;
    const frL = new THREE.Mesh(new THREE.BoxGeometry(fT, wh, 0.06), mats.frameBlack);
    frL.position.set(-len * 0.5 + fT * 0.5, sill + wh * 0.5, 0);
    const frR = frL.clone();
    frR.position.x = len * 0.5 - fT * 0.5;
    g.add(frBot, frTop, frL, frR);
    // Parteluz central si ventana ancha
    if (len > 1.35) {
      const mid = new THREE.Mesh(new THREE.BoxGeometry(0.032, wh, 0.045), mats.frameBlack);
      mid.position.y = sill + wh * 0.5;
      g.add(mid);
    }
    const pane = new THREE.Mesh(new THREE.BoxGeometry(len - 0.04, wh - 0.04, 0.012), mats.glass);
    pane.position.y = sill + wh * 0.5;
    g.add(pane);
    shell.add(g);
    audit.windows.push({ x1, z1, x2, z2, sill, head, len: +len.toFixed(3) });
    return g;
  }

  // Mampara corrediza piso-techo hacia terraza/balcón
  function addMamparaAB(x1, z1, x2, z2, opts = {}) {
    const head = opts.head ?? 2.25;
    const panels = opts.panels ?? 2;
    const t = opts.t ?? EXT_T;
    const { len, ang, cx, cz } = segTransform(x1, z1, x2, z2);
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = ang;
    // Dintel
    if (WALL_H - head > 0.02) {
      const top = new THREE.Mesh(new THREE.BoxGeometry(len, WALL_H - head, t), mats.wallInt);
      top.position.y = head + (WALL_H - head) * 0.5;
      g.add(top);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len, 0.02, t + 0.004), mats.wallCutTop);
      cap.position.y = WALL_H + 0.01;
      g.add(cap);
    }
    // Rieles superior/inferior y laterales
    const railB = new THREE.Mesh(new THREE.BoxGeometry(len, 0.035, 0.07), mats.frameBlack);
    railB.position.y = 0.0175;
    const railT = new THREE.Mesh(new THREE.BoxGeometry(len, 0.04, 0.07), mats.frameBlack);
    railT.position.y = head - 0.02;
    g.add(railB, railT);
    const pw = len / panels;
    for (let i = 0; i <= panels; i++) {
      const px = -len * 0.5 + i * pw;
      const stile = new THREE.Mesh(new THREE.BoxGeometry(0.038, head, 0.052), mats.frameBlack);
      stile.position.set(px, head * 0.5, i % 2 ? 0.015 : -0.015);
      g.add(stile);
    }
    for (let i = 0; i < panels; i++) {
      const px = -len * 0.5 + (i + 0.5) * pw;
      const pane = new THREE.Mesh(new THREE.BoxGeometry(pw - 0.02, head - 0.05, 0.012), mats.glass);
      pane.position.set(px, head * 0.5, i % 2 ? 0.015 : -0.015);
      g.add(pane);
    }
    shell.add(g);
    audit.mamparas.push({ x1, z1, x2, z2, len: +len.toFixed(3) });
    return g;
  }

  // Baranda METÁLICA NEGRA con barrotes verticales (estándar Buenos Aires P1–P6)
  function addRailingMetalAB(x1, z1, x2, z2, opts = {}) {
    const h = opts.h ?? 1.05;
    const baseH = opts.baseH ?? 0.12;
    const planter = !!opts.planter;
    const { len, ang, cx, cz } = segTransform(x1, z1, x2, z2);
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = ang;
    // Sardinel inferior
    const curb = new THREE.Mesh(new THREE.BoxGeometry(len, baseH, 0.12), mats.wallExtBeige);
    curb.position.y = baseH * 0.5;
    g.add(curb);
    // Pasamanos superior e inferior
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(len, 0.045, 0.055), mats.frameBlack);
    railTop.position.y = h;
    const railBot = new THREE.Mesh(new THREE.BoxGeometry(len, 0.03, 0.04), mats.frameBlack);
    railBot.position.y = baseH + 0.06;
    g.add(railTop, railBot);
    // Barrotes verticales cada 11 cm
    const step = 0.11;
    const count = Math.max(2, Math.floor(len / step));
    const barH = h - (baseH + 0.06);
    for (let i = 0; i <= count; i++) {
      const bx = -len * 0.5 + (i / count) * len;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.018, barH, 0.018), mats.frameBlack);
      bar.position.set(bx, baseH + 0.06 + barH * 0.5, 0);
      g.add(bar);
    }
    // Jardinera colgante opcional (fiel a la fachada de Buenos Aires)
    if (planter && len > 0.9) {
      const boxL = len * 0.78;
      const pBox = new THREE.Mesh(new THREE.BoxGeometry(boxL, 0.19, 0.22), mats.planter);
      pBox.position.set(0, h - 0.14, 0.11);
      g.add(pBox);
      const bushCount = Math.max(3, Math.floor(boxL / 0.34));
      for (let i = 0; i < bushCount; i++) {
        const bx = -boxL * 0.44 + (i / (bushCount - 1 || 1)) * boxL * 0.88;
        const r = 0.14 + (i % 2) * 0.04;
        const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), i % 2 ? mats.foliageBright : mats.foliage);
        leaf.position.set(bx, h + 0.02 + (i % 3) * 0.03, 0.14);
        leaf.scale.set(1.15, 0.9, 0.85);
        g.add(leaf);
      }
    }
    shell.add(g);
    audit.mamparas.push({ x1, z1, x2, z2, len: +len.toFixed(3) });
    return g;
  }

  // Celosía de aluminio negro piso-techo (ductos/lavandería si aplica)
  function addCelosiaAB(x1, z1, x2, z2, opts = {}) {
    const h = opts.h ?? WALL_H;
    const { len, ang, cx, cz } = segTransform(x1, z1, x2, z2);
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = ang;
    const frL = new THREE.Mesh(new THREE.BoxGeometry(0.045, h, 0.08), mats.frameBlack);
    frL.position.set(-len * 0.5 + 0.022, h * 0.5, 0);
    const frR = frL.clone(); frR.position.x = len * 0.5 - 0.022;
    g.add(frL, frR);
    const n = Math.floor(h / 0.09);
    for (let i = 1; i < n; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(len - 0.04, 0.016, 0.075), mats.frameBlack);
      slat.position.y = i * 0.09;
      slat.rotation.x = 0.35;
      g.add(slat);
    }
    shell.add(g);
    audit.mamparas.push({ x1, z1, x2, z2, len: +len.toFixed(3) });
    return g;
  }

  // Ducto de ventilación ENCOFRADO (4 muros blancos tarrajeados + remate de corte + pozo gris claro)
  function addDuct(cx, cz, w, d, rotY = 0) {
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = rotY;
    const wt = Math.min(0.09, w * 0.22, d * 0.22);
    const iw = Math.max(0.04, w - wt * 2);
    const id = Math.max(0.04, d - wt * 2);
    // Pozo interior gris claro (fondo al piso)
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(iw, WALL_H * 0.90, id), mats.ductDark);
    shaft.position.y = WALL_H * 0.45;
    g.add(shaft);
    // 4 muros encofrados blancos con remate superior
    const sides = [
      [w, wt, 0, (d - wt) * 0.5],
      [w, wt, 0, -(d - wt) * 0.5],
      [wt, d, -(w - wt) * 0.5, 0],
      [wt, d, (w - wt) * 0.5, 0],
    ];
    for (const [sw, sd, ox, oz] of sides) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(sw, WALL_H, sd), mats.wallInt);
      wall.position.set(ox, WALL_H * 0.5, oz);
      wall.receiveShadow = true;
      g.add(wall);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.02, sd), mats.wallCutTop);
      cap.position.set(ox, WALL_H + 0.011, oz);
      g.add(cap);
    }
    shell.add(g);
  }

  // --------------------------------------------------------------------------
  // 3. Mobiliario 3D Moderno y Proporcionado (orientación por rotY)
  //    Frente del mueble = +Z local.
  // --------------------------------------------------------------------------
  function place(obj, x, z, rotY = 0, y = 0) {
    obj.position.set(x, y, z);
    obj.rotation.y = rotY;
    furniture.add(obj);
    return obj;
  }

  function addBed(x, z, rotY = 0, w = 1.60, l = 2.00) {
    const g = new THREE.Group();
    // Base cama madera
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.24, l), mats.melamine);
    base.position.set(0, 0.12, 0);
    base.castShadow = true;
    // Colchón + sábana
    const matt = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.22, l - 0.05), mats.bedSheet);
    matt.position.set(0, 0.35, 0.02);
    matt.castShadow = true;
    // Edredón mullido
    const duvet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.12, l * 0.66), mats.bedDuvet);
    duvet.position.set(0, 0.43, l * 0.16);
    duvet.castShadow = true;
    // Manta drapeada
    const throwB = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.09, 0.42), mats.bedThrow);
    throwB.position.set(0, 0.46, l * 0.30);
    // Cabecera acanalada (pegada a -Z local = muro)
    const hb = new THREE.Mesh(new THREE.BoxGeometry(w + 0.14, 1.08, 0.09), mats.headboard);
    hb.position.set(0, 0.54, -l * 0.5 + 0.02);
    hb.castShadow = true;
    g.add(base, matt, duvet, throwB, hb);
    // Almohadas
    const pCount = w >= 1.35 ? 2 : 1;
    const pw = pCount === 2 ? (w - 0.26) * 0.5 : w * 0.68;
    for (let i = 0; i < pCount; i++) {
      const px = pCount === 2 ? (i === 0 ? -pw * 0.55 : pw * 0.55) : 0;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(pw, 0.14, 0.38), mats.bedSheet);
      pil.position.set(px, 0.51, -l * 0.5 + 0.28);
      pil.rotation.x = 0.22;
      g.add(pil);
    }
    return place(g, x, z, rotY);
  }

  function addNightstand(x, z, rotY = 0) {
    const g = new THREE.Group();
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.46, 0.38), mats.melamine);
    box.position.y = 0.23;
    box.castShadow = true;
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.22, 12), mats.ledWarm);
    lamp.position.y = 0.58;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 0.08, 10), mats.metalDark);
    base.position.y = 0.48;
    g.add(box, base, lamp);
    return place(g, x, z, rotY);
  }

  function addCloset(x, z, rotY = 0, w = 1.80, d = 0.60, h = 2.25) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.closetWhite);
    body.position.y = h * 0.5;
    body.castShadow = true;
    g.add(body);
    const doors = Math.max(2, Math.round(w / 0.55));
    for (let i = 1; i < doors; i++) {
      const lx = -w * 0.5 + (i / doors) * w;
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, h - 0.08, 0.012), mats.metalDark);
      seam.position.set(lx, h * 0.5, d * 0.5 + 0.004);
      g.add(seam);
    }
    return place(g, x, z, rotY);
  }

  function addSofa(x, z, rotY = 0, w = 2.15, d = 0.88) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.36, d), mats.sofaFabric);
    base.position.set(0, 0.22, 0);
    base.castShadow = true;
    // Respaldo pegado a -Z local
    const back = new THREE.Mesh(new THREE.BoxGeometry(w, 0.46, 0.19), mats.sofaFabric);
    back.position.set(0, 0.55, -d * 0.5 + 0.095);
    back.castShadow = true;
    const armL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.30, d), mats.sofaFabric);
    armL.position.set(-w * 0.5 + 0.08, 0.45, 0);
    const armR = armL.clone(); armR.position.x = w * 0.5 - 0.08;
    // Cojines decorativos
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.11), mats.sofaAccent);
    c1.position.set(-w * 0.32, 0.54, -d * 0.5 + 0.26);
    c1.rotation.z = 0.1;
    const c2 = c1.clone(); c2.position.x = w * 0.32; c2.rotation.z = -0.1;
    // Patas madera
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.08, 8), mats.melamine);
      leg.position.set(sx * (w * 0.44), 0.04, sz * (d * 0.40));
      g.add(leg);
    }
    g.add(base, back, armL, armR, c1, c2);
    return place(g, x, z, rotY);
  }

  function addCoffeeTable(x, z, rotY = 0, w = 1.00, d = 0.58) {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), mats.melamine);
    top.position.y = 0.38; top.castShadow = true;
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(w - 0.12, 0.025, d - 0.12), mats.frameBlack);
    shelf.position.y = 0.15;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.38, 0.03), mats.frameBlack);
      leg.position.set(sx * (w * 0.44), 0.19, sz * (d * 0.42));
      g.add(leg);
    }
    g.add(top, shelf);
    return place(g, x, z, rotY);
  }

  function addRug(x, z, rotY = 0, w = 2.40, d = 1.80) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), mats.rug);
    m.receiveShadow = true;
    return place(m, x, z, rotY, 0.006);
  }

  function addTVUnit(x, z, rotY = 0, w = 1.60) {
    const g = new THREE.Group();
    const rack = new THREE.Mesh(new THREE.BoxGeometry(w, 0.42, 0.36), mats.melamine);
    rack.position.y = 0.21;
    rack.castShadow = true;
    const tv = new THREE.Mesh(new THREE.BoxGeometry(w * 0.80, 0.72, 0.04), mats.screenDark);
    tv.position.set(0, 1.05, -0.09);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, 0.74, 0.03), mats.frameBlack);
    frame.position.set(0, 1.05, -0.10);
    g.add(rack, frame, tv);
    return place(g, x, z, rotY);
  }

  // Silla con cojín ADELANTE y soporte de madera ATRÁS (estándar corregido por José)
  function makeChair() {
    const c = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), mats.sofaFabric);
    seat.position.y = 0.45;
    seat.castShadow = true;
    // Cojín de respaldo hacia +Z (cara interior mirando hacia la mesa)
    const backCushion = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.055), mats.sofaFabric);
    backCushion.position.set(0, 0.72, -0.175);
    // Soportes de madera DETRÁS del cojín (-Z)
    for (const sx of [-0.17, 0.17]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.84, 0.032), mats.melamine);
      post.position.set(sx, 0.42, -0.215);
      c.add(post);
      const frontLeg = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.44, 0.032), mats.melamine);
      frontLeg.position.set(sx, 0.22, 0.18);
      c.add(frontLeg);
    }
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.028), mats.melamine);
    bar.position.set(0, 0.76, -0.218);
    c.add(seat, backCushion, bar);
    return c;
  }

  // Comedor rectangular o redondo con sillas bien arrimadas a la mesa (tránsito libre)
  function addDining(x, z, rotY = 0, seats = 4, round = false) {
    const g = new THREE.Group();
    if (round) {
      const r = 0.56;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.04, 28), mats.melamine);
      top.position.y = 0.75; top.castShadow = true;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.28, 0.73, 18), mats.frameBlack);
      ped.position.y = 0.365;
      g.add(top, ped);
      for (let i = 0; i < seats; i++) {
        const a = (i / seats) * Math.PI * 2;
        const ch = makeChair();
        ch.position.set(Math.sin(a) * (r + 0.18), 0, Math.cos(a) * (r + 0.18));
        ch.rotation.y = a + Math.PI; // mirando hacia el centro de la mesa
        g.add(ch);
      }
    } else {
      const tw = 1.40, td = 0.85;
      const top = new THREE.Mesh(new THREE.BoxGeometry(tw, 0.04, td), mats.melamine);
      top.position.y = 0.75; top.castShadow = true;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.74, 0.05), mats.frameBlack);
        leg.position.set(sx * (tw * 0.44), 0.37, sz * (td * 0.40));
        g.add(leg);
      }
      g.add(top);
      const offs = seats >= 6 ? [-0.46, 0, 0.46] : [-0.34, 0.34];
      for (const ox of offs) {
        const cN = makeChair(); cN.position.set(ox, 0, -td * 0.5 - 0.14); cN.rotation.y = 0; g.add(cN);
        const cS = makeChair(); cS.position.set(ox, 0, td * 0.5 + 0.14); cS.rotation.y = Math.PI; g.add(cS);
      }
    }
    return place(g, x, z, rotY);
  }

  // Mueble bajo de cocina (melamina madera + cuarzo blanco) + mueble alto blanco opcional con LED
  function addKitchenRun(x, z, rotY = 0, len = 2.0, opts = {}) {
    const d = opts.d ?? 0.60;
    const upper = opts.upper !== false; // true por defecto SOLO sobre mostradores
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(len, 0.86, d), mats.melamine);
    base.position.y = 0.43; base.castShadow = true;
    const top = new THREE.Mesh(new THREE.BoxGeometry(len + 0.02, 0.04, d + 0.02), mats.quartz);
    top.position.y = 0.88;
    g.add(base, top);

    if (opts.sink) {
      const basin = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.045, 0.42), mats.chrome);
      basin.position.set(opts.sinkOffset ?? 0, 0.885, 0);
      const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.24, 10), mats.chrome);
      tap.position.set(opts.sinkOffset ?? 0, 1.01, -0.17);
      g.add(basin, tap);
    }
    if (opts.stove) {
      const sx = opts.stoveOffset ?? 0;
      const cook = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.025, 0.50), mats.screenDark);
      cook.position.set(sx, 0.906, 0);
      g.add(cook);
      for (const bx of [-0.15, 0.15]) for (const bz of [-0.12, 0.12]) {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.012, 16), mats.metalDark);
        ring.position.set(sx + bx, 0.92, bz);
        g.add(ring);
      }
      // Campana extractora siempre sobre encimera
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.10, 0.46), mats.chrome);
      hood.position.set(sx, 1.62, -0.06);
      const flue = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.65, 0.20), mats.chrome);
      flue.position.set(sx, 1.98, -0.18);
      g.add(hood, flue);
    }
    if (upper) {
      const uw = opts.upperLen ?? len;
      const uox = opts.upperOffset ?? 0;
      const upCab = new THREE.Mesh(new THREE.BoxGeometry(uw, 0.68, 0.34), mats.cabinetWhite);
      upCab.position.set(uox, 1.88, -d * 0.5 + 0.17);
      const led = new THREE.Mesh(new THREE.BoxGeometry(uw - 0.08, 0.014, 0.025), mats.ledWarm);
      led.position.set(uox, 1.535, -d * 0.5 + 0.15);
      g.add(upCab, led);
    }
    return place(g, x, z, rotY);
  }

  // Refrigerador acero inoxidable cepillado (SIN mueble alto encima — regla estricta MIAMI)
  function addFridge(x, z, rotY = 0) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.78, 0.66), mats.applianceSteel);
    body.position.y = 0.89; body.castShadow = true;
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.73, 0.016, 0.02), mats.metalDark);
    seam.position.set(0, 1.12, 0.33);
    const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.42, 0.032), mats.chrome);
    h1.position.set(0.28, 1.40, 0.345);
    const h2 = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.44, 0.032), mats.chrome);
    h2.position.set(0.28, 0.78, 0.345);
    g.add(body, seam, h1, h2);
    return place(g, x, z, rotY);
  }

  // Lavarropa Trébol Amazonas 2.0 Blanco + 1 Lavadora mirando hacia el interior (+Z)
  function addLaundrySet(x, z, rotY = 0, compact = false) {
    const g = new THREE.Group();
    const washer = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.86, 0.60), mats.ceramicWhite);
    washer.position.set(compact ? 0 : -0.34, 0.43, 0);
    washer.castShadow = true;
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.03, 20), mats.frameBlack);
    drum.rotation.x = Math.PI / 2;
    drum.position.set(compact ? 0 : -0.34, 0.46, 0.305);
    g.add(washer, drum);
    if (!compact) {
      const sink = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.84, 0.56), mats.ceramicWhite);
      sink.position.set(0.32, 0.42, -0.02);
      const hole = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.38), mats.floorBath);
      hole.position.set(0.32, 0.84, -0.02);
      const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 10), mats.chrome);
      faucet.position.set(0.32, 0.96, -0.22);
      g.add(sink, hole, faucet);
    }
    return place(g, x, z, rotY);
  }

  // Inodoro con tanque pegado a -Z local (muro)
  function addToilet(x, z, rotY = 0) {
    const g = new THREE.Group();
    const tank = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.40, 0.19), mats.ceramicWhite);
    tank.position.set(0, 0.58, -0.21);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.39, 18), mats.ceramicWhite);
    bowl.scale.set(1, 1, 1.32);
    bowl.position.set(0, 0.195, 0.08);
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.035, 18), mats.ceramicWhite);
    seat.scale.set(1, 1, 1.30);
    seat.position.set(0, 0.40, 0.08);
    g.add(tank, bowl, seat);
    return place(g, x, z, rotY);
  }

  // Mueble de baño + ovalín + espejo LED pegado a -Z local
  function addVanity(x, z, rotY = 0, w = 0.72) {
    const g = new THREE.Group();
    const cab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.76, 0.44), mats.melamine);
    cab.position.set(0, 0.44, -0.02);
    cab.castShadow = true;
    const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.04, 0.46), mats.quartz);
    top.position.set(0, 0.84, -0.02);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.11, 20), mats.ceramicWhite);
    bowl.position.set(0, 0.90, 0.01);
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.013, 0.16, 10), mats.chrome);
    tap.position.set(0, 0.96, -0.17);
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w, 0.72), 0.72, 0.025), mats.mirror);
    mirror.position.set(0, 1.48, -0.22);
    const led = new THREE.Mesh(new THREE.BoxGeometry(Math.min(w, 0.72) + 0.04, 0.76, 0.014), mats.ledWarm);
    led.position.set(0, 1.48, -0.232);
    g.add(cab, top, bowl, tap, led, mirror);
    return place(g, x, z, rotY);
  }

  // Ducha con mampara de cristal templado cerrada
  function addShower(x, z, rotY = 0, w = 0.90, d = 0.90, wallsMask = { front: true, side: false }) {
    const g = new THREE.Group();
    const curb = new THREE.Mesh(new THREE.BoxGeometry(w, 0.04, d), mats.quartz);
    curb.position.y = 0.02;
    g.add(curb);
    const drain = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.015, 12), mats.chrome);
    drain.position.set(0, 0.042, 0);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 16), mats.chrome);
    head.position.set(0, 2.02, -d * 0.36);
    g.add(drain, head);
    if (wallsMask.front) {
      const glass = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, 1.95, 0.016), mats.showerGlass);
      glass.position.set(0, 0.995, d * 0.5 - 0.02);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.032, 0.035), mats.frameBlack);
      rail.position.set(0, 1.98, d * 0.5 - 0.02);
      g.add(glass, rail);
    }
    if (wallsMask.side) {
      const glassS = new THREE.Mesh(new THREE.BoxGeometry(0.016, 1.95, d - 0.02), mats.showerGlass);
      glassS.position.set(w * 0.5 - 0.02, 0.995, 0);
      g.add(glassS);
    }
    return place(g, x, z, rotY);
  }

  function addPlant(x, z, scale = 1) {
    const g = new THREE.Group();
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.34, 14), mats.planter);
    pot.position.y = 0.17;
    g.add(pot);
    for (let i = 0; i < 4; i++) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 - i * 0.02, 0), i % 2 ? mats.foliageBright : mats.foliage);
      leaf.position.set(Math.cos(i * 1.6) * 0.07, 0.48 + i * 0.12, Math.sin(i * 1.6) * 0.07);
      g.add(leaf);
    }
    g.scale.setScalar(scale);
    return place(g, x, z, 0);
  }

  function addBarStool(x, z, rotY = 0) {
    const g = new THREE.Group();
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.05, 16), mats.melamine);
    seat.position.y = 0.66;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.64, 10), mats.frameBlack);
    pole.position.y = 0.32;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.02, 16), mats.frameBlack);
    foot.position.y = 0.01;
    g.add(seat, pole, foot);
    return place(g, x, z, rotY);
  }

  function addLabel(text, sub, x, z, y = 2.65) {
    labels.push({ text, sub, pos: [x, y, z] });
  }

  // Auditoría geométrica estricta (point-in-polygon + cruce de vanos + zócalos en húmedos)
  function pointInPoly(x, z, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i][0], zi = pts[i][1];
      const xj = pts[j][0], zj = pts[j][1];
      const intersect = ((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / ((zj - zi) || 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }
  function distPtToSeg(px, pz, x1, z1, x2, z2) {
    const dx = x2 - x1, dz = z2 - z1;
    const l2 = dx * dx + dz * dz;
    if (l2 < 1e-9) return Math.hypot(px - x1, pz - z1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (pz - z1) * dz) / l2));
    return Math.hypot(px - (x1 + t * dx), pz - (z1 + t * dz));
  }
  function runStrictAudit() {
    const issues = [];
    // 1. Verificar que cada zócalo esté estrictamente en piso SPC (muestreo 3 puntos)
    audit.zocalos.forEach((z, idx) => {
      const off = z.side * (z.wallT * 0.5 + 0.08);
      for (const frac of [0.2, 0.5, 0.8]) {
        const sx = z.x1 + (z.x2 - z.x1) * frac + z.nx * off;
        const sz = z.z1 + (z.z2 - z.z1) * frac + z.nz * off;
        const inSpc = spcPolys.some((p) => pointInPoly(sx, sz, p.pts));
        const inWet = wetPolys.some((p) => pointInPoly(sx, sz, p.pts));
        if (!inSpc) {
          issues.push(`Z${idx + 1} (${z.x1.toFixed(2)},${z.z1.toFixed(2)}->${z.x2.toFixed(2)},${z.z2.toFixed(2)}) frac=${frac}: ${inWet ? 'EN ZONA HUMEDA' : 'FUERA DE PISO SPC'} (${sx.toFixed(2)},${sz.toFixed(2)})`);
          break;
        }
        // No cruzar puertas ni mamparas
        const mx = z.x1 + (z.x2 - z.x1) * frac;
        const mz = z.z1 + (z.z2 - z.z1) * frac;
        for (const d of audit.doors) {
          if (distPtToSeg(mx, mz, d.x1, d.z1, d.x2, d.z2) < 0.08) {
            // Confirmar si el segmento es paralelo y solapado al vano de puerta
            const l1 = Math.hypot(z.x2 - z.x1, z.z2 - z.z1);
            const l2 = Math.hypot(d.x2 - d.x1, d.z2 - d.z1);
            const cos = Math.abs(((z.x2 - z.x1) * (d.x2 - d.x1) + (z.z2 - z.z1) * (d.z2 - d.z1)) / (l1 * l2 || 1));
            if (cos > 0.9) {
              issues.push(`Z${idx + 1} CRUZA PUERTA (${d.x1.toFixed(2)},${d.z1.toFixed(2)}->${d.x2.toFixed(2)},${d.z2.toFixed(2)})`);
            }
          }
        }
      }
    });
    return {
      walls: audit.walls.length,
      zocalos: audit.zocalos.length,
      doors: audit.doors.length,
      windows: audit.windows.length,
      mamparas: audit.mamparas.length,
      rooms: audit.rooms.length,
      issues,
    };
  }

  // Rectángulo helper (retorna sus 4 vértices [[x0,z0],[x1,z0],[x1,z1],[x0,z1]])
  function rect(x0, z0, x1, z1) {
    return [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
  }

  return {
    root, shell, ceilingGroup, furniture, labels, audit, runStrictAudit,
    addFloorPoly, addCeilingPoly, addLedSpot,
    addWallAB, addZocaloAB, addZocaloToward, addDoorAB, addWindowAB, addMamparaAB,
    addRailingMetalAB, addCelosiaAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug, addTVUnit,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addPlant, addBarStool, addLabel, rect, place
  };
}
