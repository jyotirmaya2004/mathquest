"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  createFloatingIsland,
  type IslandType,
} from "@/game/three/assets/islands";
import {
  createLargeRockFormation,
  createMediumRock,
  createSmallRock,
  type SmallRockVariant,
} from "@/game/three/assets/rocks";
import {
  createCloudCluster,
  createCrystalFormation,
} from "@/game/three/assets/phase3";
import {
  createMathematicalShrine,
  createRuins,
  createTempleGateway,
} from "@/game/three/assets/architecture";
import { createRiverSystem } from "@/game/three/assets/water";
import {
  createBush,
  createDetailedTree,
  createFlowerPlant,
  createGrassTuft,
  createMushroomCluster,
} from "@/game/three/assets/vegetation";
import type { LevelNode, NodeState } from "@/types/game";

interface FloatingIsland3DProps {
  levels?: LevelNode[];
  getNodeState?: (levelId: string) => NodeState;
  onSelectLevel?: (level: LevelNode) => void;
  onPuzzleSolved?: () => void;
}

interface IslandPlacement {
  id: string;
  role: "starting" | "main" | "intermediate" | "distant";
  type: IslandType;
  position: [number, number, number];
  rotationY: number;
  width: number;
  depth: number;
  height: number;
  seed: number;
  rockDensity: number;
}

const ISLAND_LAYOUT: IslandPlacement[] = [
  {
    id: "starting",
    role: "starting",
    type: "small",
    position: [-9.2, 0.8, 3.2],
    rotationY: 0.35,
    width: 6.4,
    depth: 5.0,
    height: 4.4,
    seed: 2.1,
    rockDensity: 6,
  },
  {
    id: "main",
    role: "main",
    type: "main",
    position: [0.4, 0, 0],
    rotationY: -0.15,
    width: 12.2,
    depth: 9.0,
    height: 6.4,
    seed: 1.4,
    rockDensity: 12,
  },
  {
    id: "intermediate-east",
    role: "intermediate",
    type: "long",
    position: [10.4, 1.2, 1.8],
    rotationY: 0.45,
    width: 6.8,
    depth: 4.2,
    height: 4.2,
    seed: 5.3,
    rockDensity: 5,
  },
  {
    id: "distant-north",
    role: "distant",
    type: "elevated",
    position: [-5.8, 3.1, -8.2],
    rotationY: -0.4,
    width: 4.4,
    depth: 3.6,
    height: 3.4,
    seed: 7.7,
    rockDensity: 3,
  },
  {
    id: "distant-northeast",
    role: "distant",
    type: "small",
    position: [8.4, 4.0, -6.8],
    rotationY: 0.6,
    width: 4.0,
    depth: 3.4,
    height: 3.2,
    seed: 9.4,
    rockDensity: 3,
  },
];

