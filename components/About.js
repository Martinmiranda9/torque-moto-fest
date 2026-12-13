"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ABOUT_IMG } from "./data";
import { Reveal } from "./ui";

const STATS = [
  ["2", "días de evento"],
  ["5", "modelos para probar"],
  ["12 km", "de circuito mixto"],
  ["+20", "charlas y workshops"],
];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const clip = useTransform(scrollYProgress, [0.1, 0.5], ["inset(18% 22% 18% 22% round 28px)", "inset(0% 0% 0% 0% round 0px)"]);

  return (
    <section className="about" id="evento">
      <div className="about__inner">
        <Reveal><span className="badge">El evento</span></Reveal>
        <Reveal as="h2" className="about__title" delay={0.05}>
          Charlas. Rutas. <span className="muted">Test ride.</span>
        </Reveal>
        <Reveal as="p" className="about__text" delay={0.1}>
          Nada de stands aburridos ni folletos. Dos días con charlas de gente que vive arriba de la moto,
          clínicas de manejo, un circuito de ripio y asfalto, y las motos ahí, listas para que las pruebes.
        </Reveal>
        <div className="stats">
          {STATS.map(([n, l], i) => (
            <Reveal key={l} delay={0.08 * i} className="stat">
              <strong>{n}</strong>
              <span>{l}</span>
            </Reveal>
          ))}
        </div>
      </div>
      <div className="about__media" ref={ref}>
        <motion.div className="about__img" style={{ clipPath: clip }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={ABOUT_IMG} alt="Motociclista en una ruta con niebla" loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
}
