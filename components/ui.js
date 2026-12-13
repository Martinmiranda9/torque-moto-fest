"use client";
import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

export function TicketIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3 7.5V6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v1.5a2.5 2.5 0 0 0 0 5V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5.5a2.5 2.5 0 0 0 0-5Z" />
      <path d="M9 5v14" strokeDasharray="2 2" />
    </svg>
  );
}

export function BuyButton({ label = "Comprar entradas", dark = false, href = "#entradas" }) {
  return (
    <a href={href} className={`buy ${dark ? "buy--dark" : ""}`}>
      <span className="buy__icon"><TicketIcon /></span>
      <span className="buy__label">{label}</span>
    </a>
  );
}

export function Reveal({ children, delay = 0, y = 40, className, as = "div" }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </M>
  );
}

export function SectionHead({ badge, title, text, center = true }) {
  return (
    <div className={`shead ${center ? "shead--center" : ""}`}>
      <Reveal><span className="badge">{badge}</span></Reveal>
      <Reveal delay={0.05} as="h2" className="shead__title">{title}</Reveal>
      {text && <Reveal delay={0.1} as="p" className="shead__text">{text}</Reveal>}
    </div>
  );
}
