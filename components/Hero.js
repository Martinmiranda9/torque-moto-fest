"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { EVENT, MARQUEE, HERO_IMG } from "./data";
import { BuyButton, ease } from "./ui";

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee" aria-label={MARQUEE.join(" · ")}>
      <div className="marquee__track">
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k} aria-hidden={k === 1}>
            {items.map((t, i) => (
              <span key={i} className="marquee__item">{t}<i>✦</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Title({ className }) {
  return (
    <h1 className={className} >
      {EVENT.name.split("").map((c, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%" }}
          animate={{ y: "0%" }}
          transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.06 }}
        >
          {c}
        </motion.span>
      ))}
    </h1>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section className="hero" ref={ref}>
      <Marquee />
      <header className="nav">
        <motion.a href="#" className="logo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
          {EVENT.name.toUpperCase()}
        </motion.a>
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <BuyButton />
        </motion.div>
      </header>

      <div className="hero__stage">
        <motion.div
          className="hero__person"
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={HERO_IMG} alt="Dos motos trail en una ruta de montaña" />
        </motion.div>
        {/* Título con blend "difference" en color del fondo: queda negro sobre el pastel y claro sobre la foto */}
        <motion.div className="hero__title-wrap hero__title-wrap--blend" style={{ y: titleY }}>
          <Title className="hero__title" />
        </motion.div>
      </div>

      <motion.div
        className="hero__meta"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: 0.9 }}
      >
        <span>{EVENT.date}</span>
        <i className="hero__line" />
        <span className="hero__dot" />
        <span>{EVENT.year}</span>
        <i className="hero__line" />
        <span>{EVENT.city}</span>
      </motion.div>
    </section>
  );
}
