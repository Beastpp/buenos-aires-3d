/* BUENOS AIRES — Dpto. 204 / 305 / 405 / 505 (Bloque Posterior Esquina NE, 1 Dorm)
 * Geometría angular EXACTA de Anteproyecto P06 (grid_305.png + com_p16.png). */
import { createUnitBuilder, EXT_T, INT_T } from './ba-ar-common.js';

export function buildBA305(mats) {
  const b = createUnitBuilder(mats);
  const { addFloorPoly, addCeilingPoly, addLedSpot, addWallAB, addZocaloToward,
    addDoorAB, addWindowAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addBarStool, addLabel } = b;

  // Ángulo Norte (-24.89°) para Dorm 1 + Baño 1, y Este (+13.63° desde vertical) para Sala-Comedor
  const AN = -24.89 * Math.PI / 180;
  const CN = Math.cos(AN), SN = Math.sin(AN);
  const ONX = 3.25, ONZ = 2.65;
  const PN = (u, v) => [ONX + u * CN - v * SN, ONZ + u * SN + v * CN];
  const polyN = (pts) => pts.map(([u, v]) => PN(u, v));
  const wN = (u1, v1, u2, v2, o) => addWallAB(...PN(u1, v1), ...PN(u2, v2), o);
  const zN = (u1, v1, u2, v2, tu, tv, t) => addZocaloToward(...PN(u1, v1), ...PN(u2, v2), ...PN(tu, tv), t);
  const dN = (u1, v1, u2, v2, o) => addDoorAB(...PN(u1, v1), ...PN(u2, v2), o);
  const winN = (u1, v1, u2, v2, o) => addWindowAB(...PN(u1, v1), ...PN(u2, v2), o);

  // Esquinas reales Sala-Comedor + Kitchenette + Lav (eje Este con pendiente real)
  const AE = 13.63 * Math.PI / 180; // pendiente de muro Este (y crece, x decrece)
  const salaPoly = [[8.60, 2.05], [11.65, 2.78], [9.95, 9.80], [5.15, 9.80], [5.15, 5.20], [8.60, 2.05]];
  const lavPoly = [[8.30, 9.80], [9.95, 9.80], [9.45, 11.75], [8.30, 11.75]];

  // --- Pisos por ambiente ---
  addFloorPoly(polyN([[-1.85, 0.20], [0, 0.20], [0, 2.55], [-1.85, 2.55]]), mats.floorBath, 0, 0.06, 'Baño Principal');
  addFloorPoly(polyN([[0, 0], [4.65, 0], [4.65, 2.95], [0, 2.95]]), mats.floorSPC, 0, 0.06, 'Dorm Principal');
  addFloorPoly([[4.85, 4.85], [8.60, 2.05], [11.65, 2.78], [9.95, 9.80], [4.85, 9.80]], mats.floorSPC, 0, 0.06, 'Sala-Comedor');
  addFloorPoly([[4.85, 5.65], [7.95, 4.65], [7.45, 7.65], [4.85, 7.95]], mats.floorKitchen, 0, 0.06, 'Kitchenette');
  addFloorPoly(lavPoly, mats.floorKitchen, 0, 0.06, 'Lavandería');
  // Pasillo de ingreso
  addFloorPoly([[4.85, 4.55], [5.65, 4.55], [5.65, 9.80], [4.85, 9.80]], mats.floorSPC, 0, 0.06, 'Ingreso / Pasillo');

  // --- Techos + Spots LED 3000K ---
  addCeilingPoly(polyN([[0, 0], [4.65, 0], [4.65, 2.95], [0, 2.95]]));
  addCeilingPoly([[4.85, 4.85], [8.60, 2.05], [11.65, 2.78], [9.95, 9.80], [4.85, 9.80]]);
  addCeilingPoly(lavPoly);
  [[9.2,4.5],[8.5,7.2],[6.4,6.4],[6.0,2.7],[9.0,10.7]].forEach(([x,z]) => addLedSpot(x,z));

  // --- Muros Exteriores Dorm 1 + B-P (-24.89°) ---
  wN(-1.85, 0.20, 0, 0.20, { t: EXT_T, mat: mats.wallExtBeige });
  wN(-1.85, 0.20, -1.85, 2.55, { t: EXT_T, mat: mats.wallExtBeige });
  wN(-1.85, 2.55, 0, 2.55, { t: EXT_T });
  wN(0, 0, 0.90, 0, { t: EXT_T, mat: mats.wallExtBeige });
  winN(0.90, 0, 3.85, 0, { sill: 0.95, head: 2.18 });
  wN(3.85, 0, 4.65, 0, { t: EXT_T, mat: mats.wallExtBeige });
  wN(4.65, 0, 4.65, 2.95, { t: EXT_T, mat: mats.wallExtBeige });
  wN(0.85, 2.95, 4.65, 2.95, { t: INT_T });
  // Puerta Baño Principal
  wN(0, 0.20, 0, 1.55, { t: INT_T });
  dN(0, 1.55, 0, 2.30, { hingeAtStart: true, swingSide: -1 });
  // Puerta Dorm 1
  dN(0.05, 2.95, 0.85, 2.95, { hingeAtStart: false, swingSide: -1 });

  // --- Muros Exteriores Sala-Comedor + Este (+13.63°) + Lavandería ---
  addWallAB(8.60, 2.05, 9.05, 2.16, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(9.05, 2.16, 11.20, 2.67, { sill: 0.95, head: 2.18 });
  addWallAB(11.20, 2.67, 11.65, 2.78, { t: EXT_T, mat: mats.wallExtBeige });
  // Fachada Este larga (6.84 m exacto CAD)
  addWallAB(11.65, 2.78, 9.95, 9.80, { t: EXT_T, mat: mats.wallExtBeige });
  // Lavandería ventana Sur + muros
  addWallAB(9.95, 9.80, 9.45, 11.75, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(9.45, 11.75, 9.30, 11.75, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(9.30, 11.75, 8.45, 11.75, { sill: 1.00, head: 2.15 });
  addWallAB(8.45, 11.75, 8.30, 11.75, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(8.30, 9.80, 8.30, 11.75, { t: EXT_T });
  // Muro Sur + puerta principal + puerta Lavandería
  addWallAB(5.90, 9.80, 8.30, 9.80, { t: EXT_T });
  addDoorAB(8.40, 9.80, 9.15, 9.80, { hingeAtStart: true, swingSide: 1 });
  addWallAB(9.15, 9.80, 9.95, 9.80, { t: INT_T });
  addDoorAB(4.90, 9.80, 5.85, 9.80, { main: true, hingeAtStart: false, swingSide: -1 });
  // Muro Oeste contra hall/pasillo + empalme continuo hacia Dorm 1 y Sala
  addWallAB(4.85, 5.15, 4.85, 9.80, { t: INT_T });
  addWallAB(4.85, 4.55, 4.85, 5.15, { t: INT_T });
  addWallAB(4.85, 4.55, 7.45, 3.05, { t: INT_T });
  addWallAB(7.45, 3.05, 8.60, 2.05, { t: EXT_T });

  // --- Zócalos SPC EXACTOS (solo caras interiores secas, orientados con addZocaloToward) ---
  // Dorm Principal
  zN(0.85, 2.95, 4.65, 2.95, 2.6, 1.5, INT_T); // lado Dorm 1
  zN(4.65, 0, 4.65, 2.95, 3.2, 1.5, EXT_T);
  zN(0, 0, 0.90, 0, 0.5, 1.0, EXT_T);
  zN(3.85, 0, 4.65, 0, 4.2, 1.0, EXT_T);
  // Sala-Comedor (nunca en Lav ni B-P!)
  addZocaloToward(11.65, 2.78, 9.95, 9.80, 9.0, 6.2, EXT_T);
  addZocaloToward(5.90, 9.80, 8.30, 9.80, 7.1, 8.5, EXT_T);
  addZocaloToward(8.60, 2.05, 9.05, 2.16, 9.0, 3.2, EXT_T);
  addZocaloToward(11.20, 2.67, 11.65, 2.78, 10.8, 3.6, EXT_T);

  // --- Mobiliario 3D ---
  // Dorm Principal
  addBed(...PN(2.55, 1.35), -AN, 1.65, 2.00);
  addNightstand(...PN(1.45, 0.52), -AN);
  addNightstand(...PN(3.65, 0.52), -AN);
  addCloset(...PN(0.55, 1.48), -AN + Math.PI / 2, 1.75, 0.54);
  // Baño Principal
  addShower(...PN(-1.35, 0.85), -AN, 0.90, 0.90, { front: true, side: false });
  addToilet(...PN(-1.20, 1.95), -AN + Math.PI);
  addVanity(...PN(-0.45, 0.72), -AN, 0.62);
  // Sala-Comedor (alineada al muro Este +13.63°)
  addRug(9.10, 4.85, -AE, 2.30, 2.15);
  addSofa(10.00, 4.85, -AE - Math.PI / 2, 2.25, 0.84);
  addSofa(8.05, 4.45, -AE + Math.PI / 2, 1.75, 0.78);
  addCoffeeTable(9.10, 4.85, -AE, 0.88, 0.52);
  addDining(8.75, 7.65, -AE, 4, true);
  // Kitchenette en U con barra y 3 bancos
  addKitchenRun(6.25, 5.50, -AN, 2.15, { stove: true, upper: true });
  addKitchenRun(7.35, 6.75, -AE - Math.PI / 2, 2.40, { sink: true, upper: true });
  addFridge(5.65, 7.25, -AN + Math.PI / 2);
  addBarStool(7.90, 6.20, -AE);
  addBarStool(7.72, 6.85, -AE);
  addBarStool(7.55, 7.50, -AE);
  // Lavandería
  addLaundrySet(9.05, 10.90, Math.PI, false);

  // --- Etiquetas ---
  addLabel('B-P', '1.45×2.30', ...PN(-0.95, 1.35));
  addLabel('DORM. PPAL', '3.00×4.55', ...PN(2.50, 1.50));
  addLabel('SALA-COMEDOR', '6.85×3.10', 9.00, 6.00);
  addLabel('KIT', '3.05×3.65', 6.45, 6.35);
  addLabel('LAV.', '2.05×1.60', 8.95, 10.75);

  return b;
}
