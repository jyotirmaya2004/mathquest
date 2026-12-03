import * as THREE from "three";

export type SmallRockVariant =
  | "pebble-round"
  | "pebble-angular"
  | "flat-stone"
  | "irregular"
  | "pointed"
  | "fragment"
  | "tiny"
  | "cluster";

export type MediumRockVariant =
  | "boulder-round"
  | "boulder-angular"
  | "flat-medium"
  | "tall-narrow"
  | "wide-irregular"
  | "layered"
  | "moss-covered"
  | "embedded-cliff";

export type LargeRockVariant =
  | "large-angular"
  | "large-rounded"
  | "jagged-cliff"
  | "layered-formation"
  | "broken-cliff"
  | "rock-pillar";

const ROCK_PALETTE = {
  grey: 0x8b8680,
  brown: 0x7c6855,
  slate: 0x64748b,
  moss: 0x3f8f4e,
};

function makeRockMaterial(color: number, roughness = 0.88) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    flatShading: true,
  });
}

export function createSmallRock(
  variant: SmallRockVariant,
  seed = 1
): THREE.Object3D {
  const mat = makeRockMaterial(
    seed % 2 === 0 ? ROCK_PALETTE.grey : ROCK_PALETTE.brown
  );

  if (variant === "cluster") {
    const g = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.14 + i * 0.04, 0),
        mat
      );
      m.position.set((i - 1) * 0.18, 0.06, (i % 2) * 0.12);
      m.rotation.set(i, seed + i, 0);
      m.castShadow = true;
      g.add(m);
    }
    return g;
  }

  let geo: THREE.BufferGeometry;
  switch (variant) {
    case "pebble-round":
      geo = new THREE.IcosahedronGeometry(0.18, 1);
      break;
    case "pebble-angular":
      geo = new THREE.OctahedronGeometry(0.2, 0);
      break;
    case "flat-stone":
      geo = new THREE.CylinderGeometry(0.24, 0.28, 0.1, 7);
      break;
    case "pointed":
      geo = new THREE.ConeGeometry(0.18, 0.36, 5);
      break;
    case "fragment":
      geo = new THREE.TetrahedronGeometry(0.22, 0);
      break;
    case "tiny":
      geo = new THREE.DodecahedronGeometry(0.11, 0);
      break;
    default:
      geo = new THREE.DodecahedronGeometry(0.2, 0);
  }

  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.set(seed * 0.4, seed * 0.9, 0);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createMediumRock(
  variant: MediumRockVariant,
  seed = 1
): THREE.Object3D {
  const mat = makeRockMaterial(
    seed % 2 === 0 ? ROCK_PALETTE.slate : ROCK_PALETTE.brown
  );

  if (variant === "layered") {
    const g = new THREE.Group();
    for (let i = 0; i < 3; i++) {
      const slab = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55 - i * 0.12, 0.62 - i * 0.1, 0.22, 7),
        mat
      );
      slab.position.y = i * 0.18;
      slab.rotation.y = i * 0.6;
      slab.castShadow = true;
      g.add(slab);
    }
    return g;
  }

  if (variant === "moss-covered") {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.DodecahedronGeometry(0.52, 0), mat);
    base.scale.set(1.1, 0.8, 1.0);
    base.castShadow = true;
    const moss = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.38, 0),
      makeRockMaterial(ROCK_PALETTE.moss, 0.85)
    );
    moss.position.y = 0.26;
    moss.scale.set(1.0, 0.45, 1.0);
    g.add(base, moss);
    return g;
  }

  const geo =
    variant === "boulder-round"
      ? new THREE.IcosahedronGeometry(0.52, 1)
      : variant === "tall-narrow"
      ? new THREE.CylinderGeometry(0.24, 0.38, 1.05, 6)
      : variant === "flat-medium"
      ? new THREE.CylinderGeometry(0.58, 0.65, 0.28, 8)
      : new THREE.DodecahedronGeometry(0.5, 0);

  const mesh = new THREE.Mesh(geo, mat);
  if (variant === "wide-irregular") mesh.scale.set(1.35, 0.75, 1.0);
  mesh.rotation.y = seed * 0.7;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

export function createLargeRockFormation(
  variant: LargeRockVariant,
  seed = 1
): THREE.Object3D {
  const mat = makeRockMaterial(ROCK_PALETTE.grey, 0.9);
  const g = new THREE.Group();

  if (variant === "rock-pillar") {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.68, 2.2, 7),
      mat
    );
    pillar.position.y = 1.0;
    pillar.castShadow = true;
    g.add(pillar);
    return g;
  }

  if (variant === "layered-formation" || variant === "jagged-cliff") {
    for (let i = 0; i < 3; i++) {
      const part = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.85 - i * 0.18, 0),
        mat
      );
      part.position.set((i - 1) * 0.45, 0.35 + i * 0.38, (i % 2) * 0.2);
      part.scale.set(1.1, 0.9 + i * 0.2, 0.9);
      part.rotation.set(seed * 0.2, i * 0.8, 0);
      part.castShadow = true;
      g.add(part);
    }
    return g;
  }

  const geo =
    variant === "large-rounded"
      ? new THREE.IcosahedronGeometry(0.95, 1)
      : new THREE.DodecahedronGeometry(0.95, 0);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.45;
  mesh.rotation.y = seed * 0.5;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  g.add(mesh);
  return g;
}
