import * as THREE from 'three';

export type UpholsteryFinish = 'ivory' | 'camel' | 'charcoal';

export interface ProceduralChairResult {
  group: THREE.Group;
  shadowMesh: THREE.Mesh;
  setUpholsteryFinish: (finish: UpholsteryFinish) => void;
  dispose: () => void;
}

const FINISH_PALETTE: Record<
  UpholsteryFinish,
  { color: string; sheen: string }
> = {
  ivory: { color: '#DCD2C3', sheen: '#EFE4D4' },
  camel: { color: '#9E734A', sheen: '#C99F76' },
  charcoal: { color: '#383330', sheen: '#635C57' },
};

/**
 * Generates an organic solid American Walnut diffuse texture with warm timber grain.
 */
function createWalnutDiffuseTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, '#4E2F1B');
    grad.addColorStop(0.28, '#623B22');
    grad.addColorStop(0.62, '#3E2313');
    grad.addColorStop(1, '#54321D');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 220; i++) {
      const yBase = (i / 220) * 512;
      const alpha = 0.1 + ((i * 19) % 10) * 0.016;
      ctx.strokeStyle =
        i % 3 === 0
          ? `rgba(26, 14, 7, ${alpha})`
          : `rgba(128, 82, 48, ${alpha * 0.85})`;
      ctx.lineWidth = 0.9 + (i % 4) * 0.6;
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 16) {
        const wave = Math.sin(x * 0.014 + i * 0.32) * 5.5 + Math.cos(x * 0.036 - i) * 2.2;
        if (x === 0) ctx.moveTo(x, yBase + wave);
        else ctx.lineTo(x, yBase + wave);
      }
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a fine neutral wool bouclé bump & micro-grain map so upholstery color tints cleanly.
 */
function createBoucleTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 256;
  colorCanvas.height = 256;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = 256;
  bumpCanvas.height = 256;
  const bCtx = bumpCanvas.getContext('2d');

  if (cCtx && bCtx) {
    cCtx.fillStyle = '#E4E0DA';
    cCtx.fillRect(0, 0, 256, 256);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, 256, 256);

    let seed = 1337;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let i = 0; i < 4200; i++) {
      const x = rand() * 256;
      const y = rand() * 256;
      const r = 0.9 + rand() * 1.9;
      const luma = Math.floor(204 + rand() * 44);
      cCtx.fillStyle = `rgb(${luma},${luma - 2},${luma - 5})`;
      cCtx.beginPath();
      cCtx.arc(x, y, r, 0, Math.PI * 2);
      cCtx.fill();

      const bVal = Math.floor(72 + rand() * 175);
      bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bCtx.beginPath();
      bCtx.arc(x, y, r, 0, Math.PI * 2);
      bCtx.fill();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(3, 3);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(3, 3);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

/**
 * Generates a soft contact shadow radial gradient directly under the chair sled base.
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 120);
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.56)');
    grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.24)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Helper: rounded rectangular 2D shape centered at origin.
 */
function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/**
 * Helper: tall domed arched backrest cushion shape (flat bottom, sweeping arch top) matching luxury Italian lounge chair.
 */
function createArchedBackShape(width: number, straightHeight: number, archHeight: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const bottomY = 0;
  const shoulderY = straightHeight;
  const topY = straightHeight + archHeight;

  shape.moveTo(-hw + 0.08, bottomY);
  shape.lineTo(hw - 0.08, bottomY);
  shape.quadraticCurveTo(hw, bottomY, hw, bottomY + 0.09);
  shape.bezierCurveTo(
    hw + 0.015,
    shoulderY * 0.65,
    hw - 0.02,
    shoulderY + archHeight * 0.15,
    hw * 0.72,
    topY - archHeight * 0.16
  );
  shape.bezierCurveTo(
    hw * 0.36,
    topY + archHeight * 0.04,
    -hw * 0.36,
    topY + archHeight * 0.04,
    -hw * 0.72,
    topY - archHeight * 0.16
  );
  shape.bezierCurveTo(
    -hw + 0.02,
    shoulderY + archHeight * 0.15,
    -hw - 0.015,
    shoulderY * 0.65,
    -hw,
    bottomY + 0.09
  );
  shape.quadraticCurveTo(-hw, bottomY, -hw + 0.08, bottomY);
  return shape;
}

/**
 * Builds an unmistakable, museum-grade sculptural Italian lounge chair:
 * - Thick plush ivory wool bouclé seat & seamless tall arched backrest cushion
 * - Continuous steam-bent solid American Walnut sled + diagonal cross-frame cradle
 * - Brushed champagne-brass precision joinery accents
 */
export function buildDesignerChair(maxAnisotropy = 4): ProceduralChairResult {
  const chair = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Procedural Textures & PBR Materials
  const walnutMap = createWalnutDiffuseTexture(maxAnisotropy);
  textures.push(walnutMap);

  const boucle = createBoucleTextures(maxAnisotropy);
  textures.push(boucle.map, boucle.bumpMap);

  const shadowMap = createContactShadowTexture();
  textures.push(shadowMap);

  const walnutMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: walnutMap,
      roughness: 0.36,
      metalness: 0.04,
      envMapIntensity: 0.85,
    })
  );

  const boucleMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(FINISH_PALETTE.ivory.color),
      map: boucle.map,
      bumpMap: boucle.bumpMap,
      bumpScale: 0.032,
      roughness: 0.94,
      metalness: 0.0,
      sheen: 0.32,
      sheenRoughness: 0.85,
      sheenColor: new THREE.Color(FINISH_PALETTE.ivory.sheen),
      envMapIntensity: 0.32,
    })
  );

  const brassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#CFA978'),
      roughness: 0.2,
      metalness: 0.92,
      envMapIntensity: 1.5,
    })
  );

  // Core chair proportions (floor sits at y = 0.0)
  const sideX = 0.74;
  const tubeR = 0.058; // Thick solid sculpted walnut timber frame

  // ------------------------------------------------------------------
  // 1. CONTINUOUS STEAM-BENT WALNUT FLOOR SLED & CROSS-BRACE CRADLE
  // ------------------------------------------------------------------
  [-1, 1].forEach((side) => {
    const x = side * sideX;

    // A) Main sweeping lower runner + front riser + diagonal strut sweeping straight back to backrest spine
    const primaryCradleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, tubeR, -0.78), // Rear floor corner
      new THREE.Vector3(x, tubeR, -0.25), // Mid-rear floor
      new THREE.Vector3(x, tubeR, 0.42),  // Mid-front floor
      new THREE.Vector3(x, tubeR, 0.82),  // Front floor foot curve start
      new THREE.Vector3(x, 0.14, 0.90),   // Front rounded nose bend
      new THREE.Vector3(x, 0.34, 0.74),   // Rising diagonally backward past seat front
      new THREE.Vector3(x, 0.56, 0.34),   // Passing mid-side seat cushion
      new THREE.Vector3(x, 0.80, -0.18),  // Crossing rear brace diagonally upward
      new THREE.Vector3(x, 0.98, -0.58),  // Reaching curved rear backrest wrap
    ]);
    const primaryGeo = trackGeo(new THREE.TubeGeometry(primaryCradleCurve, 72, tubeR, 18, false));
    const primaryMesh = new THREE.Mesh(primaryGeo, walnutMat);
    primaryMesh.castShadow = true;
    primaryMesh.receiveShadow = true;
    chair.add(primaryMesh);

    // B) Rear diagonal crossing leg rising from rear floor corner cleanly INTO the seat side brace (no protruding horn!)
    const crossLegCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x, tubeR, -0.78),   // Joins primary runner cleanly at rear floor
      new THREE.Vector3(x, 0.12, -0.84),    // Rounded rear heel bend
      new THREE.Vector3(x, 0.28, -0.66),    // Rising up/forward
      new THREE.Vector3(x, 0.44, -0.34),    // Passing under cushion waist
      new THREE.Vector3(x, 0.60, 0.04),     // Crossing primary diagonal strut with brass bolt
      new THREE.Vector3(x * 0.94, 0.63, 0.32), // Tucking seamlessly into cushion flank (zero overhang)
    ]);
    const crossGeo = trackGeo(new THREE.TubeGeometry(crossLegCurve, 56, tubeR * 0.9, 18, false));
    const crossMesh = new THREE.Mesh(crossGeo, walnutMat);
    crossMesh.castShadow = true;
    crossMesh.receiveShadow = true;
    chair.add(crossMesh);

    // Brass accent joinery bolt at the clean X intersection
    const boltGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.145, 16));
    boltGeo.rotateZ(Math.PI / 2);
    const bolt = new THREE.Mesh(boltGeo, brassMat);
    bolt.position.set(x, 0.6, 0.04);
    chair.add(bolt);

    // Rear lower brass ferrule collar
    const rearCollarGeo = trackGeo(new THREE.CylinderGeometry(tubeR * 1.04, tubeR * 1.04, 0.06, 18));
    rearCollarGeo.rotateX(Math.PI / 2);
    const rearCollar = new THREE.Mesh(rearCollarGeo, brassMat);
    rearCollar.position.set(x, tubeR, -0.58);
    chair.add(rearCollar);
  });

  // C) Curved rear walnut backrest spine rail seamlessly joining the left & right upper cradles
  const rearSpineCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-sideX, 0.98, -0.58),
    new THREE.Vector3(-sideX * 0.68, 1.01, -0.78),
    new THREE.Vector3(0, 1.03, -0.86),
    new THREE.Vector3(sideX * 0.68, 1.01, -0.78),
    new THREE.Vector3(sideX, 0.98, -0.58),
  ]);
  const rearSpineGeo = trackGeo(new THREE.TubeGeometry(rearSpineCurve, 44, tubeR, 18, false));
  const rearSpineMesh = new THREE.Mesh(rearSpineGeo, walnutMat);
  rearSpineMesh.castShadow = true;
  rearSpineMesh.receiveShadow = true;
  chair.add(rearSpineMesh);

  // D) Three solid walnut cross-stretchers beneath the sled rails + under-seat support deck
  const crossZPositions = [0.66, 0.02, -0.62];
  crossZPositions.forEach((zPos, i) => {
    const barGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.036, sideX * 2, 16));
    barGeo.rotateZ(Math.PI / 2);
    const bar = new THREE.Mesh(barGeo, walnutMat);
    bar.position.set(0, i === 1 ? 0.24 : tubeR, zPos);
    bar.castShadow = true;
    chair.add(bar);
  });

  // Structural dark walnut under-seat support tray holding cushion securely
  const deckShape = createRoundedRectShape(sideX * 1.9, 1.32, 0.14);
  const deckGeo = trackGeo(
    new THREE.ExtrudeGeometry(deckShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    })
  );
  deckGeo.rotateX(Math.PI / 2);
  deckGeo.center();
  const deckMesh = new THREE.Mesh(deckGeo, walnutMat);
  deckMesh.position.set(0, 0.29, 0.06);
  deckMesh.rotation.x = -0.05;
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  chair.add(deckMesh);

  // ------------------------------------------------------------------
  // 2. SCULPTURAL PLUSH BOUCLÉ SEAT CUSHION (Deep, thick, rounded Italian form)
  // ------------------------------------------------------------------
  const seatShape = createRoundedRectShape(1.32, 1.36, 0.18);
  const seatGeo = trackGeo(
    new THREE.ExtrudeGeometry(seatShape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.1,
      bevelSegments: 10,
    })
  );
  seatGeo.rotateX(Math.PI / 2);
  seatGeo.center();
  const seatMesh = new THREE.Mesh(seatGeo, boucleMat);
  // Bottom sits firmly on deck (y ~ 0.32), plush domed crown peaks around y ~ 0.88
  seatMesh.position.set(0, 0.61, 0.14);
  seatMesh.rotation.x = -0.045;
  seatMesh.castShadow = true;
  seatMesh.receiveShadow = true;
  chair.add(seatMesh);

  // ------------------------------------------------------------------
  // 3. TALL DOMED ARCHED BOUCLÉ BACKREST (Nestled seamlessly into rear seat & walnut spine)
  // ------------------------------------------------------------------
  const backShape = createArchedBackShape(1.3, 0.56, 0.5);
  const backGeo = trackGeo(
    new THREE.ExtrudeGeometry(backShape, {
      depth: 0.26,
      bevelEnabled: true,
      bevelThickness: 0.11,
      bevelSize: 0.085,
      bevelSegments: 10,
    })
  );
  backGeo.center();
  const backMesh = new THREE.Mesh(backGeo, boucleMat);
  // Positioned right behind seat top, reclined backward cleanly against the curved rear walnut spine rail
  backMesh.position.set(0, 1.13, -0.49);
  backMesh.rotation.x = -0.22;
  backMesh.castShadow = true;
  backMesh.receiveShadow = true;
  chair.add(backMesh);

  // Soft lumbar blend bolster pillow tucked cleanly in seat-back junction for organic continuity
  const bolsterGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.18, 1.24, 24));
  bolsterGeo.rotateZ(Math.PI / 2);
  bolsterGeo.scale(1, 0.72, 1.05);
  const bolsterMesh = new THREE.Mesh(bolsterGeo, boucleMat);
  bolsterMesh.position.set(0, 0.81, -0.27);
  bolsterMesh.castShadow = true;
  bolsterMesh.receiveShadow = true;
  chair.add(bolsterMesh);

  // Center entire chair vertically around origin so 3D rotation orbits cleanly around its visual center
  chair.position.set(0, -0.86, 0);
  const rootWrapper = new THREE.Group();
  rootWrapper.add(chair);

  // Soft radial floor contact shadow positioned directly below the bottom runners
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(3.2, 3.2));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.82,
    })
  );
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.set(0, -0.88, 0.04);

  const setUpholsteryFinish = (finish: UpholsteryFinish) => {
    const pal = FINISH_PALETTE[finish];
    boucleMat.color.set(pal.color);
    boucleMat.sheenColor.set(pal.sheen);
  };

  return {
    group: rootWrapper,
    shadowMesh,
    setUpholsteryFinish,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
