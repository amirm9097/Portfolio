"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/* ------------------------------------------------------------------ */
/* C++ sample + syntax colouring                                       */
/* ------------------------------------------------------------------ */

const RAW_CODE = `#include <bits/stdc++.h>
using namespace std;

// Kadane: largest contiguous block sum
int main() {
    int n;
    cin >> n;

    vector<long long> a(n);
    for (long long &x : a) cin >> x;

    long long best = LLONG_MIN, cur = 0;

    for (long long x : a) {
        cur = max(x, cur + x);
        best = max(best, cur);
    }

    cout << best << '\\n';
    return 0;
}`;

const KEYWORDS = new Set([
  "using",
  "namespace",
  "return",
  "for",
  "while",
  "if",
  "else",
  "const",
  "auto",
  "struct",
  "class",
  "public",
  "private",
  "static",
  "new",
  "delete",
  "sizeof",
  "template",
  "typename",
  "break",
  "continue",
  "do",
  "switch",
  "case",
  "true",
  "false",
  "nullptr",
  "inline"
]);

const TYPES = new Set([
  "int",
  "long",
  "short",
  "double",
  "float",
  "char",
  "bool",
  "void",
  "unsigned",
  "signed",
  "size_t",
  "vector",
  "string",
  "pair",
  "map",
  "set",
  "array",
  "queue",
  "stack"
]);

const OBJECTS = new Set(["cin", "cout", "cerr", "endl", "std"]);

