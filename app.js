import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

/**
 * Loominous 3D Garment Viewer Prototype
 * Pure HTML / CSS / JS + Three.js (ESM)
 * Features:
 *  - Sculpted 3D white collared long-sleeve blouse
 *  - Smooth 360° drag rotation & scroll/pinch zoom
 *  - Front / Back / Left / Right smooth camera presets
 *  - 3D-tracked measurement annotation line ("A")
 */

const phoneFrame = document.getElementById('phoneFrame');
const viewportEl = document.getElementById('viewport3d');
const modeLabel = document.getElementById('modeLabel');
const btnAnnotate = document.getElementById('btnAnnotate');
const modeBarWrap = document.getElementById('modeBarWrap');
const modeBar = document.getElementById('modeBar');
const modeDetails = document.getElementById('modeDetails');
const modeDimensionText = document.getElementById('modeDimensionText');
const dimIndicator = document.getElementById('dimensionIndicator');
const dimButtons = Array.from(document.querySelectorAll('.dimension-seg-btn[data-dim]'));
const view2dWrap = document.getElementById('view2dWrap');
const modeSegButtons = Array.from(document.querySelectorAll('.mode-seg-btn[data-mode-option]'));
const sceneTabs = Array.from(document.querySelectorAll('.scene-tab'));
const scenePanes = Array.from(document.querySelectorAll('.scene-sheet-pane'));
const btnTools = document.getElementById('btnTools');
const toolsDrawer = document.getElementById('toolsDrawer');
const toolItems = Array.from(document.querySelectorAll('.tool-item'));
const toolHintChip = document.getElementById('toolHintChip');
const toolHintText = document.getElementById('toolHintText');
const btnToolDelete = document.querySelector('.tool-item[data-tool="delete"]');
const btnMore = document.getElementById('btnMore');
const moreSheet = document.getElementById('moreSheet');
const moreSheetBackdrop = document.getElementById('moreSheetBackdrop');
const moreSheetHandle = document.getElementById('moreSheetHandle');
const sheetItems = Array.from(document.querySelectorAll('.sheet-item'));
const btnLightPreset = document.getElementById('btnLightPreset');
const bgSheet = document.getElementById('bgSheet');
const bgSheetBackdrop = document.getElementById('bgSheetBackdrop');
const bgSheetHandle = document.getElementById('bgSheetHandle');
const bgStyleItems = Array.from(document.querySelectorAll('.sheet-style-item'));
const btnCamera = document.getElementById('btnCamera');
const btnLayout = document.getElementById('btnLayout');
const btnLightSliders = document.getElementById('btnLightSliders');
const lightSheet = document.getElementById('lightSheet');
const lightSheetBackdrop = document.getElementById('lightSheetBackdrop');
const lightSheetHandle = document.getElementById('lightSheetHandle');
const sliderEnv = document.getElementById('sliderEnv');
const sliderKey = document.getElementById('sliderKey');
const sliderDir = document.getElementById('sliderDir');
const sliderHeight = document.getElementById('sliderHeight');
const valEnv = document.getElementById('valEnv');
const valKey = document.getElementById('valKey');
const valDir = document.getElementById('valDir');
const valHeight = document.getElementById('valHeight');
const btnLightReset = document.getElementById('btnLightReset');
const cameraSheet = document.getElementById('cameraSheet');
const cameraSheetBackdrop = document.getElementById('cameraSheetBackdrop');
const cameraSheetHandle = document.getElementById('cameraSheetHandle');
const cameraItems = Array.from(document.querySelectorAll('[data-camera-action]'));
const bottomTabs = Array.from(document.querySelectorAll('.bottom-tab'));
const viewSheet = document.getElementById('viewSheet');
const btnViewSheetClose = document.getElementById('btnViewSheetClose');
const viewSheetTabs = Array.from(document.querySelectorAll('.view-sheet-tab'));
const viewSheetPanes = Array.from(document.querySelectorAll('.view-sheet-pane'));
const viewMeasureRows = Array.from(document.querySelectorAll('.view-measure-row'));
const focusMeasureRows = Array.from(document.querySelectorAll('#focusPanel .focus-table-row'));
const canvas = document.getElementById('garmentCanvas');
const wrap = document.getElementById('canvas3dWrap');
const annoOverlay = document.getElementById('annotationOverlay');
const annoGroups = {
  A: {
    group: document.querySelector('.anno-group[data-measure="A"]'),
    lineL: document.getElementById('annoLineLeftA'),
    lineR: document.getElementById('annoLineRightA'),
    handleL: document.getElementById('annoHandleLeftA'),
    handleR: document.getElementById('annoHandleRightA'),
    badge: document.getElementById('annoBadgeA'),
  },
  B: {
    group: document.querySelector('.anno-group[data-measure="B"]'),
    lineL: document.getElementById('annoLineLeftB'),
    lineR: document.getElementById('annoLineRightB'),
    handleL: document.getElementById('annoHandleLeftB'),
    handleR: document.getElementById('annoHandleRightB'),
    badge: document.getElementById('annoBadgeB'),
  },
  C: {
    group: document.querySelector('.anno-group[data-measure="C"]'),
    lineL: document.getElementById('annoLineLeftC'),
    lineR: document.getElementById('annoLineRightC'),
    handleL: document.getElementById('annoHandleLeftC'),
    handleR: document.getElementById('annoHandleRightC'),
    badge: document.getElementById('annoBadgeC'),
  },
};
const customAnnoSvgLayer = document.getElementById('customAnnoSvgLayer');
const customAnnoBadgesLayer = document.getElementById('customAnnoBadgesLayer');
const drawPreviewLayer = document.getElementById('drawPreviewLayer');
const drawPreviewLine = document.getElementById('drawPreviewLine');
const drawPreviewStart = document.getElementById('drawPreviewStart');
const assignSheet = document.getElementById('assignSheet');
const assignSheetBackdrop = document.getElementById('assignSheetBackdrop');
const assignSheetHandle = document.getElementById('assignSheetHandle');
const assignSheetClose = document.getElementById('assignSheetClose');
const btnAssignClear = document.getElementById('btnAssignClear');
const assignBadgeLetter = document.getElementById('assignBadgeLetter');
const assignTitle = document.getElementById('assignTitle');
const assignNameInput = document.getElementById('assignNameInput');
const assignLetterGrid = document.getElementById('assignLetterGrid');
const btnAssignDiscard = document.getElementById('btnAssignDiscard');
const btnAssignSave = document.getElementById('btnAssignSave');
const drawConfirmActions = document.getElementById('drawConfirmActions');
const btnDrawCancel = document.getElementById('btnDrawCancel');
const btnDrawConfirm = document.getElementById('btnDrawConfirm');
const viewTableWrap = document.querySelector('#viewSheet .focus-table-wrap');
const focusTableWrap = document.querySelector('#focusPanel .focus-table-wrap');
const annoBadgeList = Object.entries(annoGroups);
const focusControls = document.getElementById('focusControls');
const focusPanel = document.getElementById('focusPanel');
const btnFocusCancel = document.getElementById('btnFocusCancel');
const btnFocusConfirm = document.getElementById('btnFocusConfirm');
const btnFocusClose = document.getElementById('btnFocusClose');
const btnSizeDown = document.getElementById('btnSizeDown');
const btnSizeUp = document.getElementById('btnSizeUp');
const focusSizeValue = document.getElementById('focusSizeValue');
const focusTabs = Array.from(document.querySelectorAll('.focus-tab'));
const btnFocusColor = document.getElementById('btnFocusColor');
const colorPickerSheet = document.getElementById('colorPickerSheet');
const btnColorPickerClose = document.getElementById('btnColorPickerClose');
const segButtons = Array.from(document.querySelectorAll('.view-seg-btn'));
const segIndicator = document.getElementById('segIndicator');

// ---------------------------------------------------------------------------
// 0. Responsive Desktop Fit (ensures entire 393x852 phone frame is visible)
// ---------------------------------------------------------------------------
function fitPhoneFrame() {
  if (window.innerWidth <= 430) {
    phoneFrame.style.transform = '';
    return;
  }
  const pad = 24;
  const scaleX = (window.innerWidth - pad) / 393;
  const scaleY = (window.innerHeight - pad) / 852;
  const scale = Math.min(1, scaleX, scaleY);
  phoneFrame.style.transform = scale < 1 ? `scale(${scale.toFixed(4)})` : '';
}
window.addEventListener('resize', fitPhoneFrame);
fitPhoneFrame();

// ---------------------------------------------------------------------------
// 1. Renderer, Scene & Camera
// ---------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.04;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(30, 393 / 600, 0.1, 40);
const DEFAULT_DISTANCE = 6.9;
camera.position.set(0, 0.04, DEFAULT_DISTANCE);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.075;
controls.enablePan = false;
controls.rotateSpeed = 0.78;
controls.zoomSpeed = 0.85;
controls.minDistance = 3.0;
controls.maxDistance = 9.5;
controls.minPolarAngle = Math.PI * 0.22;
controls.maxPolarAngle = Math.PI * 0.78;
controls.target.set(0, 0.02, 0);
controls.update();

// ---------------------------------------------------------------------------
// 2. Studio Lighting (cool powder-blue studio arch environment)
// ---------------------------------------------------------------------------
const hemiLight = new THREE.HemisphereLight(0xf8fbff, 0x8aa4be, 1.25);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
keyLight.position.set(1.6, 3.6, 4.4);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0xcbe0f4, 0.85);
fillLight.position.set(-3.4, 0.6, 2.4);
scene.add(fillLight);

const rimLight = new THREE.DirectionalLight(0xeef6ff, 0.9);
rimLight.position.set(0.3, 2.4, -4.2);
scene.add(rimLight);

const underBounce = new THREE.DirectionalLight(0x9fb9d1, 0.42);
underBounce.position.set(0, -3.4, 1.8);
scene.add(underBounce);

// ---------------------------------------------------------------------------
// 3. Procedural Poplin Fabric Micro-Weave Texture
// ---------------------------------------------------------------------------
function createFabricBumpTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      const checker = ((x + y) % 4 === 0) ? 136 : 120;
      const jitter = (Math.random() - 0.5) * 6;
      const v = Math.max(0, Math.min(255, Math.round(checker + jitter)));
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  return tex;
}

const fabricBump = createFabricBumpTexture();

const fabricMaterial = new THREE.MeshPhysicalMaterial({
  color: new THREE.Color('#eef1f7'),
  roughness: 0.72,
  metalness: 0.01,
  sheen: 0.5,
  sheenRoughness: 0.76,
  sheenColor: new THREE.Color('#ffffff'),
  bumpMap: fabricBump,
  bumpScale: 0.0022,
  side: THREE.DoubleSide,
});

const innerFabricMaterial = new THREE.MeshStandardMaterial({
  color: new THREE.Color('#9eaec0'),
  roughness: 0.92,
  metalness: 0.0,
  side: THREE.BackSide,
});

// ---------------------------------------------------------------------------
// 4. Parametric Sculpted 3D Collared Long-Sleeve Blouse
// ---------------------------------------------------------------------------
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function gaussian(x, mu, sigma) {
  const d = (x - mu) / sigma;
  return Math.exp(-0.5 * d * d);
}

/**
 * Evaluates a point on the torso shell for normalized height v in [0, 1]
 * (0 = curved shirttail hem, 1 = neck opening base) and angle theta in [0, 2*PI]
 * (theta = 0 is +Z center front, PI/2 is +X viewer's right, PI is -Z center back)
 */
function torsoSurface(v, theta) {
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);

  // Curved shirttail hem: slightly lower at center front/back, higher at side seams
  const hemLift = 0.095 * Math.pow(Math.abs(sinT), 1.8) - 0.045 * Math.max(0, cosT);
  const yBottom = -1.04 + hemLift * (1 - smoothstep(0.0, 0.35, v));

  // Smooth natural shoulder slope from neck base (y=1.12) down gently to sides
  const frontNeckScoop = 0.075 * Math.pow(Math.max(0, cosT), 2.0);
  const shoulderDrop = 0.095 * Math.pow(Math.abs(sinT), 1.6);
  const yTop = 1.13 - frontNeckScoop - shoulderDrop;

  const y = THREE.MathUtils.lerp(yBottom, yTop, v);

  // Width (X) profile: flared hem -> tapered waist -> bust/chest -> broad rounded shoulders -> neck
  let rx;
  if (v < 0.35) {
    const t = v / 0.35;
    rx = THREE.MathUtils.lerp(0.73, 0.49, smoothstep(0, 1, t));
  } else if (v < 0.78) {
    const t = (v - 0.35) / 0.43;
    rx = THREE.MathUtils.lerp(0.49, 0.72, smoothstep(0, 1, t));
  } else if (v < 0.89) {
    const t = (v - 0.78) / 0.11;
    rx = THREE.MathUtils.lerp(0.72, 0.64, smoothstep(0, 1, t));
  } else {
    const t = (v - 0.89) / 0.11;
    rx = THREE.MathUtils.lerp(0.64, 0.25, smoothstep(0, 1, t));
  }

  // Depth (Z) profile
  let rz;
  if (v < 0.35) {
    const t = v / 0.35;
    rz = THREE.MathUtils.lerp(0.39, 0.29, smoothstep(0, 1, t));
  } else if (v < 0.76) {
    const t = (v - 0.35) / 0.41;
    rz = THREE.MathUtils.lerp(0.29, 0.36, smoothstep(0, 1, t));
  } else if (v < 0.89) {
    const t = (v - 0.76) / 0.13;
    rz = THREE.MathUtils.lerp(0.36, 0.29, smoothstep(0, 1, t));
  } else {
    const t = (v - 0.89) / 0.11;
    rz = THREE.MathUtils.lerp(0.29, 0.20, smoothstep(0, 1, t));
  }

  let x = sinT * rx;
  let z = cosT * rz;

  // Sculpted bust contour on front (cosT > 0)
  const frontMask = Math.max(0, cosT);
  const bustL = gaussian(sinT, -0.43, 0.26) * gaussian(v, 0.63, 0.105);
  const bustR = gaussian(sinT, 0.43, 0.26) * gaussian(v, 0.63, 0.105);
  z += (bustL + bustR) * Math.pow(frontMask, 1.35) * 0.15;

  // Subtle sternum hollow between bust contours
  const sternumDip = gaussian(sinT, 0.0, 0.16) * gaussian(v, 0.62, 0.11) * Math.pow(frontMask, 2.0) * 0.04;
  z -= sternumDip;

  // Back shoulder blades & gentle lumbar hollow
  const backMask = Math.max(0, -cosT);
  const blades = (gaussian(sinT, -0.42, 0.25) + gaussian(sinT, 0.42, 0.25)) * gaussian(v, 0.73, 0.12) * backMask * 0.045;
  z -= blades;
  const lumbar = gaussian(v, 0.35, 0.16) * Math.pow(backMask, 1.5) * 0.05;
  z += lumbar;

  // Organic soft cloth drape folds
  const drapeStrength = (1 - smoothstep(0.55, 0.92, v)) * 0.017;
  const fold1 = Math.sin(theta * 5.0 + v * 3.6) * drapeStrength;
  const fold2 = Math.cos(theta * 8.0 - v * 5.0) * drapeStrength * 0.42;
  const hemRipple = Math.sin(theta * 6.0 + 0.6) * (1 - smoothstep(0.0, 0.28, v)) * 0.014;
  const radialOffset = fold1 + fold2 + hemRipple;
  x += sinT * radialOffset;
  z += cosT * radialOffset;

  return new THREE.Vector3(x, y, z);
}

