"use client";

import Image from "next/image";

interface ClientLogo {
  src: string;
  alt: string;
}

const logos: ClientLogo[] = [
  { src: "/IMG/empresas/VIBRACOUSTIC.webp", alt: "Vibracoustic" },
  { src: "/IMG/empresas/Revlon-Logo.png", alt: "Revlon" },
  { src: "/IMG/empresas/lg-amsa-3x.png", alt: "AMSA" },
  { src: "/IMG/empresas/Smurfit_Westrock_logo.webp", alt: "Smurfit Westrock" },
];

const track = [...logos, ...logos];

export default function LogoMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
      }}
    >
      <div className="flex w-max animate-logo-marquee">
        {track.map((logo, i) => (
          <div
            key={`${logo.alt}-${i}`}
            className="flex flex-shrink-0 items-center justify-center"
            style={{ height: "64px", padding: "0 48px" }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={160}
              height={48}
              style={{
                objectFit: "contain",
                height: "48px",
                width: "auto",
                filter: "brightness(0) invert(1)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
