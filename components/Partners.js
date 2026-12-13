const W = "https://upload.wikimedia.org/wikipedia/commons/";

const BRANDS = [
  { name: "Honda", img: W + "7/7b/Honda_Logo.svg", h: 44 },
  { name: "CFMoto", img: W + "f/f4/CFMOTO_Logo.svg", h: 26 },
  { name: "Voge", text: "VOGE" },
  { name: "Suzuki", img: W + "b/b9/Suzuki_logo_2025.svg", h: 26 },
  { name: "Moto Morbidelli", text: "MOTO MORBIDELLI", small: true },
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
    <section className="partners" aria-label="Marcas presentes">
      <div className="partners__row">
        <p className="partners__label">Marcas presentes</p>
        <div className="partners__marquee">
          <div className="partners__track">
            {row.map((b, i) => <Brand key={i} b={b} />)}
          </div>
        </div>
      </div>
      <p className="partners__note">Proyecto de portfolio: evento ficticio, sin afiliación ni patrocinio de las marcas mostradas.</p>
    </section>
  );
}