function buildTorsoGeometry() {
  const segU = 96;
  const segV = 72;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = u * Math.PI * 2;
      const p = torsoSurface(v, theta);
      positions.push(p.x, p.y, p.z);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Raised vertical center-front button placket
 */
function buildPlacketGeometry() {
  const segV = 56;
  const segW = 8;
  const halfWidth = 0.055;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = THREE.MathUtils.lerp(0.015, 0.975, iv / segV);
    const center = torsoSurface(v, 0);
    const waveX = Math.sin(v * Math.PI * 2.1) * 0.013 * (1 - smoothstep(0.75, 0.98, v));
    for (let iw = 0; iw <= segW; iw++) {
      const u = iw / segW;
      const t = (u - 0.5) * 2;
      const profile = Math.cos(t * Math.PI * 0.5);
      const lift = 0.012 + profile * 0.015;
      positions.push(center.x + waveX + t * halfWidth, center.y, center.z + lift);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iw = 0; iw < segW; iw++) {
      const a = iv * (segW + 1) + iw;
      const b = a + 1;
      const c = (iv + 1) * (segW + 1) + iw;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Crisp two-piece folded shirt collar:
 *  - Standing oval collar band with darkened interior cavity
 *  - Left & right folded pointed collar lapels resting smoothly against collarbone
 */
function buildCollarGroup() {
  const group = new THREE.Group();

  // 1. Standing collar band
  const segU = 64;
  const segV = 12;
  const bandPos = [];
  const bandUV = [];
  const bandIdx = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const theta = THREE.MathUtils.lerp(0.09, Math.PI * 2 - 0.09, u);
      const cosT = Math.cos(theta);
      const base = torsoSurface(0.995, theta);
      const bandHeight = 0.13 * (1 - 0.18 * Math.max(0, cosT));
      const flare = 1 + v * 0.03;
      bandPos.push(
        base.x * flare,
        base.y - 0.015 + v * bandHeight,
        base.z * flare + 0.004 * v
      );
      bandUV.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = (iv + 1) * (segU + 1) + iu;
      const d = c + 1;
      bandIdx.push(a, b, d);
      bandIdx.push(a, d, c);
    }
  }

  const bandGeom = new THREE.BufferGeometry();
  bandGeom.setAttribute('position', new THREE.Float32BufferAttribute(bandPos, 3));
  bandGeom.setAttribute('uv', new THREE.Float32BufferAttribute(bandUV, 2));
  bandGeom.setIndex(bandIdx);
  bandGeom.computeVertexNormals();
  group.add(new THREE.Mesh(bandGeom, fabricMaterial));

  const innerBandMesh = new THREE.Mesh(bandGeom, innerFabricMaterial);
  innerBandMesh.scale.set(0.97, 0.99, 0.97);
  group.add(innerBandMesh);

  // 2. Left & right crisp pointed folded collar lapels
  function buildCollarFlap(side) {
    const flapU = 36;
    const flapV = 14;
    const pos = [];
    const uv = [];
    const idx = [];

    for (let iv = 0; iv <= flapV; iv++) {
      const v = iv / flapV; // 0 = top folded crease, 1 = outer pointed edge
      for (let iu = 0; iu <= flapU; iu++) {
        const u = iu / flapU; // 0 = center back (PI), 1 = front button point (~0.09)
        const theta = side > 0
          ? THREE.MathUtils.lerp(Math.PI, 0.10, u)
          : THREE.MathUtils.lerp(Math.PI, Math.PI * 2 - 0.10, u);

        const sinT = Math.sin(theta);
        const cosT = Math.cos(theta);
        const base = torsoSurface(0.995, theta);
        const bandHeight = 0.13 * (1 - 0.18 * Math.max(0, cosT));

        // Top crease sits right along the top edge of the standing band
        const creaseX = base.x * 1.03;
        const creaseY = base.y - 0.015 + bandHeight;
        const creaseZ = base.z * 1.03 + 0.004;

        // Flap length grows dramatically toward the front points (u -> 1)
        const frontRamp = Math.pow(u, 1.85);
        const dropLength = 0.13 + frontRamp * 0.15;

        // Outward flare: curves cleanly over the crease then lies against the collarbone
        const overCrease = Math.sin(v * Math.PI * 0.5);
        const radialOut = 0.025 + overCrease * (0.075 + frontRamp * 0.055);

        // Front collar points angle outward laterally (like a real spread blouse collar)
        const pointSpreadX = side * Math.pow(u, 2.2) * Math.pow(v, 1.15) * 0.175;
        const pointForwardZ = Math.pow(u, 2.0) * Math.pow(v, 1.1) * 0.07;

        const x = creaseX + sinT * radialOut + pointSpreadX;
        const y = creaseY + Math.sin(v * Math.PI) * 0.016 - Math.pow(v, 1.08) * dropLength;
        const z = creaseZ + cosT * radialOut + pointForwardZ;

        pos.push(x, y, z);
        uv.push(u, v);
      }
    }

    for (let iv = 0; iv < flapV; iv++) {
      for (let iu = 0; iu < flapU; iu++) {
        const a = iv * (flapU + 1) + iu;
        const b = a + 1;
        const c = (iv + 1) * (flapU + 1) + iu;
        const d = c + 1;
        if (side > 0) {
          idx.push(a, b, d);
          idx.push(a, d, c);
        } else {
          idx.push(a, d, b);
          idx.push(a, c, d);
        }
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return new THREE.Mesh(g, fabricMaterial);
  }

  group.add(buildCollarFlap(-1));
  group.add(buildCollarFlap(1));

  return group;
}

/**
 * Seamless draped long sleeve with rounded closed shoulder cap,
 * natural elbow ease, subtle wrist folds & tailored cuff.
 * side = -1 (viewer's left) or +1 (viewer's right)
 */
function buildSleeveGeometry(side) {
  const segL = 60;
  const segR = 36;
  const positions = [];
  const uvs = [];
  const indices = [];

  // Smooth curve starting tucked INSIDE the upper shoulder dome, arcing naturally outward and down
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.46, 0.82, -0.02),
    new THREE.Vector3(side * 0.66, 0.74, -0.025),
    new THREE.Vector3(side * 0.79, 0.50, -0.03),
    new THREE.Vector3(side * 0.88, 0.04, -0.02),
    new THREE.Vector3(side * 0.96, -0.56, 0.01),
    new THREE.Vector3(side * 1.03, -1.08, 0.03),
  ]);

  const frames = curve.computeFrenetFrames(segL, false);

  for (let il = 0; il <= segL; il++) {
    const t = il / segL; // 0 = inner shoulder cap apex, 1 = cuff hem
    const center = curve.getPointAt(t);
    const tangent = frames.tangents[il];

    // Stable orthonormal cross-section frame
    const forwardRef = new THREE.Vector3(0, 0, 1);
    const axisA = new THREE.Vector3().crossVectors(tangent, forwardRef).normalize();
    const axisB = new THREE.Vector3().crossVectors(tangent, axisA).normalize();

    // Smooth dome cap at shoulder (t = 0..0.14) so it blends cleanly with zero spikes
    let rA, rB;
    if (t < 0.14) {
      const k = t / 0.14;
      const dome = Math.sin(k * Math.PI * 0.5);
      rA = 0.04 + dome * 0.185;
      rB = 0.04 + dome * 0.175;
    } else if (t < 0.84) {
      const k = (t - 0.14) / 0.70;
      rA = THREE.MathUtils.lerp(0.225, 0.145, smoothstep(0, 1, k));
      rB = THREE.MathUtils.lerp(0.215, 0.135, smoothstep(0, 1, k));
    } else if (t < 0.90) {
      const k = (t - 0.84) / 0.06;
      rA = THREE.MathUtils.lerp(0.145, 0.128, k);
      rB = THREE.MathUtils.lerp(0.135, 0.115, k);
    } else {
      const k = (t - 0.90) / 0.10;
      rA = THREE.MathUtils.lerp(0.128, 0.134, k);
      rB = THREE.MathUtils.lerp(0.115, 0.120, k);
    }

    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const phi = u * Math.PI * 2;
      const cP = Math.cos(phi);
      const sP = Math.sin(phi);

      const wristFold = gaussian(t, 0.80, 0.08) * Math.sin(phi * 4 + side * 1.1) * 0.012;
      const elbowFold = gaussian(t, 0.48, 0.12) * Math.cos(phi * 3 - t * 6) * 0.008;
      const localRA = rA + wristFold + elbowFold;
      const localRB = rB + wristFold * 0.85 + elbowFold * 0.85;

      const pt = center.clone()
        .addScaledVector(axisA, cP * localRA)
        .addScaledVector(axisB, sP * localRB);

      positions.push(pt.x, pt.y, pt.z);
      uvs.push(u, t);
    }
  }

  for (let il = 0; il < segL; il++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = il * (segR + 1) + ir;
      const b = a + 1;
      const c = (il + 1) * (segR + 1) + ir;
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

// Assemble the complete 3D Garment Group
const garmentGroup = new THREE.Group();

const torsoGeom = buildTorsoGeometry();
const torsoMesh = new THREE.Mesh(torsoGeom, fabricMaterial);
garmentGroup.add(torsoMesh);

const innerTorsoMesh = new THREE.Mesh(torsoGeom, innerFabricMaterial);
innerTorsoMesh.scale.set(0.985, 0.995, 0.985);
garmentGroup.add(innerTorsoMesh);

const placketMesh = new THREE.Mesh(buildPlacketGeometry(), fabricMaterial);
garmentGroup.add(placketMesh);

const collarGroup = buildCollarGroup();
garmentGroup.add(collarGroup);

const leftSleeveMesh = new THREE.Mesh(buildSleeveGeometry(-1), fabricMaterial);
const rightSleeveMesh = new THREE.Mesh(buildSleeveGeometry(1), fabricMaterial);
garmentGroup.add(leftSleeveMesh, rightSleeveMesh);

garmentGroup.position.set(0, 0.02, 0);
scene.add(garmentGroup);

// ---------------------------------------------------------------------------
// 5. 3D-Tracked Measurement Annotations (A: Bust, B: Waist, C: Hip)
// ---------------------------------------------------------------------------
const MEASUREMENTS = {
  A: {
    label: 'A',
    left: new THREE.Vector3(-0.75, 0.74, 0.28),
    center: new THREE.Vector3(0.0, 0.74, 0.34),
    right: new THREE.Vector3(0.75, 0.74, 0.28),
    zoomRadius: 5.2,
    viewTargetY: 0.34,
    focusTargetY: 0.24,
  },
  B: {
    label: 'B',
    left: new THREE.Vector3(-0.51, -0.28, 0.20),
    center: new THREE.Vector3(0.0, -0.28, 0.33),
    right: new THREE.Vector3(0.51, -0.28, 0.20),
    zoomRadius: 4.85,
    viewTargetY: -0.66,
    focusTargetY: -0.74,
  },
  C: {
    label: 'C',
    left: new THREE.Vector3(-0.68, -0.84, 0.22),
    center: new THREE.Vector3(0.0, -0.84, 0.40),
    right: new THREE.Vector3(0.68, -0.84, 0.22),
    zoomRadius: 5.1,
    viewTargetY: -1.24,
    focusTargetY: -1.30,
  },
};

let activeMeasurement = null;
const frontNormal = new THREE.Vector3(0, 0, 1);

function projectToViewport(localVec, width, height) {
  const worldVec = localVec.clone();
  garmentGroup.localToWorld(worldVec);
  worldVec.project(camera);
  return {
    x: (worldVec.x * 0.5 + 0.5) * width,
    y: (-worldVec.y * 0.5 + 0.5) * height,
    z: worldVec.z,
  };
}

function updateAnnotationOverlay() {
  // Hide only when a non-measurement tab is open inside the bottom sheet
  const sheetOpen = phoneFrame.dataset.viewSheetOpen === 'true';
  const sheetTab = phoneFrame.dataset.viewSheetTab;
  if (sheetOpen && sheetTab && sheetTab !== 'measurements') return;

  const w = wrap.clientWidth || 393;
  const h = wrap.clientHeight || 600;
  if (!w || !h) return;

  const camDir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
  const facing = camDir.dot(frontNormal);
  const visibility = smoothstep(0.08, 0.42, facing);

  annoOverlay.style.opacity = visibility.toFixed(3);
  annoBadgeList.forEach(([, refs]) => {
    if (!refs.badge) return;
    refs.badge.style.opacity = visibility.toFixed(3);
    refs.badge.style.pointerEvents = visibility > 0.25 ? 'auto' : 'none';
  });

  if (visibility <= 0.01) return;

  annoOverlay.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const yOffset = wrap.offsetTop;
  const gap = 12;

  annoBadgeList.forEach(([key, refs]) => {
    const anchors = MEASUREMENTS[key];
    if (!anchors) return;

    const pL = projectToViewport(anchors.left, w, h);
    const pC = projectToViewport(anchors.center, w, h);
    const pR = projectToViewport(anchors.right, w, h);

    const dxL = pL.x - pC.x;
    const dyL = pL.y - pC.y;
    const lenL = Math.hypot(dxL, dyL) || 1;
    const startLX = pC.x + (dxL / lenL) * gap;
    const startLY = pC.y + (dyL / lenL) * gap;

    const dxR = pR.x - pC.x;
    const dyR = pR.y - pC.y;
    const lenR = Math.hypot(dxR, dyR) || 1;
    const startRX = pC.x + (dxR / lenR) * gap;
    const startRY = pC.y + (dyR / lenR) * gap;

    refs.lineL?.setAttribute('x1', pL.x.toFixed(1));
    refs.lineL?.setAttribute('y1', pL.y.toFixed(1));
    refs.lineL?.setAttribute('x2', startLX.toFixed(1));
    refs.lineL?.setAttribute('y2', startLY.toFixed(1));

    refs.lineR?.setAttribute('x1', startRX.toFixed(1));
    refs.lineR?.setAttribute('y1', startRY.toFixed(1));
    refs.lineR?.setAttribute('x2', pR.x.toFixed(1));
    refs.lineR?.setAttribute('y2', pR.y.toFixed(1));

    refs.handleL?.setAttribute('x', (pL.x - 2.5).toFixed(1));
    refs.handleL?.setAttribute('y', (pL.y - 2.5).toFixed(1));
    refs.handleR?.setAttribute('x', (pR.x - 2.5).toFixed(1));
    refs.handleR?.setAttribute('y', (pR.y - 2.5).toFixed(1));

    if (refs.badge) {
      refs.badge.style.left = `${pC.x.toFixed(1)}px`;
      refs.badge.style.top = `${(pC.y + yOffset).toFixed(1)}px`;
    }
  });

  // Project any Draw-First custom Line/Circle annotations
  customAnnotations.forEach((item) => {
    const pC = projectToViewport(item.center, w, h);
    if (item.type === 'line') {
      const pL = projectToViewport(item.left, w, h);
      const pR = projectToViewport(item.right, w, h);
      const dxL = pL.x - pC.x;
      const dyL = pL.y - pC.y;
      const lenL = Math.hypot(dxL, dyL) || 1;
      const dxR = pR.x - pC.x;
      const dyR = pR.y - pC.y;
      const lenR = Math.hypot(dxR, dyR) || 1;

      item.lineL?.setAttribute('x1', pL.x.toFixed(1));
      item.lineL?.setAttribute('y1', pL.y.toFixed(1));
      item.lineL?.setAttribute('x2', (pC.x + (dxL / lenL) * gap).toFixed(1));
      item.lineL?.setAttribute('y2', (pC.y + (dyL / lenL) * gap).toFixed(1));

      item.lineR?.setAttribute('x1', (pC.x + (dxR / lenR) * gap).toFixed(1));
      item.lineR?.setAttribute('y1', (pC.y + (dyR / lenR) * gap).toFixed(1));
      item.lineR?.setAttribute('x2', pR.x.toFixed(1));
      item.lineR?.setAttribute('y2', pR.y.toFixed(1));

      item.handleL?.setAttribute('x', (pL.x - 2.5).toFixed(1));
      item.handleL?.setAttribute('y', (pL.y - 2.5).toFixed(1));
      item.handleR?.setAttribute('x', (pR.x - 2.5).toFixed(1));
      item.handleR?.setAttribute('y', (pR.y - 2.5).toFixed(1));
    } else if (item.type === 'circle') {
      const r = item.radiusPx || 26;
      item.circleEl?.setAttribute('cx', pC.x.toFixed(1));
      item.circleEl?.setAttribute('cy', pC.y.toFixed(1));
      item.circleEl?.setAttribute('r', r.toFixed(1));
      item.handleResize?.setAttribute('x', (pC.x + r - 3).toFixed(1));
      item.handleResize?.setAttribute('y', (pC.y - 3).toFixed(1));
    }
    if (item.badge) {
      item.badge.style.opacity = visibility.toFixed(3);
      item.badge.style.pointerEvents = visibility > 0.25 ? 'auto' : 'none';
      item.badge.style.left = `${pC.x.toFixed(1)}px`;
      item.badge.style.top = `${(pC.y + yOffset).toFixed(1)}px`;
    }
  });
}

// ---------------------------------------------------------------------------
// 5b. Draw-First (Line / Circle) + Auto-Link Engine + Undo Stack
// ---------------------------------------------------------------------------
const SVG_NS = 'http://www.w3.org/2000/svg';
const raycaster = new THREE.Raycaster();
const frontPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -0.34);
const customAnnotations = [];
const undoStack = [];
const LETTERS_POOL = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
const MEASUREMENT_NAMES = {
  A: 'Bust',
  B: 'Waist',
  C: 'Hip',
};
let customIdCounter = 1;
let drawStartLocal = null;
let drawStartScreen = null;
let pendingDraft = null;
let adjustingDraft = null;
let draggingHandleSide = null; // 'left' | 'right' | 'circle-move' | 'circle-resize' | null

