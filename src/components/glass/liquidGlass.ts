import { useEffect, type RefObject } from "react";

/**
 * Преломление по краю стекла, как в Liquid Glass.
 *
 * Модель (по разбору kube.io «Liquid Glass in the browser»): у стекла плоский центр и выпуклая кромка шириной bezel
 * с профилем «сквиркл» y = (1 − (1 − x)⁴)^¼. Луч падает сверху, на кромке преломляется по закону Снелла (n = 1.5)
 * и уходит к центру стекла — поэтому у края видна сжатая и загнутая картинка из-под стекла, а не за его пределами.
 * Сила смещения считается один раз на срез кромки, нормируется к 1, а настоящий максимум в пикселях задаётся
 * атрибутом scale у feDisplacementMap. Сверху кладётся блик по кромке: ярче там, где нормаль смотрит на свет.
 *
 * backdrop-filter: url(#…) сейчас работает только в Chromium (Chrome, Edge, Яндекс Браузер, Opera).
 * В Safari и Firefox элемент остаётся на обычном стекле из класса .glass: размытие, блик, кромка.
 */

const NS = "http://www.w3.org/2000/svg";
let counter = 0;

export const supportsRefraction = () => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches) return false;
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands;
  return !!brands?.some((b) => /Chromium/i.test(b.brand));
};

const defsRoot = () => {
  let svg = document.getElementById("liquid-glass-defs") as unknown as SVGSVGElement | null;
  if (!svg) {
    svg = document.createElementNS(NS, "svg");
    svg.id = "liquid-glass-defs";
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.position = "absolute";
    svg.style.pointerEvents = "none";
    document.body.appendChild(svg);
  }
  return svg;
};

/** Расстояние до кромки скруглённого прямоугольника с центром в нуле (отрицательное внутри). */
const sdRoundRect = (x: number, y: number, w: number, h: number, r: number) => {
  const qx = Math.abs(x) - (w / 2 - r);
  const qy = Math.abs(y) - (h / 2 - r);
  return Math.min(Math.max(qx, qy), 0) + Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) - r;
};

const IOR = 1.5;
const SAMPLES = 128;
/** Профиль кромки: 0 у края, 1 там, где начинается плоская часть. */
const squircle = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 0.25);

/** Смещение луча по срезу кромки (0 — край, 1 — плоская часть), нормированное к максимуму. */
const refractionProfile = (() => {
  let cache: Float32Array | null = null;
  return () => {
    if (cache) return cache;
    const out = new Float32Array(SAMPLES + 1);
    let max = 0;
    for (let k = 0; k <= SAMPLES; k++) {
      const x = Math.min(Math.max(k / SAMPLES, 0.0005), 0.9995);
      const slope = (squircle(x + 0.0005) - squircle(x - 0.0005)) / 0.001;
      const incidence = Math.atan(slope);
      const refracted = Math.asin(Math.sin(incidence) / IOR);
      // луч проходит толщину стекла в этой точке и смещается на tan(отклонения)
      const shift = Math.tan(incidence - refracted) * (0.35 + squircle(x));
      out[k] = shift;
      max = Math.max(max, shift);
    }
    for (let k = 0; k <= SAMPLES; k++) out[k] /= max || 1;
    cache = out;
    return out;
  };
})();

const LIGHT = { x: -0.5, y: -0.87 }; // свет сверху слева, -60°

