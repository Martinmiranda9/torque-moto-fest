"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { EVENT } from "./data";
import { ease } from "./ui";

export default function InfoBar() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    setShow(v > window.innerHeight * 0.9 && v < max - 400);
  });
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="infobar" initial={{ y: 120, x: "-50%" }} animate={{ y: 0, x: "-50%" }} exit={{ y: 120, x: "-50%" }} transition={{ duration: 0.6, ease }}>
          <div><b>{EVENT.dateLong}</b><span>{EVENT.hours}</span></div>
          <div><b>{EVENT.venue}</b><span>{EVENT.address}</span></div>
          <a href="#entradas" className="pill pill--light">Comprar entradas</a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