function setDrawConfirmMode(draft) {
  adjustingDraft = draft || null;
  const active = Boolean(draft);
  phoneFrame.dataset.drawConfirm = String(active);
  drawConfirmActions?.setAttribute('aria-hidden', String(!active));
  if (draft) {
    draft.group?.classList.add('is-draft');
    updateToolHint(
      draft.type === 'circle' ? 'Move/resize or tap ✓' : 'Adjust ends or tap ✓'
    );
  }
}

function discardAdjustingDraft() {
  if (!adjustingDraft) return;
  const d = adjustingDraft;
  setDrawConfirmMode(null);
  removeCustomAnnotationDOM(d.id);
  updateToolHint(TOOL_HINTS[activeToolName] || TOOL_HINTS.select);
}

btnDrawCancel?.addEventListener('click', (e) => {
  e.stopPropagation();
  discardAdjustingDraft();
});

btnDrawConfirm?.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!adjustingDraft) return;
  const draft = adjustingDraft;
  draft.group?.classList.remove('is-draft');
  setDrawConfirmMode(null);
  openAssignSheet(draft);
});

function nextAnnotationLetter() {
  for (const letter of LETTERS_POOL) {
    if (!MEASUREMENTS[letter]) return letter;
  }
  return 'I';
}

function getLocalPointFromEvent(e) {
  const rect = wrap.getBoundingClientRect();
  const ndcX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  const ndcY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);

  const hits = raycaster.intersectObject(garmentGroup, true);
  let worldPt = null;
  if (hits.length > 0) {
    worldPt = hits[0].point.clone();
  } else {
    const fallback = new THREE.Vector3();
    raycaster.ray.intersectPlane(frontPlane, fallback);
    worldPt = fallback;
  }
  const camDir = new THREE.Vector3().subVectors(camera.position, worldPt).normalize();
  worldPt.addScaledVector(camDir, 0.045);
  return garmentGroup.worldToLocal(worldPt);
}

function cancelDrawDraft() {
  drawStartLocal = null;
  drawStartScreen = null;
  draggingHandleSide = null;
  if (drawPreviewLayer) drawPreviewLayer.style.display = 'none';
  if (adjustingDraft) {
    const d = adjustingDraft;
    setDrawConfirmMode(null);
    removeCustomAnnotationDOM(d.id);
  }
}

function createCustomAnnotationDOM(data) {
  const group = document.createElementNS(SVG_NS, 'g');
  group.setAttribute('class', 'anno-group');
  group.dataset.measure = data.label;

  const refs = { ...data, id: data.id || customIdCounter++, group };

  if (data.type === 'line') {
    const lineL = document.createElementNS(SVG_NS, 'line');
    lineL.setAttribute('stroke', '#031530');
    lineL.setAttribute('stroke-width', '1.8');
    lineL.setAttribute('stroke-linecap', 'round');

    const lineR = document.createElementNS(SVG_NS, 'line');
    lineR.setAttribute('stroke', '#031530');
    lineR.setAttribute('stroke-width', '1.8');
    lineR.setAttribute('stroke-linecap', 'round');

    const handleL = document.createElementNS(SVG_NS, 'rect');
    handleL.setAttribute('class', 'anno-handle');
    handleL.setAttribute('width', '5');
    handleL.setAttribute('height', '5');
    handleL.setAttribute('fill', '#FFFFFF');
    handleL.setAttribute('stroke', '#031530');
    handleL.setAttribute('stroke-width', '1.2');

    const handleR = document.createElementNS(SVG_NS, 'rect');
    handleR.setAttribute('class', 'anno-handle');
    handleR.setAttribute('width', '5');
    handleR.setAttribute('height', '5');
    handleR.setAttribute('fill', '#FFFFFF');
    handleR.setAttribute('stroke', '#031530');
    handleR.setAttribute('stroke-width', '1.2');

    group.append(lineL, lineR, handleL, handleR);
    refs.lineL = lineL;
    refs.lineR = lineR;
    refs.handleL = handleL;
    refs.handleR = handleR;

    const startHandleDrag = (side) => (e) => {
      if (!adjustingDraft || adjustingDraft.id !== refs.id) return;
      e.stopPropagation();
      e.preventDefault();
      draggingHandleSide = side;
    };
    handleL.addEventListener('pointerdown', startHandleDrag('left'));
    handleR.addEventListener('pointerdown', startHandleDrag('right'));
  } else {
    const circleEl = document.createElementNS(SVG_NS, 'circle');
    circleEl.setAttribute('class', 'anno-circle-ring');
    const initR = data.radiusPx || 26;
    circleEl.setAttribute('r', String(initR));
    refs.radiusPx = initR;

    const handleResize = document.createElementNS(SVG_NS, 'rect');
    handleResize.setAttribute('class', 'anno-handle anno-handle-resize');
    handleResize.setAttribute('width', '6');
    handleResize.setAttribute('height', '6');
    handleResize.setAttribute('fill', '#FFFFFF');
    handleResize.setAttribute('stroke', '#031530');
    handleResize.setAttribute('stroke-width', '1.2');

    group.append(circleEl, handleResize);
    refs.circleEl = circleEl;
    refs.handleResize = handleResize;

    circleEl.addEventListener('pointerdown', (e) => {
      if (!adjustingDraft || adjustingDraft.id !== refs.id) return;
      e.stopPropagation();
      e.preventDefault();
      draggingHandleSide = 'circle-move';
    });
    handleResize.addEventListener('pointerdown', (e) => {
      if (!adjustingDraft || adjustingDraft.id !== refs.id) return;
      e.stopPropagation();
      e.preventDefault();
      draggingHandleSide = 'circle-resize';
    });
  }

  customAnnoSvgLayer?.appendChild(group);

  const badge = document.createElement('button');
  badge.type = 'button';
  badge.className = 'annotation-badge';
  badge.dataset.measure = data.label;
  badge.textContent = data.label;
  badge.setAttribute('aria-label', `Measurement annotation ${data.label}`);
  badge.addEventListener('pointerdown', (e) => {
    if (adjustingDraft && adjustingDraft.id === refs.id && refs.type === 'circle') {
      e.stopPropagation();
      e.preventDefault();
      draggingHandleSide = 'circle-move';
    }
  });
  badge.addEventListener('click', (e) => {
    e.stopPropagation();
    if (adjustingDraft && adjustingDraft.id === refs.id) return;
    if (
      phoneFrame.dataset.mode === 'annotate' &&
      phoneFrame.dataset.toolsOpen === 'true' &&
      activeToolName === 'delete'
    ) {
      deleteCustomAnnotation(refs.id, true);
      return;
    }
    if (phoneFrame.dataset.mode === 'annotate') {
      selectedCustomId = refs.id;
      setFocusOpen(true, refs.label);
    } else {
      selectedCustomId = refs.id;
      setViewSheetOpen(true, 'measurements');
      selectMeasurement(refs.label, true);
    }
    syncDeleteButtonState();
  });
  customAnnoBadgesLayer?.appendChild(badge);
  refs.badge = badge;

  customAnnotations.push(refs);
  return refs;
}

function appendTableRowForCustom(item) {
  const makeRow = (extraClass, dataAttr) => {
    const row = document.createElement('div');
    row.className = `focus-table-row ${extraClass}`;
    row.setAttribute('role', 'button');
    row.tabIndex = 0;
    row.dataset[dataAttr] = item.label;
    row.innerHTML = `
      <div class="col-label row-name">
        <span class="row-badge">${item.label}</span>
        <span>${item.name}</span>
      </div>
      <span class="col-size">${item.values[0]}</span>
      <span class="col-size">${item.values[1]}</span>
      <span class="col-size">${item.values[2]}</span>
      <span class="col-size">${item.values[3]}</span>
      <span class="col-size">${item.values[4]}</span>
    `;
    const onActivate = () => {
      if (phoneFrame.dataset.mode === 'annotate' && extraClass === 'view-measure-row') {
        selectedCustomId = item.id;
        setFocusOpen(true, item.label);
        syncDeleteButtonState();
        return;
      }
      selectMeasurement(item.label, true);
    };
    row.addEventListener('click', onActivate);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onActivate();
      }
    });
    return row;
  };

  item.viewRow = makeRow('view-measure-row', 'measure');
  item.focusRow = makeRow('', 'row');
  viewTableWrap?.appendChild(item.viewRow);
  focusTableWrap?.appendChild(item.focusRow);
}

function removeCustomAnnotationDOM(targetId) {
  const idx = customAnnotations.findIndex((c) => c.id === targetId || c.label === targetId);
  if (idx === -1) return null;
  const [removed] = customAnnotations.splice(idx, 1);
  removed.group?.remove();
  removed.badge?.remove();
  // Only remove table rows & MEASUREMENTS entry if this annotation owns a non-base row
  if (removed.ownsRow) {
    removed.viewRow?.remove();
    removed.focusRow?.remove();
    delete MEASUREMENTS[removed.label];
    delete MEASUREMENT_NAMES[removed.label];
  }
  return removed;
}

function deleteCustomAnnotation(targetId, pushUndo = true) {
  const removed = removeCustomAnnotationDOM(targetId);
  if (!removed) return;
  if (pushUndo) {
    undoStack.push({ action: 'delete', item: removed });
  }
  if (removed.ownsRow && activeMeasurement === removed.label) {
    clearMeasurementSelection();
  }
  updateToolHint(`Removed ${removed.label}`);
  if (hintResetTimer) clearTimeout(hintResetTimer);
  hintResetTimer = setTimeout(() => {
    updateToolHint(TOOL_HINTS[activeToolName] || TOOL_HINTS.select);
  }, 1300);
}

function performUndo() {
  const last = undoStack.pop();
  if (!last) {
    updateToolHint('Nothing to undo');
    return;
  }
  if (last.action === 'add') {
    removeCustomAnnotationDOM(last.id);
    updateToolHint(`Undid ${last.label}`);
  } else if (last.action === 'delete-builtin') {
    setBuiltinAnnotationVisible(last.key, true);
    updateAnnotationOverlay();
    updateToolHint(`Restored ${last.key}`);
  } else if (last.action === 'delete') {
    const it = last.item;
    if (it.ownsRow) {
      MEASUREMENTS[it.label] = it.measureMeta;
      MEASUREMENT_NAMES[it.label] = it.name;
    }
    const restored = createCustomAnnotationDOM(it);
    if (it.ownsRow) appendTableRowForCustom(restored);
    updateAnnotationOverlay();
    updateToolHint(`Restored ${it.label}`);
  }
}

function renderAssignLetterGrid(selectedLetter) {
  if (!assignLetterGrid) return;
  assignLetterGrid.innerHTML = '';

  const applyDraftLetter = (letter, isExisting) => {
    if (!pendingDraft) return;
    pendingDraft.label = letter;
    pendingDraft.group.dataset.measure = letter;
    if (pendingDraft.badge) {
      pendingDraft.badge.dataset.measure = letter;
      pendingDraft.badge.textContent = letter;
      pendingDraft.badge.setAttribute('aria-label', `Measurement annotation ${letter}`);
    }
    if (assignBadgeLetter) assignBadgeLetter.textContent = letter;
    if (assignNameInput) {
      assignNameInput.value = isExisting ? (MEASUREMENT_NAMES[letter] || '') : '';
      if (!isExisting) assignNameInput.focus();
    }
    renderAssignLetterGrid(letter);
  };

  // Show chips using part titles only (e.g. Bust, Waist, Hip, plus any custom parts)
  Object.keys(MEASUREMENTS).forEach((letter) => {
    const title = MEASUREMENT_NAMES[letter] || letter;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'assign-part-chip';
    if (letter === selectedLetter) chip.classList.add('is-selected');
    chip.setAttribute('role', 'radio');
    chip.setAttribute('aria-checked', String(letter === selectedLetter));
    chip.textContent = title;
    chip.addEventListener('click', () => applyDraftLetter(letter, true));
    assignLetterGrid.appendChild(chip);
  });

  // "+ New" chip assigns the next available unused letter automatically
  const nextUnused = nextAnnotationLetter();
  const isNewSelected = !MEASUREMENTS[selectedLetter];
  const newChip = document.createElement('button');
  newChip.type = 'button';
  newChip.className = 'assign-part-chip is-new';
  if (isNewSelected) newChip.classList.add('is-selected');
  newChip.setAttribute('role', 'radio');
  newChip.setAttribute('aria-checked', String(isNewSelected));
  newChip.textContent = '+ New';
  newChip.addEventListener('click', () => applyDraftLetter(nextUnused, false));
  assignLetterGrid.appendChild(newChip);
}

function openAssignSheet(draft) {
  pendingDraft = draft;
  if (assignBadgeLetter) assignBadgeLetter.textContent = draft.label;
  if (assignTitle) {
    assignTitle.textContent =
      draft.type === 'circle' ? 'Assign Circle Detail' : 'Assign Measurement';
  }
  if (assignNameInput) {
    assignNameInput.value = '';
  }
  renderAssignLetterGrid(draft.label);
  phoneFrame.dataset.assignOpen = 'true';
  assignSheet?.setAttribute('aria-hidden', 'false');
  assignSheetBackdrop?.setAttribute('aria-hidden', 'false');
  setTimeout(() => assignNameInput?.focus(), 220);
}

