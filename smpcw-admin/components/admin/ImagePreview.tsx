"use client";

import { useState } from "react";
import { Package } from "lucide-react";

interface ImagePreviewProps {
  src: string | null;
  alt?: string;
  size?: number;
  className?: string;
}

export default function ImagePreview({ src, alt = "", size = 48, className = "" }: ImagePreviewProps) {
  const [broken, setBroken] = useState(false);
  const [trackedSrc, setTrackedSrc] = useState(src);

  if (src !== trackedSrc) {
    setTrackedSrc(src);
    setBroken(false);
  }

  const showFallback = !src || broken;

  return (
    <div
      style={{ width: size, height: size }}
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-bg ${className}`}
    >
      {showFallback ? (
        <Package size={Math.round(size * 0.5)} className="text-text-secondary" />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="h-full w-full object-cover"
          onError={() => setBroken(true)}
        />
      )}
    </div>
  );
}