function tokenize(line) {
  const tokens = [];
  let rest = line;
  let inInclude = false;

  function push(type, text) {
    const last = tokens[tokens.length - 1];

    if (last && last.type === type) last.text += text;
    else tokens.push({ type, text });
  }

  while (rest.length > 0) {
    let match;

    if ((match = rest.match(/^\s+/))) {
      push("plain", match[0]);
    } else if ((match = rest.match(/^\/\/.*/))) {
      push("com", match[0]);
    } else if ((match = rest.match(/^#\s*[a-z]+/))) {
      push("pre", match[0]);
      inInclude = true;
    } else if (inInclude && (match = rest.match(/^<[^>]*>/))) {
      push("str", match[0]);
      inInclude = false;
    } else if ((match = rest.match(/^"(?:\\.|[^"\\])*"/))) {
      push("str", match[0]);
    } else if ((match = rest.match(/^'(?:\\.|[^'\\])*'/))) {
      push("str", match[0]);
    } else if ((match = rest.match(/^\d[\w.]*/))) {
      push("num", match[0]);
    } else if ((match = rest.match(/^[A-Za-z_]\w*/))) {
      const word = match[0];
      const after = rest.slice(word.length).trimStart();

      if (KEYWORDS.has(word)) push("key", word);
      else if (TYPES.has(word)) push("type", word);
      else if (OBJECTS.has(word)) push("obj", word);
      else if (/^[A-Z0-9_]{2,}$/.test(word)) push("const", word);
      else if (after.startsWith("(")) push("fn", word);
      else push("plain", word);
    } else if ((match = rest.match(/^[(){}\[\];,]/))) {
      push("punct", match[0]);
    } else {
      match = rest.match(/^[^\sA-Za-z0-9_]/);
      push("op", match[0]);
    }

    rest = rest.slice(match[0].length);
  }

  return tokens;
}

const CODE_LINES = RAW_CODE.split("\n").map(tokenize);

/* ------------------------------------------------------------------ */
/* Keycap geometry                                                     */
/* ------------------------------------------------------------------ */

const KEY = {
  width: 2.7,
  depth: 2.7,
  height: 1.2,
  topInset: 0.36,
  cornerRadius: 0.26,
  topFillet: 0.18,
  dish: 0.1,
  cutRatio: 0.44,
  rings: 26,
  capRings: 5,
  cornerSegments: 9
};

const BODY_SPAN = 0.82;

function roundedRectPoints(halfW, halfD, radius, cornerSegments) {
  const r = Math.max(0.02, Math.min(radius, Math.min(halfW, halfD) - 0.002));

  const corners = [
    [halfW - r, halfD - r, 0],
    [-(halfW - r), halfD - r, Math.PI / 2],
    [-(halfW - r), -(halfD - r), Math.PI],
    [halfW - r, -(halfD - r), Math.PI * 1.5]
  ];

  const points = [];

  for (const [cx, cz, start] of corners) {
    for (let i = 0; i <= cornerSegments; i++) {
      const angle = start + (i / cornerSegments) * (Math.PI / 2);

      points.push([cx + Math.cos(angle) * r, cz + Math.sin(angle) * r]);
    }
  }

  return points;
}

function profileAt(t) {
  const bodyTopY = KEY.height - KEY.topFillet;

  if (t <= BODY_SPAN) {
    const u = t / BODY_SPAN;

    return {
      inset: KEY.topInset * Math.pow(u, 1.18),
      y: bodyTopY * u
    };
  }

  const u = (t - BODY_SPAN) / (1 - BODY_SPAN);
  const a = (u * Math.PI) / 2;

  return {
    inset: KEY.topInset + (1 - Math.cos(a)) * KEY.topFillet,
    y: bodyTopY + Math.sin(a) * KEY.topFillet
  };
}

function insetAtY(y) {
  const u = Math.min(1, Math.max(0, y / (KEY.height - KEY.topFillet)));

  return KEY.topInset * Math.pow(u, 1.18);
}

function buildKeycapGeometry() {
  const halfW = KEY.width / 2;
  const halfD = KEY.depth / 2;
  const positions = [];
  const indices = [];
  const rings = [];

  for (let i = 0; i <= KEY.rings; i++) {
    rings.push(profileAt(i / KEY.rings));
  }

  const topInsetTotal = KEY.topInset + KEY.topFillet;
  const topHalfWidth = halfW - topInsetTotal;

  for (let j = 1; j <= KEY.capRings; j++) {
    const s = 1 - j / (KEY.capRings + 1);

    rings.push({
      inset: halfW - topHalfWidth * s,
      y: KEY.height - KEY.dish * (1 - s * s)
    });
  }

  const perimeter = roundedRectPoints(
    halfW,
    halfD,
    KEY.cornerRadius,
    KEY.cornerSegments
  ).length;

  for (const ring of rings) {
    const points = roundedRectPoints(
      halfW - ring.inset,
      halfD - ring.inset,
      Math.max(0.04, KEY.cornerRadius - ring.inset * 0.5),
      KEY.cornerSegments
    );

    for (const [x, z] of points) positions.push(x, ring.y, z);
  }

  const total = rings.length;

  for (let r = 0; r < total - 1; r++) {
    for (let i = 0; i < perimeter; i++) {
      const a = r * perimeter + i;
      const b = r * perimeter + ((i + 1) % perimeter);
      const c = (r + 1) * perimeter + i;
      const d = (r + 1) * perimeter + ((i + 1) % perimeter);

      indices.push(a, c, b, b, c, d);
    }
  }

  const topCenter = positions.length / 3;
  positions.push(0, KEY.height - KEY.dish, 0);

  const lastRing = (total - 1) * perimeter;

  for (let i = 0; i < perimeter; i++) {
    indices.push(lastRing + i, topCenter, lastRing + ((i + 1) % perimeter));
  }

  const bottomCenter = positions.length / 3;
  positions.push(0, 0, 0);

  for (let i = 0; i < perimeter; i++) {
    indices.push(i, (i + 1) % perimeter, bottomCenter);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  return geometry;
}

function buildCutGeometry(cutY) {
  const inset = insetAtY(cutY);
  const halfW = KEY.width / 2 - inset;
  const halfD = KEY.depth / 2 - inset;
  const r = Math.max(0.04, KEY.cornerRadius - inset * 0.5);
  const shape = new THREE.Shape();

  shape.moveTo(-halfW + r, -halfD);
  shape.lineTo(halfW - r, -halfD);
  shape.quadraticCurveTo(halfW, -halfD, halfW, -halfD + r);
  shape.lineTo(halfW, halfD - r);
  shape.quadraticCurveTo(halfW, halfD, halfW - r, halfD);
  shape.lineTo(-halfW + r, halfD);
  shape.quadraticCurveTo(-halfW, halfD, -halfW, halfD - r);
  shape.lineTo(-halfW, -halfD + r);
  shape.quadraticCurveTo(-halfW, -halfD, -halfW + r, -halfD);

  return new THREE.ShapeGeometry(shape, 14);
}

function buildLegendGeometry() {
  const half = KEY.width / 2 - KEY.topInset - KEY.topFillet;
  const geometry = new THREE.PlaneGeometry(half * 1.8, half * 1.8, 14, 14);
  const position = geometry.attributes.position;

  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    const y = position.getY(i);
    const s = Math.min(1, Math.sqrt(x * x + y * y) / half);

    position.setZ(i, -KEY.dish * (1 - s * s) + 0.005);
  }

  position.needsUpdate = true;
  geometry.computeVertexNormals();

  return geometry;
}

function buildLegendTexture() {
  const canvas = document.createElement("canvas");

  canvas.width = 512;
  canvas.height = 512;

  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, 512, 512);
  ctx.fillStyle = "#e3ecf4";
  ctx.font = "600 148px 'JetBrains Mono', ui-monospace, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("F5", 256, 262);

  const texture = new THREE.CanvasTexture(canvas);

  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return texture;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function clamp(value) {
  return Math.max(0, Math.min(1, value));
}

function range(progress, start, end) {
  return clamp((progress - start) / (end - start));
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function ScrollStory({ data }) {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const story = data.story;

  // Scroll progress -> CSS variables for the DOM scenes
  useEffect(() => {
    const root = rootRef.current;
    let frame = 0;

    if (!root) return undefined;

    function update() {
      frame = 0;

      const rect = root.getBoundingClientRect();
      const distance = root.offsetHeight - window.innerHeight;
      const progress = clamp(-rect.top / Math.max(distance, 1));

      progressRef.current = progress;

      const cardIn = range(progress, 0.22, 0.4);
      const crumple = range(progress, 0.42, 0.54);
      const cardVisible = Math.min(cardIn, 1 - crumple);
      const languages = Math.min(
        range(progress, 0.5, 0.58),
        1 - range(progress, 0.66, 0.72)
      );
      const editor = Math.min(
        range(progress, 0.64, 0.73),
        1 - range(progress, 0.96, 1)
      );
      const run = range(progress, 0.86, 0.96);

      root.style.setProperty("--progress", progress);
      root.style.setProperty("--card-in", cardIn);
      root.style.setProperty("--crumple", crumple);
      root.style.setProperty("--card-visible", cardVisible);
      root.style.setProperty("--languages", languages);
      root.style.setProperty("--editor", editor);
      root.style.setProperty("--run", run);

      root.dataset.scene =
        progress < 0.2
          ? "1"
          : progress < 0.42
            ? "2"
            : progress < 0.56
              ? "3"
              : progress < 0.74
                ? "4"
                : "5";
    }

    function requestUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);

  // three.js: one solid F5 keycap that splits on scroll
  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;

    if (!stage || !canvas) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 760px)").matches;

    if (reduce || small) return undefined;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true
    });

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.localClippingEnabled = true;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    camera.position.set(0, 2.1, 7.6);
    camera.lookAt(0, 0.45, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);

    scene.environment = environment.texture;

    // Lighting
    scene.add(new THREE.HemisphereLight(0x9fc4ff, 0x05070a, 0.5));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.7);

    keyLight.position.set(4.5, 7.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    scene.add(keyLight);

    const blueRim = new THREE.PointLight(0x0a84ff, 26, 26, 2);

    blueRim.position.set(-4.2, 1.4, 3.2);
    scene.add(blueRim);

    const greenRim = new THREE.PointLight(0x30d158, 11, 20, 2);

    greenRim.position.set(4, -1.6, 2.4);
    scene.add(greenRim);

    // Materials
    const cutY = KEY.height * KEY.cutRatio;

    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0e151d,
      roughness: 0.42,
      metalness: 0.12,
      clearcoat: 0.72,
      clearcoatRoughness: 0.3,
      envMapIntensity: 1.25
    });

    const topMaterial = capMaterial.clone();
    const bottomMaterial = capMaterial.clone();

    const topPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -cutY);
    const bottomPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), cutY);

    topMaterial.clippingPlanes = [topPlane];
    bottomMaterial.clippingPlanes = [bottomPlane];
    topMaterial.clipShadows = true;
    bottomMaterial.clipShadows = true;

    const cutMaterial = new THREE.MeshStandardMaterial({
      color: 0x080d12,
      roughness: 0.85,
      metalness: 0.05,
      emissive: 0x0a84ff,
      emissiveIntensity: 0,
      side: THREE.DoubleSide
    });

    const cutMaterialLower = cutMaterial.clone();

    cutMaterialLower.emissive = new THREE.Color(0x30d158);

    // Geometry
    const capGeometry = buildKeycapGeometry();
    const cutGeometry = buildCutGeometry(cutY);
    const legendGeometry = buildLegendGeometry();
    const legendTexture = buildLegendTexture();

    const legendMaterial = new THREE.MeshStandardMaterial({
      map: legendTexture,
      transparent: true,
      roughness: 0.55,
      metalness: 0,
      clippingPlanes: [topPlane]
    });

    // Top half
    const topHalf = new THREE.Group();
    const topShell = new THREE.Mesh(capGeometry, topMaterial);

    topShell.castShadow = true;
    topShell.receiveShadow = true;
    topHalf.add(topShell);

    const topCut = new THREE.Mesh(cutGeometry, cutMaterial);

    topCut.rotation.x = Math.PI / 2;
    topCut.position.y = cutY - 0.001;
    topCut.visible = false;
    topHalf.add(topCut);

    const legend = new THREE.Mesh(legendGeometry, legendMaterial);

    legend.rotation.x = -Math.PI / 2;
    legend.position.y = KEY.height + 0.004;
    topHalf.add(legend);

    // Bottom half
    const bottomHalf = new THREE.Group();
    const bottomShell = new THREE.Mesh(capGeometry, bottomMaterial);

    bottomShell.castShadow = true;
    bottomShell.receiveShadow = true;
    bottomHalf.add(bottomShell);

    const bottomCut = new THREE.Mesh(cutGeometry, cutMaterialLower);

    bottomCut.rotation.x = -Math.PI / 2;
    bottomCut.position.y = cutY + 0.001;
    bottomCut.visible = false;
    bottomHalf.add(bottomCut);

    // Glowing core revealed between the halves
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x58aaff,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });

    const core = new THREE.Mesh(
      new RoundedBoxGeometry(
        KEY.width - KEY.topInset * 1.3,
        0.06,
        KEY.depth - KEY.topInset * 1.3,
        3,
        0.08
      ),
      coreMaterial
    );

    core.position.y = cutY;

    // Switch stem under the key
    const stemMaterial = new THREE.MeshStandardMaterial({
      color: 0x11181f,
      roughness: 0.7,
      metalness: 0.2
    });

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.52, 0.42, 20),
      stemMaterial
    );

    stem.position.y = -0.22;
    stem.castShadow = true;

    // Plate that catches the shadow
    const plateMaterial = new THREE.MeshStandardMaterial({
      color: 0x05080b,
      roughness: 0.92,
      metalness: 0.06
    });

    const plate = new THREE.Mesh(
      new THREE.CircleGeometry(7, 48),
      plateMaterial
    );

    plate.rotation.x = -Math.PI / 2;
    plate.position.y = -0.46;
    plate.receiveShadow = true;

    const keyGroup = new THREE.Group();

    keyGroup.add(topHalf, bottomHalf, core, stem);
    keyGroup.position.y = -0.3;

    const rig = new THREE.Group();

    rig.add(keyGroup);
    scene.add(rig, plate);

    function resize() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;

      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }

    resize();

    function onPointerMove(event) {
      const rect = stage.getBoundingClientRect();

      pointerRef.current.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    function onPointerLeave() {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    }

    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    const clock = new THREE.Clock();
    let rotX = 0;
    let rotY = 0;

    renderer.setAnimationLoop(() => {
      const time = clock.getElapsedTime();
      const progress = progressRef.current;

      // One solid key until 0.14, press, then split
      const press = range(progress, 0.06, 0.13);
      const split = easeInOut(range(progress, 0.15, 0.3));
      const exit = range(progress, 0.3, 0.4);
      const visible = 1 - exit;

      const targetX = pointerRef.current.y * 0.38;
      const targetY = pointerRef.current.x * 0.5;

      rotX += (targetX - rotX) * 0.075;
      rotY += (targetY - rotY) * 0.075;

      rig.rotation.x = 0.1 + rotX;
      rig.rotation.y = rotY;
      rig.position.y = Math.sin(time * 0.75) * 0.045 - exit * 1.6;

      keyGroup.position.y = -0.3 - press * 0.3 * (1 - split);

      const gap = split * 1.55;

      topHalf.position.y = gap;
      topHalf.rotation.x = -split * 0.42;
      topHalf.rotation.z = split * 0.1;

      bottomHalf.position.y = -gap * 0.72;
      bottomHalf.rotation.x = split * 0.3;
      bottomHalf.rotation.z = -split * 0.08;

      // Clipping planes follow each half so the cut stays exact
      topHalf.updateMatrixWorld();
      bottomHalf.updateMatrixWorld();
      topPlane.set(new THREE.Vector3(0, 1, 0), -cutY);
      topPlane.applyMatrix4(topHalf.matrixWorld);
      bottomPlane.set(new THREE.Vector3(0, -1, 0), cutY);
      bottomPlane.applyMatrix4(bottomHalf.matrixWorld);

      // Cut faces only exist once the key is actually open
      const open = split > 0.002;

      topCut.visible = open;
      bottomCut.visible = open;
      cutMaterial.emissiveIntensity = split * 2.4;
      cutMaterialLower.emissiveIntensity = split * 2.1;

      coreMaterial.opacity = split * 0.85 * (1 - split * 0.25);
      core.scale.y = 1 + split * 24;
      core.position.y = cutY + gap * 0.14;
      core.visible = open;

      legendMaterial.opacity = Math.max(0, 1 - split * 2.6);
      legend.visible = legendMaterial.opacity > 0.01;

      stem.visible = split < 0.25;
      plate.material.opacity = visible;

      rig.scale.setScalar(Math.max(0.0001, 1 - exit * 0.35));
      rig.visible = visible > 0.01;
      plate.visible = visible > 0.01;

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);

      capGeometry.dispose();
      cutGeometry.dispose();
      legendGeometry.dispose();
      legendTexture.dispose();
      core.geometry.dispose();
      stem.geometry.dispose();
      plate.geometry.dispose();
      capMaterial.dispose();
      topMaterial.dispose();
      bottomMaterial.dispose();
      cutMaterial.dispose();
      cutMaterialLower.dispose();
      legendMaterial.dispose();
      coreMaterial.dispose();
      stemMaterial.dispose();
      plateMaterial.dispose();
      environment.texture.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="scrollStory"
      aria-label={story.aria}
    >
      <div ref={stageRef} className="storyStage">
        <canvas ref={canvasRef} className="storyCanvas" aria-hidden="true" />

        <article className="identityCard">
          <div className="cardTopline">
            <span>PROFILE / 001</span>
            <i />
          </div>

          <h1>{story.card.name}</h1>
          <p>{story.card.role}</p>

          <dl>
            <div>
              <dt>01</dt>
              <dd>{story.card.location}</dd>
            </div>
            <div>
              <dt>02</dt>
              <dd>{story.card.focus}</dd>
            </div>
            <div>
              <dt>03</dt>
              <dd>{story.card.profile}</dd>
            </div>
          </dl>

          <span className="fold foldOne" />
          <span className="fold foldTwo" />
          <span className="fold foldThree" />
        </article>

        <div className="languageScene" aria-hidden="true">
          {story.languages.map((language, index) => (
            <div className="languageObject" key={language}>
              <span>0{index + 1}</span>
              <strong>{language}</strong>
              <small>{language === "C++" ? "Algorithms" : "Software"}</small>
            </div>
          ))}
        </div>

        <div className="editorScene" aria-hidden="true">
          <div className="editorWindow">
            <div className="editorBar">
              <div>
                <i />
                <i />
                <i />
              </div>
              <span>{story.codeTitle}</span>
              <b>C++</b>
            </div>

            <div className="editorBody">
              <pre>
                {CODE_LINES.map((tokens, index) => (
                  <span key={index}>
                    <i>{String(index + 1).padStart(2, "0")}</i>
                    <code>
                      {tokens.length === 0 ? (
                        " "
                      ) : (
                        tokens.map((token, tokenIndex) => (
                          <em className={`t-${token.type}`} key={tokenIndex}>
                            {token.text}
                          </em>
                        ))
                      )}
                    </code>
                  </span>
                ))}
              </pre>

              <div className="runPanel">
                {story.output.map((line, index) => (
                  <span
                    className={
                      index === story.output.length - 1 ? "success" : ""
                    }
                    key={line}
                  >
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="storyGuidance">
          <span>{story.hover}</span>
          <strong>{story.hint}</strong>
          <i />
        </div>

        <div className="storyDots" aria-hidden="true">
          <span data-dot="1" />
          <span data-dot="2" />
          <span data-dot="3" />
          <span data-dot="4" />
          <span data-dot="5" />
        </div>
      </div>

      <div className="storyFallback">
        <div className="fallbackKey">F5</div>

        <div>
          <p>{story.card.role}</p>
          <h1>{story.card.name}</h1>
          <span>{story.card.focus}</span>
        </div>

        <div className="fallbackLanguages">
          {story.languages.map((language) => (
            <strong key={language}>{language}</strong>
          ))}
        </div>
      </div>
    </section>
  );
}
