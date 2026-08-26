"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Headset, Factory, BadgeCheck } from "lucide-react";

const pillars = [
  {
    Icon: Headset,
    title: "Soporte Técnico Directo",
    description:
      "Atención personalizada por ingenieros certificados Zebra. Sin intermediarios, sin tiempos de espera.",
  },
  {
    Icon: Factory,
    title: "Experiencia Industrial",
    description:
      "Más de 10 años implementando soluciones en manufactura, logística y retail en México.",
  },
  {
    Icon: BadgeCheck,
    title: "Partner Autorizado",
    description:
      "Somos Zebra Registered Reseller: acceso a garantías oficiales, firmware y soporte de fábrica.",
  },
];

const stats = [
  { value: 10, suffix: "+", label: "Años de Experiencia" },
  { value: 50, suffix: "+", label: "Clientes Atendidos" },
  { value: 100, suffix: "%", label: "Soporte Certificado" },
];

function CountUp({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setCount(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function WhyUs() {
  return (
    <section className="py-24" style={{ background: "#08090A" }}>
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[clamp(36px,5vw,64px)] uppercase leading-none text-cream mb-16"
          style={{ fontFamily: "var(--font-bebas-neue)" }}
        >
          TU PARTNER TECNOLÓGICO
          <br />
          EN MÉXICO
        </motion.h2>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className="flex flex-col gap-4"
            >
              {/* Icon */}
              <div
                className="flex items-center justify-center w-14 h-14 rounded-xl"
                style={{ background: "rgba(27,95,187,0.10)" }}
              >
                <pillar.Icon
                  size={28}
                  style={{ color: "#1B5FBB" }}
                  aria-hidden="true"
                />
              </div>

              <h3
                className="text-[26px] uppercase leading-tight text-cream"
                style={{ fontFamily: "var(--font-bebas-neue)" }}
              >
                {pillar.title}
              </h3>

              <p
                className="text-[15px] leading-relaxed"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.60)",
                }}
              >
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-start gap-1">
              <span
                className="text-[72px] leading-none font-bold"
                style={{
                  fontFamily: "var(--font-bebas-neue)",
                  color: "#1B5FBB",
                }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} />
              </span>
              <span
                className="text-[14px] uppercase tracking-wider"
                style={{
                  fontFamily: "var(--font-inter-var)",
                  color: "rgba(240,244,255,0.50)",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
