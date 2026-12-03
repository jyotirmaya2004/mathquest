import * as THREE from "three";

export interface RiverControlPoint {
  x: number;
  y: number;
  z: number;
  width: number;
}

export interface RiverSystemResult {
  group: THREE.Group;
  update: (elapsed: number) => void;
}

function createFlowingWaterMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color(0x0284c7) },
      uShallowColor: { value: new THREE.Color(0x22d3ee) },
      uFoamColor: { value: new THREE.Color(0xe0f2fe) },
    },
    vertexShader: `
      varying vec2 vUv;
      uniform float uTime;
      void main() {
        vUv = uv;
        vec3 pos = position;
        pos.y += sin(uv.x * 20.0 - uTime * 3.2) * 0.018;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFoamColor;
      void main() {
        float edge = abs(vUv.y - 0.5) * 2.0;
        float flow = fract(vUv.x * 3.5 - uTime * 0.55);
        float streak = smoothstep(0.45, 0.55, sin(vUv.y * 10.0 + flow * 6.2831));
        vec3 col = mix(uDeepColor, uShallowColor, edge * 0.7 + 0.15);
        col = mix(col, uFoamColor, streak * 0.32 + smoothstep(0.82, 1.0, edge) * 0.35);
        gl_FragColor = vec4(col, 0.88);
      }
    `,
  });
}

function buildRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  widthFn: (t: number) => number
): THREE.BufferGeometry {
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const pt = curve.getPoint(t);
    const tangent = curve.getTangent(t).normalize();
    const side = new THREE.Vector3().crossVectors(tangent, up).normalize();
    const halfW = widthFn(t) * 0.5;

    const left = pt.clone().addScaledVector(side, -halfW);
    const right = pt.clone().addScaledVector(side, halfW);

    positions.push(left.x, left.y, left.z, right.x, right.y, right.z);
    uvs.push(t, 0, t, 1);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

const DEFAULT_MAIN_RIVER: RiverControlPoint[] = [
  { x: -3.6, y: 0.48, z: -1.8, width: 0.65 },
  { x: -2.6, y: 0.46, z: 0.2, width: 0.85 },
  { x: -2.3, y: 0.45, z: 2.2, width: 0.95 },
  { x: -2.1, y: 0.42, z: 4.05, width: 0.9 },
];

export function createRiverSystem(
  points: RiverControlPoint[] = DEFAULT_MAIN_RIVER
): RiverSystemResult {
  const group = new THREE.Group();
  const waterMat = createFlowingWaterMaterial();

  const curve = new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(p.x, p.y, p.z))
  );

  // 1. Recessed riverbed & soil banks
  const bedGeo = buildRibbonGeometry(curve, 36, (t) => {
    const idx = Math.min(points.length - 1, Math.floor(t * points.length));
    return (points[idx]?.width ?? 0.8) * 1.35;
  });
  const bedMesh = new THREE.Mesh(
    bedGeo,
    new THREE.MeshStandardMaterial({
      color: 0x5c4636,
      roughness: 0.95,
      side: THREE.DoubleSide,
    })
  );
  bedMesh.position.y = -0.04;
  group.add(bedMesh);

  // 2. Flowing river water ribbon
  const riverGeo = buildRibbonGeometry(curve, 36, (t) => {
    const idx = Math.min(points.length - 1, Math.floor(t * points.length));
    return points[idx]?.width ?? 0.8;
  });
  const riverMesh = new THREE.Mesh(riverGeo, waterMat);
  group.add(riverMesh);

  // 3. Stepping stones across the water channel
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0xb8b2a6,
    roughness: 0.85,
    flatShading: true,
  });
  for (let s = 0; s < 3; s++) {
    const pt = curve.getPoint(0.48 + s * 0.08);
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2 + (s % 2) * 0.05, 0.25, 0.14, 6),
      stoneMat
    );
    stone.position.set(pt.x + (s - 1) * 0.14, pt.y + 0.03, pt.z);
    stone.rotation.y = s * 0.9;
    stone.castShadow = true;
    group.add(stone);
  }

  return {
    group,
    update: (elapsed: number) => {
      waterMat.uniforms.uTime.value = elapsed;
    },
  };
}
