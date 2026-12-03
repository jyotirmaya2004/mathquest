import * as THREE from "three";

export type TreeVariant = "small" | "medium" | "ancient" | "magical";

export function createFantasyTree(
  variant: TreeVariant,
  seed = 1
): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({
    color: variant === "ancient" ? 0x5c4033 : 0x7c4a2d,
    roughness: 0.9,
    flatShading: true,
  });

  const height =
    variant === "ancient" ? 2.1 : variant === "medium" ? 1.5 : 1.05;
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, variant === "ancient" ? 0.28 : 0.18, height, 7),
    trunkMat
  );
  trunk.position.y = height * 0.5;
  trunk.rotation.z = Math.sin(seed) * 0.08;
  trunk.castShadow = true;
  g.add(trunk);

  const foliageColor =
    variant === "magical"
      ? 0x10b981
      : variant === "ancient"
      ? 0x15803d
      : 0x22c55e;
  const foliageMat = new THREE.MeshStandardMaterial({
    color: foliageColor,
    roughness: 0.78,
    flatShading: true,
    emissive: variant === "magical" ? 0x059669 : 0x000000,
    emissiveIntensity: variant === "magical" ? 0.28 : 0,
  });

  const clusterCount = variant === "small" ? 2 : 3;
  for (let i = 0; i < clusterCount; i++) {
    const r = (variant === "ancient" ? 0.78 : 0.56) - i * 0.1;
    const c = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), foliageMat);
    c.position.set(
      Math.cos(seed + i * 2.1) * 0.25,
      height + 0.25 + i * 0.28,
      Math.sin(seed + i * 2.1) * 0.25
    );
    c.castShadow = true;
    g.add(c);
  }

  return g;
}

export function createWaterfall(
  size: "small" | "medium" | "large" = "medium"
): { group: THREE.Group; stream: THREE.Mesh } {
  const group = new THREE.Group();
  const width = size === "large" ? 1.5 : size === "medium" ? 1.0 : 0.65;
  const height = size === "large" ? 5.8 : size === "medium" ? 4.2 : 2.8;

  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0891b2,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.82,
    roughness: 0.15,
  });

  // Rocky source lip
  const pool = new THREE.Mesh(
    new THREE.CylinderGeometry(width * 0.75, width * 0.75, 0.18, 12),
    waterMat
  );
  pool.position.set(0, 0.05, -0.35);
  group.add(pool);

  const stream = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, 0.24),
    waterMat
  );
  stream.position.set(0, -height * 0.5, 0.15);
  stream.rotation.x = 0.08;
  group.add(stream);

  return { group, stream };
}

export function createCrystalFormation(
  color = 0x2dd4bf,
  scale = 1,
  emissiveIntensity = 0.45
): THREE.Group {
  const g = new THREE.Group();
  g.scale.setScalar(scale);

  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity,
    roughness: 0.18,
    metalness: 0.25,
    flatShading: true,
  });

  const shards: [number, number, number, number, number][] = [
    [0, 0.65, 0, 0.26, 1.3],
    [0.24, 0.45, 0.12, 0.18, 0.9],
    [-0.22, 0.4, -0.1, 0.16, 0.8],
  ];
  shards.forEach(([x, y, z, r, h], idx) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, r, h, 6), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.z = (idx - 1) * 0.22;
    mesh.castShadow = true;
    g.add(mesh);
  });

  return g;
}

export function createCloudCluster(scale = 1): THREE.Group {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 1,
    metalness: 0,
    transparent: true,
    opacity: 0.88,
    flatShading: false,
  });
  const puffs: [number, number, number, number, number][] = [
    [0, 0, 0, 1.5, 0.72],
    [1.15, -0.18, 0.22, 1.15, 0.68],
    [-1.15, -0.22, -0.12, 1.1, 0.66],
    [0.45, 0.38, -0.18, 1.05, 0.75],
    [-0.45, 0.3, 0.25, 0.95, 0.72],
    [1.9, -0.35, -0.05, 0.8, 0.6],
    [-1.85, -0.38, 0.15, 0.75, 0.6],
  ];
  puffs.forEach(([x, y, z, r, sy]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), mat);
    m.position.set(x, y, z);
    m.scale.set(1.15, sy, 0.95);
    g.add(m);
  });
  return g;
}

export function createAncientStructure(
  type: "arch" | "pillar" | "shrine"
): THREE.Group {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.85,
    flatShading: true,
  });

  if (type === "pillar") {
    const p = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.25, 1.5, 8),
      stoneMat
    );
    p.position.y = 0.75;
    p.castShadow = true;
    g.add(p);
    return g;
  }

  for (const px of [-0.75, 0.75]) {
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 1.6, 8),
      stoneMat
    );
    col.position.set(px, 0.8, 0);
    col.castShadow = true;
    g.add(col);
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.28, 0.45), stoneMat);
  top.position.set(0, 1.7, 0);
  top.castShadow = true;
  g.add(top);

  if (type === "shrine") {
    const crystal = createCrystalFormation(0x38bdf8, 0.55, 0.65);
    crystal.position.set(0, 0.1, 0);
    g.add(crystal);
  }

  return g;
}
