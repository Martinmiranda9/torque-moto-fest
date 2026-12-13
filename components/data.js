// Fotos: Unsplash/Pexels; Morbidelli, Voge y Suzuki: Wikimedia Commons (créditos en el footer). Las marcadas con placeholder: true
// NO muestran el modelo real: reemplazarlas por fotos de prensa oficiales de cada marca
// (con permiso) o por fotos propias del evento.
const u = (id, w = 1600, extra = "") =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85${extra}`;

export const EVENT = {
  name: "Torque",
  date: "14/15.03",
  dateLong: "14 mar - 15 mar, 2027",
  year: "2027",
  city: "Mendoza",
  hours: "09:00 - 21:00",
  venue: "Predio La Recta", // ficticio
  address: "Ruta 7 km 1032, Mendoza", // ficticio
};

export const MARQUEE = [
  "Entradas early bird disponibles",
  "Cupos limitados para test ride",
  "Te esperamos en Mendoza",
];

export const HERO_IMG = "https://images.unsplash.com/photo-1666907418714-1b5f85aaf146?auto=format&w=2400&q=85";
export const INTRO_IMG = u("1690924821089-252e912f9677", 900, "&h=1100");
export const ABOUT_IMG = u("1690924821090-01fbac3d0d87", 2000, "&h=1000");

export const BIKES = [
  {
    brand: "Moto Morbidelli",
    model: "T1002VX",
    tag: "Trail V-Twin",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Morbidelli_T1002VX_2025.jpg",
    placeholder: false,
    specs: [
      ["Motor", "V2, 4T, refrigeración líquida"],
      ["Cilindrada", "997 cc"],
      ["Torque", "89 Nm @ 5.250 rpm"],
      ["Tanque", "20 L"],
    ],
    color: "#f4b79a",
  },
  {
    brand: "CFMoto",
    model: "450MT",
    tag: "Adventure liviana",
    img: "https://images.pexels.com/photos/36352937/pexels-photo-36352937.jpeg?auto=compress&cs=tinysrgb&w=1600",
    placeholder: true,
    specs: [
      ["Motor", "Bicilíndrico paralelo, DOHC"],
      ["Cilindrada", "449 cc"],
      ["Potencia", "43,6 hp @ 8.500 rpm"],
      ["Llantas", "21\" / 18\" rayos"],
    ],
    color: "#b9d7c4",
  },
  {
    brand: "Honda",
    model: "Africa Twin",
    tag: "CRF1100L",
    img: u("1671769361946-ebe3f6b433ea", 1600, "&h=1100"),
    placeholder: false,
    specs: [
      ["Motor", "Bicilíndrico paralelo Unicam"],
      ["Cilindrada", "1.083 cc"],
      ["Cigüeñal", "270°"],
      ["Llantas", "21\" / 18\" rayos"],
    ],
    color: "#c9c3ef",
  },
  {
    brand: "Voge",
    model: "800 Rally",
    tag: "DS800X Rally",
    img: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Voge_800_Rally_Brno_2026.jpg",
    placeholder: false,
    specs: [
      ["Motor", "Bicilíndrico 270°, DOHC"],
      ["Cilindrada", "798 cc"],
      ["Potencia", "95 CV @ 9.500 rpm"],
      ["Tanque", "24 L"],
    ],
    color: "#f2d48b",
  },
  {
    brand: "Suzuki",
    model: "V-Strom 1050",
    tag: "Adventure touring",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/a7/Suzuki_DL1050_V-Strom_XT.jpg",
    placeholder: false,
    specs: [
      ["Motor", "V-Twin 90°, DOHC"],
      ["Cilindrada", "1.037 cc"],
      ["Peso", "242 kg en orden de marcha"],
      ["Tanque", "20 L"],
    ],
    color: "#a9c9e8",
  },
];

// Nombres ficticios. Fotos de Unsplash.
export const SPEAKERS = [
  { name: "Lucas Ferrero", role: "Piloto de rally raid", img: u("1785807047383-d6d286b7594b", 700, "&h=900") },
  { name: "Tomás Aguirre", role: "Viajero · 120.000 km en trail", img: u("1761638196352-67aff5c7c3d3", 700, "&h=900") },
  { name: "Valentín Ruiz", role: "Instructor de off-road", img: u("1624878436089-bc8dfc84b6d7", 700, "&h=900") },
  { name: "Joaquín Peralta", role: "Mecánico jefe de boxes", img: u("1694881227503-ddc502d4b4cc", 700, "&h=900") },
  { name: "Mateo Sosa", role: "Fotógrafo de aventura", img: u("1785807047387-423f3e00a030", 700, "&h=900") },
  { name: "Diego Lombardi", role: "Periodista de motos", img: u("1788979150525-58326beb67eb", 700, "&h=900") },
];

export const AGENDA = {
  "Día 1": [
    { from: "09:00", to: "09:30", title: "Apertura de puertas", desc: "Retirá tu credencial, café de especialidad y primera vuelta por los stands.", type: null },
    { from: "09:30", to: "10:00", title: "Bienvenida", desc: "Arrancamos motores: qué vas a ver estos dos días y cómo funcionan los turnos de test ride.", type: "Introducción" },
    { from: "10:00", to: "11:00", title: "Trail sin fronteras: cruzar los Andes en dos ruedas", desc: "Rutas, permisos, clima y todo lo que aprendimos cruzando a Chile por pasos de altura.", type: "Charla principal", who: ["Tomás Aguirre", "Mateo Sosa"] },
    { from: "11:00", to: "12:00", title: "V-Twin vs. bicilíndrico paralelo", desc: "Qué cambia en la manejabilidad, el consumo y el mantenimiento. Con las motos del evento en el escenario.", type: "Panel", who: ["Joaquín Peralta", "Diego Lombardi"] },
    { break: "Almuerzo y asado" },
    { from: "13:30", to: "18:00", title: "Test ride · Turnos A", desc: "Circuito mixto ripio + asfalto de 12 km con instructores. Turnos de 30 minutos.", type: "Test ride" },
    { from: "18:30", to: "21:00", title: "Fogón y música en vivo", desc: "Cerveza artesanal, food trucks y charlas sin escenario.", type: "Afterparty" },
  ],
  "Día 2": [
    { from: "09:00", to: "10:00", title: "Técnica off-road para principiantes", desc: "Postura, uso del embrague y frenado en ripio. Clínica práctica con cupos limitados.", type: "Workshop", who: ["Valentín Ruiz"] },
    { from: "10:00", to: "11:00", title: "Del Dakar a la ruta 40", desc: "Lo que un piloto de rally raid aprendió sobre preparación física, navegación y mente fría.", type: "Charla principal", who: ["Lucas Ferrero"] },
    { from: "11:00", to: "12:30", title: "Test ride · Turnos B", desc: "Segunda tanda de turnos para todos los modelos del evento.", type: "Test ride" },
    { break: "Almuerzo" },
    { from: "14:00", to: "15:00", title: "Equipaje, cuidado y mecánica en ruta", desc: "Kit de herramientas mínimo, pinchaduras y arreglos rápidos lejos del taller.", type: "Workshop", who: ["Joaquín Peralta"] },
    { from: "15:00", to: "16:00", title: "Cierre: la ruta es el destino", desc: "Charla de cierre y sorteo de un viaje guiado por la Patagonia.", type: "Charla de cierre", who: ["Diego Lombardi"] },
  ],
};

export const FAQ = [
  ["¿Necesito carnet para el test ride?", "Sí, licencia vigente categoría A (motos) y casco propio o del evento. El equipo completo se presta en el box."],
  ["¿Puedo ir sin hacer el test ride?", "Sí. La entrada General incluye todas las charlas, stands y el fogón. El test ride se reserva aparte."],
  ["¿Puedo ir con mi moto?", "Claro. Hay estacionamiento exclusivo y cuidado para motos de asistentes."],
  ["¿Las charlas se graban?", "Sí, las charlas principales quedan disponibles para quienes tengan entrada."],
  ["¿Puedo transferir mi entrada?", "Sí, hasta 48 horas antes del evento desde el mail de confirmación."],
];