function closeAssignSheet(save = false) {
  if (!pendingDraft) return;
  const draft = pendingDraft;
  pendingDraft = null;
  phoneFrame.dataset.assignOpen = 'false';
  assignSheet?.setAttribute('aria-hidden', 'true');
  assignSheetBackdrop?.setAttribute('aria-hidden', 'true');

  if (!save) {
    removeCustomAnnotationDOM(draft.id);
    updateToolHint(TOOL_HINTS[activeToolName] || TOOL_HINTS.select);
    return;
  }

  const alreadyExists = Boolean(MEASUREMENTS[draft.label]);
  const cleanName =
    (assignNameInput?.value || '').trim() ||
    (alreadyExists ? MEASUREMENT_NAMES[draft.label] : `Measurement ${draft.label}`);
  draft.name = cleanName;
  draft.values = ['—', '—', '—', '—', '—'];
  draft.ownsRow = !alreadyExists;

  if (draft.ownsRow) {
    draft.measureMeta = {
      label: draft.label,
      left: draft.left || draft.center,
      center: draft.center,
      right: draft.right || draft.center,
      zoomRadius: 5.0,
      viewTargetY: draft.center.y - 0.38,
      focusTargetY: draft.center.y - 0.44,
    };
    MEASUREMENTS[draft.label] = draft.measureMeta;
    MEASUREMENT_NAMES[draft.label] = cleanName;
    appendTableRowForCustom(draft);
  }

  undoStack.push({ action: 'add', id: draft.id, label: draft.label });

  setActiveTool('select');
  updateToolHint(
    alreadyExists
      ? `Linked extra ${draft.label} • ${cleanName}`
      : `Added ${draft.label} • ${cleanName}`
  );
  if (hintResetTimer) clearTimeout(hintResetTimer);
  hintResetTimer = setTimeout(() => {
    updateToolHint(TOOL_HINTS.select);
  }, 1800);
}

btnAssignDiscard?.addEventListener('click', () => closeAssignSheet(false));
assignSheetBackdrop?.addEventListener('click', () => closeAssignSheet(false));
assignSheetHandle?.addEventListener('click', () => closeAssignSheet(false));
assignSheetClose?.addEventListener('click', () => closeAssignSheet(false));
btnAssignClear?.addEventListener('click', () => {
  if (assignNameInput) {
    assignNameInput.value = '';
    assignNameInput.focus();
  }
});
btnAssignSave?.addEventListener('click', () => closeAssignSheet(true));
assignNameInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    closeAssignSheet(true);
  }
});

window.addEventListener('pointermove', (e) => {
  if (draggingHandleSide && adjustingDraft) {
    if (draggingHandleSide === 'circle-move') {
      adjustingDraft.center = getLocalPointFromEvent(e);
      updateAnnotationOverlay();
      return;
    }
    if (draggingHandleSide === 'circle-resize') {
      const w = wrap.clientWidth || 393;
      const h = wrap.clientHeight || 600;
      const rect = wrap.getBoundingClientRect();
      const curX = ((e.clientX - rect.left) / rect.width) * w;
      const curY = ((e.clientY - rect.top) / rect.height) * h;
      const pC = projectToViewport(adjustingDraft.center, w, h);
      const dist = Math.hypot(curX - pC.x, curY - pC.y);
      adjustingDraft.radiusPx = Math.max(16, Math.min(92, dist));
      updateAnnotationOverlay();
      return;
    }
    const pt = getLocalPointFromEvent(e);
    if (draggingHandleSide === 'left') {
      if (Math.abs(pt.y - adjustingDraft.right.y) < 0.08) pt.y = adjustingDraft.right.y;
      adjustingDraft.left = pt;
    } else {
      if (Math.abs(pt.y - adjustingDraft.left.y) < 0.08) pt.y = adjustingDraft.left.y;
      adjustingDraft.right = pt;
    }
    adjustingDraft.center = new THREE.Vector3()
      .addVectors(adjustingDraft.left, adjustingDraft.right)
      .multiplyScalar(0.5);
    updateAnnotationOverlay();
    return;
  }

  if (!drawStartLocal || activeToolName !== 'line' || !drawPreviewLine) return;
  const w = wrap.clientWidth || 393;
  const h = wrap.clientHeight || 600;
  const rect = wrap.getBoundingClientRect();
  let curX = ((e.clientX - rect.left) / rect.width) * w;
  let curY = ((e.clientY - rect.top) / rect.height) * h;

  if (Math.abs(curY - drawStartScreen.y) < 12) {
    curY = drawStartScreen.y;
  }
  drawPreviewLine.setAttribute('x2', curX.toFixed(1));
  drawPreviewLine.setAttribute('y2', curY.toFixed(1));
});

window.addEventListener('pointerup', () => {
  if (draggingHandleSide) {
    draggingHandleSide = null;
  }
});

wrap.addEventListener('click', (e) => {
  if (phoneFrame.dataset.mode !== 'annotate' || phoneFrame.dataset.toolsOpen !== 'true') return;
  if (phoneFrame.dataset.assignOpen === 'true') return;
  if (adjustingDraft) return; // Wait for user to adjust ends and tap green ✓ or ×

  if (activeToolName === 'circle') {
    const center = getLocalPointFromEvent(e);
    const label = nextAnnotationLetter();
    const draft = createCustomAnnotationDOM({ type: 'circle', label, center, radiusPx: 26 });
    updateAnnotationOverlay();
    // Let user drag to move/resize the circle, then tap green ✓ to assign measurement
    setDrawConfirmMode(draft);
    return;
  }

  if (activeToolName === 'line') {
    const pt = getLocalPointFromEvent(e);
    if (!drawStartLocal) {
      drawStartLocal = pt;
      const w = wrap.clientWidth || 393;
      const h = wrap.clientHeight || 600;
      const p = projectToViewport(pt, w, h);
      drawStartScreen = p;
      drawPreviewStart?.setAttribute('cx', p.x.toFixed(1));
      drawPreviewStart?.setAttribute('cy', p.y.toFixed(1));
      drawPreviewLine?.setAttribute('x1', p.x.toFixed(1));
      drawPreviewLine?.setAttribute('y1', p.y.toFixed(1));
      drawPreviewLine?.setAttribute('x2', p.x.toFixed(1));
      drawPreviewLine?.setAttribute('y2', p.y.toFixed(1));
      if (drawPreviewLayer) drawPreviewLayer.style.display = 'block';
      updateToolHint('Tap second point to finish');
    } else {
      const start = drawStartLocal;
      const end = pt.clone();
      if (Math.abs(end.y - start.y) < 0.08) {
        end.y = start.y;
      }
      if (start.distanceTo(end) < 0.08) return;
      const left = start.x <= end.x ? start : end;
      const right = start.x <= end.x ? end : start;
      const center = new THREE.Vector3().addVectors(left, right).multiplyScalar(0.5);
      cancelDrawDraft();

      const label = nextAnnotationLetter();
      const draft = createCustomAnnotationDOM({ type: 'line', label, left, right, center });
      updateAnnotationOverlay();
      // Show green ✓ confirm circle & draggable handles BEFORE opening Assign sheet
      setDrawConfirmMode(draft);
    }
  }
});

// ---------------------------------------------------------------------------
// 6. Smooth Camera Presets (Front | Back | Left | Right)
// ---------------------------------------------------------------------------
const VIEW_ANGLES = {
  front: 0,
  back: Math.PI,
  left: -Math.PI / 2,
  right: Math.PI / 2,
};

let cameraAnim = null;

function setActiveSegment(viewName) {
  const index = segButtons.findIndex((b) => b.dataset.view === viewName);
  if (index === -1) return;
  segIndicator.style.transform = `translateX(${index * 100}%)`;
  segButtons.forEach((btn, i) => {
    const active = i === index;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function animateCameraToView(viewName, resetZoom = false, duration = 460) {
  const targetAzimuth = VIEW_ANGLES[viewName];
  if (targetAzimuth === undefined) return;

  const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
  const spherical = new THREE.Spherical().setFromVector3(offset);

  let deltaTheta = targetAzimuth - spherical.theta;
  while (deltaTheta > Math.PI) deltaTheta -= Math.PI * 2;
  while (deltaTheta < -Math.PI) deltaTheta += Math.PI * 2;

  cameraAnim = {
    startTime: performance.now(),
    duration,
    startRadius: spherical.radius,
    endRadius: resetZoom ? DEFAULT_DISTANCE : spherical.radius,
    startPhi: spherical.phi,
    endPhi: Math.PI * 0.495,
    startTheta: spherical.theta,
    endTheta: spherical.theta + deltaTheta,
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(0, 0.02, 0),
  };
}

segButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    setActiveSegment(view);
    animateCameraToView(view, false);
  });
});

let orbitHideTimer = null;
controls.addEventListener('start', () => {
  cameraAnim = null;
  if (phoneFrame.dataset.mode === 'view') {
    clearTimeout(orbitHideTimer);
    phoneFrame.dataset.orbiting = 'true';
  }
});

controls.addEventListener('end', () => {
  clearTimeout(orbitHideTimer);
  orbitHideTimer = setTimeout(() => {
    phoneFrame.dataset.orbiting = 'false';
  }, 220);
});

wrap.addEventListener('dblclick', () => {
  setActiveSegment('front');
  animateCameraToView('front', true);
});

// ---------------------------------------------------------------------------
// 6b. Home (View Only) <-> Annotation Mode Toggle
// ---------------------------------------------------------------------------
const TOOL_HINTS = {
  select: 'Tap A, B, or C to edit',
  line: 'Tap two points on garment',
  circle: 'Tap center to place circle',
  delete: 'Tap a pin to remove it',
  undo: 'Reverted last action',
};

let activeToolName = 'select';
let hintResetTimer = null;

function updateToolHint(text) {
  if (!toolHintText) return;
  toolHintText.textContent = text;
}

function setToolsOpen(open) {
  const isOpen = Boolean(open) && phoneFrame.dataset.mode === 'annotate';
  phoneFrame.dataset.toolsOpen = String(isOpen);
  phoneFrame.dataset.activeTool = isOpen ? activeToolName : 'select';
  btnTools?.setAttribute('aria-expanded', String(isOpen));
  toolsDrawer?.setAttribute('aria-hidden', String(!isOpen));
  toolHintChip?.setAttribute('aria-hidden', String(!isOpen));
  if (isOpen) {
    updateToolHint(TOOL_HINTS[activeToolName] || TOOL_HINTS.select);
  } else {
    cancelDrawDraft();
  }
  syncOrbitEnabled();
}

function setModeDetailsOpen(open) {
  const isOpen = Boolean(open);
  modeBarWrap?.setAttribute('data-details-open', String(isOpen));
  modeBar?.setAttribute('aria-expanded', String(isOpen));
  modeDetails?.setAttribute('aria-hidden', String(!isOpen));
}

function setDimension(dim) {
  const is2D = dim === '2D';
  phoneFrame.dataset.dim = is2D ? '2D' : '3D';
  view2dWrap?.setAttribute('aria-hidden', String(!is2D));
  if (modeDimensionText) {
    modeDimensionText.textContent = is2D ? '2D' : '3D';
  }
  if (dimIndicator) {
    dimIndicator.style.transform = is2D ? 'translateX(0%)' : 'translateX(100%)';
  }
  dimButtons.forEach((btn) => {
    const active = btn.dataset.dim === (is2D ? '2D' : '3D');
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  syncOrbitEnabled();
}

modeBar?.addEventListener('click', (e) => {
  if (e.target.closest('.mode-action-pill')) return;
  const open = modeBarWrap?.dataset.detailsOpen === 'true';
  setModeDetailsOpen(!open);
});

modeBar?.addEventListener('keydown', (e) => {
  if (e.target.closest('.mode-action-pill')) return;
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const open = modeBarWrap?.dataset.detailsOpen === 'true';
    setModeDetailsOpen(!open);
  }
});

dimButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setDimension(btn.dataset.dim);
  });
});

function animateCameraToTarget(viewName, radius, targetVec, duration = 480) {
  const targetAzimuth = VIEW_ANGLES[viewName];
  if (targetAzimuth === undefined) return;

  const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
  const spherical = new THREE.Spherical().setFromVector3(offset);

  let deltaTheta = targetAzimuth - spherical.theta;
  while (deltaTheta > Math.PI) deltaTheta -= Math.PI * 2;
  while (deltaTheta < -Math.PI) deltaTheta += Math.PI * 2;

  cameraAnim = {
    startTime: performance.now(),
    duration,
    startRadius: spherical.radius,
    endRadius: radius,
    startPhi: spherical.phi,
    endPhi: Math.PI * 0.495,
    startTheta: spherical.theta,
    endTheta: spherical.theta + deltaTheta,
    startTarget: controls.target.clone(),
    endTarget: targetVec.clone(),
  };
}

let strokeSize = 0.75;

function updateStrokeSize(nextVal) {
  strokeSize = Math.max(0.25, Math.min(2.0, Math.round(nextVal * 20) / 20));
  if (focusSizeValue) focusSizeValue.textContent = strokeSize.toFixed(2);
  // Map 0.75 -> 1.8px stroke width proportionally on selected measurement
  const pxWidth = (strokeSize / 0.75) * 1.8;
  const refs = annoGroups[activeMeasurement];
  refs?.lineL?.setAttribute('stroke-width', pxWidth.toFixed(2));
  refs?.lineR?.setAttribute('stroke-width', pxWidth.toFixed(2));
}

function setColorPickerOpen(open) {
  const isOpen =
    Boolean(open) &&
    phoneFrame.dataset.mode === 'annotate' &&
    phoneFrame.dataset.focusOpen === 'true';
  phoneFrame.dataset.colorPickerOpen = String(isOpen);
  colorPickerSheet?.setAttribute('aria-hidden', String(!isOpen));
  btnFocusColor?.setAttribute('aria-expanded', String(isOpen));
}

function setFocusOpen(open, measureKey = null) {
  const isOpen = Boolean(open) && phoneFrame.dataset.mode === 'annotate';
  if (isOpen) {
    setMoreSheetOpen(false);
    setBgSheetOpen(false);
    setModeDetailsOpen(false);
    setViewSheetOpen(false);
  } else {
    setColorPickerOpen(false);
  }
  phoneFrame.dataset.focusOpen = String(isOpen);
  focusControls?.setAttribute('aria-hidden', String(!isOpen));
  focusPanel?.setAttribute('aria-hidden', String(!isOpen));

  if (isOpen) {
    toolsDrawer?.setAttribute('aria-hidden', 'false');
    setActiveSegment('front');
    selectMeasurement(measureKey || activeMeasurement || 'A', true);
  } else if (phoneFrame.dataset.mode === 'annotate') {
    clearMeasurementSelection();
    const toolsOpen = phoneFrame.dataset.toolsOpen === 'true';
    toolsDrawer?.setAttribute('aria-hidden', String(!toolsOpen));
    animateCameraToTarget('front', DEFAULT_DISTANCE, new THREE.Vector3(0, 0.02, 0), 460);
  }
}

annoBadgeList.forEach(([key, refs]) => {
  refs.badge?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (phoneFrame.dataset.mode === 'annotate') {
      const alreadyFocused =
        phoneFrame.dataset.focusOpen === 'true' && activeMeasurement === key;
      setFocusOpen(!alreadyFocused, key);
    } else {
      // View Only mode: auto open Measurement details below & zoom smoothly to A/B/C
      setViewSheetOpen(true, 'measurements');
      selectMeasurement(key, true);
    }
  });
});

btnFocusCancel?.addEventListener('click', () => setFocusOpen(false));
btnFocusConfirm?.addEventListener('click', () => setFocusOpen(false));
btnFocusClose?.addEventListener('click', () => setFocusOpen(false));

btnFocusColor?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = phoneFrame.dataset.colorPickerOpen === 'true';
  setColorPickerOpen(!isOpen);
});

