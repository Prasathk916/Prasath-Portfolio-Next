"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "../ThemeProvider";

export type SceneMode = "home" | "paro" | "calldesk" | "polyglot" | "zyphora" | "chapter";

interface CinematicCanvasProps {
  mode?: SceneMode;
  scrollProgressRef?: React.MutableRefObject<number>;
  /** 0 = dark pre-ignition, 0.4 = emerging star, 0.75 = solar eruption peak, 1.0 = settled live Sun */
  introProgressRef?: React.MutableRefObject<number>;
}

const MODE_PALETTES: Record<
  SceneMode,
  {
    midnight: [number, number, number];
    arctic: [number, number, number];
    obsidian: [number, number, number];
  }
> = {
  home: {
    midnight: [0x22d3ee, 0x8b5cf6, 0x05070d],
    arctic: [0x0284c7, 0x4f46e5, 0xf2f6fc],
    obsidian: [0xe4e4e7, 0xa78bfa, 0x0b0b0e],
  },
  paro: {
    midnight: [0x06b6d4, 0x3b82f6, 0x030812],
    arctic: [0x0ea5e9, 0x2563eb, 0xf0f7ff],
    obsidian: [0x38bdf8, 0xa78bfa, 0x080a10],
  },
  calldesk: {
    midnight: [0x10b981, 0x22d3ee, 0x040b0e],
    arctic: [0x059669, 0x0284c7, 0xf0faf7],
    obsidian: [0x34d399, 0xd4d4d8, 0x090c0c],
  },
  polyglot: {
    midnight: [0xa855f7, 0xec4899, 0x080512],
    arctic: [0x7c3aed, 0x0284c7, 0xf6f3ff],
    obsidian: [0xc084fc, 0xf472b6, 0x0c0910],
  },
  zyphora: {
    midnight: [0xf59e0b, 0x8b5cf6, 0x09070c],
    arctic: [0xd97706, 0x4f46e5, 0xfaf7f2],
    obsidian: [0xeab308, 0xd4d4d8, 0x0c0b09],
  },
  chapter: {
    midnight: [0x22d3ee, 0x6366f1, 0x05070d],
    arctic: [0x0284c7, 0x4f46e5, 0xf4f7fb],
    obsidian: [0xd4d4d8, 0x8b5cf6, 0x0b0b0e],
  },
};

interface FlareArcConfig {
  lat: number;
  lon: number;
  span: number;
  height: number;
  tilt: number;
  speed: number;
  phase: number;
  radius: number;
}

const FLARE_CONFIGS: FlareArcConfig[] = [
  { lat: 0.25, lon: 0.3, span: 0.62, height: 0.78, tilt: 0.4, speed: 0.42, phase: 0.0, radius: 0.065 },
  { lat: -0.35, lon: 1.85, span: 0.72, height: 0.96, tilt: -0.5, speed: 0.33, phase: 1.7, radius: 0.08 },
  { lat: 0.55, lon: 3.15, span: 0.56, height: 0.72, tilt: 0.2, speed: 0.48, phase: 3.1, radius: 0.055 },
  { lat: -0.15, lon: 4.5, span: 0.78, height: 1.08, tilt: -0.3, speed: 0.29, phase: 4.6, radius: 0.078 },
  { lat: 0.42, lon: 5.5, span: 0.5, height: 0.65, tilt: 0.6, speed: 0.52, phase: 2.3, radius: 0.05 },
  { lat: -0.52, lon: 0.95, span: 0.6, height: 0.84, tilt: -0.45, speed: 0.38, phase: 5.4, radius: 0.062 },
];

