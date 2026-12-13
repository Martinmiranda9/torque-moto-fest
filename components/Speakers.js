"use client";
import { motion } from "framer-motion";
import { SPEAKERS } from "./data";
import { SectionHead, ease } from "./ui";

export default function Speakers() {
  return (
    <section className="speakers" id="oradores">
      <SectionHead
        badge="Oradores"
        title={<>Que hablen los que <br />tienen kilómetros</>}
        text="Pilotos, viajeros, mecánicos y periodistas que viven arriba de la moto."
      />
      <div className="speakers__grid">
        {SPEAKERS.map((s, i) => (
          <motion.figure
            key={s.name}
            className={`speaker ${i % 3 === 1 ? "speaker--low" : ""}`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease, delay: (i % 3) * 0.1 }}
          >
            <div className="speaker__photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt={s.name} loading="lazy" />
              <span className="speaker__tint" />
            </div>
            <figcaption>
              <strong>{s.name}</strong>
              <span>{s.role}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