export function FloatingIsland3D({
  levels = [],
  getNodeState,
  onSelectLevel,
}: FloatingIsland3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x67c8f2);
    scene.fog = new THREE.FogExp2(0x9be2f8, 0.0085);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 200);
    camera.position.set(0, 13.0, 26.5);
    camera.lookAt(0.8, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x6b5b4b, 1.15);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff3d6, 1.75);
    sunLight.position.set(16, 26, 16);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xbae6fd, 0.65);
    fillLight.position.set(-14, -10, 12);
    scene.add(fillLight);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    const smallVariants: SmallRockVariant[] = [
      "pebble-round",
      "pebble-angular",
      "flat-stone",
      "irregular",
      "pointed",
      "fragment",
      "cluster",
    ];

    const islandMeshes: { mesh: THREE.Group; baseY: number; phase: number; levelIndex?: number }[] = [];

    let riverUpdate: ((elapsed: number) => void) | null = null;

    // Helper function to add attractive small details to islands
    const addIslandDetails = (island: THREE.Group, cfg: IslandPlacement, idx: number) => {
      const detailSeed = cfg.seed + idx * 7.3;
      const numDetails = Math.floor(cfg.width * cfg.depth * 0.8); // Scale with island size
      
      for (let d = 0; d < numDetails; d++) {
        const angle = (d / numDetails) * Math.PI * 2 + detailSeed * 1.3;
        const radius = 0.4 + Math.random() * 0.6;
        const rx = cfg.width * 0.25 * radius;
        const rz = cfg.depth * 0.25 * radius;
        const x = Math.cos(angle) * rx;
        const z = Math.sin(angle) * rz;
        const y = 0.48;

        const detailType = (d + Math.floor(detailSeed * 10)) % 6;
        
        if (detailType === 0) {
          // Small flowers - pink/yellow/white/blue
          const colors = [0xf472b6, 0xfbbf24, 0xfef08a, 0xfda4af, 0xbfdbfe];
          const fl = createFlowerPlant(colors[(d + idx) % colors.length]);
          fl.position.set(x, y, z);
          fl.rotation.y = Math.random() * Math.PI * 2;
          fl.scale.setScalar(0.7 + Math.random() * 0.5);
          island.add(fl);
        } else if (detailType === 1) {
          // Grass tufts
          const gt = createGrassTuft(d + idx * 20);
          gt.position.set(x, y - 0.02, z);
          gt.rotation.y = Math.random() * Math.PI * 2;
          gt.scale.setScalar(0.6 + Math.random() * 0.4);
          island.add(gt);
        } else if (detailType === 2) {
          // Small bushes
          const bush = createBush(d + idx * 30);
          bush.position.set(x, y, z);
          bush.rotation.y = Math.random() * Math.PI * 2;
          bush.scale.setScalar(0.5 + Math.random() * 0.4);
          island.add(bush);
        } else if (detailType === 3) {
          // Mushroom clusters (small)
          const mush = createMushroomCluster(false, d + idx * 40);
          mush.position.set(x, y, z);
          mush.rotation.y = Math.random() * Math.PI * 2;
          mush.scale.setScalar(0.5 + Math.random() * 0.3);
          island.add(mush);
        } else if (detailType === 4) {
          // Small crystal formations
          const crystalColors = [0x38bdf8, 0xa855f7, 0x2dd4bf, 0xf472b6, 0xfbbf24];
          const crystal = createCrystalFormation(
            crystalColors[(d + idx) % crystalColors.length],
            0.25 + Math.random() * 0.2,
            0.3 + Math.random() * 0.2
          );
          crystal.position.set(x, y + 0.1, z);
          crystal.rotation.y = Math.random() * Math.PI * 2;
          island.add(crystal);
        } else {
          // Tiny rock/pebble clusters
          const rockVariant = smallVariants[(d + idx) % smallVariants.length];
          const rock = createSmallRock(rockVariant, d + idx * 50);
          rock.position.set(x, y - 0.05, z);
          rock.rotation.y = Math.random() * Math.PI * 2;
          rock.scale.setScalar(0.4 + Math.random() * 0.3);
          island.add(rock);
        }
      }
    };

    // Connected Adventure Route: Curved stone-tile path from Starting -> Main -> Intermediate
    const pathCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.2, 1.28, 2.8),
      new THREE.Vector3(-4.8, 0.92, 1.8),
      new THREE.Vector3(-1.2, 0.56, 0.8),
      new THREE.Vector3(2.8, 0.58, 0.6),
      new THREE.Vector3(6.8, 1.05, 1.1),
      new THREE.Vector3(9.6, 1.62, 1.6),
    ]);
    const tileMat = new THREE.MeshStandardMaterial({
      color: 0xd6d3d1,
      roughness: 0.85,
      flatShading: true,
    });
    const tileCount = 22;
    for (let i = 0; i <= tileCount; i++) {
      const pt = pathCurve.getPoint(i / tileCount);
      const tile = new THREE.Mesh(
        new THREE.CylinderGeometry(
          0.38 + (i % 3) * 0.04,
          0.44 + (i % 2) * 0.04,
          0.18,
          7
        ),
        tileMat
      );
      tile.position.copy(pt);
      tile.position.y -= 0.05;
      tile.rotation.y = i * 0.55;
      tile.receiveShadow = true;
      tile.castShadow = true;
      worldGroup.add(tile);
    }

    // Track connected islands that have levels (only the ones connected by stone path)
    let connectedIslandCount = 0;
    let lastPathEnd = new THREE.Vector3(9.6, 1.62, 1.6);

    ISLAND_LAYOUT.forEach((cfg, idx) => {
      const island = createFloatingIsland({
        type: cfg.type,
        width: cfg.width,
        depth: cfg.depth,
        height: cfg.height,
        seed: cfg.seed,
      });
      island.position.set(...cfg.position);
      island.rotation.y = cfg.rotationY;

      // Distribute edge & cliff rocks scaled by island size
      for (let i = 0; i < cfg.rockDensity; i++) {
        const angle = (i / cfg.rockDensity) * Math.PI * 2 + cfg.seed;
        const rx = cfg.width * 0.36;
        const rz = cfg.depth * 0.36;
        const rock = createSmallRock(
          smallVariants[i % smallVariants.length] ?? "pebble-round",
          i + idx
        );
        rock.position.set(Math.cos(angle) * rx, 0.45, Math.sin(angle) * rz);
        island.add(rock);
      }

      // Add attractive small details to ALL islands (flowers, bushes, grass, mushrooms, crystals)
      addIslandDetails(island, cfg, idx);

      // Original island decorations (unchanged)
      if (cfg.role === "main") {
        const med1 = createMediumRock("moss-covered", 2);
        med1.position.set(-3.8, 0.52, -2.0);
        island.add(med1);

        const med2 = createMediumRock("layered", 4);
        med2.position.set(3.6, 0.5, 1.8);
        island.add(med2);

        const large1 = createLargeRockFormation("layered-formation", 3);
        large1.position.set(-2.8, 0.48, 2.5);
        island.add(large1);

        const gateway = createTempleGateway();
        gateway.position.set(0.2, 0.45, -2.8);
        island.add(gateway);

        const t1 = createDetailedTree("magical", 1.2);
        t1.position.set(-4.2, 0.45, -1.2);
        island.add(t1);

        const t2 = createDetailedTree("forest", 2.5);
        t2.position.set(4.1, 0.45, -1.6);
        island.add(t2);

        const mush = createMushroomCluster(true, 2);
        mush.position.set(-3.5, 0.45, -1.7);
        island.add(mush);

        const river = createRiverSystem();
        island.add(river.group);
        riverUpdate = river.update;

        const b1 = createBush(1);
        b1.position.set(-3.1, 0.45, 1.4);
        island.add(b1);

        for (let f = 0; f < 6; f++) {
          const fl = createFlowerPlant(f % 2 === 0 ? 0xf472b6 : 0xfbbf24);
          fl.position.set(-3.4 + f * 0.4, 0.46, -0.5 + (f % 3) * 0.9);
          island.add(fl);
        }

        const mc = createCrystalFormation(0x2dd4bf, 0.85, 0.55);
        mc.position.set(3.4, 0.45, -2.6);
        island.add(mc);
      } else if (cfg.role === "starting") {
        const med = createMediumRock("boulder-angular", 1);
        med.position.set(-1.6, 0.48, -1.1);
        island.add(med);

        const st = createDetailedTree("sapling", 3.4);
        st.position.set(-2.0, 0.45, 0.9);
        island.add(st);

        const gt = createGrassTuft(2);
        gt.position.set(-1.2, 0.45, 1.3);
        island.add(gt);

        const shrine = createMathematicalShrine();
        shrine.group.position.set(0.8, 0.45, -1.3);
        island.add(shrine.group);
      } else if (cfg.role === "intermediate") {
        const at = createDetailedTree("ancient", 4.1);
        at.position.set(1.2, 0.45, -0.8);
        island.add(at);
      } else {
        const ruin = createRuins("broken-pillar");
        ruin.position.set(0, 0.45, 0);
        island.add(ruin);

        const c = createCrystalFormation(0xa855f7, 0.65, 0.5);
        c.position.set(0.9, 0.45, 0.4);
        island.add(c);
      }

      worldGroup.add(island);

      // Only the first 3 islands (starting, main, intermediate) are connected by stone path
      // Assign level index to connected islands only
      let levelIndex: number | undefined;
      if (cfg.role === "starting" || cfg.role === "main" || cfg.role === "intermediate") {
        levelIndex = connectedIslandCount;
        connectedIslandCount++;
      }

      islandMeshes.push({
        mesh: island,
        baseY: cfg.position[1],
        phase: idx * 1.1,
        levelIndex,
      });
    });

    // Phase 3: Stylized Cloud Clusters fixed in the sky viewport
    const cloudsGroup = new THREE.Group();
    scene.add(cloudsGroup);
    const clouds: { mesh: THREE.Group; baseX: number; speed: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const cloud = createCloudCluster(0.75 + (i % 3) * 0.25);
      const baseX = (i - 5) * 4.8;
      cloud.position.set(
        baseX,
        -4.2 - (i % 3) * 1.1,
        -10 + (i % 4) * 5.5
      );
      cloudsGroup.add(cloud);
      clouds.push({ mesh: cloud, baseX, speed: 0.006 + (i % 3) * 0.004 });
    }

    const pCount = 80;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.sin(i * 12.9898) * 0.5) * 26;
      pPos[i * 3 + 1] = (Math.abs(Math.cos(i * 78.233)) * 6) + 0.5;
      pPos[i * 3 + 2] = (Math.sin(i * 45.164) * 0.5) * 18;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const envParticles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0xfef08a,
        size: 0.14,
        transparent: true,
        opacity: 0.7,
      })
    );
    scene.add(envParticles);

    // Spawn state for procedural islands
    let nextIslandX = 18.5;
    let spawnIndex = 0;

    const spawnRightwardIsland = () => {
      spawnIndex += 1;
      const pattern = (spawnIndex - 1) % 3; // 0: small, 1: big, 2: small
      const isBig = pattern === 1;
      const z = Math.sin(spawnIndex * 1.35) * 2.8;
      const y = isBig ? 0.2 : 0.9 + Math.cos(spawnIndex * 0.9) * 0.6;
      const w = isBig ? 10.2 : 5.2;
      const d = isBig ? 7.6 : 4.0;
      const h = isBig ? 5.6 : 3.6;

      const island = createFloatingIsland({
        type: isBig ? "main" : "small",
        width: w,
        depth: d,
        height: h,
        seed: 12.5 + spawnIndex * 2.3,
      });
      island.position.set(nextIslandX, y, z);
      island.rotation.y = (spawnIndex % 3) * 0.25 - 0.2;

      // Same decoration pattern for all spawned islands (no special design)
      const tree = createDetailedTree(
        isBig ? "ancient" : spawnIndex % 2 === 0 ? "forest" : "sapling",
        spawnIndex * 1.7
      );
      tree.position.set(isBig ? 1.8 : 0.7, 0.45, -0.6);
      island.add(tree);

      const rock = createMediumRock("moss-covered", spawnIndex);
      rock.position.set(-1.1, 0.48, 0.7);
      island.add(rock);

      for (let r = 0; r < (isBig ? 6 : 3); r++) {
        const ang = (r / (isBig ? 6 : 3)) * Math.PI * 2 + spawnIndex;
        const sr = createSmallRock(
          smallVariants[r % smallVariants.length] ?? "pebble-round",
          spawnIndex + r
        );
        sr.position.set(Math.cos(ang) * (w * 0.34), 0.45, Math.sin(ang) * (d * 0.34));
        island.add(sr);
      }

      const bush = createBush(spawnIndex);
      bush.position.set(-1.5, 0.45, -0.8);
      island.add(bush);

      const flower = createFlowerPlant(
        spawnIndex % 2 === 0 ? 0xf472b6 : 0xfbbf24,
        isBig
      );
      flower.position.set(1.2, 0.46, 0.9);
      island.add(flower);

      if (isBig) {
        const shrine = createMathematicalShrine();
        shrine.group.position.set(-0.6, 0.45, -1.8);
        island.add(shrine.group);

        const extraTree = createDetailedTree("sapling", spawnIndex + 2);
        extraTree.position.set(-2.6, 0.45, 1.2);
        island.add(extraTree);

        const mush = createMushroomCluster(true, spawnIndex);
        mush.position.set(2.2, 0.45, -1.2);
        island.add(mush);
      } else {
        const tuft = createGrassTuft(spawnIndex);
        tuft.position.set(0.4, 0.45, 0.8);
        island.add(tuft);
      }

      // Add attractive details to spawned islands too
      const spawnedCfg: IslandPlacement = {
        id: `spawned-${spawnIndex}`,
        role: "intermediate",
        type: isBig ? "main" : "small",
        position: [nextIslandX, y, z],
        rotationY: (spawnIndex % 3) * 0.25 - 0.2,
        width: w,
        depth: d,
        height: h,
        seed: 12.5 + spawnIndex * 2.3,
        rockDensity: isBig ? 8 : 4,
      };
      addIslandDetails(island, spawnedCfg, spawnIndex + 100);

      worldGroup.add(island);

      // Assign level index to this spawned island (connected by stone path)
      const levelIndex = connectedIslandCount;
      connectedIslandCount++;

      islandMeshes.push({ mesh: island, baseY: y, phase: spawnIndex * 0.9, levelIndex });

      // Occasional very small side island (no level, no path connection)
      if (spawnIndex % 2 === 1) {
        const sideZ = z + (spawnIndex % 4 === 1 ? -5.8 : 5.8);
        const sideY = y + 1.4;
        const tinyIsland = createFloatingIsland({
          type: "small",
          width: 2.6,
          depth: 2.2,
          height: 2.2,
          seed: 30 + spawnIndex * 1.9,
        });
        tinyIsland.position.set(nextIslandX - 1.5, sideY, sideZ);

        const sideCrystal = createCrystalFormation(0x38bdf8, 0.55, 0.5);
        sideCrystal.position.set(0, 0.45, 0);
        tinyIsland.add(sideCrystal);

        const sideTuft = createGrassTuft(spawnIndex + 3);
        sideTuft.position.set(0.5, 0.45, 0.3);
        tinyIsland.add(sideTuft);

        // Add small details to tiny island too
        const tinyCfg: IslandPlacement = {
          id: `tiny-${spawnIndex}`,
          role: "distant",
          type: "small",
          position: [nextIslandX - 1.5, sideY, sideZ],
          rotationY: 0,
          width: 2.6,
          depth: 2.2,
          height: 2.2,
          seed: 30 + spawnIndex * 1.9,
          rockDensity: 2,
        };
        addIslandDetails(tinyIsland, tinyCfg, spawnIndex + 200);

        worldGroup.add(tinyIsland);
        islandMeshes.push({
          mesh: tinyIsland,
          baseY: sideY,
          phase: spawnIndex * 1.4,
        });
      }

      // Connect stone path from last island to this new island
      const nextEnd = new THREE.Vector3(nextIslandX, y + 0.45, z);
      const segCurve = new THREE.CatmullRomCurve3([
        lastPathEnd,
        lastPathEnd.clone().lerp(nextEnd, 0.5).add(new THREE.Vector3(0, 0.25, 0.6)),
        nextEnd,
      ]);
      for (let i = 1; i <= 8; i++) {
        const pt = segCurve.getPoint(i / 8);
        const tile = new THREE.Mesh(
          new THREE.CylinderGeometry(0.38, 0.44, 0.18, 7),
          tileMat
        );
        tile.position.copy(pt);
        tile.position.y -= 0.05;
        tile.rotation.y = i * 0.6;
        worldGroup.add(tile);
      }

      lastPathEnd = nextEnd;
      nextIslandX += isBig ? 10.5 : 7.8;
    };

    // Pre-populate 3 islands to the right so horizon feels endless
    spawnRightwardIsland();
    spawnRightwardIsland();
    spawnRightwardIsland();

    // Now create level markers - ONE level per connected island
    const interactiveMeshes: THREE.Object3D[] = [];
    const markerCrystals: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];

    islandMeshes.forEach((islandData) => {
      if (islandData.levelIndex === undefined) return; // Only connected islands get levels
      if (islandData.levelIndex >= levels.length) return; // No more levels

      const lvl = levels[islandData.levelIndex];
      const state = getNodeState ? getNodeState(lvl.id) : "available";
      const isLocked = state === "locked";
      const isCompleted = state === "completed" || state === "mastered";

      const markerGroup = new THREE.Group();
      // Position marker in center of island, slightly above surface
      const islandWorldPos = new THREE.Vector3();
      islandData.mesh.getWorldPosition(islandWorldPos);
      markerGroup.position.set(islandWorldPos.x, islandWorldPos.y + 0.55, islandWorldPos.z);

      const ringColor = isLocked
        ? 0x475569
        : lvl.isBoss
        ? 0xe11d48
        : isCompleted
        ? 0xf59e0b
        : 0x06b6d4;

      const pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.68, 0.24, 8),
        new THREE.MeshStandardMaterial({
          color: isLocked ? 0x475569 : 0xd6d3d1,
          roughness: 0.8,
          flatShading: true,
        })
      );
      pedestal.castShadow = true;
      markerGroup.add(pedestal);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.62, 0.06, 8, 24),
        new THREE.MeshStandardMaterial({
          color: ringColor,
          emissive: ringColor,
          emissiveIntensity: isLocked ? 0.1 : 0.75,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.12;
      markerGroup.add(ring);

      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(lvl.isBoss ? 0.42 : 0.3, 0),
        new THREE.MeshStandardMaterial({
          color: ringColor,
          emissive: ringColor,
          emissiveIntensity: isLocked ? 0.1 : 0.85,
          roughness: 0.15,
        })
      );
      gem.position.y = 0.65;
      gem.userData = { level: lvl, locked: isLocked };
      pedestal.userData = { level: lvl, locked: isLocked };
      markerGroup.add(gem);

      // 3D Fantasy Banner Sprite
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 144;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = isLocked
          ? "rgba(15, 23, 42, 0.9)"
          : lvl.isBoss
          ? "rgba(76, 5, 25, 0.94)"
          : isCompleted
          ? "rgba(69, 26, 3, 0.94)"
          : "rgba(8, 51, 68, 0.94)";
        ctx.strokeStyle = isLocked
          ? "#64748b"
          : lvl.isBoss
          ? "#fda4af"
          : isCompleted
          ? "#fcd34d"
          : "#67e8f9";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.roundRect(8, 8, 496, 128, 24);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 28px Georgia, serif";
        ctx.textAlign = "center";
        ctx.fillText(
          `${lvl.isBoss ? "BOSS" : `LEVEL ${islandData.levelIndex + 1}`} • ${lvl.title.toUpperCase()}`,
          256,
          62
        );
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.font = "22px sans-serif";
        ctx.fillText(lvl.subtitle, 256, 104);
      }
      const tex = new THREE.CanvasTexture(canvas);
      const spriteMat = new THREE.SpriteMaterial({
        map: tex,
        transparent: true,
        depthTest: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(0, 1.85, 0);
      sprite.scale.set(4.4, 1.24, 1);
      sprite.userData = { level: lvl, locked: isLocked };
      markerGroup.add(sprite);

      // Add marker to world group at island position
      worldGroup.add(markerGroup);

      interactiveMeshes.push(gem, pedestal, sprite);
      markerCrystals.push({ mesh: gem, baseY: 0.65, phase: islandData.levelIndex * 1.2 });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let focusTargetX: number | null = null;
    let panOffsetX = 0;
    let targetCamX = 0;
    let targetCamY = 12.5;

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const hit = hits[0];
      if (hit && hit.object.userData?.level && !hit.object.userData.locked) {
        const lvl = hit.object.userData.level as LevelNode;
        const worldPos = new THREE.Vector3();
        hit.object.getWorldPosition(worldPos);
        focusTargetX = worldPos.x;
        panOffsetX = Math.max(0, worldPos.x);
        onSelectLevel?.(lvl);
      }
    };
    container.addEventListener("click", onClick);

    const onWheel = (e: WheelEvent) => {
      panOffsetX = Math.max(0, panOffsetX + (e.deltaY + e.deltaX) * 0.02);
    };
    container.addEventListener("wheel", onWheel, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetCamX = panOffsetX + nx * 2.2;
      targetCamY = 12.5 - ny * 1.1;
    };
    container.addEventListener("pointermove", onPointerMove);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Spawn more islands as player progresses
      if (panOffsetX + 24 > nextIslandX) {
        spawnRightwardIsland();
      }

      islandMeshes.forEach(({ mesh, baseY, phase }) => {
        mesh.position.y = baseY + Math.sin(t * 0.75 + phase) * 0.16;
      });
      if (focusTargetX !== null) {
        panOffsetX += (focusTargetX - panOffsetX) * 0.08;
        if (Math.abs(focusTargetX - panOffsetX) < 0.05) focusTargetX = null;
      }
      riverUpdate?.(t);

      cloudsGroup.position.x = camera.position.x;
      envParticles.position.x = camera.position.x;
      clouds.forEach(({ mesh, speed }) => {
        mesh.position.x += speed;
        if (mesh.position.x > 26) mesh.position.x = -26;
      });
      envParticles.rotation.y = t * 0.03;

      camera.position.x += (panOffsetX + targetCamX * 0.25 - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.lookAt(camera.position.x + 0.5, 0, 0);

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("click", onClick);
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#67c8f2]">
      <div ref={mountRef} className="h-full w-full" />
    </div>
  );
}