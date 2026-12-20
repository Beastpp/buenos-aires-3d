/* BUENOS AIRES — Dpto. 203 / 304 / 404 / 504 (Bloque Posterior Ala Norte)
 * Geometría angular EXACTA extraída de Anteproyecto P06 (grid_304.png, -24.89°). */
import { createUnitBuilder, EXT_T, INT_T } from './ba-ar-common.js';

export function buildBA304(mats) {
  const b = createUnitBuilder(mats);
  const { addFloorPoly, addCeilingPoly, addLedSpot, addWallAB, addZocaloToward,
    addDoorAB, addWindowAB, addMamparaAB, addRailingMetalAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addPlant, addBarStool, addLabel, rect } = b;

  // Transformación exacta del ala Norte (-24.89°): origen en esquina NW de Dorm 1
  const ANG = -24.89 * Math.PI / 180;
  const CA = Math.cos(ANG), SA = Math.sin(ANG);
  const OX = 0.40, OZ = 7.35;
  const P = (u, v) => [OX + u * CA - v * SA, OZ + u * SA + v * CA];
  const polyUV = (pts) => pts.map(([u, v]) => P(u, v));
  // Helper: muro/puerta/ventana/zócalo en coordenadas (u,v) del ala angulada
  const wUV = (u1, v1, u2, v2, o) => addWallAB(...P(u1, v1), ...P(u2, v2), o);
  const zUV = (u1, v1, u2, v2, tu, tv, t) => addZocaloToward(...P(u1, v1), ...P(u2, v2), ...P(tu, tv), t);
  const dUV = (u1, v1, u2, v2, o) => addDoorAB(...P(u1, v1), ...P(u2, v2), o);
  const winUV = (u1, v1, u2, v2, o) => addWindowAB(...P(u1, v1), ...P(u2, v2), o);
  const rotUV = (extra = 0) => -ANG + extra; // para place() en Three.js (+Z hacia +v local)

  // --- Pisos Sala-Comedor + Terraza (horizontales) + Baño Visita ---
  addFloorPoly([[0.35, 7.35], [2.45, 11.75], [3.55, 11.75], [3.55, 8.65]], mats.floorTerrace, 0, 0.06, 'Terraza');
  addFloorPoly([[3.55, 8.65], [6.40, 8.65], [9.55, 7.20], [11.65, 11.75], [2.45, 11.75]], mats.floorSPC, 0, 0.06, 'Sala-Comedor');
  addFloorPoly(rect(11.65, 9.75, 13.05, 11.75), mats.floorBath, 0, 0.06, 'Baño Visita');
  // --- Pisos Ala Norte (rotada exactamente -24.89°) ---
  addFloorPoly(polyUV([[0, 0], [6.85, 0], [6.85, 3.05], [0, 3.05]]), mats.floorSPC, 0, 0.06, 'Dorm 1');
  addFloorPoly(polyUV([[6.85, 0], [8.35, 0], [8.35, 3.05], [6.85, 3.05]]), mats.floorBath, 0, 0.06, 'Baño 1');
  addFloorPoly(polyUV([[8.35, 0], [10.05, 0], [10.05, 3.05], [8.35, 3.05]]), mats.floorKitchen, 0, 0.06, 'Lavandería');
  addFloorPoly(polyUV([[10.05, 0], [12.00, 0], [12.00, 2.55], [10.05, 2.55]]), mats.floorBath, 0, 0.06, 'Baño 2');
  addFloorPoly(polyUV([[12.00, 0], [15.90, 0], [15.90, 2.95], [12.00, 2.95]]), mats.floorSPC, 0, 0.06, 'Dorm 2');
  addFloorPoly(polyUV([[8.35, 3.05], [12.00, 3.05], [12.00, 4.15], [8.35, 4.15]]), mats.floorSPC, 0, 0.06, 'Hall');
  addFloorPoly([[8.05, 8.10], [11.65, 7.60], [11.65, 11.75], [8.45, 11.75]], mats.floorKitchen, 0, 0.06, 'Cocina');

  // --- Techos + Spots LED 3000K ---
  addCeilingPoly([[3.55, 8.65], [9.55, 7.20], [11.65, 11.75], [2.45, 11.75]]);
  addCeilingPoly(polyUV([[0, 0], [15.90, 0], [15.90, 3.05], [0, 3.05]]));
  addCeilingPoly(polyUV([[8.15, 3.05], [12.00, 3.05], [12.00, 7.65], [8.15, 7.65]]));
  [[5.2,10.0],[7.8,10.0],[4.8,6.8],[12.8,3.2],[10.6,8.2]].forEach(([x,z]) => addLedSpot(x,z));

  // --- Baranda metálica negra Terraza (4.63 m exacto CAD) ---
  addRailingMetalAB(0.35, 7.35, 2.45, 11.75, { planter: true });
  addMamparaAB(3.55, 8.75, 3.55, 11.65, { panels: 2 });
  // Muro corto cierre Sala/Terraza al norte de la mampara
  addWallAB(3.55, 8.65, 3.55, 8.75, { t: EXT_T });
  addWallAB(3.55, 8.65, 6.40, 8.65, { t: INT_T });

  // --- Muros Exteriores Ala Norte (-24.89° exacto) ---
  wUV(0, 0, 2.75, 0, { t: EXT_T, mat: mats.wallExtBeige });
  winUV(2.75, 0, 5.85, 0, { sill: 0.95, head: 2.18 });
  wUV(5.85, 0, 8.45, 0, { t: EXT_T, mat: mats.wallExtBeige });
  winUV(8.45, 0, 9.85, 0, { sill: 1.05, head: 2.15 });
  wUV(9.85, 0, 12.15, 0, { t: EXT_T, mat: mats.wallExtBeige });
  winUV(12.15, 0, 15.10, 0, { sill: 0.95, head: 2.18 });
  wUV(15.10, 0, 15.90, 0, { t: EXT_T, mat: mats.wallExtBeige });
  // Muro Este Dorm 2 y Sur Dorm 2
  wUV(15.90, 0, 15.90, 2.95, { t: EXT_T, mat: mats.wallExtBeige });
  wUV(12.00, 2.95, 15.90, 2.95, { t: EXT_T });
  // Muro Sur Sala-Comedor + Ingreso
  addWallAB(2.45, 11.75, 11.65, 11.75, { t: EXT_T });
  addDoorAB(11.65, 11.75, 12.55, 11.75, { main: true, hingeAtStart: true, swingSide: -1 });
  addWallAB(12.55, 11.75, 13.05, 11.75, { t: EXT_T });
  // Baño Visita muros
  addWallAB(11.65, 9.75, 11.65, 11.75, { t: INT_T });
  addWallAB(11.65, 9.75, 13.05, 9.75, { t: EXT_T });
  addWallAB(13.05, 9.75, 13.05, 11.75, { t: EXT_T });
  addDoorAB(11.65, 10.65, 11.65, 11.35, { hingeAtStart: false, swingSide: 1 });
  // Muro diagonal Terraza/Dorm 1
  wUV(0, 0, 0, 3.05, { t: EXT_T, mat: mats.wallExtBeige });

  // --- Muros Interiores Ala Norte + Puertas ---
  // Dorm 1 / Sala
  wUV(0, 3.05, 7.25, 3.05, { t: INT_T });
  dUV(7.25, 3.05, 8.05, 3.05, { hingeAtStart: true, swingSide: -1 });
  // Dorm 1 / Baño 1
  wUV(6.85, 0, 6.85, 2.25, { t: INT_T });
  dUV(6.85, 2.25, 6.85, 2.95, { hingeAtStart: false, swingSide: -1 });
  // Baño 1 / Lav
  wUV(8.35, 0, 8.35, 3.05, { t: INT_T });
  wUV(8.35, 3.05, 9.20, 3.05, { t: INT_T });
  dUV(9.20, 3.05, 9.90, 3.05, { hingeAtStart: false, swingSide: -1 });
  // Lav / Baño 2
  wUV(10.05, 0, 10.05, 2.95, { t: INT_T });
  wUV(10.05, 2.55, 11.20, 2.55, { t: INT_T });
  dUV(11.20, 2.55, 11.90, 2.55, { hingeAtStart: false, swingSide: -1 });
  // Baño 2 / Dorm 2
  wUV(12.00, 0, 12.00, 2.95, { t: INT_T });
  dUV(12.00, 2.95, 12.00, 3.65, { hingeAtStart: false, swingSide: 1 });
  // Muro divisor Cocina / Hall (cerrando limpio hacia Baño Visita)
  addWallAB(9.55, 7.20, 11.65, 7.60, { t: INT_T });
  addWallAB(11.65, 7.60, 11.65, 9.75, { t: INT_T });

  // --- Zócalos SPC EXACTOS (solo caras interiores secas, orientados con addZocaloToward) ---
  // Dorm 1 (dentro del ala -24.89°)
  zUV(0, 0, 2.75, 0, 1.5, 1.2, EXT_T);
  zUV(5.85, 0, 6.85, 0, 6.2, 1.2, EXT_T);
  zUV(0, 0, 0, 3.05, 1.2, 1.5, EXT_T);
  zUV(0, 3.05, 7.25, 3.05, 3.5, 1.5, INT_T); // lado Dorm 1 (NO Terraza/Sala)
  // Hall
  zUV(8.35, 3.05, 9.20, 3.05, 8.8, 3.6, INT_T);
  zUV(9.90, 3.05, 12.00, 3.05, 10.8, 3.6, INT_T);
  // Dorm 2
  zUV(12.00, 2.95, 15.90, 2.95, 14.0, 1.5, EXT_T);
  zUV(15.90, 0, 15.90, 2.95, 14.5, 1.5, EXT_T);
  // Sala-Comedor (nunca en Terraza, Cocina ni B-V!)
  addZocaloToward(3.55, 8.65, 6.40, 8.65, 5.0, 10.0, INT_T);
  addZocaloToward(3.55, 11.75, 8.45, 11.75, 6.0, 10.2, EXT_T);

  // --- Mobiliario 3D ---
  // Sala-Comedor
  addRug(5.30, 10.15, 0, 2.35, 2.10);
  addSofa(5.30, 11.15, Math.PI, 2.15, 0.85);
  addSofa(5.30, 9.20, 0, 1.55, 0.80);
  addCoffeeTable(5.30, 10.15, 0, 0.96, 0.56);
  addDining(7.65, 10.15, 0, 4, true);
  addPlant(1.80, 9.40, 1.15);
  // Kitchenette en U con barra
  addKitchenRun(9.55, 9.10, rotUV(0), 2.10, { sink: true, upper: true });
  addKitchenRun(10.85, 8.65, rotUV(-Math.PI / 2), 2.25, { stove: true, upper: true });
  addFridge(10.85, 10.45, -Math.PI / 2);
  addBarStool(8.35, 9.55, rotUV(0));
  addBarStool(8.65, 10.20, rotUV(0));
  // Baño Visita
  addToilet(12.35, 10.15, 0);
  addVanity(12.68, 11.20, -Math.PI / 2, 0.58);
  // Dorm 1 (alineado exacto a -24.89°)
  const [bd1x, bd1z] = P(4.35, 1.35);
  addBed(bd1x, bd1z, rotUV(0), 1.65, 2.00);
  addNightstand(...P(3.25, 0.55), rotUV(0));
  addNightstand(...P(5.45, 0.55), rotUV(0));
  addCloset(...P(1.45, 0.72), rotUV(0), 1.45, 0.54);
  addCloset(...P(6.50, 1.55), rotUV(-Math.PI / 2), 2.20, 0.56);
  // Baño 1
  addShower(...P(7.60, 0.65), rotUV(0), 1.25, 0.85, { front: true, side: false });
  addToilet(...P(7.85, 1.70), rotUV(-Math.PI / 2));
  addVanity(...P(7.90, 2.48), rotUV(-Math.PI / 2), 0.62);
  // Lavandería
  addLaundrySet(...P(9.20, 0.62), rotUV(0), false);
  // Baño 2
  addShower(...P(10.85, 0.68), rotUV(0), 1.20, 0.82, { front: true, side: false });
  addToilet(...P(11.45, 1.65), rotUV(-Math.PI / 2));
  addVanity(...P(10.50, 2.15), rotUV(Math.PI), 0.64);
  // Dorm 2
  const [bd2x, bd2z] = P(14.35, 1.30);
  addBed(bd2x, bd2z, rotUV(0), 1.30, 1.95);
  addCloset(...P(12.35, 1.55), rotUV(Math.PI / 2), 2.10, 0.54);

  // --- Etiquetas ---
  addLabel('TERRAZA', '4.70×2.30', 2.05, 10.10);
  addLabel('SALA-COMEDOR', '3.15×7.75', 6.45, 10.15);
  addLabel('KIT', '2.70×2.60', 9.85, 9.25);
  addLabel('B-V', '2.10×1.15', 12.35, 10.75);
  addLabel('DORM. 1', '3.35×6.65', ...P(4.20, 1.55));
  addLabel('B-P', '2.35×1.35', ...P(7.60, 1.55));
  addLabel('LAV.', '1.35×1.60', ...P(9.20, 1.55));
  addLabel('B-2', '1.80×1.75', ...P(11.00, 1.30));
  addLabel('DORM. 2', '2.80×3.70', ...P(14.10, 1.55));

  return b;
}
