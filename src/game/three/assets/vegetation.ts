import * as THREE from "three";

export type DetailedTreeVariant = "forest" | "ancient" | "sapling" | "magical";

const FOLIAGE_PALETTE = [0x15803d, 0x22c55e, 0x4d7c0f, 0x166534];

export function createDetailedTree(
  variant: DetailedTreeVariant,
  seed = 1
): THREE.Group {
  const g = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({
    color: variant === "ancient" ? 0x5c4033 : 0x7c4a2d,
    roughness: 0.9,
    flatShading: true,
  });

  const height =
    variant === "ancient"
      ? 2.25
      : variant === "forest"
      ? 1.55
      : variant === "magical"
      ? 1.75
      : 0.95;
  const baseRadius =
    variant === "ancient"
      ? 0.28
      : variant === "forest"
      ? 0.18
      : variant === "magical"
      ? 0.2
      : 0.11;

  // Tapered trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(baseRadius * 0.52, baseRadius, height, 7),
    trunkMat
  );
  trunk.position.y = height * 0.5;
  trunk.rotation.z = Math.sin(seed) * 0.08;
  trunk.castShadow = true;
  g.add(trunk);

  // Visible roots for ancient, forest, and magical trees
  if (variant !== "sapling") {
    const rootCount = variant === "ancient" ? 4 : 3;
    for (let r = 0; r < rootCount; r++) {
      const angle = seed + (r / rootCount) * Math.PI * 2;
      const root = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.11, 0.5, 5),
        trunkMat
      );
      root.position.set(Math.cos(angle) * 0.2, 0.08, Math.sin(angle) * 0.2);
      root.rotation.z = Math.cos(angle) * 0.95;
      root.rotation.x = Math.sin(angle) * 0.95;
      g.add(root);
    }
  }

  // Small glowing crystals near magical tree roots
  if (variant === "magical") {
    const cMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.7,
      flatShading: true,
    });
    for (let c = 0; c < 3; c++) {
      const angle = seed + c * 2.1;
      const crystal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.08, 0.32, 5),
        cMat
      );
      crystal.position.set(Math.cos(angle) * 0.34, 0.16, Math.sin(angle) * 0.34);
      crystal.rotation.z = (c - 1) * 0.2;
      g.add(crystal);
    }
  }

  // Angled branches + multi-cluster asymmetrical foliage
  const branchCount = variant === "sapling" ? 2 : variant === "ancient" ? 4 : 3;
  for (let b = 0; b < branchCount; b++) {
    const angle = seed * 1.3 + (b / branchCount) * Math.PI * 2;
    const branch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.075, 0.65, 5),
      trunkMat
    );
    branch.position.set(
      Math.cos(angle) * 0.2,
      height * 0.7 + b * 0.1,
      Math.sin(angle) * 0.2
    );
    branch.rotation.z = Math.cos(angle) * 0.68;
    branch.rotation.x = Math.sin(angle) * 0.68;
    g.add(branch);

    const fColor =
      variant === "magical"
        ? b % 2 === 0
          ? 0x0d9488
          : 0x2dd4bf
        : variant === "sapling"
        ? 0x4ade80
        : FOLIAGE_PALETTE[(b + Math.floor(seed)) % FOLIAGE_PALETTE.length];

    const fMat = new THREE.MeshStandardMaterial({
      color: fColor,
      roughness: 0.78,
      flatShading: true,
      emissive: variant === "magical" ? 0x0f766e : 0x000000,
      emissiveIntensity: variant === "magical" ? 0.25 : 0,
    });

    const radius =
      (variant === "ancient" ? 0.68 : variant === "sapling" ? 0.34 : 0.5) -
      b * 0.04;
    const cluster = new THREE.Mesh(
      new THREE.DodecahedronGeometry(radius, 1),
      fMat
    );
    cluster.position.set(
      Math.cos(angle) * (variant === "sapling" ? 0.22 : 0.42),
      height + 0.15 + b * 0.16,
      Math.sin(angle) * (variant === "sapling" ? 0.22 : 0.42)
    );
    cluster.scale.set(1.1, 0.85, 1.0);
    cluster.castShadow = true;
    g.add(cluster);
  }

  return g;
}

export function createGrassTuft(seed = 1): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0x22c55e,
    roughness: 0.8,
    flatShading: true,
  });
  for (let i = 0; i < 4; i++) {
    const blade = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.28, 4), mat);
    blade.position.set(
      Math.cos(i * 1.5 + seed) * 0.08,
      0.12,
      Math.sin(i * 1.5) * 0.08
    );
    blade.rotation.z = (i - 1.5) * 0.18;
    g.add(blade);
  }
  return g;
}

export function createBush(seed = 1): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0x16a34a,
    roughness: 0.82,
    flatShading: true,
  });
  for (let i = 0; i < 3; i++) {
    const puff = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.24 - i * 0.04, 1),
      mat
    );
    puff.position.set(
      (i - 1) * 0.16,
      0.16 + (i === 1 ? 0.08 : 0),
      (i % 2) * 0.08
    );
    puff.rotation.y = seed + i;
    puff.castShadow = true;
    g.add(puff);
  }
  return g;
}

export function createFlowerPlant(
  color = 0xf472b6,
  glowing = false
): THREE.Group {
  const g = new THREE.Group();
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.024, 0.22, 5),
    new THREE.MeshStandardMaterial({ color: 0x15803d })
  );
  stem.position.y = 0.11;
  g.add(stem);

  const petalMat = new THREE.MeshStandardMaterial({
    color,
    emissive: glowing ? color : 0x000000,
    emissiveIntensity: glowing ? 0.45 : 0,
    flatShading: true,
  });
  for (let p = 0; p < 5; p++) {
    const angle = (p / 5) * Math.PI * 2;
    const petal = new THREE.Mesh(
      new THREE.ConeGeometry(0.045, 0.09, 4),
      petalMat
    );
    petal.position.set(Math.cos(angle) * 0.06, 0.23, Math.sin(angle) * 0.06);
    petal.rotation.z = -Math.cos(angle) * 1.1;
    petal.rotation.x = Math.sin(angle) * 1.1;
    g.add(petal);
  }

  const center = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.035, 0),
    new THREE.MeshStandardMaterial({ color: 0xfacc15 })
  );
  center.position.y = 0.24;
  g.add(center);

  return g;
}

export function createMushroomCluster(
  glowing = false,
  seed = 1
): THREE.Group {
  const g = new THREE.Group();
  const stemMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7 });
  const capMat = new THREE.MeshStandardMaterial({
    color: glowing ? 0x38bdf8 : 0xe11d48,
    emissive: glowing ? 0x0284c7 : 0x000000,
    emissiveIntensity: glowing ? 0.45 : 0,
    flatShading: true,
  });

  for (let i = 0; i < 3; i++) {
    const h = 0.14 + (i % 2) * 0.08;
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.035, h, 5),
      stemMat
    );
    const ox = Math.cos(seed + i * 2.1) * 0.12;
    const oz = Math.sin(seed + i * 2.1) * 0.12;
    stem.position.set(ox, h * 0.5, oz);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.09 + (i % 2) * 0.03, 0.08, 6),
      capMat
    );
    cap.position.set(ox, h + 0.02, oz);
    g.add(stem, cap);
  }
  return g;
}
