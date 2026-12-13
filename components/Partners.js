const W = "https://upload.wikimedia.org/wikipedia/commons/";

const BRANDS = [
  { name: "Honda", img: W + "7/7b/Honda_Logo.svg", h: 44 },
  { name: "CFMoto", img: W + "f/f4/CFMOTO_Logo.svg", h: 26 },
  { name: "Voge", text: "VOGE" },
  { name: "Suzuki", img: W + "b/b9/Suzuki_logo_2025.svg", h: 26 },
  { name: "Moto Morbidelli", text: "MOTO MORBIDELLI", small: true },
];

const SUPPORT = [
  { name: "Gobierno de Mendoza", img: W + "9/92/Escudo_provincia_Mendoza_grande.svg", title: "Mendoza", sub: "Gobierno de la provincia" },
  { name: "Municipalidad de Maipú", img: W + "9/94/Escudo_de_Maip%C3%BA_%28Mendoza%29.svg", title: "Maipú", sub: "Municipalidad · Mendoza" },
  { name: "Moteros de Córdoba", badge: "MC", title: "Moteros", sub: "de Córdoba" },
];

function Brand({ b }) {
  return (
    <span className="partners__logo" title={b.name}>
      {b.img ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={b.img} alt={b.name} style={{ height: b.h }} loading="lazy" />
      ) : (
        <b className={`partners__word ${b.small ? "is-small" : ""}`}>{b.text}</b>
      )}
    </span>
  );
}

export default function Partners() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section className="partners" aria-label="Marcas y apoyos">
      <div className="partners__row">
        <p className="partners__label">Marcas presentes</p>
        <div className="partners__marquee">
          <div className="partners__track">
            {row.map((b, i) => <Brand key={i} b={b} />)}
          </div>
        </div>
      </div>
      <div className="partners__row">
        <p className="partners__label">Con el apoyo de</p>
        <div className="partners__support">
          {SUPPORT.map((s) => (
            <span className="partners__inst" key={s.name} title={s.name}>
              {s.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.img} alt={`Escudo ${s.name}`} loading="lazy" />
              ) : (
                <span className="partners__badge">{s.badge}</span>
              )}
              <span><strong>{s.title}</strong><small>{s.sub}</small></span>
            </span>
          ))}
        </div>
      </div>
      <p className="partners__note">Proyecto de portfolio: evento ficticio, sin afiliación ni patrocinio de las marcas e instituciones mostradas.</p>
    </section>
  );
}
