"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./ui";

const u = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&h=875&q=80`;
const INTRO_IMGS = [
  { src: u("1608566048123-c266ed1c7cd8"), alt: "Moto levantando polvo en un camino de tierra" },
  { src: u("1625640039753-48643d839b94"), alt: "Motociclista con su trail en una zona industrial" },
  { src: u("1690924821089-252e912f9677"), alt: "Motociclista en ruta con niebla" },
  { src: u("1690924821077-2e026e034023"), alt: "Moto acercándose en una ruta con niebla" },
  { src: u("1558980664-10e7170b5df9"), alt: "Motociclista inclinando en una curva" },
];

const FAN = [
  { r: -14, x: -4, y: 40 },
  { r: -6, x: -2, y: 10 },
  { r: 0, x: 0, y: 0 },
  { r: 6, x: 2, y: 10 },
  { r: 14, x: 4, y: 40 },
];

function Card({ img, i, progress }) {
  const f = FAN[i];
  const rotate = useTransform(progress, [0, 0.5], [0, f.r]);
  const x = useTransform(progress, [0, 0.5], ["0%", `${f.x * 8}%`]);
  const y = useTransform(progress, [0, 0.5], [0, f.y]);
  return (
    <motion.div className="intro__card" style={{ rotate, x, y, zIndex: i === 2 ? 5 : 5 - Math.abs(i - 2) }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} alt={img.alt} loading="lazy" />
    </motion.div>
  );
}

export default function Intro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <section className="intro" ref={ref}>
      <Reveal as="h2" className="intro__title">Un evento para <em>moteros</em></Reveal>
      <div className="intro__stack">
        {INTRO_IMGS.map((img, i) => (
          <Card key={img.src} img={img} i={i} progress={scrollYProgress} />
        ))}
      </div>
      <Reveal as="p" className="intro__text" delay={0.1}>Riders de todo el país para hablar de rutas,<br /> mecánica y <em>aventura</em>.</Reveal>
    </section>
  );
}