btnColorPickerClose?.addEventListener('click', () => setColorPickerOpen(false));

btnSizeDown?.addEventListener('click', () => updateStrokeSize(strokeSize - 0.05));
btnSizeUp?.addEventListener('click', () => updateStrokeSize(strokeSize + 0.05));

focusTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    focusTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
  });
});

function clearMeasurementSelection() {
  activeMeasurement = null;
  selectedCustomId = null;
  annoBadgeList.forEach(([, refs]) => {
    refs.group?.classList.remove('is-selected');
    refs.badge?.classList.remove('is-active');
  });
  customAnnotations.forEach((item) => {
    item.group?.classList.remove('is-selected');
    item.badge?.classList.remove('is-active');
    item.viewRow?.classList.remove('is-active-row');
    item.focusRow?.classList.remove('is-highlighted');
  });
  viewMeasureRows.forEach((row) => row.classList.remove('is-active-row'));
  focusMeasureRows.forEach((row) => row.classList.remove('is-highlighted'));
  syncDeleteButtonState();
}

function selectMeasurement(key, shouldZoom = true) {
  const m = MEASUREMENTS[key];
  if (!m) return;
  activeMeasurement = key;
  syncDeleteButtonState();

  annoBadgeList.forEach(([k, refs]) => {
    const selected = k === key;
    refs.group?.classList.toggle('is-selected', selected);
    refs.badge?.classList.toggle('is-active', selected);
  });

  customAnnotations.forEach((item) => {
    const selected = item.label === key;
    item.group?.classList.toggle('is-selected', selected);
    item.badge?.classList.toggle('is-active', selected);
    item.viewRow?.classList.toggle('is-active-row', selected);
    item.focusRow?.classList.toggle('is-highlighted', selected);
  });

  viewMeasureRows.forEach((row) => {
    row.classList.toggle('is-active-row', row.dataset.measure === key);
  });
  focusMeasureRows.forEach((row) => {
    row.classList.toggle('is-highlighted', row.dataset.row === key);
  });

  if (shouldZoom) {
    const isFocus = phoneFrame.dataset.mode === 'annotate' && phoneFrame.dataset.focusOpen === 'true';
    const targetY = isFocus ? m.focusTargetY : m.viewTargetY;
    setActiveSegment('front');
    animateCameraToTarget('front', m.zoomRadius, new THREE.Vector3(0, targetY, 0), 560);
  }

  updateAnnotationOverlay();
}

viewMeasureRows.forEach((row) => {
  const activate = () => {
    // Annotation Mode: open the same editable focus state as tapping the line badge
    if (phoneFrame.dataset.mode === 'annotate') {
      setFocusOpen(true, row.dataset.measure);
      return;
    }
    selectMeasurement(row.dataset.measure, true);
  };
  row.addEventListener('click', activate);
  row.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate();
    }
  });
});

focusMeasureRows.forEach((row) => {
  const activate = () => selectMeasurement(row.dataset.row, true);
  row.addEventListener('click', activate);
  row.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activate();
    }
  });
});

function setViewSheetTab(tabKey) {
  const valid = ['measurements', 'accessories', 'design', 'color'];
  const key = valid.includes(tabKey) ? tabKey : 'measurements';
  phoneFrame.dataset.viewSheetTab = key;
  viewSheet?.setAttribute('data-active-tab', key);
  viewSheetTabs.forEach((tab) => {
    const active = tab.dataset.sheetTab === key;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  viewSheetPanes.forEach((pane) => {
    pane.classList.toggle('is-active', pane.dataset.pane === key);
  });
  if (key === 'measurements') {
    // Do NOT auto-select or auto-zoom when opening Measurement from the navbar
    clearMeasurementSelection();
    animateCameraToTarget('front', DEFAULT_DISTANCE, new THREE.Vector3(0, 0.02, 0), 500);
    updateAnnotationOverlay();
  } else {
    clearMeasurementSelection();
    animateCameraToTarget('front', DEFAULT_DISTANCE, new THREE.Vector3(0, 0.02, 0), 500);
  }
}

function setViewSheetOpen(open, tabKey = null) {
  const isOpen = Boolean(open);
  if (isOpen) {
    setMoreSheetOpen(false);
    setBgSheetOpen(false);
    setCameraSheetOpen(false);
    setModeDetailsOpen(false);
    setToolsOpen(false);
    if (phoneFrame.dataset.focusOpen === 'true') {
      setFocusOpen(false);
    }
    phoneFrame.dataset.viewSheetOpen = 'true';
    viewSheet?.setAttribute('aria-hidden', 'false');
    if (tabKey) setViewSheetTab(tabKey);
    updateAnnotationOverlay();
  } else {
    const wasOpen = phoneFrame.dataset.viewSheetOpen === 'true';
    phoneFrame.dataset.viewSheetOpen = 'false';
    viewSheet?.setAttribute('aria-hidden', 'true');
    delete phoneFrame.dataset.viewSheetTab;
    if (wasOpen) {
      clearMeasurementSelection();
      animateCameraToTarget('front', DEFAULT_DISTANCE, new THREE.Vector3(0, 0.02, 0), 500);
    }
  }
}

bottomTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    setViewSheetOpen(true, btn.dataset.tab);
  });
});

viewSheetTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setViewSheetTab(tab.dataset.sheetTab);
  });
});

btnViewSheetClose?.addEventListener('click', () => {
  setViewSheetOpen(false);
});

function setAppMode(mode) {
  const next = mode === 'annotate' ? 'annotate' : 'view';
  phoneFrame.dataset.mode = next;
  modeLabel.textContent = next === 'annotate' ? 'Annotation Mode' : 'View Only';
  modeSegButtons.forEach((btn) => {
    const active = btn.dataset.modeOption === next;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  setModeDetailsOpen(false);
  setFocusOpen(false);
  setViewSheetOpen(false);

  if (next === 'annotate') {
    // Smoothly move the 3D object back into the centered Front position
    setActiveSegment('front');
    animateCameraToView('front', true, 560);
  } else {
    setToolsOpen(false);
  }
  syncOrbitEnabled();
}

modeSegButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setAppMode(btn.dataset.modeOption);
  });
});

function setSceneTab(tabKey) {
  const key = tabKey === 'lighting' ? 'lighting' : 'background';
  sceneTabs.forEach((tab) => {
    const active = tab.dataset.sceneTab === key;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  scenePanes.forEach((pane) => {
    pane.classList.toggle('is-active', pane.dataset.scenePane === key);
  });
}

sceneTabs.forEach((tab) => {
  tab.addEventListener('click', () => setSceneTab(tab.dataset.sceneTab));
});

btnTools?.addEventListener('click', () => {
  const currentlyOpen = phoneFrame.dataset.toolsOpen === 'true';
  setToolsOpen(!currentlyOpen);
});

const selectableTools = new Set(['select', 'line', 'circle', 'delete']);

function setActiveTool(tool) {
  if (!selectableTools.has(tool)) return;
  activeToolName = tool;
  phoneFrame.dataset.activeTool = tool;
  toolItems.forEach((t) => {
    if (selectableTools.has(t.dataset.tool)) {
      const active = t.dataset.tool === tool;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-pressed', String(active));
    }
  });
  cancelDrawDraft();
  updateToolHint(TOOL_HINTS[tool] || TOOL_HINTS.select);
  syncOrbitEnabled();
}

function syncOrbitEnabled() {
  const inViewOnly = phoneFrame.dataset.mode === 'view';
  const in3D = phoneFrame.dataset.dim !== '2D';
  controls.enabled = inViewOnly && in3D;
}
syncOrbitEnabled();

let selectedCustomId = null;

function syncDeleteButtonState() {
  const hasSelection = Boolean(activeMeasurement || selectedCustomId);
  if (btnToolDelete) {
    btnToolDelete.disabled = !hasSelection;
    btnToolDelete.classList.toggle('is-disabled', !hasSelection);
    btnToolDelete.setAttribute('aria-disabled', String(!hasSelection));
  }
}

function setBuiltinAnnotationVisible(key, visible) {
  const refs = annoGroups[key];
  if (!refs) return;
  if (refs.group) refs.group.style.display = visible ? '' : 'none';
  if (refs.badge) refs.badge.style.display = visible ? '' : 'none';
}

function deleteSelectedAnnotation() {
  if (selectedCustomId) {
    deleteCustomAnnotation(selectedCustomId, true);
    selectedCustomId = null;
    clearMeasurementSelection();
    if (phoneFrame.dataset.focusOpen === 'true') setFocusOpen(false);
    syncDeleteButtonState();
    return;
  }

  if (!activeMeasurement) return;
  const key = activeMeasurement;
  const refs = annoGroups[key];
  if (!refs) return;

  setBuiltinAnnotationVisible(key, false);
  undoStack.push({ action: 'delete-builtin', key });
  clearMeasurementSelection();
  if (phoneFrame.dataset.focusOpen === 'true') setFocusOpen(false);
  syncDeleteButtonState();

  updateToolHint(`Deleted ${key}`);
  if (hintResetTimer) clearTimeout(hintResetTimer);
  hintResetTimer = setTimeout(() => {
    updateToolHint(TOOL_HINTS[activeToolName] || TOOL_HINTS.select);
  }, 1400);
}

toolItems.forEach((item) => {
  item.addEventListener('click', () => {
    const tool = item.dataset.tool;
    if (hintResetTimer) {
      clearTimeout(hintResetTimer);
      hintResetTimer = null;
    }

    if (tool === 'delete') {
      if (btnToolDelete?.disabled) return;
      deleteSelectedAnnotation();
      return;
    }

    if (tool === 'undo') {
      performUndo();
      hintResetTimer = setTimeout(() => {
        updateToolHint(TOOL_HINTS[activeToolName] || TOOL_HINTS.select);
      }, 1400);
      return;
    }

    setActiveTool(tool);
  });
});

syncDeleteButtonState();

btnAnnotate?.addEventListener('click', (e) => {
  e.stopPropagation();
  setAppMode('annotate');
});

function setLightSheetOpen(open) {
  // Merged into #bgSheet Lighting tab
  setBgSheetOpen(open);
  if (open) setSceneTab('lighting');
}

function updateSliderFill(input) {
  if (!input) return;
  const min = parseFloat(input.min);
  const max = parseFloat(input.max);
  const val = parseFloat(input.value);
  const pct = ((val - min) / (max - min)) * 100;
  input.style.setProperty('--pct', `${pct.toFixed(1)}%`);
}

function applyLightingControls() {
  const env = parseFloat(sliderEnv?.value ?? '1');
  const key = parseFloat(sliderKey?.value ?? '0.6');
  const dirDeg = parseFloat(sliderDir?.value ?? '-35');
  const heightDeg = parseFloat(sliderHeight?.value ?? '40');

  if (valEnv) valEnv.textContent = env.toFixed(2);
  if (valKey) valKey.textContent = key.toFixed(2);
  if (valDir) valDir.textContent = `${Math.round(dirDeg)}°`;
  if (valHeight) valHeight.textContent = `${Math.round(heightDeg)}°`;

  updateSliderFill(sliderEnv);
  updateSliderFill(sliderKey);
  updateSliderFill(sliderDir);
  updateSliderFill(sliderHeight);

  // Live update Three.js studio lighting
  hemiLight.intensity = 1.25 * env;
  fillLight.intensity = 0.85 * env;
  keyLight.intensity = 2.25 * key;

  const az = THREE.MathUtils.degToRad(dirDeg);
  const el = THREE.MathUtils.degToRad(heightDeg);
  const dist = 5.6;
  keyLight.position.set(
    Math.sin(az) * Math.cos(el) * dist,
    Math.sin(el) * dist,
    Math.cos(az) * Math.cos(el) * dist
  );
}

btnLightSliders?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = phoneFrame.dataset.lightOpen === 'true';
  setLightSheetOpen(!isOpen);
});

lightSheetBackdrop?.addEventListener('click', () => setLightSheetOpen(false));
lightSheetHandle?.addEventListener('click', () => setLightSheetOpen(false));

[sliderEnv, sliderKey, sliderDir, sliderHeight].forEach((s) => {
  s?.addEventListener('input', applyLightingControls);
});

btnLightReset?.addEventListener('click', () => {
  if (sliderEnv) sliderEnv.value = '1';
  if (sliderKey) sliderKey.value = '0.6';
  if (sliderDir) sliderDir.value = '-35';
  if (sliderHeight) sliderHeight.value = '40';
  applyLightingControls();
});

applyLightingControls();

function setLayoutHidden(hidden) {
  const isHidden = Boolean(hidden);
  if (isHidden) {
    setMoreSheetOpen(false);
    setBgSheetOpen(false);
    setCameraSheetOpen(false);
    setLightSheetOpen(false);
    setModeDetailsOpen(false);
    setToolsOpen(false);
    if (phoneFrame.dataset.focusOpen === 'true') setFocusOpen(false);
    if (phoneFrame.dataset.viewSheetOpen === 'true') setViewSheetOpen(false);
  }
  phoneFrame.dataset.layoutHidden = String(isHidden);
  btnLayout?.setAttribute('aria-pressed', String(isHidden));
  requestAnimationFrame(() => updateAnnotationOverlay());
}

btnLayout?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isHidden = phoneFrame.dataset.layoutHidden === 'true';
  setLayoutHidden(!isHidden);
});

function setCameraSheetOpen(open) {
  const isOpen = Boolean(open);
  if (isOpen) {
    setMoreSheetOpen(false);
    setBgSheetOpen(false);
    if (phoneFrame.dataset.lightOpen === 'true') setLightSheetOpen(false);
  }
  phoneFrame.dataset.cameraOpen = String(isOpen);
  btnCamera?.setAttribute('aria-expanded', String(isOpen));
  cameraSheet?.setAttribute('aria-hidden', String(!isOpen));
  cameraSheetBackdrop?.setAttribute('aria-hidden', String(!isOpen));
}

btnCamera?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = phoneFrame.dataset.cameraOpen === 'true';
  setCameraSheetOpen(!isOpen);
});

cameraSheetBackdrop?.addEventListener('click', () => setCameraSheetOpen(false));
cameraSheetHandle?.addEventListener('click', () => setCameraSheetOpen(false));

cameraItems.forEach((item) => {
  item.addEventListener('click', () => setCameraSheetOpen(false));
});

function setMoreSheetOpen(open) {
  const isOpen = Boolean(open);
  if (isOpen && phoneFrame.dataset.bgOpen === 'true') setBgSheetOpen(false);
  if (isOpen && phoneFrame.dataset.cameraOpen === 'true') setCameraSheetOpen(false);
  if (isOpen && phoneFrame.dataset.lightOpen === 'true') setLightSheetOpen(false);
  phoneFrame.dataset.moreOpen = String(isOpen);
  btnMore?.setAttribute('aria-expanded', String(isOpen));
  moreSheet?.setAttribute('aria-hidden', String(!isOpen));
  moreSheetBackdrop?.setAttribute('aria-hidden', String(!isOpen));
}

btnMore?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = phoneFrame.dataset.moreOpen === 'true';
  setMoreSheetOpen(!isOpen);
});

moreSheetBackdrop?.addEventListener('click', () => {
  setMoreSheetOpen(false);
});

moreSheetHandle?.addEventListener('click', () => {
  setMoreSheetOpen(false);
});

sheetItems.forEach((item) => {
  item.addEventListener('click', () => {
    const action = item.dataset.action;
    setMoreSheetOpen(false);
    if (action === 'reset-layout') {
      setActiveSegment('front');
      animateCameraToView('front', true, 520);
    }
  });
});

