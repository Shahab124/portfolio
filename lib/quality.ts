'use client';
// Decides how much motion and how many particles this device gets.
import { useSyncExternalStore } from 'react';

export type Quality = { motion: boolean; webgl: boolean; mobile: boolean; particles: 16384 | 6144 };

let cached: Quality | null = null;
const SERVER: Quality = { motion: false, webgl: false, mobile: false, particles: 6144 };

/** Hardware-accelerated WebGL only: software renderers (SwiftShader, llvmpipe) get the static design. */
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return false;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return !/swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return false;
  }
}

export function getQuality(): Quality {
  if (typeof window === 'undefined') return SERVER;
  if (cached) return cached;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const lowMemory = ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) < 4;
  const webgl = hasWebGL();
  cached = { motion: !reduce, webgl, mobile, particles: mobile || lowMemory ? 6144 : 16384 };
  return cached;
}

const noop = () => () => {};
/** Client-only quality flags; returns the conservative server value during SSR/hydration. */
export function useQuality(): Quality {
  return useSyncExternalStore(noop, getQuality, () => SERVER);
}
