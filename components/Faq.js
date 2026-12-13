"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FAQ, EVENT } from "./data";
import { SectionHead, ease } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq">
      <SectionHead badge="¿Dudas?" title="Tenemos respuestas" text="Carnet, equipo, entradas y todo lo que te puedas preguntar." />
      <div className="faq__list">
        {FAQ.map(([q, a], i) => (
          <div key={q} className={`faq__item ${open === i ? "is-open" : ""}`}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span>{q}</span>
              <i>{open === i ? "−" : "+"}</i>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                  <p>{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <div className="venue">
        <span className="badge">Lugar</span>
        <h3>{EVENT.venue}</h3>
        <p>{EVENT.address}</p>
      </div>
    </section>
  );
}
