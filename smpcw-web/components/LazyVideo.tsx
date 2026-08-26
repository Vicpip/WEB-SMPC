"use client";

import { useState, type CSSProperties, type VideoHTMLAttributes } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

export interface LazyVideoProps {
  src: string;
  poster?: string | null;
  title?: string;
  className?: string;
  style?: CSSProperties;
  videoProps?: VideoHTMLAttributes<HTMLVideoElement>;
}

function isEmbedUrl(url: string): boolean {
  return url.includes("youtube.com/embed") || url.includes("youtu.be") || url.includes("vimeo.com");
}

/** Reproductor que difiere la carga del <video>/<iframe> hasta que el usuario presiona play. */
export default function LazyVideo({ src, poster, title, className, style, videoProps }: LazyVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    if (isEmbedUrl(src)) {
      const embedSrc = src.includes("youtube.com/embed")
        ? `${src}${src.includes("?") ? "&" : "?"}autoplay=1`
        : src;
      return (
        <iframe
          src={embedSrc}
          title={title ?? "Video"}
          className={`object-cover ${className ?? ""}`}
          style={style}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          sandbox="allow-scripts allow-same-origin allow-presentation"
          allowFullScreen
        />
      );
    }

    return (
      <video
        src={src}
        controls
        autoPlay
        playsInline
        className={`object-cover ${className ?? ""}`}
        style={style}
        {...videoProps}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={title ? `Reproducir video: ${title}` : "Reproducir video"}
      className={`group relative block overflow-hidden ${className ?? ""}`}
      style={{ cursor: "pointer", ...style }}
    >
      {poster ? (
        <Image
          src={poster}
          alt={title ?? "Miniatura de video"}
          fill
          unoptimized
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0" style={{ background: "#0F1B3D" }} />
      )}
      <span
        className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors duration-200 group-hover:bg-black/35"
        aria-hidden="true"
      >
        <span
          className="flex items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105"
          style={{ width: 72, height: 72, background: "#1B5FBB" }}
        >
          <Play size={28} color="#FFFFFF" fill="#FFFFFF" style={{ marginLeft: 4 }} />
        </span>
      </span>
    </button>
  );
}
