"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { AGENDA } from "./data";
import { BuyButton, SectionHead, ease } from "./ui";

export default function Agenda() {
  const days = Object.keys(AGENDA);
  const [day, setDay] = useState(days[0]);
  return (
    <section className="agenda" id="agenda">
      <SectionHead badge="Qué y cuándo" title="Agenda" text="Dos días. Muchas rutas. Una sola pasión: andar." />
      <div className="agenda__bar">
        <div className="tabs" role="tablist">
          {days.map((d) => (
            <button key={d} role="tab" aria-selected={d === day} className={`tab ${d === day ? "is-on" : ""}`} onClick={() => setDay(d)}>
              {d === day && <motion.span layoutId="tabbg" className="tab__bg" transition={{ duration: 0.5, ease }} />}
              <span>{d}</span>
            </button>
          ))}
        </div>
        <BuyButton dark />
      </div>
      <AnimatePresence mode="wait">
        <motion.ol
          key={day}
          className="agenda__list"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.5, ease }}
        >
          {AGENDA[day].map((it, i) =>
            it.break ? (
              <li key={i} className="slot slot--break">{it.break}</li>
            ) : (
              <li key={i} className="slot">
                <div className="slot__time">
                  <span>{it.from}</span>
                  <span>{it.to}</span>
                </div>
                <div className="slot__body">
                  {it.type && <span className="slot__type">{it.type}</span>}
                  <h3>{it.title}</h3>
                  <p>{it.desc}</p>
                </div>
                <div className="slot__who">
                  {(it.who || []).map((w) => <span key={w} className="chip">{w}</span>)}
                </div>
              </li>
            )
          )}
        </motion.ol>
      </AnimatePresence>
    </section>
  );
}
