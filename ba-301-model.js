/* BUENOS AIRES — Dpto. 301 / 401 / 501 (Bloque Frontal Sur, Piso Típico)
 * Geometría extraída de Anteproyecto P06 (grid_301.png, escala exacta 1:100). */
import { createUnitBuilder, EXT_T, INT_T, WALL_H } from './ba-ar-common.js';

export function buildBA301(mats) {
  const b = createUnitBuilder(mats);
  const { addFloorPoly, addCeilingPoly, addLedSpot, addWallAB, addZocaloToward,
    addDoorAB, addWindowAB, addMamparaAB, addRailingMetalAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug, addTVUnit,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addPlant, addLabel, rect } = b;

  // --- Pisos por ambiente ---
  addFloorPoly(rect(0.25, 1.50, 2.00, 6.28), mats.floorTerrace, 0, 0.06, 'Terraza Sala');
  addFloorPoly(rect(0.25, 6.45, 1.90, 10.05), mats.floorTerrace, 0, 0.06, 'Terraza Dorm 1');
  addFloorPoly(rect(2.00, 2.15, 7.55, 6.28), mats.floorSPC, 0, 0.06, 'Sala-Comedor');
  addFloorPoly(rect(2.00, 1.50, 2.85, 2.15), mats.floorSPC, 0, 0.06);
  addFloorPoly(rect(7.55, 4.20, 14.30, 5.45), mats.floorSPC, 0, 0.06, 'Ingreso / Pasadizo');
  addFloorPoly(rect(7.55, 2.15, 9.15, 4.20), mats.floorBath, 0, 0.06, 'Baño Visita');
  addFloorPoly(rect(1.90, 6.28, 5.80, 10.05), mats.floorSPC, 0, 0.06, 'Dorm Principal');
  addFloorPoly(rect(5.80, 6.28, 7.55, 7.20), mats.floorSPC, 0, 0.06, 'Distrib. Dorm 1');
  addFloorPoly(rect(5.80, 7.20, 7.55, 10.05), mats.floorBath, 0, 0.06, 'Baño Principal');
  addFloorPoly(rect(7.55, 5.45, 10.05, 8.85), mats.floorKitchen, 0, 0.06, 'Cocina');
  addFloorPoly(rect(7.55, 8.85, 10.05, 10.05), mats.floorKitchen, 0, 0.06, 'Lavandería');
  addFloorPoly(rect(14.30, 4.30, 16.05, 8.05), mats.floorSPC, 0, 0.06, 'Hall');
  addFloorPoly(rect(14.30, 8.05, 16.05, 10.05), mats.floorBath, 0, 0.06, 'Baño 2');
  addFloorPoly(rect(16.05, 4.30, 19.75, 6.95), mats.floorSPC, 0, 0.06, 'Dorm 2');
  addFloorPoly(rect(18.55, 3.40, 19.75, 4.30), mats.floorSPC, 0, 0.06, 'Closet D2');
  addFloorPoly(rect(16.05, 6.95, 19.75, 10.05), mats.floorSPC, 0, 0.06, 'Dorm 3');

  // --- Techos + Spots LED 3000K (visibles en 1ra persona) ---
  addCeilingPoly(rect(2.00, 1.50, 7.55, 6.28));
  addCeilingPoly(rect(7.55, 4.20, 16.05, 5.45));
  addCeilingPoly(rect(1.90, 6.28, 7.55, 10.05));
  addCeilingPoly(rect(7.55, 5.45, 10.05, 10.05));
  addCeilingPoly(rect(14.30, 5.45, 16.05, 10.05));
  addCeilingPoly(rect(16.05, 4.30, 19.75, 10.05));
  [[3.6,3.5],[5.8,3.5],[3.6,5.0],[5.8,5.0],[3.7,8.1],[8.8,7.0],[12.0,4.9],[17.8,5.6],[17.8,8.5]].forEach(([x,z]) => addLedSpot(x,z));

  // --- Barandas metálicas negras (fiel a fachada Buenos Aires) ---
  addRailingMetalAB(0.25, 1.50, 0.25, 6.28, { planter: true });
  addRailingMetalAB(0.25, 6.45, 0.25, 10.05, { planter: true });
  // Mamparas corredizas hacia terrazas + cierre esquina N
  addWallAB(2.00, 1.50, 2.00, 2.20, { t: EXT_T });
  addMamparaAB(2.00, 2.20, 2.00, 6.18, { panels: 3 });
  addMamparaAB(1.90, 6.45, 1.90, 9.95, { panels: 2 });

  // --- Muros Exteriores ---
  addWallAB(0.25, 1.50, 2.85, 1.50, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(2.85, 1.50, 2.85, 2.15, { t: EXT_T });
  addWallAB(2.85, 2.15, 7.55, 2.15, { t: EXT_T });
  // B-V Norte y Este
  addWallAB(7.55, 2.15, 9.15, 2.15, { t: EXT_T });
  addWallAB(9.15, 2.15, 9.15, 4.20, { t: EXT_T });
  // Muro separador contra ascensor/escalera + puerta ingreso exacta CAD (z=4.20, x=11.80..12.65)
  addWallAB(9.15, 4.20, 11.80, 4.20, { t: EXT_T });
  addDoorAB(11.80, 4.20, 12.65, 4.20, { main: true, hingeAtStart: true, swingSide: 1 });
  addWallAB(12.65, 4.20, 14.30, 4.20, { t: EXT_T });
  addWallAB(14.30, 4.20, 14.30, 4.30, { t: EXT_T });
  // Mocheta derecha del closet Dorm 1 contra Baño 1
  addWallAB(5.15, 7.20, 5.80, 7.20, { t: INT_T });
  // Muro Sur exterior (Dorm 1, Baño 1, Lav)
  addWallAB(0.25, 10.05, 7.55, 10.05, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(7.55, 10.05, 8.20, 10.05, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(8.20, 10.05, 9.40, 10.05, { sill: 1.05, head: 2.10 });
  addWallAB(9.40, 10.05, 10.05, 10.05, { t: EXT_T, mat: mats.wallExtBeige });
  // Muro patio/pozo de luz central (Cocina Este y Hall Oeste)
  addWallAB(10.05, 5.45, 10.05, 10.05, { t: EXT_T });
  addWallAB(10.05, 5.45, 14.30, 5.45, { t: EXT_T });
  addWallAB(14.30, 5.45, 14.30, 5.95, { t: EXT_T });
  addWindowAB(14.30, 5.95, 14.30, 7.80, { sill: 0.90, head: 2.20 });
  addWallAB(14.30, 7.80, 14.30, 10.05, { t: EXT_T });
  // Muro Sur Baño 2 + Dorm 3
  addWallAB(14.30, 10.05, 19.75, 10.05, { t: EXT_T, mat: mats.wallExtBeige });
  // Muros Este Dorm 2 y Dorm 3 + ventanas
  addWallAB(19.75, 3.40, 19.75, 4.95, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(19.75, 4.95, 19.75, 6.65, { sill: 0.95, head: 2.18 });
  addWallAB(19.75, 6.65, 19.75, 7.85, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(19.75, 7.85, 19.75, 9.60, { sill: 0.95, head: 2.18 });
  addWallAB(19.75, 9.60, 19.75, 10.05, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(18.55, 3.40, 19.75, 3.40, { t: EXT_T });
  addWallAB(18.55, 3.40, 18.55, 4.30, { t: INT_T });
  // Muro divisor Norte de Hall / Dorm 2 (continuo 14.30..18.55 con puerta)
  addWallAB(14.30, 4.30, 16.05, 4.30, { t: EXT_T });
  addWallAB(16.05, 4.30, 18.55, 4.30, { t: EXT_T });

  // --- Muros Interiores y Tabiques + Puertas (90° exacto CAD) ---
  // Muro divisor terrazas
  addWallAB(0.25, 6.36, 2.00, 6.36, { t: EXT_T });
  // Muro Sala / Dorm 1
  addWallAB(2.00, 6.28, 6.65, 6.28, { t: INT_T });
  addDoorAB(6.65, 6.28, 7.45, 6.28, { hingeAtStart: true, swingSide: 1 });
  // Muro B-V Oeste + Puerta B-V
  addWallAB(7.55, 2.15, 7.55, 4.20, { t: INT_T });
  addDoorAB(7.55, 4.20, 8.25, 4.20, { hingeAtStart: false, swingSide: -1 });
  addWallAB(8.25, 4.20, 9.15, 4.20, { t: INT_T });
  // Ducto B-V (paso foyer -> Sala-Comedor ABIERTO en x=9.15, z=4.20..5.45)
  addDuct(8.92, 2.62, 0.36, 0.72);
  // Muro Cocina Oeste y Norte + Puerta Cocina
  addWallAB(7.55, 5.45, 7.55, 10.05, { t: INT_T });
  addDoorAB(7.55, 5.45, 8.40, 5.45, { hingeAtStart: true, swingSide: 1 });
  addWallAB(8.40, 5.45, 10.05, 5.45, { t: INT_T });
  // Tabique Cocina / Lav + Puerta
  addWallAB(7.55, 8.85, 8.55, 8.85, { t: INT_T });
  addDoorAB(8.55, 8.85, 9.25, 8.85, { hingeAtStart: false, swingSide: 1 });
  addWallAB(9.25, 8.85, 10.05, 8.85, { t: INT_T });
  // Muro Baño 1 + Puerta
  addWallAB(5.80, 7.20, 5.80, 10.05, { t: INT_T });
  addWallAB(5.80, 7.20, 5.95, 7.20, { t: INT_T });
  addDoorAB(5.95, 7.20, 6.65, 7.20, { hingeAtStart: true, swingSide: 1 });
  addWallAB(6.65, 7.20, 7.55, 7.20, { t: INT_T });
  // Ducto Baño 1
  addDuct(7.20, 9.65, 0.55, 0.65);
  // Muro Hall / Dorm 2 y Dorm 3 + Puertas
  addWallAB(16.05, 4.30, 16.05, 4.45, { t: INT_T });
  addDoorAB(16.05, 4.45, 16.05, 5.20, { hingeAtStart: false, swingSide: -1 });
  addWallAB(16.05, 5.20, 16.05, 7.05, { t: INT_T });
  addDoorAB(16.05, 7.05, 16.05, 7.80, { hingeAtStart: true, swingSide: -1 });
  addWallAB(16.05, 7.80, 16.05, 10.05, { t: INT_T });
  // Muro entre Dorm 2 y Dorm 3
  addWallAB(16.05, 6.95, 19.75, 6.95, { t: INT_T });
  // Muro Baño 2 + Puerta
  addWallAB(14.30, 8.05, 14.40, 8.05, { t: INT_T });
  addDoorAB(14.40, 8.05, 15.10, 8.05, { hingeAtStart: true, swingSide: 1 });
  addWallAB(15.10, 8.05, 16.05, 8.05, { t: INT_T });

  // --- Zócalos SPC EXACTOS (solo caras interiores secas, orientados con addZocaloToward) ---
  // Sala-Comedor
  addZocaloToward(2.85, 2.15, 7.55, 2.15, 5.0, 4.0, EXT_T);
  addZocaloToward(2.00, 1.50, 2.85, 1.50, 2.4, 2.5, EXT_T);
  addZocaloToward(2.85, 1.50, 2.85, 2.15, 2.4, 1.9, EXT_T);
  addZocaloToward(7.55, 2.15, 7.55, 4.20, 5.0, 3.2, INT_T); // lado Sala (NO B-V)
  addZocaloToward(2.00, 6.28, 6.65, 6.28, 4.5, 4.5, INT_T); // lado Sala
  // Dorm Principal
  addZocaloToward(2.00, 6.28, 5.80, 6.28, 3.5, 8.0, INT_T); // lado Dorm 1
  addZocaloToward(1.90, 10.05, 5.80, 10.05, 3.5, 8.5, EXT_T);
  addZocaloToward(5.80, 6.28, 5.80, 7.20, 6.5, 6.7, INT_T); // distribuidor Dorm 1
  // Pasadizo / Ingreso (dividido alrededor de puerta principal 11.80..12.65)
  addZocaloToward(10.05, 4.20, 11.80, 4.20, 11.0, 4.8, EXT_T);
  addZocaloToward(12.65, 4.20, 14.30, 4.20, 13.5, 4.8, EXT_T);
  addZocaloToward(10.05, 5.45, 14.30, 5.45, 12.0, 4.8, EXT_T);
  // Hall Dorm 2 / 3
  addZocaloToward(14.30, 4.30, 16.05, 4.30, 15.1, 5.0, EXT_T);
  addZocaloToward(16.05, 5.20, 16.05, 7.05, 15.2, 6.1, INT_T); // lado Hall
  addZocaloToward(14.30, 7.80, 14.30, 8.05, 15.0, 7.9, EXT_T);
  // Dorm 2
  addZocaloToward(16.05, 4.30, 18.55, 4.30, 17.3, 5.5, EXT_T);
  addZocaloToward(16.05, 5.20, 16.05, 6.95, 17.5, 6.0, INT_T);
  addZocaloToward(16.05, 6.95, 19.75, 6.95, 17.8, 5.8, INT_T); // lado Dorm 2
  // Dorm 3
  addZocaloToward(16.05, 6.95, 19.75, 6.95, 17.8, 8.2, INT_T); // lado Dorm 3
  addZocaloToward(16.05, 7.80, 16.05, 10.05, 17.5, 9.0, INT_T); // lado Dorm 3 (NO B-2)
  addZocaloToward(16.05, 10.05, 19.75, 10.05, 17.8, 8.8, EXT_T);

  // --- Mobiliario 3D orientado y con circulación libre ---
  // Sala-Comedor
  addRug(3.65, 4.05, 0, 2.40, 2.20);
  addSofa(3.65, 5.25, Math.PI, 2.25, 0.88);
  addSofa(3.65, 2.90, 0, 1.85, 0.84);
  addCoffeeTable(3.65, 4.05, 0, 1.00, 0.58);
  addDining(6.05, 3.95, Math.PI / 2, 6, false);
  // Terraza
  addPlant(0.85, 2.10, 1.15);
  addPlant(0.85, 9.45, 1.05);
  // Dorm Principal
  addBed(3.35, 8.85, Math.PI, 1.65, 2.00);
  addNightstand(2.25, 9.55, Math.PI);
  addNightstand(4.45, 9.55, Math.PI);
  addCloset(5.45, 8.65, -Math.PI / 2, 2.50, 0.58);
  // Baño Principal
  addShower(6.35, 9.45, 0, 0.96, 0.96, { front: true, side: false });
  addToilet(7.08, 8.40, -Math.PI / 2);
  addVanity(7.18, 7.72, -Math.PI / 2, 0.72);
  // Baño Visita
  addToilet(8.15, 2.65, 0);
  addVanity(8.85, 3.55, -Math.PI / 2, 0.68);
  // Cocina (muebles altos SOLO sobre mostradores, NUNCA sobre refrigerador)
  addKitchenRun(7.92, 7.15, Math.PI / 2, 2.50, { stove: true, stoveOffset: -0.15, upper: true });
  addKitchenRun(9.68, 7.65, -Math.PI / 2, 1.95, { sink: true, sinkOffset: 0.1, upper: true });
  addFridge(9.62, 6.00, -Math.PI / 2);
  // Lavandería
  addLaundrySet(8.75, 9.52, Math.PI, false);
  // Baño 2
  addToilet(14.78, 9.60, Math.PI);
  addVanity(15.65, 8.42, -Math.PI / 2, 0.64);
  addShower(15.55, 9.48, Math.PI, 0.90, 0.92, { front: true, side: false });
  // Dorm 2
  addBed(17.75, 5.78, Math.PI, 1.25, 1.95);
  addNightstand(16.82, 6.50, Math.PI);
  addCloset(19.15, 3.85, 0, 1.05, 0.56);
  // Dorm 3
  addBed(18.05, 8.85, Math.PI, 1.25, 1.95);
  addNightstand(17.10, 9.55, Math.PI);
  addCloset(16.40, 9.05, Math.PI / 2, 1.80, 0.56);

  // --- Etiquetas ---
  addLabel('TERRAZA', '4.70×1.45', 1.12, 3.90);
  addLabel('SALA-COMEDOR', '4.70×5.65', 4.85, 4.10);
  addLabel('B-V', '1.80×1.30', 8.35, 3.15);
  addLabel('DORM. PPAL', '3.40×4.05', 3.40, 8.15);
  addLabel('B-P', '2.40×1.60', 6.68, 8.60);
  addLabel('COCINA', '3.25×2.35', 8.80, 7.15);
  addLabel('LAV.', '0.90×2.35', 8.80, 9.45);
  addLabel('HALL', '3.70×1.75', 15.15, 6.20);
  addLabel('B-2', '1.75×1.75', 15.18, 9.05);
  addLabel('DORM. 2', '2.75×3.45', 17.90, 5.60);
  addLabel('DORM. 3', '2.65×2.85', 17.90, 8.50);

  return b;
}
