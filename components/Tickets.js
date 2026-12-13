"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { EVENT } from "./data";
import { BuyButton, Reveal } from "./ui";

function Pass({ tier, price, perks, accent, gate, row, seat }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 });
  return (
    <motion.div
      className="pass"
      style={{ rotateX: rx, rotateY: ry, "--accent": accent }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      <div className="pass__top">
        <span className="pass__name">{EVENT.name.toUpperCase()}</span>
        <span>/</span><span>{EVENT.date.replace("/", " - ")}</span>
        <span>/</span><span>{EVENT.city.toUpperCase()}</span>
      </div>
      <div className="pass__tier">{tier}</div>
      <ul className="pass__perks">{perks.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="pass__cut" />
      <div className="pass__bottom">
        <div><small>BOX</small><b>{gate}</b></div>
        <div><small>FILA</small><b>{row}</b></div>
        <div><small>LUGAR</small><b>{seat}</b></div>
        <div className="pass__price"><small>DESDE</small><b>{price}</b></div>
      </div>
    </motion.div>
  );
}

export default function Tickets() {
  return (
    <section className="tickets" id="entradas">
      <Reveal as="h2" className="tickets__title">Asegurá tu lugar</Reveal>
      <Reveal as="p" className="tickets__text" delay={0.05}>
        Cupos limitados, sobre todo para el test ride. <br />Precios de ejemplo (evento demo).
      </Reveal>
      <div className="tickets__row">
        <Reveal delay={0.1}>
          <Pass tier="General" price="$ 45.000" accent="#c9c3ef" gate="01" row="08" seat="32"
            perks={["Acceso a todas las charlas", "Stands y exhibición de motos", "Fogón y música en vivo"]} />
        </Reveal>
        <Reveal delay={0.2}>
          <Pass tier="Test Ride Pass" price="$ 79.000" accent="#f4b79a" gate="02" row="16" seat="24"
            perks={["Todo lo de General", "2 turnos de test ride", "Clínica off-road + equipo"]} />
        </Reveal>
      </div>
      <Reveal delay={0.2} className="tickets__cta"><BuyButton label="Comprar entradas" /></Reveal>
    </section>
  );
}