const glassMaps = (w: number, h: number, r: number, bezel: number) => {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const disp = ctx.createImageData(w, h);
  const spec = ctx.createImageData(w, h);
  const d = disp.data;
  const sp = spec.data;
  const profile = refractionProfile();
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const x = i + 0.5 - w / 2;
      const y = j + 0.5 - h / 2;
      const t = -sdRoundRect(x, y, w, h, r) / bezel;
      let dx = 0;
      let dy = 0;
      let rim = 0;
      if (t >= 0 && t < 1) {
        const gx = sdRoundRect(x + 1, y, w, h, r) - sdRoundRect(x - 1, y, w, h, r);
        const gy = sdRoundRect(x, y + 1, w, h, r) - sdRoundRect(x, y - 1, w, h, r);
        const len = Math.hypot(gx, gy) || 1;
        const nx = gx / len;
        const ny = gy / len;
        const m = profile[Math.round(t * SAMPLES)];
        // к центру: выпуклая кромка уводит луч внутрь стекла
        dx = -nx * m;
        dy = -ny * m;
        const facing = Math.abs(nx * LIGHT.x + ny * LIGHT.y);
        rim = Math.pow(facing, 3) * Math.pow(1 - t, 2.2);
      }
      const k = (j * w + i) * 4;
      d[k] = 128 + dx * 127;
      d[k + 1] = 128 + dy * 127;
      d[k + 2] = 128;
      d[k + 3] = 255;
      sp[k] = 255;
      sp[k + 1] = 255;
      sp[k + 2] = 255;
      sp[k + 3] = Math.round(rim * 255);
    }
  }
  ctx.putImageData(disp, 0, 0);
  const dispUrl = canvas.toDataURL();
  ctx.putImageData(spec, 0, 0);
  return { disp: dispUrl, spec: canvas.toDataURL() };
};

const CHANNELS = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
];

const buildFilter = (id: string, w: number, h: number, r: number, bezel: number, scale: number, blur: number, specular: number) => {
  const maps = glassMaps(w, h, r, bezel);
  if (!maps) return false;
  document.getElementById(id)?.remove();
  const filter = document.createElementNS(NS, "filter");
  filter.id = id;
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h, filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB" })) {
    filter.setAttribute(k, String(v));
  }
  filter.innerHTML =
    `<feGaussianBlur in="SourceGraphic" stdDeviation="${blur}" result="b"/>` +
    `<feImage href="${maps.disp}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/>` +
    CHANNELS.map(
      (matrix, n) =>
        `<feDisplacementMap in="b" in2="m" scale="${scale * (1 - n * 0.06)}" xChannelSelector="R" yChannelSelector="G" result="d${n}"/>` +
        `<feColorMatrix in="d${n}" type="matrix" values="${matrix}" result="c${n}"/>`,
    ).join("") +
    `<feBlend in="c0" in2="c1" mode="screen" result="x"/><feBlend in="x" in2="c2" mode="screen" result="glass"/>` +
    `<feImage href="${maps.spec}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="s"/>` +
    `<feComponentTransfer in="s" result="sl"><feFuncA type="linear" slope="${specular}"/></feComponentTransfer>` +
    `<feComposite in="sl" in2="glass" operator="over"/>`;
  defsRoot().appendChild(filter);
  return true;
};

export interface LiquidGlassOptions {
  /** Ширина зоны изгиба у кромки, px. */
  bezel?: number;
  /** Сила преломления. */
  scale?: number;
  /** Матовость внутри стекла. */
  blur?: number;
  /** Радиус скругления; по умолчанию берётся из CSS. */
  radius?: number;
  saturate?: number;
  /** Яркость блика по кромке, 0..1. */
  specular?: number;
  enabled?: boolean;
}

export const useLiquidGlass = (ref: RefObject<HTMLElement>, { bezel = 18, scale = 36, blur = 2.5, radius, saturate = 1.7, specular = 0.55, enabled = true }: LiquidGlassOptions = {}) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || !supportsRefraction()) return;
    const id = `liquid-glass-${++counter}`;
    let frame = 0;
    let lastKey = "";

    const apply = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      if (w < 8 || h < 8) return;
      const r = Math.min(radius ?? parseFloat(getComputedStyle(el).borderTopLeftRadius) ?? 0, w / 2, h / 2);
      const key = `${w}x${h}x${r}`;
      if (key === lastKey) return;
      lastKey = key;
      if (buildFilter(id, w, h, r, Math.min(bezel, Math.min(w, h) / 2), scale, blur, specular)) {
        el.style.setProperty("-webkit-backdrop-filter", "none");
        el.style.setProperty("backdrop-filter", `url(#${id}) saturate(${saturate}) brightness(1.04)`);
        el.dataset.refraction = "on";
      }
    };

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(apply);
    });
    ro.observe(el);
    apply();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(frame);
      document.getElementById(id)?.remove();
      el.style.removeProperty("backdrop-filter");
      el.style.removeProperty("-webkit-backdrop-filter");
      delete el.dataset.refraction;
    };
  }, [ref, bezel, scale, blur, radius, saturate, specular, enabled]);
};
