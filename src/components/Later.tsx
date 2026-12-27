import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";

/** Mounts a section when it is close to the screen, or when a menu link needs it. */
export default function Later({ id, height, children }: { key?: string; id?: string; height: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const show = () => setReady(true);
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && show(), { rootMargin: "700px" });
    if (box.current) watch.observe(box.current);
    window.addEventListener("show-all", show);
    return () => { watch.disconnect(); window.removeEventListener("show-all", show); };
  }, []);
  return (
    <div ref={box} id={ready ? undefined : id} style={ready ? undefined : { minHeight: height }}>
      {ready && <Suspense fallback={<div style={{ minHeight: height }} />}>{children}</Suspense>}
    </div>
  );
}
