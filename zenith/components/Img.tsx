"use client";

import { useCallback, useState } from "react";

type Props = { src: string; alt: string; className?: string; eager?: boolean; fallback?: React.ReactNode };

// A photo that steps aside when it can't load. The ref check covers images
// that failed before React attached its error handler.
export default function Img({ src, alt, className = "", eager = false, fallback = null }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useCallback((el: HTMLImageElement | null) => {
    if (el?.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} onError={() => setFailed(true)} />;
}
