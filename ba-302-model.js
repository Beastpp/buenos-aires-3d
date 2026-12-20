/* BUENOS AIRES — Dpto. 302 / 402 / 502 (Bloque Frontal Norte, Piso Típico)
 * Geometría extraída de Anteproyecto P06 (grid_302.png, escala exacta 1:100). */
import { createUnitBuilder, EXT_T, INT_T } from './ba-ar-common.js';

export function buildBA302(mats) {
  const b = createUnitBuilder(mats);
  const { addFloorPoly, addCeilingPoly, addLedSpot, addWallAB, addZocaloToward,
    addDoorAB, addWindowAB, addMamparaAB, addRailingMetalAB, addDuct,
    addBed, addNightstand, addCloset, addSofa, addCoffeeTable, addRug, addTVUnit,
    addDining, addKitchenRun, addFridge, addLaundrySet, addToilet, addVanity, addShower,
    addPlant, addLabel, rect } = b;

  // --- Pisos por ambiente ---
  addFloorPoly(rect(0.10, 3.25, 1.05, 6.30), mats.floorTerrace, 0, 0.06, 'Terraza Frontal');
  addFloorPoly([[5.10, 3.25], [6.20, 0.85], [7.00, 0.85], [7.00, 3.25]], mats.floorTerrace, 0, 0.06, 'Terraza Norte');
  addFloorPoly(rect(1.05, 3.25, 7.00, 7.05), mats.floorSPC, 0, 0.06, 'Sala-Comedor');
  addFloorPoly(rect(6.95, 5.45, 9.60, 7.08), mats.floorSPC, 0, 0.06, 'Ingreso');
  addFloorPoly(rect(7.00, 4.45, 7.70, 5.55), mats.floorSPC, 0, 0.06, 'Transición Sala');
  addFloorPoly(rect(7.70, 4.45, 8.75, 5.55), mats.floorKitchen, 0, 0.06, 'Cocina Sur');
  addFloorPoly(rect(7.00, 0.85, 9.65, 4.45), mats.floorKitchen, 0, 0.06, 'Cocina');
  addFloorPoly(rect(9.65, 0.85, 11.20, 3.15), mats.floorKitchen, 0, 0.06, 'Lavandería');
  addFloorPoly(rect(11.20, 0.85, 12.85, 3.15), mats.floorSPC, 0, 0.06, 'Walk-in Closet');
  addFloorPoly(rect(9.65, 3.15, 12.85, 4.45), mats.floorBath, 0, 0.06, 'Baño Principal');
  addFloorPoly(rect(8.75, 4.45, 11.20, 5.55), mats.floorBath, 0, 0.06, 'Baño Visita');
  addFloorPoly(rect(9.45, 5.45, 17.15, 6.82), mats.floorSPC, 0, 0.06, 'Hall');
  addFloorPoly(rect(12.00, 4.45, 13.85, 5.55), mats.floorSPC, 0, 0.06, 'Vestíbulo Dorm 1');
  addFloorPoly(rect(13.85, 4.85, 17.15, 5.55), mats.floorSPC, 0, 0.06, 'Hall Norte');
  addFloorPoly(rect(16.35, 3.85, 17.15, 5.55), mats.floorSPC, 0, 0.06, 'Hall Este');
  addFloorPoly(rect(12.85, 0.85, 16.35, 4.85), mats.floorSPC, 0, 0.06, 'Dorm 1');
  addFloorPoly(rect(16.35, 0.85, 20.30, 3.85), mats.floorSPC, 0, 0.06, 'Dorm 2');
  addFloorPoly(rect(17.15, 3.85, 19.60, 5.20), mats.floorBath, 0, 0.06, 'Baño 2');
  addFloorPoly(rect(17.15, 5.20, 20.30, 8.45), mats.floorSPC, 0, 0.06, 'Dorm 3');
  addFloorPoly(rect(16.35, 6.75, 17.15, 8.45), mats.floorSPC, 0, 0.06, 'Dorm 3 Oeste');

  // --- Techos + Spots LED 3000K ---
  addCeilingPoly(rect(1.05, 3.25, 7.00, 7.05));
  addCeilingPoly(rect(7.00, 0.85, 11.20, 4.45));
  addCeilingPoly(rect(12.85, 0.85, 16.35, 4.85));
  addCeilingPoly(rect(16.35, 0.85, 20.30, 3.85));
  addCeilingPoly(rect(17.15, 5.20, 20.30, 8.45));
  addCeilingPoly(rect(16.35, 6.75, 17.15, 8.45));
  addCeilingPoly(rect(9.55, 5.55, 17.15, 6.75));
  [[2.9,5.0],[5.3,5.0],[8.3,2.6],[14.6,2.8],[18.3,2.3],[18.2,7.2],[13.5,6.1]].forEach(([x,z]) => addLedSpot(x,z));

  // --- Barandas metálicas negras ---
  addRailingMetalAB(0.10, 3.25, 0.10, 6.30, { planter: true });
  addRailingMetalAB(5.10, 3.25, 6.20, 0.85, { planter: true });
  addRailingMetalAB(6.20, 0.85, 7.00, 0.85);
  // Mamparas
  addMamparaAB(1.05, 3.40, 1.05, 6.20, { panels: 2 });
  addMamparaAB(5.25, 3.25, 6.90, 3.25, { panels: 2 });

  // --- Muros Exteriores (100% continuos según Anteproyecto P06) ---
  addWallAB(0.10, 3.25, 5.25, 3.25, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(0.10, 6.30, 1.05, 6.30, { t: EXT_T, mat: mats.wallExtBeige });
  addWallAB(1.05, 6.20, 1.05, 7.05, { t: EXT_T });
  addWallAB(1.05, 7.05, 7.00, 7.05, { t: EXT_T });
  // Fachada Norte (Cocina, Lav, W-CL, Dorm 1, Dorm 2)
  addWallAB(7.00, 0.85, 7.80, 0.85, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(7.80, 0.85, 9.20, 0.85, { sill: 1.05, head: 2.15 });
  addWallAB(9.20, 0.85, 10.20, 0.85, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(10.20, 0.85, 11.15, 0.85, { sill: 1.05, head: 2.15 });
  addWallAB(11.15, 0.85, 13.85, 0.85, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(13.85, 0.85, 15.65, 0.85, { sill: 0.95, head: 2.18 });
  addWallAB(15.65, 0.85, 16.35, 0.85, { t: EXT_T, mat: mats.wallExtBeige });
  addWindowAB(16.35, 0.85, 18.00, 0.85, { sill: 0.95, head: 2.18 });
  addWallAB(18.00, 0.85, 20.30, 0.85, { t: EXT_T, mat: mats.wallExtBeige });
  // Fachada Este
  addWallAB(20.30, 0.85, 20.30, 8.45, { t: EXT_T, mat: mats.wallExtBeige });
  // Muro Sur Hall / Dorm 3 + ventana Sur Dorm 3 + puerta principal exacta CAD (z=6.75, x=9.80..10.65)
  addWallAB(16.35, 8.45, 17.75, 8.45, { t: EXT_T });
  addWindowAB(17.75, 8.45, 19.15, 8.45, { sill: 0.95, head: 2.18 });
  addWallAB(19.15, 8.45, 20.30, 8.45, { t: EXT_T });
  addWallAB(9.55, 6.75, 9.80, 6.75, { t: EXT_T });
  addDoorAB(9.80, 6.75, 10.65, 6.75, { main: true, hingeAtStart: false, swingSide: -1 });
  addWallAB(10.65, 6.75, 17.15, 6.75, { t: EXT_T });
  addWallAB(7.00, 7.05, 9.55, 7.05, { t: EXT_T });
  addWallAB(9.55, 6.75, 9.55, 7.05, { t: EXT_T });
  addWallAB(16.35, 6.75, 16.35, 8.45, { t: EXT_T });
  // Paso Ingreso -> Sala-Comedor 100% ABIERTO (eliminada pared errada x=7.00)
  // Ductos B-V y Baño 2 + muros cerrando ducto B-V
  addDuct(11.60, 5.00, 0.78, 1.06);
  addWallAB(11.20, 4.45, 11.20, 5.55, { t: INT_T });
  addWallAB(11.20, 5.55, 12.00, 5.55, { t: INT_T });
  addDuct(19.90, 4.52, 0.56, 1.15);

  // --- Muros Interiores + Puertas (100% continuos según grid_302.png) ---
  // Cocina Oeste + Puerta VERTICAL exacta CAD (alineada con muro sur B-V z=5.55)
  addWallAB(7.00, 0.85, 7.00, 4.45, { t: INT_T });
  addWallAB(7.00, 4.45, 7.70, 4.45, { t: INT_T });
  addDoorAB(7.70, 4.45, 7.70, 5.45, { hingeAtStart: false, swingSide: -1 });
  addWallAB(7.70, 5.55, 8.75, 5.55, { t: INT_T });
  // Lavandería + Puerta desde cocina
  addWallAB(9.65, 0.85, 9.65, 1.00, { t: INT_T });
  addDoorAB(9.65, 1.00, 9.65, 1.70, { hingeAtStart: true, swingSide: 1 });
  addWallAB(9.65, 1.70, 9.65, 3.15, { t: INT_T });
  addWallAB(9.65, 3.15, 12.85, 3.15, { t: INT_T });
  // W-CL y cierre continuo x=12.85 hasta z=4.45 (deja abierto vestíbulo -> Dorm 1)
  addWallAB(11.20, 0.85, 11.20, 3.15, { t: INT_T });
  addWallAB(12.85, 0.85, 12.85, 1.05, { t: INT_T });
  addDoorAB(12.85, 1.05, 12.85, 1.75, { hingeAtStart: true, swingSide: 1 });
  addWallAB(12.85, 1.75, 12.85, 4.45, { t: INT_T });
  // Baño Principal + Baño Visita muro Norte continuo (cierra detrás del refrigerador 8.75..9.65)
  addWallAB(9.65, 3.15, 9.65, 4.45, { t: INT_T, mat: mats.wallTileBath });
  addWallAB(8.75, 4.45, 12.10, 4.45, { t: INT_T });
  addDoorAB(12.10, 4.45, 12.80, 4.45, { hingeAtStart: false, swingSide: -1 });
  // Baño Visita + Puerta (bisagra a la derecha x=10.25, abre al Norte sin chocar con lavadero)
  addWallAB(8.75, 4.45, 8.75, 5.55, { t: INT_T });
  addWallAB(8.75, 5.55, 9.55, 5.55, { t: INT_T });
  addDoorAB(9.55, 5.55, 10.25, 5.55, { hingeAtStart: false, swingSide: -1 });
  addWallAB(10.25, 5.55, 11.20, 5.55, { t: INT_T });
  addDoorAB(12.00, 5.55, 12.80, 5.55, { hingeAtStart: true, swingSide: -1 });
  // Quiebre en L Dorm 1 / Hall (exacto grid_302.png y com_p13.png)
  addWallAB(12.80, 5.55, 13.85, 5.55, { t: INT_T });
  addWallAB(13.85, 4.85, 13.85, 5.55, { t: INT_T });
  addWallAB(13.85, 4.85, 16.35, 4.85, { t: INT_T });
  // Muro Este Dorm 1 100% sólido y continuo (cabecera de cama)
  addWallAB(16.35, 0.85, 16.35, 4.85, { t: INT_T });
  // Puerta Dorm 2 al Norte del pasadizo Este + muro divisorio Dorm 2 / B-2
  addDoorAB(16.35, 3.85, 17.15, 3.85, { hingeAtStart: true, swingSide: -1 });
  addWallAB(17.15, 3.85, 20.30, 3.85, { t: INT_T });
  // Muro Oeste colineal B-2 y Dorm 3 en x=17.15 (sin muro debajo de z=6.75!)
  addWallAB(17.15, 3.85, 17.15, 4.00, { t: INT_T });
  addDoorAB(17.15, 4.00, 17.15, 4.70, { hingeAtStart: true, swingSide: -1 });
  addWallAB(17.15, 4.70, 17.15, 5.85, { t: INT_T });
  addWallAB(17.15, 5.20, 20.30, 5.20, { t: INT_T });
  addDoorAB(17.15, 5.85, 17.15, 6.70, { hingeAtStart: true, swingSide: -1 });

  // --- Zócalos SPC EXACTOS (SOLO ambientes secos, NUNCA en baños/cocina/terrazas/closets) ---
  // Sala-Comedor
  addZocaloToward(1.05, 3.25, 5.25, 3.25, 3.0, 5.0, EXT_T);
  addZocaloToward(1.05, 7.05, 7.00, 7.05, 4.0, 5.0, EXT_T);
  addZocaloToward(1.05, 6.20, 1.05, 7.05, 2.0, 6.6, EXT_T);
  addZocaloToward(7.00, 3.25, 7.00, 4.45, 5.8, 3.8, INT_T); // lado Sala/Comedor (solo tramo z=3.25..4.45)
  // Vestíbulo / Hall (sin cruzar puerta principal 9.80..10.65 ni puerta B-V!)
  addZocaloToward(7.00, 7.05, 9.55, 7.05, 8.2, 6.2, EXT_T);
  addZocaloToward(7.70, 5.55, 8.75, 5.55, 8.2, 6.2, INT_T); // cara Ingreso (NO Cocina)
  addZocaloToward(8.75, 5.55, 9.55, 5.55, 9.1, 6.2, INT_T); // cara Ingreso (NO B-V)
  addZocaloToward(10.25, 5.55, 12.00, 5.55, 11.1, 6.2, INT_T); // cara Hall (NO ducto/B-V)
  addZocaloToward(12.80, 5.55, 13.85, 5.55, 13.3, 6.1, INT_T); // cara Hall
  addZocaloToward(13.85, 4.85, 13.85, 5.55, 14.5, 5.2, INT_T); // cara Hall (quiebre L)
  addZocaloToward(13.85, 4.85, 16.35, 4.85, 15.0, 5.8, INT_T); // lado Hall
  addZocaloToward(16.35, 3.85, 16.35, 4.85, 16.75, 4.35, INT_T); // lado Hall Este
  addZocaloToward(10.65, 6.75, 17.15, 6.75, 13.5, 6.0, EXT_T); // lado Hall (NO cruza puerta)
  // Dorm 1 + Vestíbulo
  addZocaloToward(12.85, 0.85, 13.85, 0.85, 13.3, 2.0, EXT_T);
  addZocaloToward(15.65, 0.85, 16.35, 0.85, 16.0, 2.0, EXT_T);
  addZocaloToward(12.85, 1.75, 12.85, 4.45, 14.2, 3.0, INT_T); // lado Dorm 1 (NO B-P/W-CL)
  addZocaloToward(12.80, 5.55, 13.85, 5.55, 13.3, 5.0, INT_T); // lado Vestíbulo Dorm 1
  addZocaloToward(13.85, 4.85, 13.85, 5.55, 13.3, 5.2, INT_T); // lado Vestíbulo Dorm 1
  addZocaloToward(13.85, 4.85, 16.35, 4.85, 15.0, 3.0, INT_T); // lado Dorm 1
  addZocaloToward(16.35, 0.85, 16.35, 4.85, 15.0, 2.5, INT_T); // lado Dorm 1 (muro continuo)
  // Dorm 2 (sin pasar detrás del closet en z=3.50!)
  addZocaloToward(18.00, 0.85, 20.30, 0.85, 19.0, 2.0, EXT_T);
  addZocaloToward(20.30, 0.85, 20.30, 3.20, 19.0, 2.0, EXT_T);
  addZocaloToward(16.35, 0.85, 16.35, 3.85, 17.5, 2.0, INT_T);
  // Dorm 3 (planta en L exacta al 2D, sin pasar detrás del closet en z=5.52!)
  addZocaloToward(16.35, 6.75, 16.35, 8.45, 17.5, 7.6, EXT_T);
  addZocaloToward(16.35, 6.75, 17.15, 6.75, 16.75, 7.6, EXT_T);
  addZocaloToward(16.35, 8.45, 20.30, 8.45, 18.3, 7.5, EXT_T);
  addZocaloToward(20.30, 5.80, 20.30, 8.45, 19.0, 7.2, EXT_T);

  // --- Mobiliario 3D ---
  // Sala-Comedor
  addRug(2.85, 5.25, 0, 2.30, 2.15);
  addSofa(2.85, 6.35, Math.PI, 2.10, 0.86);
  addTVUnit(2.85, 3.55, 0, 1.65);
  addCoffeeTable(2.85, 5.25, 0, 0.96, 0.56);
  addDining(5.55, 5.15, Math.PI / 2, 4, true);
  addPlant(0.60, 3.70, 1.0);
  addPlant(6.45, 1.45, 1.05);
  // Cocina + Lav
  addKitchenRun(7.38, 2.40, Math.PI / 2, 2.75, { stove: true, stoveOffset: -0.25, upper: true });
  addKitchenRun(9.28, 2.35, -Math.PI / 2, 1.55, { sink: true, upper: true });
  addFridge(9.20, 3.92, -Math.PI / 2);
  addLaundrySet(10.62, 1.65, -Math.PI / 2, false);
  // W-CL (clóset en L exacto al plano comercial 2D)
  addCloset(11.48, 2.00, Math.PI / 2, 2.10, 0.52);
  addCloset(12.28, 2.86, Math.PI, 1.02, 0.48);
  // Baño Principal
  addShower(10.22, 3.78, Math.PI / 2, 1.15, 0.95, { front: true, side: false });
  addToilet(11.20, 3.45, 0);
  addVanity(12.22, 3.50, 0, 0.72);
  // Baño Visita
  addVanity(9.08, 4.95, Math.PI / 2, 0.62);
  addToilet(10.75, 4.95, -Math.PI / 2);
  // Dorm 1
  addBed(15.20, 2.70, -Math.PI / 2, 1.65, 2.00);
  addNightstand(15.98, 1.60, -Math.PI / 2);
  addNightstand(15.98, 3.80, -Math.PI / 2);
  // Dorm 2
  addBed(19.05, 1.85, -Math.PI / 2, 1.25, 1.95);
  addNightstand(19.85, 2.78, -Math.PI / 2);
  addCloset(18.60, 3.50, Math.PI, 2.60, 0.54);
  // Baño 2
  addVanity(17.70, 4.82, Math.PI, 0.64);
  addToilet(18.45, 4.82, Math.PI);
  addShower(19.20, 4.50, -Math.PI / 2, 1.15, 0.78, { front: true, side: false });
  // Dorm 3 (planta en L exacta al 2D: clóset muro a muro, cama al Sur, velador al Oeste)
  addCloset(18.72, 5.52, 0, 2.95, 0.54);
  addBed(19.50, 7.38, Math.PI, 1.20, 1.92);
  addNightstand(18.55, 8.10, Math.PI);

  // --- Etiquetas ---
  addLabel('TERRAZA', '3.05×0.85', 0.58, 4.75);
  addLabel('TERRAZA N', '2.45×1.80', 6.25, 2.05);
  addLabel('SALA-COMEDOR', '4.00×6.00', 4.10, 5.15);
  addLabel('COCINA', '2.45×4.50', 8.35, 2.60);
  addLabel('LAV.', '2.05×1.35', 10.42, 2.00);
  addLabel('W-CL', '2.05×1.60', 12.02, 2.00);
  addLabel('B-P', '1.25×3.10', 11.25, 3.80);
  addLabel('B-V', '1.00×2.35', 9.95, 5.00);
  addLabel('DORM. 1', '3.80×3.25', 14.55, 2.85);
  addLabel('DORM. 2', '2.35×3.85', 18.30, 2.25);
  addLabel('B-2', '1.15×2.20', 18.35, 4.52);
  addLabel('DORM. 3', '2.65×3.80', 18.00, 7.35);

  return b;
}