function setBgSheetOpen(open) {
  const isOpen = Boolean(open);
  if (isOpen) {
    setMoreSheetOpen(false);
    if (phoneFrame.dataset.cameraOpen === 'true') setCameraSheetOpen(false);
    if (phoneFrame.dataset.lightOpen === 'true') setLightSheetOpen(false);
  }
  phoneFrame.dataset.bgOpen = String(isOpen);
  btnLightPreset?.setAttribute('aria-expanded', String(isOpen));
  bgSheet?.setAttribute('aria-hidden', String(!isOpen));
  bgSheetBackdrop?.setAttribute('aria-hidden', String(!isOpen));
}

const BG_THEMES = {
  'bleu-drape': {
    base: ['#9cb0c0', '#8da7bc', '#87a4bc'],
    outer: ['#b6cad8', '#8ea6b9', '#6d869a'],
    rim: ['#c6d7e3', '#a2b7c7', '#88a2b7'],
    shadow: ['#5d788e', '#7c98ae', '#89a6bd'],
    inner: ['#c9d7e3', '#9eb7ca', '#85a2b9'],
    plinthL: ['#b4c4d1', '#9cb0c0', '#788ea1'],
    plinthR: ['#738a9e', '#9db1c2', '#b2c3d0'],
    hemiGround: 0x8aa4be,
    fill: 0xcbe0f4,
  },
  'brown-drapes': {
    base: ['#9b8878', '#857161', '#776353'],
    outer: ['#bca897', '#927c6a', '#695647'],
    rim: ['#d0beae', '#a99482', '#826d5c'],
    shadow: ['#524134', '#746050', '#846f5f'],
    inner: ['#d4c2b2', '#aa9482', '#846f5e'],
    plinthL: ['#baa797', '#9c8877', '#735f4f'],
    plinthR: ['#6f5c4c', '#9d8877', '#b8a595'],
    hemiGround: 0x8b7563,
    fill: 0xe6d3c2,
  },
  'warm': {
    base: ['#d2bba3', '#c2a68a', '#b6987a'],
    outer: ['#ead8c3', '#c8ab8e', '#9d7f62'],
    rim: ['#f3e5d5', '#d7bea3', '#b89a7c'],
    shadow: ['#8e6f51', '#ae8f71', '#bfa284'],
    inner: ['#f5e7d6', '#d8bda0', '#bc9e80'],
    plinthL: ['#e2cfb9', '#c8ae93', '#a08568'],
    plinthR: ['#9d8265', '#c8ae93', '#e0ccb6'],
    hemiGround: 0xc4a485,
    fill: 0xfff0dc,
  },
  'white': {
    base: ['#e4e7ec', '#d8dce3', '#cfd4dc'],
    outer: ['#f7f8fa', '#e1e5eb', '#c1c8d2'],
    rim: ['#ffffff', '#ebeef2', '#d7dce3'],
    shadow: ['#b4bcc8', '#cfd5de', '#dce0e6'],
    inner: ['#ffffff', '#e7eaef', '#d3d8e0'],
    plinthL: ['#f0f2f5', '#dfe3e8', '#c3cad4'],
    plinthR: ['#c1c8d2', '#dfe3e8', '#f0f2f5'],
    hemiGround: 0xd0d6de,
    fill: 0xffffff,
  },
  'cool': {
    base: ['#8fa2b5', '#7b90a6', '#6f859c'],
    outer: ['#b2c3d4', '#8197ad', '#5c7288'],
    rim: ['#c8d6e4', '#98adc2', '#738aa0'],
    shadow: ['#4c6278', '#6a8198', '#7c93aa'],
    inner: ['#cddbe8', '#96adc2', '#738ba2'],
    plinthL: ['#afc0d0', '#8fa3b6', '#697e93'],
    plinthR: ['#64798e', '#8fa3b6', '#adc0d0'],
    hemiGround: 0x7b93aa,
    fill: 0xc4dcf2,
  },
  'beige': {
    base: ['#d6ccc0', '#c7bcb0', '#bbb0a3'],
    outer: ['#ebe4dc', '#cfc5b8', '#a89c8e'],
    rim: ['#f5efe8', '#dcd3c7', '#c1b5a7'],
    shadow: ['#988c7e', '#b6aa9c', '#c6bbb0'],
    inner: ['#f6f0e9', '#dcd3c7', '#c4b8aa'],
    plinthL: ['#e5ddd4', '#cfc4b7', '#aa9f91'],
    plinthR: ['#a79b8e', '#cfc4b7', '#e4dcd2'],
    hemiGround: 0xc2b6a8,
    fill: 0xf7eee3,
  },
  '3d-floral': {
    base: ['#b8c2ba', '#a3b0a6', '#98a69b'],
    outer: ['#d8ded8', '#acb9ae', '#829185'],
    rim: ['#e8ede8', '#c3cdc4', '#9eac9f'],
    shadow: ['#738276', '#92a194', '#a5b2a7'],
    inner: ['#ebe7e6', '#c6cfc7', '#9ead9f'],
    plinthL: ['#d0d8d1', '#b2beb4', '#8b998d'],
    plinthR: ['#88968a', '#b2beb4', '#ced7cf'],
    hemiGround: 0x9aa89c,
    fill: 0xf3e8eb,
  },
  'cherry-room': {
    base: ['#9e6f78', '#895b64', '#7a4d56'],
    outer: ['#c79aa3', '#966670', '#693e47'],
    rim: ['#dcb5bd', '#b2828b', '#885962'],
    shadow: ['#573139', '#774b54', '#8a5d66'],
    inner: ['#e2bec5', '#b3838d', '#8a5c65'],
    plinthL: ['#c49aa2', '#9d6f78', '#70464f'],
    plinthR: ['#6d434c', '#9d6f78', '#c2979f'],
    hemiGround: 0x91616b,
    fill: 0xf3d4da,
  },
};

function setGradientStops(id, colors) {
  const grad = document.getElementById(id);
  if (!grad) return;
  const stops = grad.querySelectorAll('stop');
  colors.forEach((color, idx) => {
    if (stops[idx]) stops[idx].setAttribute('stop-color', color);
  });
}

function applyBackgroundTheme(key) {
  const theme = BG_THEMES[key];
  if (!theme) return;
  setGradientStops('bgBase', theme.base);
  setGradientStops('outerArchGrad', theme.outer);
  setGradientStops('archRim1', theme.rim);
  setGradientStops('archShadow1', theme.shadow);
  setGradientStops('innerDomeGrad', theme.inner);
  setGradientStops('plinthLeft', theme.plinthL);
  setGradientStops('plinthRight', theme.plinthR);
  hemiLight.groundColor.setHex(theme.hemiGround);
  fillLight.color.setHex(theme.fill);
}

btnLightPreset?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = phoneFrame.dataset.bgOpen === 'true';
  setBgSheetOpen(!isOpen);
});

bgSheetBackdrop?.addEventListener('click', () => {
  setBgSheetOpen(false);
});

bgSheetHandle?.addEventListener('click', () => {
  setBgSheetOpen(false);
});

bgStyleItems.forEach((item) => {
  item.addEventListener('click', () => {
    const key = item.dataset.bg;
    bgStyleItems.forEach((el) => {
      const selected = el === item;
      el.classList.toggle('is-selected', selected);
      el.setAttribute('aria-selected', String(selected));
    });
    applyBackgroundTheme(key);
    setBgSheetOpen(false);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (phoneFrame.dataset.assignOpen === 'true') {
      closeAssignSheet(false);
      return;
    }
    if (phoneFrame.dataset.colorPickerOpen === 'true') {
      setColorPickerOpen(false);
      return;
    }
    if (phoneFrame.dataset.moreOpen === 'true') setMoreSheetOpen(false);
    if (phoneFrame.dataset.bgOpen === 'true') setBgSheetOpen(false);
    if (phoneFrame.dataset.cameraOpen === 'true') setCameraSheetOpen(false);
    if (phoneFrame.dataset.lightOpen === 'true') setLightSheetOpen(false);
    if (phoneFrame.dataset.focusOpen === 'true') setFocusOpen(false);
    if (phoneFrame.dataset.viewSheetOpen === 'true') setViewSheetOpen(false);
  }
});

// ---------------------------------------------------------------------------
// 6c. RTO (Ready To Order) Version Controller
// ---------------------------------------------------------------------------
const versionSegButtons = Array.from(document.querySelectorAll('[data-version-option]'));
const navTitleSection = document.querySelector('.nav-title-section');
const navTitleItem = document.querySelector('.nav-title-item');
const rtoDockTabs = Array.from(document.querySelectorAll('.rto-dock-tab'));
const rtoSheet = document.getElementById('rtoSheet');
const btnRtoSheetClose = document.getElementById('btnRtoSheetClose');
const rtoSheetTabs = Array.from(document.querySelectorAll('.rto-sheet-tab'));
const rtoSheetPanes = Array.from(document.querySelectorAll('.rto-sheet-pane'));
const rtoImageInput = document.getElementById('rtoImageInput');
const rtoThumbsList = document.getElementById('rtoThumbsList');
const rtoGarmentOverlay = document.getElementById('rtoGarmentOverlay');
const rtoTextsLayer = document.getElementById('rtoTextsLayer');
const rtoTextsList = document.getElementById('rtoTextsList');
const btnRtoAddText = document.getElementById('btnRtoAddText');
const rtoImageWrap = document.getElementById('rtoImageWrap');
const rtoImagePatch = document.getElementById('rtoImagePatch');
const rtoResizeHandle = document.getElementById('rtoResizeHandle');
const rtoTextInput = document.getElementById('rtoTextInput');
const rtoFocusedTextInput = document.getElementById('rtoFocusedTextInput');
const btnRtoFocusedClear = document.getElementById('btnRtoFocusedClear');
const rtoTextToolbarWrap = document.getElementById('rtoTextToolbarWrap');
const btnRtoToolbarToggle = document.getElementById('btnRtoToolbarToggle');
const rtoFontFamily = document.getElementById('rtoFontFamily');
const rtoFontWeight = document.getElementById('rtoFontWeight');
const rtoFontSize = document.getElementById('rtoFontSize');
const rtoAlignButtons = Array.from(document.querySelectorAll('.rto-align-btn[data-text-align]'));
const rtoFillSwatch = document.getElementById('rtoFillSwatch');
const rtoFillColorInput = document.getElementById('rtoFillColorInput');
const rtoFillHex = document.getElementById('rtoFillHex');
const rtoFillOpacity = document.getElementById('rtoFillOpacity');
const rtoTextSwatches = Array.from(document.querySelectorAll('.rto-swatch[data-text-color]'));
const rtoGarmentSwatches = Array.from(document.querySelectorAll('.rto-garment-swatch[data-garment-color]'));
const btnRtoUndo = document.getElementById('btnRtoUndo');
const btnRtoDelete = document.getElementById('btnRtoDelete');
const btnRtoSave = document.getElementById('btnRtoSave');
const btnRtoCancel = document.getElementById('btnRtoCancel');

const RTO_ANCHOR = new THREE.Vector3(-0.24, 0.42, 0.42);
const rtoImages = [];
const rtoTexts = [];
let rtoNextId = 1;
let rtoNextTextId = 1;
let rtoActiveTextColor = '#031530';
let rtoSelectedTextId = null;
let rtoActiveTextObj = null;
let rtoTextDragMode = null; // 'move' | 'resize' | null
let rtoTextResizeStart = null;
const rtoDefaultShirtColor = '#eef1f7';

function setRtoSheetTab(tabKey) {
  const valid = ['images', 'text', 'colour'];
  const key = valid.includes(tabKey) ? tabKey : 'images';
  rtoSheet?.setAttribute('data-rto-active-tab', key);
  rtoSheetTabs.forEach((tab) => {
    const active = tab.dataset.rtoSheetTab === key;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  rtoSheetPanes.forEach((pane) => {
    pane.classList.toggle('is-active', pane.dataset.rtoPane === key);
  });
  if (key === 'text') {
    if (rtoTexts.length === 0) {
      addRtoText('Edit Text', { keepSheetOpen: true });
    } else if (!rtoTexts.some((t) => t.id === rtoSelectedTextId)) {
      selectRtoText(rtoTexts[0].id);
    } else {
      syncRtoTextEditorFromSelected();
      syncRtoTextEditingHighlight();
    }
    // Shift camera target slightly down so the upper chest & text box sit clearly above the open Text sheet
    animateCameraToTarget('front', DEFAULT_DISTANCE, new THREE.Vector3(0, -0.52, 0), 420);
  }
}

function syncRtoTextEditingHighlight() {
  const isFocusedEdit = phoneFrame.dataset.rtoTextEdit === 'true';
  rtoTexts.forEach((tObj) => {
    if (!tObj.el) return;
    tObj.el.classList.toggle('is-editing', isFocusedEdit && tObj.id === rtoSelectedTextId);
  });
}

function setRtoSheetOpen(open, tabKey = null) {
  const isOpen = Boolean(open) && phoneFrame.dataset.version === 'rto';
  if (isOpen) {
    setMoreSheetOpen(false);
    setBgSheetOpen(false);
    setCameraSheetOpen(false);
    setModeDetailsOpen(false);
    setViewSheetOpen(false);
    if (tabKey) setRtoSheetTab(tabKey);
  } else if (phoneFrame.dataset.rtoSheetOpen === 'true') {
    animateCameraToTarget('front', DEFAULT_DISTANCE, new THREE.Vector3(0, 0.02, 0), 420);
  }
  phoneFrame.dataset.rtoSheetOpen = String(isOpen);
  rtoSheet?.setAttribute('aria-hidden', String(!isOpen));
}

function renderRtoThumbs() {
  if (!rtoThumbsList) return;
  rtoThumbsList.innerHTML = '';

  rtoImages.forEach((imgObj) => {
    const card = document.createElement('div');
    card.className = `rto-thumb-card${imgObj.visible ? '' : ' is-hidden'}`;
    card.innerHTML = `
      <img src="${imgObj.url}" alt="Uploaded graphic" />
      <button class="rto-thumb-action rto-thumb-eye" type="button" aria-label="${imgObj.visible ? 'Hide image' : 'Show image'}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z" stroke="#031530" stroke-width="2"/>
          <circle cx="12" cy="12" r="3" stroke="#031530" stroke-width="2"/>
          ${imgObj.visible ? '' : '<line x1="4" y1="20" x2="20" y2="4" stroke="#031530" stroke-width="2" stroke-linecap="round"/>'}
        </svg>
      </button>
      <button class="rto-thumb-action rto-thumb-remove" type="button" aria-label="Remove image">
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
          <path d="M2 2L10 10M10 2L2 10" stroke="#031530" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </button>
    `;

    card.querySelector('.rto-thumb-eye')?.addEventListener('click', () => {
      imgObj.visible = !imgObj.visible;
      syncRtoImagePatch();
      renderRtoThumbs();
    });

    card.querySelector('.rto-thumb-remove')?.addEventListener('click', () => {
      const idx = rtoImages.findIndex((i) => i.id === imgObj.id);
      if (idx !== -1) rtoImages.splice(idx, 1);
      syncRtoImagePatch();
      renderRtoThumbs();
    });

    rtoThumbsList.appendChild(card);
  });
}

let rtoImageSize = 56;
let rtoDragMode = null; // 'move' | 'resize' | null
let rtoResizeStart = null;

function syncRtoImagePatch() {
  if (!rtoImagePatch || !rtoImageWrap) return;
  const active = [...rtoImages].reverse().find((i) => i.visible);
  if (active) {
    rtoImagePatch.src = active.url;
    rtoImagePatch.style.width = `${rtoImageSize}px`;
    rtoImagePatch.style.height = `${rtoImageSize}px`;
    rtoImageWrap.classList.add('is-visible');
  } else {
    rtoImagePatch.removeAttribute('src');
    rtoImageWrap.classList.remove('is-visible');
  }
}

// Drag image patch to reposition on the 3D garment (also records Undo step on pointerup)
rtoImageWrap?.addEventListener('pointerdown', (e) => {
  if (phoneFrame.dataset.version !== 'rto' || phoneFrame.dataset.mode !== 'annotate') return;
  if (e.target === rtoResizeHandle) return;
  e.stopPropagation();
  e.preventDefault();
  const activeImg = [...rtoImages].reverse().find((i) => i.visible);
  if (activeImg) enterRtoEditItem('image', activeImg.id);
  rtoPendingDragSnapshot = {
    type: 'image',
    anchor: RTO_ANCHOR.clone(),
    size: rtoImageSize,
  };
  rtoDragMode = 'move';
  controls.enabled = false;
});

// Drag bottom-right corner handle to resize image live (also records Undo step on pointerup)
rtoResizeHandle?.addEventListener('pointerdown', (e) => {
  if (phoneFrame.dataset.version !== 'rto' || phoneFrame.dataset.mode !== 'annotate') return;
  e.stopPropagation();
  e.preventDefault();
  const activeImg = [...rtoImages].reverse().find((i) => i.visible);
  if (activeImg) enterRtoEditItem('image', activeImg.id);
  rtoPendingDragSnapshot = {
    type: 'image',
    anchor: RTO_ANCHOR.clone(),
    size: rtoImageSize,
  };
  rtoDragMode = 'resize';
  rtoResizeStart = {
    x: e.clientX,
    y: e.clientY,
    size: rtoImageSize,
  };
  controls.enabled = false;
});

window.addEventListener('pointermove', (e) => {
  if (!rtoDragMode) return;
  if (rtoDragMode === 'move') {
    const pt = getLocalPointFromEvent(e);
    RTO_ANCHOR.copy(pt);
    updateRtoGarmentOverlay();
    return;
  }
  if (rtoDragMode === 'resize' && rtoResizeStart) {
    const delta = Math.max(e.clientX - rtoResizeStart.x, e.clientY - rtoResizeStart.y);
    rtoImageSize = Math.max(28, Math.min(132, Math.round(rtoResizeStart.size + delta)));
    if (rtoImagePatch) {
      rtoImagePatch.style.width = `${rtoImageSize}px`;
      rtoImagePatch.style.height = `${rtoImageSize}px`;
    }
  }
});

window.addEventListener('pointerup', () => {
  if (!rtoDragMode) return;
  if (rtoPendingDragSnapshot && rtoPendingDragSnapshot.type === 'image') {
    const moved = rtoPendingDragSnapshot.anchor.distanceTo(RTO_ANCHOR) > 0.005;
    const resized = rtoPendingDragSnapshot.size !== rtoImageSize;
    if (moved || resized) {
      rtoHistoryStack.push(rtoPendingDragSnapshot);
    }
  }
  rtoPendingDragSnapshot = null;
  rtoDragMode = null;
  rtoResizeStart = null;
  syncOrbitEnabled();
});

function updateRtoGarmentOverlay() {
  if (phoneFrame.dataset.version !== 'rto' || !rtoGarmentOverlay) return;
  const w = wrap.clientWidth || 393;
  const h = wrap.clientHeight || 600;
  if (!w || !h) return;

  const camDir = new THREE.Vector3().subVectors(camera.position, controls.target).normalize();
  const facing = camDir.dot(frontNormal);
  const visibility = smoothstep(0.08, 0.42, facing);
  rtoGarmentOverlay.style.opacity = visibility.toFixed(3);
  if (visibility <= 0.01) return;

  const p = projectToViewport(RTO_ANCHOR, w, h);
  rtoGarmentOverlay.style.left = `${p.x.toFixed(1)}px`;
  rtoGarmentOverlay.style.top = `${(p.y + wrap.offsetTop).toFixed(1)}px`;

  // Project every independent RTO text patch in 3D space
  if (rtoTextsLayer) {
    rtoTextsLayer.style.opacity = visibility.toFixed(3);
  }
  rtoTexts.forEach((tObj) => {
    if (!tObj.el) return;
    if (!tObj.visible) {
      tObj.el.style.display = 'none';
      return;
    }
    const pt = projectToViewport(tObj.anchor, w, h);
    tObj.el.style.display = 'block';
    tObj.el.style.left = `${pt.x.toFixed(1)}px`;
    tObj.el.style.top = `${(pt.y + wrap.offsetTop).toFixed(1)}px`;
    tObj.el.style.fontSize = `${tObj.fontSize}px`;
    tObj.el.style.fontFamily = tObj.fontFamily || "'Cormorant Garamond', 'EB Garamond', Georgia, serif";
    if (tObj.fontWeight === 'italic') {
      tObj.el.style.fontWeight = '400';
      tObj.el.style.fontStyle = 'italic';
    } else {
      tObj.el.style.fontWeight = tObj.fontWeight || '400';
      tObj.el.style.fontStyle = 'normal';
    }
    tObj.el.style.textAlign = tObj.textAlign || 'left';
    tObj.el.style.color = tObj.color;
    tObj.el.style.opacity = String((typeof tObj.opacity === 'number' ? tObj.opacity : 100) / 100);
  });
}

function setAppVersion(version) {
  const next = version === 'rto' ? 'rto' : 'design';
  phoneFrame.dataset.version = next;
  versionSegButtons.forEach((btn) => {
    const active = btn.dataset.versionOption === next;
    btn.classList.toggle('is-active', active);
    if (btn.getAttribute('role') === 'radio') {
      btn.setAttribute('aria-checked', String(active));
    } else {
      btn.setAttribute('aria-selected', String(active));
    }
  });

  setRtoSheetOpen(false);
  setRtoDirty(false);
  setViewSheetOpen(false);
  setFocusOpen(false);
  setToolsOpen(false);
  setModeDetailsOpen(false);
  setVersionDrawerOpen(false);

  if (next === 'rto') {
    if (navTitleSection) navTitleSection.textContent = 'Ready To Order';
    if (navTitleItem) navTitleItem.textContent = 'Short Sleeve Shirt';
    // Open RTO in Annotation Mode by default
    setAppMode('annotate');
  } else {
    if (navTitleSection) navTitleSection.textContent = 'Design';
    if (navTitleItem) navTitleItem.textContent = 'Pleated Dress';
    fabricMaterial.color.set(rtoDefaultShirtColor);
  }
}

versionSegButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setAppVersion(btn.dataset.versionOption);
  });
});

rtoDockTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    setRtoSheetOpen(true, btn.dataset.rtoTab);
  });
});

rtoSheetTabs.forEach((tab) => {
  tab.addEventListener('click', () => setRtoSheetTab(tab.dataset.rtoSheetTab));
});

btnRtoSheetClose?.addEventListener('click', () => {
  if (phoneFrame.dataset.rtoTextEdit === 'true') {
    setRtoDirty(false);
  }
  setRtoSheetOpen(false);
});

let rtoLastAdded = null; // { type: 'image' | 'text', id, isNew?: boolean }
let rtoHistoryStack = []; // Step-by-step Undo stack of previous drop states
let rtoPendingDragSnapshot = null;
let rtoEditOriginSnapshot = null; // Original state before entering edit mode (for Cancel)

function syncRtoEditingClasses() {
  rtoImageWrap?.classList.toggle(
    'is-editing',
    Boolean(rtoLastAdded && rtoLastAdded.type === 'image')
  );
  rtoTexts.forEach((tObj) => {
    tObj.el?.classList.toggle(
      'is-editing',
      Boolean(rtoLastAdded && rtoLastAdded.type === 'text' && rtoLastAdded.id === tObj.id)
    );
  });
}

function setRtoDirty(dirty, payload = null) {
  const isDirty = Boolean(dirty) && phoneFrame.dataset.version === 'rto';
  phoneFrame.dataset.rtoDirty = String(isDirty);
  rtoLastAdded = isDirty ? payload : null;
  const isEditingText = isDirty && payload && payload.type === 'text';
  phoneFrame.dataset.rtoTextEdit = String(Boolean(isEditingText));
  if (isEditingText) {
    setRtoSheetTab('text');
    syncRtoTextEditorFromSelected();
  }
  if (!isDirty) {
    rtoHistoryStack = [];
    rtoPendingDragSnapshot = null;
    rtoEditOriginSnapshot = null;
    phoneFrame.dataset.rtoTextEdit = 'false';
  }
  syncRtoEditingClasses();
}

function enterRtoEditItem(type, id) {
  if (phoneFrame.dataset.version !== 'rto' || phoneFrame.dataset.mode !== 'annotate') return;
  if (rtoLastAdded && rtoLastAdded.type === type && rtoLastAdded.id === id) return;
  setRtoSheetOpen(false);
  rtoHistoryStack = [];
  if (type === 'image') {
    rtoEditOriginSnapshot = {
      type: 'image',
      anchor: RTO_ANCHOR.clone(),
      size: rtoImageSize,
    };
    setRtoDirty(true, { type: 'image', id, isNew: false });
  } else if (type === 'text') {
    const tObj = rtoTexts.find((x) => x.id === id);
    if (!tObj) return;
    rtoEditOriginSnapshot = {
      type: 'text',
      id,
      anchor: tObj.anchor.clone(),
      fontSize: tObj.fontSize,
    };
    setRtoDirty(true, { type: 'text', id, isNew: false });
  }
}

rtoImageInput?.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const newImg = { id: rtoNextId++, url: String(reader.result), visible: true };
    rtoImages.push(newImg);
    syncRtoImagePatch();
    renderRtoThumbs();
    // Auto-close sheet & enter focused Undo/Save state right after adding image
    setRtoSheetOpen(false);
    setRtoDirty(true, { type: 'image', id: newImg.id, isNew: true });
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

function getSelectedRtoText() {
  return rtoTexts.find((t) => t.id === rtoSelectedTextId) || null;
}

function syncRtoTextEditorFromSelected() {
  const tObj = getSelectedRtoText();
  if (!tObj) {
    if (rtoTextInput) {
      rtoTextInput.value = '';
      rtoTextInput.disabled = true;
    }
    return;
  }
  if (rtoTextInput) {
    rtoTextInput.disabled = false;
    rtoTextInput.value = tObj.text;
  }
  if (rtoFocusedTextInput) {
    rtoFocusedTextInput.value = tObj.text;
  }
  if (rtoFontFamily) rtoFontFamily.value = tObj.fontFamily;
  if (rtoFontWeight) rtoFontWeight.value = tObj.fontWeight;
  if (rtoFontSize) rtoFontSize.value = String(tObj.fontSize);
  rtoAlignButtons.forEach((btn) => {
    const active = btn.dataset.textAlign === tObj.textAlign;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  const hex = (tObj.color || '#cbb468').toUpperCase();
  if (rtoFillSwatch) rtoFillSwatch.style.background = hex;
  if (rtoFillColorInput) rtoFillColorInput.value = hex.toLowerCase();
  if (rtoFillHex) rtoFillHex.textContent = hex;
  if (rtoFillOpacity) rtoFillOpacity.value = String(typeof tObj.opacity === 'number' ? tObj.opacity : 100);
}

function selectRtoText(id, options = {}) {
  const { focusInput = false } = options;
  rtoSelectedTextId = id;
  renderRtoTextsList();
  syncRtoTextEditorFromSelected();
  syncRtoTextEditingHighlight();
  if (focusInput) {
    const activeInput = rtoTextsList?.querySelector('.rto-text-list-item.is-selected .rto-item-input');
    activeInput?.focus();
    activeInput?.select();
  }
}

function renderRtoTextsList() {
  if (!rtoTextsList) return;
  rtoTextsList.innerHTML = '';

  rtoTexts.forEach((tObj) => {
    const isSelected = tObj.id === rtoSelectedTextId;
    const row = document.createElement('div');
    row.className = `rto-text-list-item${isSelected ? ' is-selected' : ''}${tObj.visible ? '' : ' is-hidden'}`;
    row.innerHTML = `
      <div class="rto-text-item-left">
        <svg class="rto-grip-icon" width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
          <circle cx="3.2" cy="2.5" r="1.15" fill="rgba(255,255,255,0.75)"/>
          <circle cx="8.8" cy="2.5" r="1.15" fill="rgba(255,255,255,0.75)"/>
          <circle cx="3.2" cy="7" r="1.15" fill="rgba(255,255,255,0.75)"/>
          <circle cx="8.8" cy="7" r="1.15" fill="rgba(255,255,255,0.75)"/>
          <circle cx="3.2" cy="11.5" r="1.15" fill="rgba(255,255,255,0.75)"/>
          <circle cx="8.8" cy="11.5" r="1.15" fill="rgba(255,255,255,0.75)"/>
        </svg>
        <input class="rto-item-input" type="text" placeholder="Edit Text" aria-label="Edit text layer" autocomplete="off" />
      </div>
      <div class="rto-text-item-actions">
        <button class="rto-mini-btn rto-text-eye" type="button" aria-label="${tObj.visible ? 'Hide text' : 'Show text'}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z" stroke="#FFFFFF" stroke-width="1.7"/>
            <circle cx="12" cy="12" r="3" stroke="#FFFFFF" stroke-width="1.7"/>
            ${tObj.visible ? '' : '<line x1="4" y1="20" x2="20" y2="4" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>'}
          </svg>
        </button>
        <button class="rto-mini-btn rto-text-del" type="button" aria-label="Delete text">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 2L10 10M10 2L2 10" stroke="#FFFFFF" stroke-width="1.65" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    `;
    const inputEl = row.querySelector('.rto-item-input');
    if (inputEl) {
      inputEl.value = tObj.text;
      inputEl.addEventListener('click', (e) => {
        e.stopPropagation();
        selectRtoText(tObj.id);
        enterRtoEditItem('text', tObj.id);
        setTimeout(() => rtoFocusedTextInput?.focus(), 40);
      });
      inputEl.addEventListener('input', () => {
        tObj.text = inputEl.value;
        const textSpan = tObj.el?.querySelector('span:first-child');
        if (textSpan) textSpan.textContent = tObj.text || ' ';
        updateRtoGarmentOverlay();
      });
    }

    row.addEventListener('click', (e) => {
      if (e.target.closest('.rto-mini-btn')) return;
      selectRtoText(tObj.id);
      enterRtoEditItem('text', tObj.id);
      setTimeout(() => rtoFocusedTextInput?.focus(), 40);
    });

    row.querySelector('.rto-text-eye')?.addEventListener('click', (e) => {
      e.stopPropagation();
      tObj.visible = !tObj.visible;
      renderRtoTextsList();
      updateRtoGarmentOverlay();
    });

    row.querySelector('.rto-text-del')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = rtoTexts.findIndex((x) => x.id === tObj.id);
      if (idx !== -1) rtoTexts.splice(idx, 1);
      tObj.el?.remove();
      if (rtoSelectedTextId === tObj.id) {
        rtoSelectedTextId = rtoTexts[0]?.id ?? null;
      }
      renderRtoTextsList();
      syncRtoTextEditorFromSelected();
      updateRtoGarmentOverlay();
    });

    rtoTextsList.appendChild(row);
  });
}

