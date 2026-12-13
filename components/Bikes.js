"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BIKES } from "./data";
import { SectionHead } from "./ui";

function BikeCard({ bike, i, total, progress }) {
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, 1 - (total - i) * 0.04]);
  return (
    <div className="bike" style={{ top: `calc(12vh + ${i * 28}px)` }}>
      <motion.article className="bike__card" style={{ scale, background: bike.color }}>
        <div className="bike__info">
          <span className="bike__index">0{i + 1} / 0{total}</span>
          <p className="bike__brand">{bike.brand}</p>
          <h3 className="bike__model">{bike.model}</h3>
          <p className="bike__tag">{bike.tag}</p>
          <dl className="bike__specs">
            {bike.specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#test-ride" className="pill pill--dark">Probala en el test ride →</a>
        </div>
        <div className="bike__media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bike.img} alt={`${bike.brand} ${bike.model}`} loading="lazy" />
          {bike.placeholder && <span className="ph">Foto ilustrativa · reemplazar por foto oficial</span>}
        </div>
      </motion.article>
    </div>
  );
}

export default function Bikes() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="bikes" id="motos">
      <SectionHead
        badge="Marcas y modelos"
        title={<>Las protagonistas <br />del evento</>}
        text="Cinco trail con personalidades muy distintas. Mirá las fichas y probalas en el circuito de test ride."
      />
      <div className="bikes__stack" ref={ref}>
        {BIKES.map((b, i) => (
          <BikeCard key={b.model} bike={b} i={i} total={BIKES.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
