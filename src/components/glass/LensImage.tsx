import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/motion";
import { highPriority } from "@/lib/site";

/**
 * Фото со стеклянным шаром, который преломляет картинку под собой.
 *
 * Шар рисуется WebGL-шейдером поверх нашей же картинки: увеличение в центре, изгиб и расслоение цвета
 * у кромки, френелевский ободок, блик и мягкая тень. Так преломление работает во всех браузерах,
 * включая Safari на iPhone. Без WebGL остаются фото и статичный CSS-шар — тот же предмет без линзы.
 */

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `precision highp float;
uniform sampler2D uTex;uniform vec2 uRes;uniform vec2 uImg;uniform vec2 uFocus;uniform vec2 uC;uniform float uR;
vec2 cover(vec2 p){float s=max(uRes.x/uImg.x,uRes.y/uImg.y);vec2 size=uImg*s;vec2 off=(uRes-size)*uFocus;return clamp((p-off)/size,0.001,0.999);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec3 bg=texture2D(uTex,cover(p)).rgb;
  vec2 ds=(p-(uC+vec2(0.,uR*0.9)))/(uR*vec2(0.95,0.32));
  float sh=exp(-dot(ds,ds)*1.4)*0.32;
  vec3 outside=bg*(1.-sh);
  vec2 d=(p-uC)/uR;float r2=dot(d,d);
  if(r2>1.03){gl_FragColor=vec4(outside,1.);return;}
  float z=sqrt(max(1.-r2,0.));
  vec2 base=uC+d*uR*(0.52+0.48*r2);
  vec2 bend=d*uR*pow(1.-z,2.)*0.42;
  vec3 col;
  col.r=texture2D(uTex,cover(base+bend*1.1)).r;
  col.g=texture2D(uTex,cover(base+bend)).g;
  col.b=texture2D(uTex,cover(base+bend*0.9)).b;
  vec3 ice=vec3(0.36,0.78,1.);
  col=mix(col,col*0.82+ice*0.26,0.22+0.38*(1.-z));
  col*=1.05;
  float fres=pow(1.-z,3.);
  col+=vec3(1.)*fres*0.38+ice*fres*0.22;
  col+=ice*smoothstep(0.15,1.,d.y)*0.22*z;
  vec3 n=vec3(d.x,-d.y,z);
  vec3 h=normalize(normalize(vec3(-0.45,0.62,0.64))+vec3(0.,0.,1.));
  col+=vec3(pow(max(dot(n,h),0.),80.)*0.95);
  col+=vec3(pow(max(dot(n,normalize(vec3(0.5,-0.7,0.5))),0.),24.)*0.12);
  float inside=smoothstep(1.03,0.965,r2);
  gl_FragColor=vec4(mix(outside,clamp(col,0.,1.),inside),1.);
}`;

interface LensImageProps {
  src: string;
  alt: string;
  className?: string;
  /** object-position картинки, 0..1 */
  focus?: [number, number];
  /** Где живёт шар, доли ширины и высоты: на компьютере и на телефоне. */
  anchor?: [number, number];
  mobileAnchor?: [number, number];
  /** Ширина, с которой действует anchor, а не mobileAnchor. */
  wideFrom?: number;
}

const compile = (gl: WebGLRenderingContext, type: number, src: string) => {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
};

export const LensImage = ({ src, alt, className, focus = [0.5, 0.5], anchor = [0.74, 0.36], mobileAnchor = [0.72, 0.3], wideFrom = 768 }: LensImageProps) => {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const gl = cv.getContext("webgl", { antialias: false, premultipliedAlpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    if (!vs || !fs || !prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uImg = u("uImg"), uFocus = u("uFocus"), uC = u("uC"), uR = u("uR");

    const reduce = prefersReducedMotion();
    let disposed = false;
    let visible = true;
    let raf = 0;
    let imgW = 1, imgH = 1;
    const pos = { x: 0, y: 0, init: false };
    const pointer = { x: 0, y: 0, active: false };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = el.clientWidth, h = el.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      return dpr;
    };
    let dpr = size();

    const frame = (t: number) => {
      if (disposed) return;
      const w = el.clientWidth, h = el.clientHeight;
      const mobile = w < 768;
      const [ax, ay] = w < wideFrom ? mobileAnchor : anchor;
      const R = mobile ? Math.max(56, w * 0.17) : Math.min(Math.max(Math.min(w, h) * 0.16, 80), 150);
      let tx = ax * w, ty = ay * h;
      if (!reduce) {
        tx += Math.sin(t * 0.00021) * w * 0.035;
        ty += Math.cos(t * 0.00027) * h * 0.03;
        if (pointer.active && !mobile) {
          tx += (pointer.x - tx) * 0.28;
          ty += (pointer.y - ty) * 0.28;
        }
      }
      if (!pos.init || reduce) { pos.x = tx; pos.y = ty; pos.init = true; }
      pos.x += (tx - pos.x) * 0.05;
      pos.y += (ty - pos.y) * 0.05;
      gl.uniform2f(uRes, cv.width, cv.height);
      gl.uniform2f(uImg, imgW, imgH);
      gl.uniform2f(uFocus, focus[0], focus[1]);
      gl.uniform2f(uC, pos.x * dpr, pos.y * dpr);
      gl.uniform1f(uR, R * dpr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduce && visible) raf = requestAnimationFrame(frame);
    };

    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      if (disposed) return;
      imgW = image.naturalWidth;
      imgH = image.naturalHeight;
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      raf = requestAnimationFrame((t) => { frame(t); setReady(true); });
    };
    image.src = src;

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    // слой с текстом лежит над картинкой, поэтому слушаем родителя
    const host = el.parentElement ?? el;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(() => {
      dpr = size();
      if (reduce || !visible) frame(performance.now());
    });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && imgW > 1) raf = requestAnimationFrame(frame);
    });
    io.observe(el);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <div ref={box} className={cn("absolute inset-0 overflow-hidden", className)}>
      <img src={src} alt={alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%` }} {...highPriority} decoding="async" />
      <span
        aria-hidden
        className={cn("orb absolute hidden h-[clamp(112px,22vmin,280px)] w-[clamp(112px,22vmin,280px)] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-500 md:block", ready && "opacity-0")}
        style={{ left: `${anchor[0] * 100}%`, top: `${anchor[1] * 100}%` }}
      />
      <canvas ref={canvas} aria-hidden className={cn("absolute inset-0 h-full w-full transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} />
    </div>
  );
};
