/* BUENOS AIRES — Dpto. 205 / 306 / 406 / 506 (Bloque Posterior Sur-Este)
 * Geometría angular EXACTA de Anteproyecto P06 (grid_306.png, muro Este +13.63°). */
import { createUnitBuilder, EXT_T, INT_T } from './ba-ar-common.js';

export function buildBA306(mats) {
  const b = createUnitBuilder(mats);
  const { addFloorPoly, addCeilingPoly, addLedSpot, addWallAB, addZocaloToward,
    addDoorAB, addWindowAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addLabel, rect } = b;

  // Muro Este real de P06: desde (10.50, 2.25) hasta (7.75, 14.55)
  const eastX = (z) => 10.50 - ((z - 2.25) / (14.55 - 2.25)) * (10.50 - 7.75);
  const AE = Math.atan2(10.50 - 7.75, 14.55 - 2.25); // ~12.6°

  // --- Pisos por ambiente ---
  addFloorPoly(rect(6.50, 0.25, 7.80, 3.10), mats.floorSPC, 0, 0.06, 'Ingreso');
  addFloorPoly([[7.80, 2.15], [eastX(2.15), 2.15], [eastX(3.85), 3.85], [7.80, 3.85]], mats.floorBath, 0, 0.06, 'Baño Visita');
  addFloorPoly([[2.65, 3.10], [eastX(3.10), 3.10], [eastX(6.15), 6.15], [2.65, 6.15]], mats.floorSPC, 0, 0.06, 'Sala-Comedor');
  addFloorPoly(rect(2.65, 6.15, 3.65, 8.65), mats.floorKitchen, 0, 0.06, 'Lavandería');
  addFloorPoly(rect(3.65, 6.15, 6.95, 8.65), mats.floorKitchen, 0, 0.06, 'Cocina');
  addFloorPoly(rect(6.95, 6.15, 8.35, 8.65), mats.floorBath, 0, 0.06, 'Baño 2');
  addFloorPoly([[8.35, 6.15], [eastX(6.15), 6.15], [eastX(11.65), 11.65], [7.15, 11.65], [7.15, 8.65], [8.35, 8.65]], mats.floorSPC, 0, 0.06, 'Pasillo');
  addFloorPoly(rect(1.75, 8.65, 5.55, 11.55), mats.floorSPC, 0, 0.06, 'Dorm 2');
  addFloorPoly(rect(5.55, 8.65, 7.50, 9.55), mats.floorSPC, 0, 0.06, 'Distrib. Baño 1');
  addFloorPoly(rect(5.55, 9.55, 7.50, 11.55), mats.floorBath, 0, 0.06, 'Baño 1');
  addFloorPoly([[1.75, 11.55], [eastX(11.55), 11.55], [eastX(14.55), 14.55], [1.75, 14.55]], mats.floorSPC, 0, 0.06, 'Dorm Principal');

  // --- Techos + Spots LED 3000K ---
  addCeilingPoly([[2.65, 3.10], [eastX(3.10), 3.10], [eastX(6.15), 6.15], [2.65, 6.15]]);
  addCeilingPoly(rect(2.65, 6.15, 6.95, 8.65));
  addCeilingPoly(rect(1.75, 8.65, 5.55, 11.55));
  addCeilingPoly([[1.75, 11.55], [eastX(11.55), 11.55], [eastX(14.55), 14.55], [1.75, 14.55]]);
  [[4.5,4.6],[7.4,4.6],[5.0,7.4],[3.6,10.1],[4.5,13.0]].forEach(([x,z]) => addLedSpot(x,z));

  // --- Muros Exteriores ---
  // Vestíbulo ingreso (arriba)
  addWallAB(6.50, 0.25, 6.50, 3.10, { t: EXT_T });
  addWallAB(6.50, 0.25, 6.60, 0.25, { t: EXT_T });
  addDoorAB(6.60, 0.25, 7.55, 0.25, { main: true, hingeAtStart: true, swingSide: 1 });
  addWallAB(7.55, 0.25, 7.80, 0.25, { t: EXT_T });
  addWallAB(7.80, 0.25, 7.80, 2.15, { t: EXT_T });
  // Fachada Este inclinada (+13.63° exacto CAD)
  addWallAB(eastX(2.15), 2.15, eastX(14.55), 14.55, { t: EXT_T, mat: mats.wallExtBeige });
  // Norte Sala-Comedor
  addWallAB(2.65, 3.10, 6.50, 3.10, { t: EXT_T });
  // Oeste Sala-Comedor (ventanal 3.10 m al pozo de luz)
  addWallAB(2.65, 3.10, 2.65, 3.45, { t: EXT_T });
  addWindowAB(2.65, 3.45, 2.65, 5.75, { sill: 0.90, head: 2.20 });
  addWallAB(2.65, 5.75, 2.65, 6.15, { t: EXT_T });
  // Oeste Lavandería (ventana)
  addWallAB(2.65, 6.15, 2.65, 6.55, { t: EXT_T });
  addWindowAB(2.65, 6.55, 2.65, 8.20, { sill: 1.00, head: 2.15 });
  addWallAB(2.65, 8.20, 2.65, 8.65, { t: EXT_T });
  addWallAB(1.75, 8.65, 2.65, 8.65, { t: EXT_T });
  // Oeste Dorm 2 y Dorm 1 (con ventanas)
  addWallAB(1.75, 8.65, 1.75, 9.25, { t: EXT_T });
  addWindowAB(1.75, 9.25, 1.75, 11.00, { sill: 0.95, head: 2.18 });
  addWallAB(1.75, 11.00, 1.75, 12.15, { t: EXT_T });
  addWindowAB(1.75, 12.15, 1.75, 14.00, { sill: 0.95, head: 2.18 });
  addWallAB(1.75, 14.00, 1.75, 14.55, { t: EXT_T });
  // Sur Dorm 1 + W-CL
  addWallAB(1.75, 14.55, eastX(14.55), 14.55, { t: EXT_T, mat: mats.wallExtBeige });
  // Ducto extracción estacionamientos (envuelto en muro exterior beige según CAD)
  addWallAB(1.05, 13.75, 1.75, 13.75, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(1.05, 13.75, 1.05, 14.55, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(1.05, 14.55, 1.75, 14.55, { t: EXT_T, mat: mats.wallExtBeige });
  addDuct(1.40, 14.15, 0.56, 0.66);
  addDuct(7.72, 9.95, 0.36, 0.56);

  // --- Muros Interiores + Puertas ---
  // Baño Visita
  addWallAB(7.80, 2.15, eastX(2.15), 2.15, { t: INT_T });
  addWallAB(7.80, 2.15, 7.80, 3.85, { t: INT_T });
  addWallAB(7.80, 3.85, 8.35, 3.85, { t: INT_T });
  addDoorAB(8.35, 3.85, 9.00, 3.85, { hingeAtStart: true, swingSide: -1 });
  addWallAB(9.00, 3.85, eastX(3.85), 3.85, { t: INT_T });
  // Sala / Cocina + Puerta Cocina
  addWallAB(2.65, 6.15, 6.00, 6.15, { t: INT_T });
  addDoorAB(6.00, 6.15, 6.80, 6.15, { hingeAtStart: false, swingSide: 1 });
  addWallAB(6.80, 6.15, 8.35, 6.15, { t: INT_T });
  // Tabique Lav / Cocina + Puerta
  addWallAB(3.65, 6.15, 3.65, 7.35, { t: INT_T });
  addDoorAB(3.65, 7.35, 3.65, 8.05, { hingeAtStart: true, swingSide: -1 });
  addWallAB(3.65, 8.05, 3.65, 8.65, { t: INT_T });
  // Baño 2 + Puerta desde Pasillo
  addWallAB(6.95, 6.15, 6.95, 8.65, { t: INT_T });
  addWallAB(6.95, 8.65, 7.55, 8.65, { t: INT_T });
  addDoorAB(7.55, 8.65, 8.25, 8.65, { hingeAtStart: true, swingSide: -1 });
  addWallAB(8.25, 8.65, 8.35, 8.65, { t: INT_T });
  addWallAB(8.35, 6.15, 8.35, 8.65, { t: INT_T });
  // Muro Sur Cocina / Dorm 2
  addWallAB(2.65, 8.65, 6.95, 8.65, { t: INT_T });
  // Dorm 2 / Dorm 1
  addWallAB(1.75, 11.55, 6.75, 11.55, { t: INT_T });
  addDoorAB(6.75, 11.55, 7.45, 11.55, { hingeAtStart: true, swingSide: 1 });
  // Baño 1 + Puerta desde Dorm 1
  addWallAB(5.55, 9.55, 5.55, 11.55, { t: INT_T });
  addWallAB(5.55, 9.55, 7.50, 9.55, { t: INT_T });
  addWallAB(7.50, 9.55, 7.50, 11.55, { t: INT_T });
  // W-CL dentro de Dorm 1 (esquina SE, cerrado hasta muro Este inclinado)
  addWallAB(6.20, 12.60, 6.20, 14.55, { t: INT_T });
  addWallAB(6.20, 12.60, 6.85, 12.60, { t: INT_T });
  addDoorAB(6.85, 12.60, 7.50, 12.60, { hingeAtStart: true, swingSide: 1 });
  addWallAB(7.50, 12.60, eastX(12.60), 12.60, { t: INT_T });
  // Cierre continuo muro sur de Dorm 2 hacia Dorm 1
  addWallAB(7.45, 11.55, eastX(11.55), 11.55, { t: INT_T });

  // --- Zócalos SPC EXACTOS (solo caras interiores secas, orientados con addZocaloToward) ---
  // Vestíbulo + Sala-Comedor
  addZocaloToward(6.50, 0.25, 6.50, 3.10, 7.1, 1.6, EXT_T);
  addZocaloToward(7.80, 0.25, 7.80, 2.15, 7.1, 1.2, EXT_T);
  addZocaloToward(2.65, 3.10, 6.50, 3.10, 4.5, 4.5, EXT_T);
  addZocaloToward(2.65, 6.15, 6.00, 6.15, 4.2, 4.6, INT_T); // lado Sala (NO Cocina)
  addZocaloToward(eastX(3.85), 3.85, eastX(11.55), 11.55, 8.2, 7.5, EXT_T); // lado Sala/Pasillo
  // Dorm 2
  addZocaloToward(2.65, 8.65, 5.55, 8.65, 4.0, 10.0, INT_T);
  addZocaloToward(1.75, 11.55, 5.55, 11.55, 3.5, 10.2, INT_T);
  // Dorm 1
  addZocaloToward(1.75, 11.55, 6.75, 11.55, 4.2, 13.0, INT_T);
  addZocaloToward(1.75, 14.55, 6.20, 14.55, 4.0, 13.2, EXT_T);
  addZocaloToward(6.20, 12.60, 6.20, 14.55, 5.0, 13.5, INT_T);

  // --- Mobiliario 3D ---
  // Sala-Comedor
  addRug(4.55, 4.65, 0, 2.30, 2.00);
  addSofa(4.55, 5.55, Math.PI, 2.15, 0.84);
  addSofa(4.55, 3.70, 0, 1.55, 0.80);
  addCoffeeTable(4.55, 4.65, 0, 0.96, 0.56);
  addDining(7.60, 4.65, 0, 4, true);
  // Cocina + Lavandería (muebles altos SOLO sobre mostradores)
  addKitchenRun(4.95, 6.50, 0, 2.35, { sink: true, upper: true });
  addKitchenRun(5.15, 8.28, Math.PI, 2.15, { stove: true, upper: true });
  addFridge(6.48, 8.20, Math.PI);
  addLaundrySet(3.15, 7.15, Math.PI / 2, false);
  // Baño Visita
  addToilet(8.65, 3.15, 0);
  addVanity(9.45, 2.65, -Math.PI / 2, 0.58);
  // Baño 2
  addShower(7.65, 6.65, 0, 1.25, 0.82, { front: true, side: false });
  addToilet(7.85, 7.55, -Math.PI / 2);
  addVanity(7.85, 8.20, -Math.PI / 2, 0.58);
  // Dorm 2
  addBed(3.05, 10.10, Math.PI / 2, 1.25, 1.95);
  addNightstand(2.15, 10.85, Math.PI / 2);
  addCloset(5.15, 10.10, -Math.PI / 2, 2.40, 0.54);
  // Baño 1
  addShower(6.15, 10.10, 0, 1.05, 0.85, { front: true, side: false });
  addToilet(7.05, 10.15, -Math.PI / 2);
  addVanity(6.10, 11.15, Math.PI, 0.65);
  // Dorm Principal
  addBed(3.95, 13.35, Math.PI, 1.65, 2.00);
  addNightstand(2.85, 14.08, Math.PI);
  addNightstand(5.05, 14.08, Math.PI);
  addCloset(7.52, 13.65, -AE - Math.PI / 2, 1.40, 0.45);

  // --- Etiquetas ---
  addLabel('B-V', '1.65×2.45', 8.95, 2.95);
  addLabel('SALA-COMEDOR', '3.15×6.45', 6.10, 4.60);
  addLabel('LAV.', '2.25×0.75', 3.15, 7.40);
  addLabel('COCINA', '2.25×4.10', 5.30, 7.40);
  addLabel('B-2', '2.10×1.25', 7.65, 7.40);
  addLabel('DORM. 2', '2.70×3.25', 3.60, 10.10);
  addLabel('B-P', '1.80×1.70', 6.50, 10.55);
  addLabel('DORM. PPAL', '2.80×4.35', 3.95, 12.85);
  addLabel('VESTIDOR', '1.80×2.10', 6.95, 13.60);

  return b;
}