export function CinematicCanvas({
  mode = "home",
  scrollProgressRef,
  introProgressRef,
}: CinematicCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isLight = theme === "arctic";

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isLight ? 1.0 : 1.08;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const [pHex, sHex, bgHex] = MODE_PALETTES[mode][theme];
    const cPrimary = new THREE.Color(pHex);
    const cSecondary = new THREE.Color(sHex);
    const cBg = new THREE.Color(bgHex);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(bgHex, mode === "home" ? 0.042 : 0.052);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0.2, mode === "home" ? 9.5 : 10.2);

    // 1. Deep Space / Fluid Nebula Backdrop Shader
    const backdropUniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPrimary: { value: cPrimary },
      uSecondary: { value: cSecondary },
      uBg: { value: cBg },
      uIsLight: { value: isLight ? 1.0 : 0.0 },
      uIgnition: { value: 1.0 },
    };

    const backdropGeo = new THREE.PlaneGeometry(52, 34, 1, 1);
    const backdropMat = new THREE.ShaderMaterial({
      uniforms: backdropUniforms,
      depthWrite: false,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uScroll;
        uniform vec3 uPrimary;
        uniform vec3 uSecondary;
        uniform vec3 uBg;
        uniform float uIsLight;
        uniform float uIgnition;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv - 0.5;
          float t = uTime * 0.16 + uScroll * 1.8;

          float wave1 = sin(uv.x * 3.2 + t) * cos(uv.y * 2.9 - t * 0.7);
          float glow1 = smoothstep(0.95, 0.0, length(uv - vec2(sin(t * 0.4) * 0.22, cos(t * 0.35) * 0.14)));
          float glow2 = smoothstep(1.0, 0.0, length(uv + vec2(cos(t * 0.35) * 0.26, sin(t * 0.3) * 0.18)));

          vec3 nebula = mix(uPrimary, uSecondary, clamp(wave1 * 0.5 + 0.5, 0.0, 1.0));
          float strength = (uIsLight > 0.5 ? 0.16 : 0.14) * mix(0.25, 1.0, uIgnition);
          vec3 col = uIsLight > 0.5
            ? mix(uBg, mix(uPrimary, uSecondary, clamp(wave1 * 0.5 + 0.5, 0.0, 1.0)), (glow1 * strength + glow2 * strength * 0.65))
            : uBg + nebula * (glow1 * strength + glow2 * strength * 0.65);

          float warm = smoothstep(0.85, 0.0, length(uv * vec2(1.1, 1.25)));
          col = uIsLight > 0.5
            ? mix(col, vec3(0.96, 0.64, 0.28), warm * 0.18 * uIgnition)
            : col + vec3(0.95, 0.42, 0.08) * warm * 0.09 * uIgnition;

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const backdrop = new THREE.Mesh(backdropGeo, backdropMat);
    backdrop.position.z = -16;
    scene.add(backdrop);

    // 2. Central Living Astronomical 3D SUN Group
    const sunGroup = new THREE.Group();
    scene.add(sunGroup);

    const noiseGLSL = `
      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + 0.1);
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise3(vec3 x) {
        vec3 i = floor(x);
        vec3 f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(
            mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
            mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x),
            f.y
          ),
          mix(
            mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
            mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x),
            f.y
          ),
          f.z
        );
      }

      float fbm3(vec3 p) {
        float v = 0.0;
        float a = 0.52;
        for (int i = 0; i < 5; i++) {
          v += a * noise3(p);
          p = p * 2.06 + vec3(0.13, 0.27, 0.41);
          a *= 0.5;
        }
        return v;
      }
    `;

    const sunUniforms = {
      uTime: { value: 0 },
      uIsLight: { value: isLight ? 1.0 : 0.0 },
      uIgnition: { value: 1.0 },
      uFlareBoost: { value: 1.0 },
    };

    const sunRadius = 2.05;

    // 2A. Solar Photosphere — boiling plasma, convection granules, sunspots, active magnetic regions
    const sunGeo = new THREE.SphereGeometry(sunRadius, isMobile ? 48 : 96, isMobile ? 48 : 96);
    const sunMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vViewDir;
        void main() {
          vLocalPos = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIsLight;
        uniform float uIgnition;
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vViewDir;

        ${noiseGLSL}

        void main() {
          vec3 p = normalize(vLocalPos);
          float t = uTime * 0.14;

          vec3 warp = vec3(
            fbm3(p * 2.8 + vec3(t, -t * 0.6, t * 0.4)),
            fbm3(p * 2.8 + vec3(-t * 0.7, t * 0.5, 1.7)),
            fbm3(p * 2.8 + vec3(2.3, t * 0.4, -t * 0.6))
          );

          float plasma = fbm3(p * 4.4 + warp * 1.2 - vec3(0.0, t * 0.35, 0.0));
          float fineGranules = fbm3(p * 11.5 + warp * 0.6 + vec3(t * 0.25));
          float heat = clamp(plasma * 0.74 + fineGranules * 0.34, 0.0, 1.0);

          // Cooler dark sunspot umbrae
          float spotField = fbm3(p * 2.4 + vec3(3.1, 1.4, -t * 0.08));
          float sunspot = smoothstep(0.32, 0.17, spotField);
          heat = mix(heat, heat * 0.30, sunspot * 0.58);

          // Bright active magnetic faculae regions
          float active = smoothstep(0.68, 0.90, fbm3(p * 3.8 - warp * 0.5 + vec3(t * 0.22)));
          heat = clamp(heat + active * 0.18, 0.0, 1.0);

          // Blackbody color ramp
          vec3 deepCrimson = vec3(0.40, 0.06, 0.01);
          vec3 darkOrange  = vec3(0.88, 0.25, 0.03);
          vec3 brightGold  = vec3(1.00, 0.62, 0.12);
          vec3 hotYellow   = vec3(1.00, 0.89, 0.52);
          vec3 whiteCore   = vec3(1.00, 0.98, 0.88);

          vec3 col = mix(deepCrimson, darkOrange, smoothstep(0.12, 0.42, heat));
          col = mix(col, brightGold, smoothstep(0.38, 0.65, heat));
          col = mix(col, hotYellow, smoothstep(0.62, 0.84, heat));
          col = mix(col, whiteCore, smoothstep(0.82, 0.98, heat));

          // Solar limb darkening + hot chromospheric rim flare
          float ndv = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
          float limbDark = mix(0.46, 1.08, pow(ndv, 0.44));
          float rimGlow = pow(1.0 - ndv, 3.0);

          col *= limbDark;
          col += vec3(1.0, 0.46, 0.08) * rimGlow * (0.76 + 0.24 * sin(uTime * 0.85 + plasma * 4.5));
          // Slightly richer saturation & contrast on white Arctic Glass so the Sun stands out clearly
          col = uIsLight > 0.5 ? pow(clamp(col, 0.0, 1.0), vec3(1.22)) * 1.04 : col * 0.96;
          col *= clamp(uIgnition, 0.05, 1.25);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const sunMesh = new THREE.Mesh(sunGeo, sunMat);
    sunGroup.add(sunMesh);

    // 2B. Curved Magnetic Solar Prominences & Plasma Flare Arcs
    const flareGroup = new THREE.Group();
    sunGroup.add(flareGroup);

    const flareMeshes: {
      geo: THREE.TubeGeometry;
      mat: THREE.ShaderMaterial;
      mesh: THREE.Mesh;
      cfg: FlareArcConfig;
    }[] = [];

    const activeFlares = isMobile ? FLARE_CONFIGS.slice(0, 4) : FLARE_CONFIGS;

    for (const cfg of activeFlares) {
      const sphericalPoint = (lat: number, lon: number, r: number) =>
        new THREE.Vector3(
          r * Math.cos(lat) * Math.cos(lon),
          r * Math.sin(lat),
          r * Math.cos(lat) * Math.sin(lon)
        );

      const pStart = sphericalPoint(cfg.lat, cfg.lon - cfg.span * 0.5, sunRadius * 0.96);
      const pEnd = sphericalPoint(cfg.lat + cfg.tilt * 0.22, cfg.lon + cfg.span * 0.5, sunRadius * 0.96);
      const pMid1 = sphericalPoint(
        cfg.lat + cfg.tilt * 0.08,
        cfg.lon - cfg.span * 0.18,
        sunRadius + cfg.height * 0.86
      );
      const pApex = sphericalPoint(
        cfg.lat + cfg.tilt * 0.14,
        cfg.lon + cfg.span * 0.03,
        sunRadius + cfg.height
      );
      const pMid2 = sphericalPoint(
        cfg.lat + cfg.tilt * 0.18,
        cfg.lon + cfg.span * 0.22,
        sunRadius + cfg.height * 0.78
      );

      const curve = new THREE.CatmullRomCurve3([pStart, pMid1, pApex, pMid2, pEnd]);
      const geo = new THREE.TubeGeometry(curve, isMobile ? 28 : 48, cfg.radius, 8, false);

      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: sunUniforms.uTime,
          uPhase: { value: cfg.phase },
          uSpeed: { value: cfg.speed },
          uIsLight: sunUniforms.uIsLight,
          uIgnition: sunUniforms.uIgnition,
          uFlareBoost: sunUniforms.uFlareBoost,
        },
        transparent: true,
        depthWrite: false,
        blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            vUv = uv;
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vViewDir = normalize(-mvPos.xyz);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          uniform float uPhase;
          uniform float uSpeed;
          uniform float uIsLight;
          uniform float uIgnition;
          uniform float uFlareBoost;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewDir;

          void main() {
            float along = vUv.x;
            float around = vUv.y;

            // Organic eruption lifecycle: different flares rise, flow & fade independently
            float cycle = 0.5 + 0.5 * sin(uTime * uSpeed + uPhase);
            float erupt = smoothstep(0.18, 0.92, cycle);

            // Flowing plasma streaks traveling along the magnetic arc
            float stream1 = sin((along * 16.0 - uTime * (1.2 + uSpeed)) + uPhase * 2.0) * 0.5 + 0.5;
            float stream2 = cos((along * 26.0 + around * 12.56 - uTime * 1.8) + uPhase) * 0.5 + 0.5;
            float flow = mix(stream1, stream2, 0.45);

            // Soft edge feathering so arcs look like pure luminous plasma
            float edge = abs(dot(normalize(vNormal), normalize(vViewDir)));
            float coreFade = smoothstep(0.0, 0.85, edge);

            // Fade smoothly into the solar surface at both footpoints
            float ends = smoothstep(0.0, 0.16, along) * smoothstep(1.0, 0.84, along);

            float alpha = ends * coreFade * (0.28 + 0.72 * flow) * (0.22 + 0.78 * erupt);
            alpha *= uFlareBoost * smoothstep(0.25, 0.85, uIgnition);
            alpha *= uIsLight > 0.5 ? 0.68 : 0.72;

            // White-gold hot footpoints cooling to fiery orange-crimson at the apex
            float apexCool = sin(along * 3.14159);
            vec3 footCol = uIsLight > 0.5 ? vec3(0.95, 0.58, 0.08) : vec3(1.0, 0.90, 0.58);
            vec3 midCol  = uIsLight > 0.5 ? vec3(0.88, 0.34, 0.04) : vec3(1.0, 0.48, 0.10);
            vec3 tipCol  = uIsLight > 0.5 ? vec3(0.72, 0.14, 0.02) : vec3(0.92, 0.20, 0.04);

            vec3 col = mix(footCol, midCol, smoothstep(0.0, 0.6, apexCool));
            col = mix(col, tipCol, smoothstep(0.55, 1.0, apexCool) * 0.65);

            gl_FragColor = vec4(col, alpha);
          }
        `,
      });

      const mesh = new THREE.Mesh(geo, mat);
      flareGroup.add(mesh);
      flareMeshes.push({ geo, mat, mesh, cfg });
    }

    // 2C. Volumetric Corona Halo (BackSide additive Fresnel sphere)
    const coronaGeo = new THREE.SphereGeometry(sunRadius * 1.54, isMobile ? 40 : 72, isMobile ? 40 : 72);
    const coronaMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vViewDir;
        void main() {
          vLocalPos = position;
          vNormal = normalize(normalMatrix * normal);
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIsLight;
        uniform float uIgnition;
        uniform float uFlareBoost;
        varying vec3 vNormal;
        varying vec3 vLocalPos;
        varying vec3 vViewDir;

        ${noiseGLSL}

        void main() {
          vec3 p = normalize(vLocalPos);
          float t = uTime * 0.24;

          float intensity = clamp(dot(normalize(-vNormal), normalize(vViewDir)), 0.0, 1.0);
          float halo = pow(1.0 - intensity, 2.7);

          float flareNoise = fbm3(p * 3.8 + vec3(t * 0.72, -t * 0.48, t * 0.34));
          float streamers = smoothstep(0.32, 0.88, flareNoise);
          float pulse = 0.88 + 0.12 * sin(uTime * 0.7);

          float alpha = halo * (0.34 + 0.66 * streamers) * pulse * uFlareBoost;
          alpha *= smoothstep(0.08, 0.85, uIgnition);
          alpha *= uIsLight > 0.5 ? 0.52 : 0.82;

          vec3 innerCol = uIsLight > 0.5 ? vec3(0.96, 0.56, 0.10) : vec3(1.0, 0.72, 0.26);
          vec3 outerCol = uIsLight > 0.5 ? vec3(0.85, 0.24, 0.04) : vec3(0.96, 0.28, 0.05);
          vec3 col = mix(outerCol, innerCol, halo);

          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const coronaMesh = new THREE.Mesh(coronaGeo, coronaMat);
    sunGroup.add(coronaMesh);

    // 2D. Volumetric Atmospheric Glow & Expanding Solar Light Rays
    const raysGeo = new THREE.PlaneGeometry(sunRadius * 6.5, sunRadius * 6.5);
    const raysMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      transparent: true,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uIsLight;
        uniform float uIgnition;
        uniform float uFlareBoost;
        varying vec2 vUv;

        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float angle = atan(p.y, p.x);

          float bloom = exp(-r * r * 3.0) * 0.56;

          float ray1 = pow(max(0.0, sin(angle * 7.0 + uTime * 0.09)), 6.0);
          float ray2 = pow(max(0.0, cos(angle * 11.0 - uTime * 0.055)), 8.0);
          float rays = (ray1 * 0.6 + ray2 * 0.4) * smoothstep(1.0, 0.16, r) * smoothstep(0.14, 0.44, r);
          rays *= (0.65 + 0.35 * sin(uTime * 0.48 + angle * 2.0));

          float alpha = (bloom + rays * 0.36) * smoothstep(1.0, 0.2, r);
          alpha *= uFlareBoost * smoothstep(0.12, 0.9, uIgnition);
          alpha *= uIsLight > 0.5 ? 0.32 : 0.48;

          vec3 col = uIsLight > 0.5
            ? mix(vec3(0.86, 0.38, 0.06), vec3(0.98, 0.68, 0.20), exp(-r * 1.6))
            : mix(vec3(0.92, 0.34, 0.06), vec3(1.0, 0.80, 0.42), exp(-r * 1.75));
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const raysMesh = new THREE.Mesh(raysGeo, raysMat);
    sunGroup.add(raysMesh);

    // 3. Surrounding Deep Space Starfield & Warm Solar Particles
    const particleCount = isMobile ? 360 : 880;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const warmGold = new THREE.Color(0xffb84d);
    const softAmber = new THREE.Color(0xff6a1a);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.5 + Math.random() * 14.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.9;
      positions[i3 + 2] = radius * Math.cos(phi) - 3;

      const mix =
        i % 3 === 0
          ? warmGold.clone().lerp(softAmber, Math.random())
          : cPrimary.clone().lerp(cSecondary, Math.random());
      colors[i3] = mix.r;
      colors[i3 + 1] = mix.g;
      colors[i3 + 2] = mix.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isLight ? (isMobile ? 0.068 : 0.058) : (isMobile ? 0.052 : 0.045),
      vertexColors: true,
      transparent: true,
      opacity: isLight ? 0.68 : 0.72,
      depthWrite: false,
      blending: isLight ? THREE.NormalBlending : THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const sunPointLight = new THREE.PointLight(0xffa040, 2.2, 40);
    scene.add(sunPointLight);

    // Pointer tracking
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.1;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.75;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let isHidden = document.hidden;
    const onVisibility = () => {
      isHidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let rafId = 0;
    const clock = new THREE.Clock();
    let smoothScroll = 0;
    let smoothIgnition = introProgressRef ? introProgressRef.current : 1.0;

    const animate = () => {
      if (!isHidden) {
        const t = clock.getElapsedTime();
        const rawScroll = scrollProgressRef?.current ?? 0;
        const targetIgnition = introProgressRef ? introProgressRef.current : 1.0;
        smoothScroll += (rawScroll - smoothScroll) * 0.065;
        smoothIgnition += (targetIgnition - smoothIgnition) * 0.08;
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Solar eruption energy peaks cleanly around introProgress ~0.62 then settles to 1.0
        const eruptionWave = Math.exp(-Math.pow((smoothIgnition - 0.62) / 0.22, 2)) * 0.75;
        const flareBoost = 1.0 + eruptionWave;

        backdropUniforms.uTime.value = t;
        backdropUniforms.uScroll.value = smoothScroll;
        backdropUniforms.uIgnition.value = smoothIgnition;

        sunUniforms.uTime.value = t;
        sunUniforms.uIgnition.value = smoothIgnition;
        sunUniforms.uFlareBoost.value = flareBoost;

        if (mode === "home") {
          const angle = smoothScroll * Math.PI * 1.9;
          camera.position.x = Math.sin(angle) * 2.1 + mouseX * 0.65;
          camera.position.y = Math.cos(angle * 0.7) * 0.9 - mouseY * 0.45;
          camera.position.z =
            9.2 - Math.sin(smoothScroll * Math.PI) * 2.2 + (1.0 - smoothIgnition) * 3.8;
          camera.lookAt(0, 0, 0);

          sunGroup.position.x =
            Math.sin(smoothScroll * Math.PI * 2) * (isMobile ? 0.4 : 2.15) * smoothIgnition;
          sunGroup.position.y = Math.cos(smoothScroll * Math.PI * 1.5) * 0.45 * smoothIgnition;
          const baseScale = isMobile ? 0.68 : 1.0 + Math.sin(smoothScroll * Math.PI * 2) * 0.1;
          sunGroup.scale.setScalar(baseScale * (0.28 + 0.72 * smoothIgnition));
        } else {
          camera.position.x = mouseX * 0.6;
          camera.position.y = -mouseY * 0.4;
          camera.position.z = isMobile ? 11.2 : 10.2;
          camera.lookAt(0, 0, 0);
          sunGroup.position.x = isMobile ? 0 : 2.8;
          sunGroup.position.y = 0.2;
          sunGroup.scale.setScalar(isMobile ? 0.6 : 0.9);
        }

        raysMesh.quaternion.copy(camera.quaternion);
        sunPointLight.position.copy(sunGroup.position);

        if (!reducedMotion) {
          sunMesh.rotation.y = t * 0.03 + smoothScroll * 0.45;
          flareGroup.rotation.y = t * 0.03 + smoothScroll * 0.45;
          coronaMesh.rotation.y = -t * 0.014;
          particles.rotation.y = t * 0.02 + smoothScroll * 0.6 + mouseX * 0.06;
          particles.rotation.x = mouseY * 0.04;
        }

        renderer.render(scene, camera);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      backdropGeo.dispose();
      backdropMat.dispose();
      sunGeo.dispose();
      sunMat.dispose();
      flareMeshes.forEach(({ geo, mat }) => {
        geo.dispose();
        mat.dispose();
      });
      coronaGeo.dispose();
      coronaMat.dispose();
      raysGeo.dispose();
      raysMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [mode, theme, scrollProgressRef, introProgressRef]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
