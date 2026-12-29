'use client';
// One particle system for the whole site. Every particle carries a target position for each stage
// (noise, portrait, clusters, field, line, point); the vertex shader blends between them.
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { gsap } from '@/lib/gsap';
import { stage } from '@/lib/stage';
import { clusters } from '@/content/site';

const vertex = /* glsl */ `
uniform float uTime, uStage, uDpr, uScrollY, uChaos, uPortraitFade, uMouseStrength, uLineY;
uniform vec2 uView, uMouse, uPoint;
uniform vec4 uRect;          // portrait rect in document px: x, y, w, h
uniform vec2 uClusters[4];   // viewport fractions
uniform float uActive;       // highlighted cluster (-1 none)
attribute vec3 aNoise, aPortrait, aCluster, aField, aLine;
attribute vec4 aRand;
varying float vAlpha;
varying float vSignal;

vec2 drift(vec2 p, float amp, float speed) {
  return vec2(sin(uTime * speed + aRand.x * 6.2831 + p.y * 0.004),
              cos(uTime * speed * 0.9 + aRand.y * 6.2831 + p.x * 0.004)) * amp;
}
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
float ease(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }

void main() {
  vec2 hv = uView * 0.5;
  float r = aRand.z;

  vec2 pNoise = aNoise.xy * uView * vec2(0.62, 0.62);
  pNoise += drift(pNoise, 46.0, 0.35);

  vec2 pPortrait = vec2(uRect.x + aPortrait.x * uRect.z, uRect.y + aPortrait.y * uRect.w - uScrollY);
  pPortrait = vec2(pPortrait.x - hv.x, hv.y - pPortrait.y) + drift(pPortrait, 0.8, 0.6);

  int ci = int(aCluster.z);
  vec2 cc = uClusters[ci];
  float radius = min(uView.x, uView.y) * 0.085;
  vec2 pCluster = vec2(cc.x * uView.x - hv.x, hv.y - cc.y * uView.y)
                + rot(aCluster.xy * radius, uTime * 0.06 * (0.5 + aRand.w));
  float isActive = uActive >= 0.0 && abs(aCluster.z - uActive) < 0.5 ? 1.0 : 0.0;
  pCluster += rot(aCluster.xy * radius * 0.35, uTime * 0.2) * isActive;

  vec2 pField = aField.xy * uView * vec2(0.56, 0.56) + drift(aField.xy * 900.0, 14.0, 0.12);

  vec2 pLine = vec2(uLineY * uView.x - hv.x + aLine.y * 3.0 + sin(aLine.x * 40.0 + uTime) * 1.5, (0.5 - aLine.x) * uView.y * 1.05);

  float orbit = pow(aRand.w, 5.0) * 90.0 * clamp(uView.x / 1400.0, 0.4, 1.0);
  vec2 pPoint = vec2(uPoint.x * uView.x - hv.x, hv.y - uPoint.y * uView.y)
              + rot(vec2(orbit + aRand.x * 3.0, 0.0), uTime * (0.3 + aRand.y) + aRand.x * 6.2831);

  // per-particle stagger keeps morphs organic
  float s = uStage;
  float f = fract(s);
  float k = ease((f - r * 0.35) / 0.65);
  vec2 pos;
  float sig = 0.0;
  float alpha;
  float core = step(aRand.w, 0.16);
  if (s < 1.0) {
    pos = mix(pNoise, pPortrait, k);
    alpha = mix(0.55, mix(0.3, 1.0, aPortrait.z) * uPortraitFade, k);
  } else if (s < 2.0) {
    pos = mix(pPortrait, pCluster, k);
    alpha = mix(mix(0.3, 1.0, aPortrait.z) * uPortraitFade, 0.75 + core * 0.25, k);
    sig = core * k;
  } else if (s < 3.0) {
    pos = mix(pCluster, pField, k);
    alpha = mix(0.75 + core * 0.25, 0.28, k);
    sig = core * (1.0 - k);
  } else if (s < 4.0) {
    pos = mix(pField, pLine, k);
    alpha = mix(0.28, 0.36, k);
  } else {
    float kk = ease((min(s, 5.0) - 4.0 - r * 0.35) / 0.65);
    pos = mix(pLine, pPoint, kk);
    alpha = mix(0.36, 0.95, kk);
    sig = kk;
  }
  sig = max(sig, isActive * step(1.5, s) * step(s, 2.5));

  // easter egg: everything back to noise for a moment
  pos = mix(pos, pNoise, uChaos);

  // the cursor parts the particles
  vec2 d = pos - uMouse;
  float dist = length(d);
  pos += (dist > 0.001 ? d / dist : vec2(0.0)) * (1.0 - smoothstep(0.0, 150.0, dist)) * 70.0 * uMouseStrength;

  vec4 mv = modelViewMatrix * vec4(pos, 0.0, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = (0.9 + aRand.y * 1.3) * (1.0 + sig * 0.8);
  if (s > 4.0) size *= 1.0 + core * 1.2;
  gl_PointSize = size * uDpr;
  vAlpha = alpha;
  vSignal = sig;
}`;

const fragment = /* glsl */ `
varying float vAlpha;
varying float vSignal;
uniform vec3 uBone, uSignal;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.1, d) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(uBone, uSignal, vSignal) * (1.0 + vSignal * 0.6), a);
}`;

