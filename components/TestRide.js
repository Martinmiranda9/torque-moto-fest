"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { BIKES } from "./data";
import { SectionHead, ease } from "./ui";

export default function TestRide() {
  const [bike, setBike] = useState(0);
  const b = BIKES[bike];

  return (
    <section className="ride" id="test-ride">
      <SectionHead
        badge="Test ride"
        title={<>Subite y <br />probala vos</>}
        text="Circuito de 12 km entre ripio y asfalto, con instructores y equipo incluido."
      />
      <div className="ride__panel">
        <div className="ride__bikes">
          {BIKES.map((m, i) => (
            <button key={m.model} className={`ride__bike ${i === bike ? "is-on" : ""}`} onClick={() => setBike(i)}>
              <span className="ride__dot" style={{ background: m.color }} />
              <span>
                <small>{m.brand}</small>
                <strong>{m.model}</strong>
              </span>
            </button>
          ))}
        </div>
        <div className="ride__picker">
          <AnimatePresence mode="wait">
            <motion.div key={b.model} className="ride__preview" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5, ease }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={b.img} alt={`${b.brand} ${b.model}`} loading="lazy" />
              {b.placeholder && <span className="ph">Foto ilustrativa</span>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
