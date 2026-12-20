"use client";

import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision mediump float;

uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_pointer;

float ring(float r, float radius, float width) {
  return 1.0 - smoothstep(0.0, width, abs(r - radius));
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - u_resolution) / min(u_resolution.x, u_resolution.y);
  uv -= u_pointer * 0.06;

  float r = length(uv);
  float a = atan(uv.y, uv.x);
  float t = u_time * 0.32;

  float wobble = 0.014 * sin(a * 3.0 + t * 1.4) + 0.008 * sin(r * 14.0 - t * 2.2);
  float pulse = 0.5 + 0.5 * sin(t * 1.6 + r * 9.0);

  // Aube : halo chaud au centre, bleu nuit en périphérie
  float halo = exp(-r * 3.0);
  float inner = exp(-r * 7.5);
  vec3 nightBlue = vec3(0.10, 0.26, 0.62);
  vec3 gold = vec3(1.0, 0.78, 0.40);
  vec3 dawn = vec3(1.0, 0.56, 0.24);

  vec3 col = mix(nightBlue, gold, smoothstep(0.10, 0.62, r));
  col += dawn * inner * 0.55 * (0.65 + 0.35 * pulse);
  col += nightBlue * halo * 0.55;

  // Anneaux et arcs du bouclier
  float ringA = ring(r, 0.58 + wobble, 0.007);
  float ringB = ring(r, 0.43 - wobble * 0.6, 0.0045);
  float ringC = ring(r, 0.74 + wobble * 0.4, 0.003);

  float arc = 1.0 - smoothstep(0.20, 0.30, abs(fract(a / 6.28318 * 6.0 - t * 0.22) - 0.5));
  float dotted = step(0.62, fract(a / 6.28318 * 42.0 + t * 0.55)) * ring(r, 0.66, 0.0035);

  // Faisceau de balayage doux
  float sweepAngle = mod(a + t * 0.9, 6.28318);
  float sweep = (1.0 - smoothstep(0.0, 0.85, sweepAngle)) * (1.0 - smoothstep(0.30, 0.80, r)) * smoothstep(0.14, 0.30, r);

  col += gold * ringA * 1.15;
  col += dawn * ringB * 0.85;
  col += nightBlue * ringC * 1.2;
  col += gold * dotted * 0.55;
  col += gold * arc * ring(r, 0.50, 0.010) * 0.8;
  col += dawn * sweep * 0.22;

  // Éclat de bord : fondu radial avant alpha
  float alpha = clamp(ringA * 1.1 + ringB * 0.8 + ringC * 0.6 + dotted * 0.5 + arc * 0.55 + inner * 0.45 + halo * 0.10 + sweep * 0.14, 0.0, 1.0);
  alpha *= 1.0 - smoothstep(0.55, 1.05, r);

  gl_FragColor = vec4(col, alpha);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function DawnShieldFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
      <div className="absolute w-[72%] h-[72%] rounded-full bg-[radial-gradient(circle,rgba(255,154,60,0.32)_0%,rgba(242,181,68,0.12)_38%,transparent_70%)] blur-2xl" />
      <svg viewBox="0 0 520 520" className="relative w-[92%] h-[92%]" fill="none">
        <defs>
          <linearGradient id="dawnRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD98A" />
            <stop offset="55%" stopColor="#F2B544" />
            <stop offset="100%" stopColor="#FF9A3C" />
          </linearGradient>
          <radialGradient id="dawnCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD98A" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#FF9A3C" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#FF9A3C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="260" cy="260" r="170" fill="url(#dawnCore)" />
        <circle cx="260" cy="260" r="150" stroke="url(#dawnRing)" strokeWidth="1.6" />
        <circle cx="260" cy="260" r="112" stroke="url(#dawnRing)" strokeWidth="1" opacity="0.7" strokeDasharray="4 10" />
        <circle cx="260" cy="260" r="190" stroke="#2F7BFF" strokeOpacity="0.32" strokeWidth="1" />
        <path
          d="M260 190 L318 214 V270 C318 314 292 342 260 360 C228 342 202 314 202 270 V214 Z"
          fill="rgba(6,19,38,0.72)"
          stroke="url(#dawnRing)"
          strokeWidth="2"
        />
        <path d="M232 276 L252 296 L290 250" stroke="#FFD98A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="260" cy="260" r="228" stroke="#F2B544" strokeOpacity="0.14" strokeWidth="1" />
      </svg>
    </div>
  );
}

export function DawnShield({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const reduced = () =>
      document.documentElement.dataset.reduceMotion === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced()) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    gl.useProgram(program);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uPointer = gl.getUniformLocation(program, "u_pointer");

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = -((event.clientY - rect.top) / rect.height - 0.5) * 2;
      pointer.tx = Math.max(-1, Math.min(1, x));
      pointer.ty = Math.max(-1, Math.min(1, y));
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let visible = true;
    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
    });
    observer.observe(wrap);

    let width = 0;
    let height = 0;
    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (nextW === width && nextH === height) return;
      width = nextW;
      height = nextH;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);
    resize();

    let frame = 0;
    const start = performance.now();
    let firstFrame = true;

    const render = (now: number) => {
      frame = requestAnimationFrame(render);
      if (!visible) return;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      resize();
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(uResolution, width, height);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (firstFrame) {
        firstFrame = false;
        canvas.style.opacity = "1";
      }
    };
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      resizeObserver.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <div ref={wrapRef} className={className} aria-hidden="true">
      <DawnShieldFallback />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-0 transition-opacity duration-1000 pointer-events-none"
      />
    </div>
  );
}
