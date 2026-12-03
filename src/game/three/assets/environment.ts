import * as THREE from "three";

export function createTree(
  x: number,
  y: number,
  z: number,
  variant: "round" | "pine" | "magical" = "round",
  scale = 1
): THREE.Group {
  const tree = new THREE.Group();
  tree.position.set(x, y, z);
  tree.scale.setScalar(scale);

  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x92400e,
    roughness: 0.9,
  });

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.22, 1.1, 7),
    woodMat
  );
  trunk.position.y = 0.55;
  trunk.castShadow = true;
  tree.add(trunk);

  const color =
    variant === "magical" ? 0x10b981 : variant === "pine" ? 0x15803d : 0x22c55e;
  const foliageMat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.75,
    flatShading: true,
    emissive: variant === "magical" ? 0x059669 : 0x000000,
    emissiveIntensity: variant === "magical" ? 0.25 : 0,
  });

  if (variant === "pine") {
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.4, 7), foliageMat);
    c1.position.y = 1.5;
    c1.castShadow = true;
    const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.6, 1.1, 7), foliageMat);
    c2.position.y = 2.15;
    c2.castShadow = true;
    tree.add(c1, c2);
  } else {
    const c1 = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.75, 1),
      foliageMat
    );
    c1.position.y = 1.45;
    c1.castShadow = true;
    const c2 = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.52, 1),
      foliageMat
    );
    c2.position.set(0.35, 1.85, 0.15);
    tree.add(c1, c2);
  }

  return tree;
}

export function createStoneBridge(
  start: THREE.Vector3,
  end: THREE.Vector3,
  stoneMat: THREE.Material
): THREE.Mesh {
  const dist = start.distanceTo(end);
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(dist, 0.28, 1.15),
    stoneMat
  );
  bridge.position.copy(start).lerp(end, 0.5);
  bridge.lookAt(end);
  bridge.rotateY(Math.PI / 2);
  bridge.receiveShadow = true;
  bridge.castShadow = true;
  return bridge;
}
