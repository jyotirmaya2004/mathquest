import * as THREE from "three";
import { createCrystalFormation } from "@/game/three/assets/phase3";

const STONE_PALETTE = {
  sandstone: 0xd6c7b2,
  warmGrey: 0x9ca3af,
  weathered: 0x6b7280,
  gold: 0xd4af37,
};

function stoneMat(color: number) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.88,
    flatShading: true,
  });
}

export function createTempleGateway(): THREE.Group {
  const g = new THREE.Group();
  const baseMat = stoneMat(STONE_PALETTE.sandstone);
  const trimMat = stoneMat(STONE_PALETTE.warmGrey);
  const goldMat = new THREE.MeshStandardMaterial({
    color: STONE_PALETTE.gold,
    roughness: 0.45,
    metalness: 0.35,
    flatShading: true,
  });

  // Stepped bases & carved pillars
  for (const px of [-0.95, 0.95]) {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.25, 0.65), trimMat);
    plinth.position.set(px, 0.12, 0);
    plinth.castShadow = true;
    g.add(plinth);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 1.75, 8), baseMat);
    shaft.position.set(px, 1.1, 0);
    shaft.castShadow = true;
    g.add(shaft);

    const capital = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.2, 0.56), trimMat);
    capital.position.set(px, 2.05, 0);
    g.add(capital);
  }

  // Layered lintel & golden mathematical triangle motif
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.32, 0.62), baseMat);
  lintel.position.set(0, 2.3, 0);
  lintel.castShadow = true;
  g.add(lintel);

  const crown = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 0.48), trimMat);
  crown.position.set(0, 2.54, 0);
  g.add(crown);

  const motif = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.32, 3), goldMat);
  motif.position.set(0, 2.75, 0);
  g.add(motif);

  return g;
}

export function createMathematicalShrine(): {
  group: THREE.Group;
  crystal: THREE.Group;
} {
  const group = new THREE.Group();
  const baseMat = stoneMat(STONE_PALETTE.sandstone);
  const trimMat = stoneMat(STONE_PALETTE.warmGrey);

  // Elevated platform + stone steps
  const platform = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.28, 0.32, 8), baseMat);
  platform.position.y = 0.16;
  platform.receiveShadow = true;
  platform.castShadow = true;
  group.add(platform);

  for (let s = 0; s < 2; s++) {
    const step = new THREE.Mesh(
      new THREE.BoxGeometry(0.85 - s * 0.12, 0.14, 0.32),
      trimMat
    );
    step.position.set(0, 0.07 + s * 0.12, 1.25 - s * 0.22);
    group.add(step);
  }

  // 4 corner pillars
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.15, 6), trimMat);
    p.position.set(Math.cos(angle) * 0.78, 0.88, Math.sin(angle) * 0.78);
    p.castShadow = true;
    group.add(p);
  }

  // Central rotating numerical crystal
  const crystal = createCrystalFormation(0x2dd4bf, 0.55, 0.65);
  crystal.position.set(0, 0.45, 0);
  group.add(crystal);

  return { group, crystal };
}

export function createRuins(
  variant: "broken-pillar" | "fallen-column" | "partial-arch" = "broken-pillar"
): THREE.Group {
  const g = new THREE.Group();
  const mat = stoneMat(STONE_PALETTE.weathered);

  if (variant === "fallen-column") {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 1.3, 8), mat);
    col.rotation.z = Math.PI / 2.2;
    col.position.set(0, 0.22, 0);
    col.castShadow = true;
    g.add(col);
    return g;
  }

  const p = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.15, 7), mat);
  p.position.y = 0.55;
  p.rotation.z = 0.08;
  p.castShadow = true;
  g.add(p);
  return g;
}