function gauss(rand: () => number) {
  const u = Math.max(rand(), 1e-6), v = rand();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function buildGeometry(n: number) {
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const noise = new Float32Array(n * 3), portrait = new Float32Array(n * 3), cluster = new Float32Array(n * 3);
  const field = new Float32Array(n * 3), line = new Float32Array(n * 3), rnd = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    noise.set([rand() * 2 - 1, rand() * 2 - 1, 0], i * 3);
    portrait.set([rand(), rand(), 0.3], i * 3); // replaced when the portrait data arrives
    cluster.set([gauss(rand) * 0.55, gauss(rand) * 0.55, i % 4], i * 3);
    field.set([rand() * 2 - 1, rand() * 2 - 1, 0], i * 3);
    line.set([rand(), gauss(rand), 0], i * 3);
    rnd.set([rand(), rand(), rand(), rand()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('aNoise', new THREE.BufferAttribute(noise, 3));
  g.setAttribute('aPortrait', new THREE.BufferAttribute(portrait, 3));
  g.setAttribute('aCluster', new THREE.BufferAttribute(cluster, 3));
  g.setAttribute('aField', new THREE.BufferAttribute(field, 3));
  g.setAttribute('aLine', new THREE.BufferAttribute(line, 3));
  g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 4));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6); // never frustum-cull
  return g;
}

function Particles({ count, mobile }: { count: number; mobile: boolean }) {
  const { size, gl } = useThree();
  const geometry = useMemo(() => buildGeometry(count), [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 }, uStage: { value: 0 }, uDpr: { value: 1 }, uScrollY: { value: 0 },
          uChaos: { value: 0 }, uPortraitFade: { value: 1 }, uMouseStrength: { value: 1 }, uLineY: { value: 0.5 },
          uView: { value: new THREE.Vector2(1, 1) }, uMouse: { value: new THREE.Vector2(99999, 99999) },
          uPoint: { value: new THREE.Vector2(0.2, 0.5) }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) },
          uClusters: { value: clusters.map((c) => new THREE.Vector2(...(mobile ? c.mobile : c.desktop))) },
          uActive: { value: -1 },
          uBone: { value: new THREE.Color('#e9e6df') }, uSignal: { value: new THREE.Color('#57e6ff') },
        },
      }),
    [mobile],
  );
  const fade = useRef({ portrait: 1 });
  const pointsRef = useRef<THREE.Points>(null);

  // Load the portrait targets, then play the assembly.
  useEffect(() => {
    let alive = true;
    fetch(`/particles/portrait-${count}.bin`)
      .then((r) => r.arrayBuffer())
      .then((buf) => {
        if (!alive) return;
        const attr = geometry.getAttribute('aPortrait') as THREE.BufferAttribute;
        (attr.array as Float32Array).set(new Float32Array(buf));
        attr.needsUpdate = true;
        if (stage.skipIntro) {
          stage.intro = 1;
          fade.current.portrait = 0.32;
          return;
        }
        const tl = gsap.timeline();
        tl.to(stage, { intro: 1, duration: 1.7, ease: 'expo.inOut', delay: 0.25 })
          .add(() => window.dispatchEvent(new Event('portrait:assembled')))
          .to(fade.current, { portrait: 0.32, duration: 1.4, ease: 'power2.inOut' }, '+=0.15');
      });
    return () => { alive = false; };
  }, [count, geometry]);

  useEffect(() => {
    const onEgg = () => gsap.timeline().to(stage, { chaos: 1, duration: 0.6, ease: 'power2.out' }).to(stage, { chaos: 0, duration: 1.6, ease: 'expo.inOut' }, '+=1.2');
    window.addEventListener('signal:chaos', onEgg);
    return () => window.removeEventListener('signal:chaos', onEgg);
  }, []);

  useFrame((state, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const u = (pts.material as THREE.ShaderMaterial).uniforms;
    u.uTime.value += Math.min(delta, 0.05);
    u.uView.value.set(size.width, size.height);
    u.uDpr.value = gl.getPixelRatio();
    u.uScrollY.value = window.scrollY;
    const scrollStage = stage.scrollStage;
    const target = scrollStage <= 1 ? Math.min(stage.intro, scrollStage) : Math.max(scrollStage, 1);
    u.uStage.value += (target - u.uStage.value) * Math.min(1, delta * 6);
    u.uChaos.value = stage.chaos;
    u.uPortraitFade.value = fade.current.portrait;
    u.uActive.value = stage.activeCluster;
    u.uLineY.value = stage.lineY;
    const m = stage.mouse;
    u.uMouse.value.set(m.x - size.width / 2, size.height / 2 - m.y);
    u.uMouseStrength.value = u.uStage.value < 1.5 ? 1 : 0.35;
    if (stage.portraitEl) {
      const r = stage.portraitEl.getBoundingClientRect();
      u.uRect.value.set(r.left, r.top + window.scrollY, r.width, r.height);
    }
    if (stage.pointEl) {
      const r = stage.pointEl.getBoundingClientRect();
      u.uPoint.value.set((r.left + r.width / 2) / size.width, (r.top + r.height / 2) / size.height);
    }
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

export default function ParticleField({ count, mobile }: { count: number; mobile: boolean }) {
  return (
    <Canvas
      orthographic
      camera={{ zoom: 1, position: [0, 0, 100], near: 0.1, far: 1000 }}
      dpr={[1, mobile ? 1.5 : 1.75]}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
      aria-hidden
    >
      <Particles count={count} mobile={mobile} />
      {!mobile && (
        <EffectComposer multisampling={0}>
          <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.35} luminanceSmoothing={0.3} radius={0.7} />
          <Vignette offset={0.25} darkness={0.75} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
