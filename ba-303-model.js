/* BUENOS AIRES — Dpto. 202 / 303 / 403 / 503 (Bloque Posterior Centro-Sur)
 * Geometría extraída de Anteproyecto P06 (grid_303.png, escala exacta 1:100). */
import { createUnitBuilder, EXT_T, INT_T } from './ba-ar-common.js';

export function buildBA303(mats) {
  const b = createUnitBuilder(mats);
  const { addFloorPoly, addCeilingPoly, addLedSpot, addWallAB, addZocaloToward,
    addDoorAB, addWindowAB, addMamparaAB, addRailingMetalAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug, addTVUnit,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addPlant, addLabel, rect } = b;

  // --- Pisos por ambiente ---
  addFloorPoly(rect(1.30, 0.30, 2.75, 3.60), mats.floorTerrace, 0, 0.06, 'Terraza');
  addFloorPoly(rect(2.75, 0.30, 9.65, 3.60), mats.floorSPC, 0, 0.06, 'Sala-Comedor');
  addFloorPoly(rect(9.65, 1.85, 11.95, 3.30), mats.floorSPC, 0, 0.06, 'Ingreso');
  addFloorPoly(rect(1.30, 3.60, 3.00, 5.20), mats.floorKitchen, 0, 0.06, 'Lavandería');
  addFloorPoly(rect(3.00, 3.60, 7.90, 5.20), mats.floorKitchen, 0, 0.06, 'Cocina');
  addFloorPoly(rect(7.90, 3.25, 9.50, 5.95), mats.floorBath, 0, 0.06, 'Baño Principal');
  addFloorPoly(rect(9.50, 3.30, 10.65, 6.75), mats.floorSPC, 0, 0.06, 'Pasillo');
  addFloorPoly(rect(10.65, 3.85, 12.10, 5.60), mats.floorBath, 0, 0.06, 'Baño Visita');
  addFloorPoly(rect(1.90, 5.20, 6.75, 9.05), mats.floorSPC, 0, 0.06, 'Dorm 1');
  addFloorPoly(rect(6.75, 5.20, 9.50, 6.75), mats.floorSPC, 0, 0.06, 'Distrib. Dorms');
  addFloorPoly(rect(6.75, 6.75, 10.65, 9.05), mats.floorSPC, 0, 0.06, 'Dorm 2');
  addFloorPoly(rect(10.65, 6.15, 12.10, 9.05), mats.floorBath, 0, 0.06, 'Baño 2');

  // --- Techos + Spots LED 3000K ---
  addCeilingPoly(rect(2.75, 0.30, 9.65, 3.60));
  addCeilingPoly(rect(1.30, 3.60, 7.90, 5.20));
  addCeilingPoly(rect(9.50, 1.85, 11.95, 6.75));
  addCeilingPoly(rect(1.90, 5.95, 6.75, 9.05));
  addCeilingPoly(rect(6.75, 6.75, 10.65, 9.05));
  [[4.3,1.9],[7.1,1.9],[5.3,4.4],[4.3,7.5],[8.4,7.8],[10.0,4.8]].forEach(([x,z]) => addLedSpot(x,z));

  // --- Baranda metálica negra Terraza ---
  addRailingMetalAB(1.30, 0.30, 1.30, 3.60, { planter: true });
  addMamparaAB(2.75, 0.42, 2.75, 3.48, { panels: 2 });

  // --- Muros Exteriores ---
  addWallAB(1.30, 0.30, 9.65, 0.30, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(9.65, 0.30, 9.65, 1.85, { t: EXT_T });
  addWallAB(9.65, 1.85, 11.95, 1.85, { t: EXT_T });
  addDoorAB(11.95, 2.00, 11.95, 2.95, { main: true, hingeAtStart: true, swingSide: 1 });
  addWallAB(11.95, 2.95, 11.95, 9.05, { t: EXT_T });
  // Lavandería ventana Oeste
  addWallAB(1.30, 3.60, 1.30, 3.80, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(1.30, 3.80, 1.30, 5.05, { sill: 1.00, head: 2.18 });
  addWallAB(1.30, 5.05, 1.30, 5.20, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(1.30, 5.20, 1.90, 5.20, { t: EXT_T });
  // Sur Dorm 1 (4.81 m real CAD con ventanal al pozo de luz)
  addWallAB(1.90, 5.20, 1.90, 9.05, { t: EXT_T });
  addWallAB(1.90, 9.05, 2.95, 9.05, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(2.95, 9.05, 5.80, 9.05, { sill: 0.90, head: 2.20 });
  addWallAB(5.80, 9.05, 12.10, 9.05, { t: EXT_T, mat: mats.wallExtBeige });
  // Ductos
  addDuct(11.35, 5.85, 1.30, 0.50);

  // --- Muros Interiores + Puertas ---
  // Muro Sala / Cocina + Puerta Cocina
  addWallAB(1.30, 3.60, 7.05, 3.60, { t: INT_T });
  addDoorAB(7.05, 3.60, 7.85, 3.60, { hingeAtStart: false, swingSide: 1 });
  // Muro Lav / Cocina + Puerta
  addWallAB(3.00, 3.60, 3.00, 3.72, { t: INT_T });
  addDoorAB(3.00, 3.72, 3.00, 4.42, { hingeAtStart: true, swingSide: -1 });
  addWallAB(3.00, 4.42, 3.00, 5.20, { t: INT_T });
  // Muro sur Cocina / Closet Dorm 1
  addWallAB(1.90, 5.20, 7.90, 5.20, { t: INT_T });
  // Baño 1 + Puerta
  addWallAB(7.90, 3.25, 7.90, 5.95, { t: INT_T });
  addWallAB(7.90, 3.25, 9.50, 3.25, { t: INT_T });
  addWallAB(9.50, 3.25, 9.50, 5.95, { t: INT_T });
  addDoorAB(8.00, 5.95, 8.70, 5.95, { hingeAtStart: true, swingSide: -1 });
  addWallAB(8.70, 5.95, 9.50, 5.95, { t: INT_T });
  // Baño Visita + Puerta (muro norte continuo 10.65..12.10)
  addWallAB(10.65, 3.85, 12.10, 3.85, { t: INT_T });
  addWallAB(10.65, 3.85, 10.65, 4.00, { t: INT_T });
  addDoorAB(10.65, 4.00, 10.65, 4.65, { hingeAtStart: true, swingSide: -1 });
  addWallAB(10.65, 4.65, 10.65, 5.60, { t: INT_T });
  addWallAB(10.65, 5.60, 12.10, 5.60, { t: INT_T });
  // Muro norte Baño 2 + cierre Pasillo
  addWallAB(10.65, 6.15, 12.10, 6.15, { t: INT_T });
  addWallAB(10.65, 5.60, 10.65, 6.75, { t: INT_T });
  // Dorm 1 / Dorm 2 + Puerta Dorm 1
  addWallAB(6.75, 6.75, 6.75, 9.05, { t: INT_T });
  addWallAB(6.75, 6.75, 8.05, 6.75, { t: INT_T });
  addDoorAB(8.05, 6.75, 8.80, 6.75, { hingeAtStart: true, swingSide: 1 });
  // Dorm 2 / Baño 2 + Puertas
  addWallAB(8.80, 6.75, 9.95, 6.75, { t: INT_T });
  addDoorAB(9.95, 6.75, 10.65, 6.75, { hingeAtStart: true, swingSide: 1 });
  addWallAB(10.65, 6.75, 10.65, 6.80, { t: INT_T });
  addDoorAB(10.65, 6.80, 10.65, 7.50, { hingeAtStart: false, swingSide: -1 });
  addWallAB(10.65, 7.50, 10.65, 9.05, { t: INT_T });

  // --- Zócalos SPC EXACTOS (solo caras interiores secas, orientados con addZocaloToward) ---
  // Sala-Comedor
  addZocaloToward(2.75, 0.30, 9.65, 0.30, 6.0, 2.0, EXT_T);
  addZocaloToward(9.65, 0.30, 9.65, 1.85, 8.0, 1.2, EXT_T);
  addZocaloToward(9.65, 1.85, 11.95, 1.85, 10.8, 2.5, EXT_T);
  addZocaloToward(2.75, 3.60, 7.05, 3.60, 5.0, 2.0, INT_T); // lado Sala (NO Cocina)
  // Pasillo
  addZocaloToward(9.50, 3.25, 9.50, 5.95, 10.1, 4.5, INT_T); // lado Pasillo (NO B-P)
  addZocaloToward(10.65, 4.65, 10.65, 6.75, 10.1, 5.6, INT_T); // lado Pasillo (NO B-V)
  // Dorm 1
  addZocaloToward(1.90, 5.95, 1.90, 9.05, 3.5, 7.5, EXT_T); // lado Dorm 1 (dentro!)
  addZocaloToward(1.90, 5.20, 2.55, 5.20, 2.2, 6.2, INT_T);
  addZocaloToward(5.80, 9.05, 6.75, 9.05, 6.2, 8.0, EXT_T);
  addZocaloToward(6.75, 6.75, 6.75, 9.05, 5.2, 7.8, INT_T); // lado Dorm 1
  // Dorm 2
  addZocaloToward(6.75, 6.75, 6.75, 9.05, 8.0, 7.8, INT_T); // lado Dorm 2
  addZocaloToward(6.75, 6.75, 8.05, 6.75, 7.4, 7.8, INT_T); // lado Dorm 2
  addZocaloToward(6.75, 9.05, 10.65, 9.05, 8.5, 7.8, EXT_T); // lado Dorm 2 (NO B-2)

  // --- Mobiliario 3D ---
  // Sala-Comedor
  addRug(4.30, 1.95, 0, 2.35, 2.10);
  addSofa(4.30, 0.90, 0, 2.15, 0.85);
  addSofa(4.30, 3.05, Math.PI, 1.55, 0.80);
  addCoffeeTable(4.30, 1.95, 0, 0.95, 0.56);
  addDining(7.25, 1.95, 0, 4, true);
  addPlant(1.85, 0.85, 1.10);
  // Cocina + Lavandería (muebles altos SOLO sobre mostradores)
  addKitchenRun(5.25, 4.84, Math.PI, 3.45, { sink: true, sinkOffset: -1.15, stove: true, stoveOffset: 0.45, upper: true });
  addFridge(7.42, 4.78, Math.PI);
  addLaundrySet(2.15, 4.82, Math.PI, false);
  // Baño Principal
  addShower(8.68, 3.70, 0, 1.38, 0.78, { front: true, side: false });
  addToilet(9.05, 4.45, -Math.PI / 2);
  addVanity(9.10, 5.25, -Math.PI / 2, 0.65);
  // Baño Visita
  addVanity(11.68, 4.30, -Math.PI / 2, 0.58);
  addToilet(11.60, 5.10, -Math.PI / 2);
  // Baño 2
  addVanity(11.35, 6.45, 0, 0.65);
  addToilet(11.65, 7.65, -Math.PI / 2);
  addShower(11.35, 8.50, Math.PI, 1.25, 0.92, { front: true, side: false });
  // Dorm 1
  addBed(4.35, 7.80, Math.PI, 1.65, 2.00);
  addNightstand(3.25, 8.55, Math.PI);
  addNightstand(5.45, 8.55, Math.PI);
  addCloset(4.65, 5.56, 0, 4.20, 0.56);
  // Dorm 2
  addBed(8.25, 7.65, Math.PI / 2, 1.25, 1.95);
  addNightstand(7.15, 8.35, Math.PI / 2);
  addCloset(10.30, 8.25, -Math.PI / 2, 1.50, 0.54);

  // --- Etiquetas ---
  addLabel('TERRAZA', '3.20×1.30', 2.02, 1.95);
  addLabel('SALA-COMEDOR', '3.20×6.70', 5.75, 1.95);
  addLabel('LAV.', '1.50×1.55', 2.15, 4.40);
  addLabel('COCINA', '1.50×4.80', 5.35, 4.40);
  addLabel('B-P', '2.60×1.40', 8.70, 4.55);
  addLabel('B-V', '1.55×1.25', 11.35, 4.72);
  addLabel('DORM. 1', '3.20×4.80', 4.35, 7.50);
  addLabel('DORM. 2', '2.15×3.40', 8.65, 7.85);
  addLabel('B-2', '2.75×1.25', 11.38, 7.65);

  return b;
}
