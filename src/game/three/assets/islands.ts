import * as THREE from "three";

export type IslandType = "main" | "small" | "long" | "elevated";

export interface FloatingIslandConfig {
  type: IslandType;
  width: number;
  depth: number;
  height: number;
  terrainIrregularity?: number;
  rockRoughness?: number;
  grassColor?: number;
  rockColor?: number;
  seed?: number;
  scale?: number;
}

function deterministicNoise(x: number, z: number, seed: number): number {
  return (
    Math.sin(x * 0.5 + seed) * Math.cos(z * 0.5 - seed) * 0.55 +
    Math.sin(x * 0.95 - z * 0.8 + seed * 1.7) * 0.3 +
    Math.cos(x * 1.5 + z * 1.2 + seed * 0.5) * 0.15
  );
}

/**
 * Builds a deterministic FloatingIsland with a smooth organic grass top
 * and an asymmetrical sculpted rocky underside (no stacked identical rings).
 */
export function createFloatingIsland(config: FloatingIslandConfig): THREE.Group {
  const {
    width,
    depth,
    height,
    terrainIrregularity = 0.24,
    rockRoughness = 0.88,
    grassColor = 0x34a853,
    rockColor = 0x7c6855,
    seed = 1,
    scale = 1,
  } = config;

  const group = new THREE.Group();
  group.scale.setScalar(scale);

  // Smoothly shaded organic grass surface with subtle vertex color variation
  const grassMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.84,
    metalness: 0.02,
    flatShading: false,
  });

  const topGeo = new THREE.CylinderGeometry(1, 0.94, 0.85, 36, 5);
  const topPos = topGeo.attributes.position;
  if (topPos) {
    const colors = new Float32Array(topPos.count * 3);
    const baseGrass = new THREE.Color(grassColor);
    const oliveTint = new THREE.Color(0x6b8e23);
    const darkTint = new THREE.Color(0x237a3b);
    const tmpColor = new THREE.Color();

    for (let i = 0; i < topPos.count; i++) {
      const vx = topPos.getX(i) * (width * 0.5);
      const vy = topPos.getY(i);
      const vz = topPos.getZ(i) * (depth * 0.5);
      const n = deterministicNoise(vx, vz, seed);
      const radialScale = 1 + n * terrainIrregularity;
      const elevation = vy > 0 ? Math.max(0, n * 0.42) : n * 0.1;
      topPos.setXYZ(i, vx * radialScale, vy + elevation, vz * radialScale);

      tmpColor.copy(baseGrass);
      if (n > 0.2) tmpColor.lerp(oliveTint, 0.25);
      else if (n < -0.2) tmpColor.lerp(darkTint, 0.22);
      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }
    topGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    topGeo.computeVertexNormals();
  }
  const topMesh = new THREE.Mesh(topGeo, grassMat);
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  group.add(topMesh);

  // Unified sculpted rocky underside with natural protrusions
  const rockMat = new THREE.MeshStandardMaterial({
    color: rockColor,
    roughness: rockRoughness,
    flatShading: true,
  });

  const rockGeo = new THREE.IcosahedronGeometry(1, 2);
  const rPos = rockGeo.attributes.position;
  if (rPos) {
    for (let i = 0; i < rPos.count; i++) {
      const x = rPos.getX(i);
      const y = rPos.getY(i);
      const z = rPos.getZ(i);
      const taper = y < 0 ? Math.max(0.22, 1 + y * 0.68) : 0.95;
      const n = deterministicNoise(x * 2.2, z * 2.2, seed + y * 1.4);
      const rx = x * (width * 0.48) * taper * (1 + n * 0.25);
      const rz = z * (depth * 0.48) * taper * (1 + n * 0.25);
      const ry = (y - 0.55) * (height * 0.52);
      rPos.setXYZ(i, rx, ry, rz);
    }
    rockGeo.computeVertexNormals();
  }
  const rockMesh = new THREE.Mesh(rockGeo, rockMat);
  rockMesh.castShadow = true;
  rockMesh.receiveShadow = true;
  group.add(rockMesh);

  // Integrated asymmetrical cliff buttresses around underside
  for (let b = 0; b < 3; b++) {
    const angle = seed + b * 2.1;
    const buttress = new THREE.Mesh(
      new THREE.DodecahedronGeometry(width * 0.16, 0),
      rockMat
    );
    buttress.position.set(
      Math.cos(angle) * (width * 0.34),
      -height * 0.22 - b * 0.25,
      Math.sin(angle) * (depth * 0.34)
    );
    buttress.scale.set(1.0, 1.45, 0.85);
    buttress.rotation.set(b * 0.3, angle, 0.2);
    buttress.castShadow = true;
    group.add(buttress);
  }

  return group;
}
