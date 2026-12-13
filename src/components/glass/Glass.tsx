import { forwardRef, useImperativeHandle, useRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { useLiquidGlass, type LiquidGlassOptions } from "./liquidGlass";

interface GlassProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "light" | "dark";
  refraction?: LiquidGlassOptions;
}

/** Стеклянная поверхность. Класть только поверх фото, видео или иллюстрации. */
export const Glass = forwardRef<HTMLDivElement, GlassProps>(({ tone = "light", refraction, className, ...props }, ref) => {
  const inner = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLDivElement);
  useLiquidGlass(inner, refraction);
  return <div ref={inner} className={cn(tone === "dark" ? "glass-dark" : "glass", className)} {...props} />;
});
Glass.displayName = "Glass";