function addRtoText(rawText, options = {}) {
  const { keepSheetOpen = false } = options;
  const text = (rawText || '').trim() || 'Edit Text';

  // Stagger vertical offset slightly so multiple added texts never stack invisibly
  const staggerIdx = rtoTexts.length;
  const anchor = new THREE.Vector3(
    0.0 + (staggerIdx % 2 === 0 ? 0 : 0.14),
    0.58 - (staggerIdx * 0.22) % 0.85,
    0.42
  );

  const el = document.createElement('div');
  el.className = 'rto-text-node';
  const textSpan = document.createElement('span');
  textSpan.textContent = text;
  const resizeHandle = document.createElement('span');
  resizeHandle.className = 'rto-text-resize';
  resizeHandle.setAttribute('aria-label', 'Resize text');
  el.append(textSpan, resizeHandle);
  rtoTextsLayer?.appendChild(el);

  const tObj = {
    id: rtoNextTextId++,
    text,
    color: rtoActiveTextColor,
    fontFamily: rtoFontFamily?.value || "'Cormorant Garamond', 'EB Garamond', Georgia, serif",
    fontWeight: rtoFontWeight?.value || '400',
    fontSize: Number(rtoFontSize?.value) || 14,
    textAlign: 'left',
    opacity: 100,
    visible: true,
    anchor,
    el,
  };

  el.addEventListener('pointerdown', (e) => {
    if (phoneFrame.dataset.version !== 'rto' || phoneFrame.dataset.mode !== 'annotate') return;
    if (e.target === resizeHandle) return;
    e.stopPropagation();
    e.preventDefault();
    selectRtoText(tObj.id);
    enterRtoEditItem('text', tObj.id);
    rtoPendingDragSnapshot = {
      type: 'text',
      id: tObj.id,
      anchor: tObj.anchor.clone(),
      fontSize: tObj.fontSize,
    };
    rtoActiveTextObj = tObj;
    rtoTextDragMode = 'move';
    controls.enabled = false;
  });

  resizeHandle.addEventListener('pointerdown', (e) => {
    if (phoneFrame.dataset.version !== 'rto' || phoneFrame.dataset.mode !== 'annotate') return;
    e.stopPropagation();
    e.preventDefault();
    selectRtoText(tObj.id);
    enterRtoEditItem('text', tObj.id);
    rtoPendingDragSnapshot = {
      type: 'text',
      id: tObj.id,
      anchor: tObj.anchor.clone(),
      fontSize: tObj.fontSize,
    };
    rtoActiveTextObj = tObj;
    rtoTextDragMode = 'resize';
    rtoTextResizeStart = {
      x: e.clientX,
      y: e.clientY,
      fontSize: tObj.fontSize,
    };
    controls.enabled = false;
  });

  rtoTexts.push(tObj);
  rtoSelectedTextId = tObj.id;
  renderRtoTextsList();
  syncRtoTextEditorFromSelected();
  syncRtoTextEditingHighlight();
  updateRtoGarmentOverlay();

  if (!keepSheetOpen) {
    setRtoSheetOpen(false);
    setRtoDirty(true, { type: 'text', id: tObj.id, isNew: true });
  }
}

window.addEventListener('pointermove', (e) => {
  if (!rtoTextDragMode || !rtoActiveTextObj) return;
  if (rtoTextDragMode === 'move') {
    const pt = getLocalPointFromEvent(e);
    rtoActiveTextObj.anchor.copy(pt);
    updateRtoGarmentOverlay();
    return;
  }
  if (rtoTextDragMode === 'resize' && rtoTextResizeStart) {
    const delta = Math.max(e.clientX - rtoTextResizeStart.x, e.clientY - rtoTextResizeStart.y);
    rtoActiveTextObj.fontSize = Math.max(10, Math.min(44, Math.round(rtoTextResizeStart.fontSize + delta * 0.35)));
    updateRtoGarmentOverlay();
  }
});

window.addEventListener('pointerup', () => {
  if (!rtoTextDragMode) return;
  if (rtoPendingDragSnapshot && rtoPendingDragSnapshot.type === 'text' && rtoActiveTextObj) {
    const moved = rtoPendingDragSnapshot.anchor.distanceTo(rtoActiveTextObj.anchor) > 0.005;
    const resized = rtoPendingDragSnapshot.fontSize !== rtoActiveTextObj.fontSize;
    if (moved || resized) {
      rtoHistoryStack.push(rtoPendingDragSnapshot);
    }
  }
  rtoPendingDragSnapshot = null;
  rtoTextDragMode = null;
  rtoActiveTextObj = null;
  rtoTextResizeStart = null;
  syncOrbitEnabled();
});

rtoFocusedTextInput?.addEventListener('input', () => {
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.text = rtoFocusedTextInput.value;
  const textSpan = tObj.el?.querySelector('span:first-child');
  if (textSpan) textSpan.textContent = tObj.text || ' ';
  renderRtoTextsList();
  updateRtoGarmentOverlay();
});

btnRtoFocusedClear?.addEventListener('click', () => {
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.text = '';
  if (rtoFocusedTextInput) {
    rtoFocusedTextInput.value = '';
    rtoFocusedTextInput.focus();
  }
  const textSpan = tObj.el?.querySelector('span:first-child');
  if (textSpan) textSpan.textContent = ' ';
  renderRtoTextsList();
  updateRtoGarmentOverlay();
});

btnRtoAddText?.addEventListener('click', () => {
  addRtoText('Edit Text', { keepSheetOpen: false });
  setTimeout(() => {
    rtoFocusedTextInput?.focus();
    rtoFocusedTextInput?.select();
  }, 40);
});

btnRtoToolbarToggle?.addEventListener('click', () => {
  if (!rtoTextToolbarWrap) return;
  const nextOpen = rtoTextToolbarWrap.dataset.open !== 'true';
  rtoTextToolbarWrap.dataset.open = String(nextOpen);
  btnRtoToolbarToggle.setAttribute('aria-expanded', String(nextOpen));
});

rtoFontFamily?.addEventListener('change', () => {
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.fontFamily = rtoFontFamily.value;
  updateRtoGarmentOverlay();
});

rtoFontWeight?.addEventListener('change', () => {
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.fontWeight = rtoFontWeight.value;
  updateRtoGarmentOverlay();
});

rtoFontSize?.addEventListener('change', () => {
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.fontSize = Number(rtoFontSize.value) || 14;
  updateRtoGarmentOverlay();
});

rtoAlignButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const tObj = getSelectedRtoText();
    if (!tObj) return;
    tObj.textAlign = btn.dataset.textAlign || 'left';
    rtoAlignButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    updateRtoGarmentOverlay();
  });
});

rtoFillColorInput?.addEventListener('input', () => {
  const hex = (rtoFillColorInput.value || '#cbb468').toUpperCase();
  rtoActiveTextColor = hex.toLowerCase();
  if (rtoFillSwatch) rtoFillSwatch.style.background = hex;
  if (rtoFillHex) rtoFillHex.textContent = hex;
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.color = hex.toLowerCase();
  updateRtoGarmentOverlay();
});

rtoFillOpacity?.addEventListener('input', () => {
  const val = Math.max(0, Math.min(100, Number(rtoFillOpacity.value) || 0));
  const tObj = getSelectedRtoText();
  if (!tObj) return;
  tObj.opacity = val;
  updateRtoGarmentOverlay();
});

rtoTextSwatches.forEach((sw) => {
  sw.addEventListener('click', () => {
    rtoTextSwatches.forEach((s) => s.classList.toggle('is-active', s === sw));
    rtoActiveTextColor = sw.dataset.textColor || '#031530';
  });
});

rtoGarmentSwatches.forEach((sw) => {
  sw.addEventListener('click', () => {
    rtoGarmentSwatches.forEach((s) => s.classList.toggle('is-active', s === sw));
    fabricMaterial.color.set(sw.dataset.garmentColor || rtoDefaultShirtColor);
  });
});

btnRtoDelete?.addEventListener('click', () => {
  if (!rtoLastAdded) return;
  if (rtoLastAdded.type === 'text') {
    const idx = rtoTexts.findIndex((x) => x.id === rtoLastAdded.id);
    if (idx !== -1) {
      rtoTexts[idx].el?.remove();
      rtoTexts.splice(idx, 1);
    }
    renderRtoTextsList();
  } else if (rtoLastAdded.type === 'image') {
    const idx = rtoImages.findIndex((i) => i.id === rtoLastAdded.id);
    if (idx !== -1) rtoImages.splice(idx, 1);
    syncRtoImagePatch();
    renderRtoThumbs();
  }
  setRtoDirty(false);
});

btnRtoUndo?.addEventListener('click', () => {
  // 1. Step back through drag/resize history one drop at a time
  if (rtoHistoryStack.length > 0) {
    const prev = rtoHistoryStack.pop();
    if (prev.type === 'image') {
      RTO_ANCHOR.copy(prev.anchor);
      rtoImageSize = prev.size;
      syncRtoImagePatch();
      updateRtoGarmentOverlay();
    } else if (prev.type === 'text') {
      const tObj = rtoTexts.find((x) => x.id === prev.id);
      if (tObj) {
        tObj.anchor.copy(prev.anchor);
        tObj.fontSize = prev.fontSize;
        updateRtoGarmentOverlay();
      }
    }
    return;
  }

  // 2. When history stack is empty: remove newly added item or simply exit edit mode
  if (rtoLastAdded) {
    if (rtoLastAdded.isNew) {
      if (rtoLastAdded.type === 'text') {
        const idx = rtoTexts.findIndex((x) => x.id === rtoLastAdded.id);
        if (idx !== -1) {
          rtoTexts[idx].el?.remove();
          rtoTexts.splice(idx, 1);
        }
        renderRtoTextsList();
      } else if (rtoLastAdded.type === 'image') {
        const idx = rtoImages.findIndex((i) => i.id === rtoLastAdded.id);
        if (idx !== -1) rtoImages.splice(idx, 1);
        syncRtoImagePatch();
        renderRtoThumbs();
      }
    }
    setRtoDirty(false);
    return;
  }
});

btnRtoCancel?.addEventListener('click', () => {
  if (!rtoLastAdded) return;
  if (rtoLastAdded.isNew) {
    // Discard newly added item
    if (rtoLastAdded.type === 'text') {
      const idx = rtoTexts.findIndex((x) => x.id === rtoLastAdded.id);
      if (idx !== -1) {
        rtoTexts[idx].el?.remove();
        rtoTexts.splice(idx, 1);
      }
      renderRtoTextsList();
    } else if (rtoLastAdded.type === 'image') {
      const idx = rtoImages.findIndex((i) => i.id === rtoLastAdded.id);
      if (idx !== -1) rtoImages.splice(idx, 1);
      syncRtoImagePatch();
      renderRtoThumbs();
    }
  } else if (rtoEditOriginSnapshot) {
    // Restore original saved position & size before this edit session
    if (rtoEditOriginSnapshot.type === 'image') {
      RTO_ANCHOR.copy(rtoEditOriginSnapshot.anchor);
      rtoImageSize = rtoEditOriginSnapshot.size;
      syncRtoImagePatch();
      updateRtoGarmentOverlay();
    } else if (rtoEditOriginSnapshot.type === 'text') {
      const tObj = rtoTexts.find((x) => x.id === rtoEditOriginSnapshot.id);
      if (tObj) {
        tObj.anchor.copy(rtoEditOriginSnapshot.anchor);
        tObj.fontSize = rtoEditOriginSnapshot.fontSize;
        updateRtoGarmentOverlay();
      }
    }
  }
  setRtoDirty(false);
});

btnRtoSave?.addEventListener('click', () => {
  setRtoDirty(false);
});

// ---------------------------------------------------------------------------
// 6d. Left Slide-Over Version History Drawer (#btnMenu) + Shareable URL Query
// ---------------------------------------------------------------------------
const btnMenu = document.getElementById('btnMenu');
const versionDrawer = document.getElementById('versionDrawer');
const versionDrawerBackdrop = document.getElementById('versionDrawerBackdrop');
const btnVersionDrawerClose = document.getElementById('btnVersionDrawerClose');
const versionCards = Array.from(document.querySelectorAll('[data-version-href]'));
const btnCopyVersionLink = document.getElementById('btnCopyVersionLink');
const copyVersionLinkLabel = document.getElementById('copyVersionLinkLabel');

function setVersionDrawerOpen(open) {
  const isOpen = Boolean(open);
  if (isOpen) {
    setMoreSheetOpen(false);
    setBgSheetOpen(false);
    setCameraSheetOpen(false);
    setModeDetailsOpen(false);
    setRtoSheetOpen(false);
    setViewSheetOpen(false);
  }
  phoneFrame.dataset.versionDrawerOpen = String(isOpen);
  versionDrawer?.setAttribute('aria-hidden', String(!isOpen));
  versionDrawerBackdrop?.setAttribute('aria-hidden', String(!isOpen));
}

btnMenu?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = phoneFrame.dataset.versionDrawerOpen === 'true';
  setVersionDrawerOpen(!isOpen);
});

btnVersionDrawerClose?.addEventListener('click', () => setVersionDrawerOpen(false));
versionDrawerBackdrop?.addEventListener('click', () => setVersionDrawerOpen(false));

versionCards.forEach((card) => {
  card.addEventListener('click', () => {
    setVersionDrawerOpen(false);
  });
});

btnCopyVersionLink?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    if (copyVersionLinkLabel) copyVersionLinkLabel.textContent = 'Link copied!';
    setTimeout(() => {
      if (copyVersionLinkLabel) copyVersionLinkLabel.textContent = 'Copy share link';
    }, 1500);
  } catch {
    if (copyVersionLinkLabel) copyVersionLinkLabel.textContent = 'Copy URL from bar';
    setTimeout(() => {
      if (copyVersionLinkLabel) copyVersionLinkLabel.textContent = 'Copy share link';
    }, 1800);
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && phoneFrame.dataset.versionDrawerOpen === 'true') {
    setVersionDrawerOpen(false);
  }
});

// Optional URL shortcut: ?version=rto opens straight into RTO on v2.0
const initialUrlVersion = new URLSearchParams(window.location.search).get('version');
if (initialUrlVersion === 'rto') {
  setAppVersion('rto');
}

// ---------------------------------------------------------------------------
// 7. Resize & Render Loop
// ---------------------------------------------------------------------------
function resizeRenderer() {
  const w = wrap.clientWidth || 393;
  const h = wrap.clientHeight || 600;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
  updateAnnotationOverlay();
}

const ro = new ResizeObserver(() => resizeRenderer());
ro.observe(wrap);
resizeRenderer();

function animate(now) {
  requestAnimationFrame(animate);

  if (cameraAnim) {
    const elapsed = now - cameraAnim.startTime;
    const rawT = Math.min(1, elapsed / cameraAnim.duration);
    const t = 1 - Math.pow(1 - rawT, 3);

    const r = THREE.MathUtils.lerp(cameraAnim.startRadius, cameraAnim.endRadius, t);
    const phi = THREE.MathUtils.lerp(cameraAnim.startPhi, cameraAnim.endPhi, t);
    const theta = THREE.MathUtils.lerp(cameraAnim.startTheta, cameraAnim.endTheta, t);

    if (cameraAnim.startTarget && cameraAnim.endTarget) {
      controls.target.lerpVectors(cameraAnim.startTarget, cameraAnim.endTarget, t);
    }

    const spherical = new THREE.Spherical(r, phi, theta);
    const nextPos = new THREE.Vector3().setFromSpherical(spherical).add(controls.target);
    camera.position.copy(nextPos);
    camera.lookAt(controls.target);

    if (rawT >= 1) {
      cameraAnim = null;
    }
  } else {
    controls.update();
  }

  renderer.render(scene, camera);
  updateAnnotationOverlay();
  updateRtoGarmentOverlay();
}

requestAnimationFrame(animate);
