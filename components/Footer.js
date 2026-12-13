import { EVENT } from "./data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__big">{EVENT.name}</div>
      <div className="footer__row">
        <span>© {EVENT.year} {EVENT.name} · Evento ficticio para portfolio</span>
        <details className="credits">
          <summary>Créditos</summary>
          <div className="credits__box">
            Fotos: Unsplash y Pexels. Morbidelli T1002VX: <a href="https://commons.wikimedia.org/wiki/File:Morbidelli_T1002VX_2025.jpg">AVMOTO</a>. Voge 800 Rally: <a href="https://commons.wikimedia.org/wiki/File:Voge_800_Rally_Brno_2026.jpg">BRNO1991</a>. V-Strom 1050: <a href="https://commons.wikimedia.org/wiki/File:Suzuki_DL1050_V-Strom_XT.jpg">Maaj01</a>. Escudo de Maipú: <a href="https://commons.wikimedia.org/wiki/File:Escudo_de_Maip%C3%BA_(Mendoza).svg">Wikimedia Commons</a>. Licencia <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Logos de marcas: Wikimedia Commons; son marcas registradas de sus dueños.
          </div>
        </details>
        <nav>
          <a href="#motos">Motos</a>
          <a href="#oradores">Oradores</a>
          <a href="#agenda">Agenda</a>
          <a href="#entradas">Entradas</a>
        </nav>
      </div>
    </footer>
  );
}
