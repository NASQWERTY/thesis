// Generates the fictitious supplier proposals (one-page PDFs) used in the Arbitrum Sepolia demo
// (docs/demo/guion-sepolia.md).
//
//   node docs/demo/make-proposals.mjs   → docs/demo/propuestas/*.pdf
import { writeProposals } from "./proposal-pdf.mjs";

const PROPOSALS = [
  {
    file: "porton-electricidad-serrana.pdf",
    supplier: "electricidad",
    number: "ES-2026-0412",
    issue: "Reparación del portón vehicular",
    items: [
      "Diagnóstico del motor y del tablero de control del portón.",
      "Reemplazo de la placa de control y de los finales de carrera.",
      "Ajuste de cadena, guías y sensores de seguridad (fotocélulas).",
      "Programación de 2 controles remotos nuevos.",
      "Prueba de funcionamiento con la administración.",
    ],
    term: "5 días hábiles desde la adjudicación.",
    warranty: "6 meses sobre mano de obra y repuestos.",
    amount: "0,0025",
  },
  {
    file: "porton-ascensores-andinos.pdf",
    supplier: "ascensores",
    number: "AA-2026-0098",
    issue: "Reparación del portón vehicular",
    items: [
      "Reemplazo completo del motor por un equipo nuevo de 1/2 HP.",
      "Instalación de tablero de control con batería de respaldo.",
      "Reemplazo de fotocélulas y semáforo de salida.",
      "Programación de 4 controles remotos.",
      "Capacitación al encargado del edificio.",
    ],
    term: "10 días hábiles desde la adjudicación.",
    warranty: "12 meses sobre el equipo completo.",
    amount: "0,0028",
  },
  {
    file: "pintura-pinturas-del-sur.pdf",
    supplier: "pinturas",
    number: "PS-2026-1187",
    issue: "Pintura del hall del edificio 2",
    items: [
      "Protección de pisos, carpinterías y artefactos.",
      "Lijado, reparación de fisuras y enduido completo de paredes.",
      "Fijador y dos manos de látex lavable de primera calidad.",
      "Esmalte sintético en zócalos y marcos.",
      "Limpieza final de obra.",
    ],
    term: "7 días hábiles, sin interrumpir el acceso al edificio.",
    warranty: "24 meses sobre la terminación.",
    amount: "0,0019",
  },
  {
    file: "pintura-electricidad-serrana.pdf",
    supplier: "electricidad",
    number: "ES-2026-0415",
    issue: "Pintura del hall del edificio 2",
    items: [
      "Retoque de fisuras visibles.",
      "Una mano de látex interior estándar en paredes.",
      "Limpieza final.",
    ],
    term: "4 días hábiles.",
    warranty: "6 meses.",
    amount: "0,0015",
  },
  {
    file: "ascensores-ascensores-andinos.pdf",
    supplier: "ascensores",
    number: "AA-2026-0101",
    issue: "Mantenimiento de ascensores",
    items: [
      "Mantenimiento preventivo mensual de los 3 ascensores durante 6 meses.",
      "Lubricación, ajuste de frenos y revisión de cables de tracción.",
      "Inspección de puertas, botoneras y sistema de emergencia.",
      "Libro de mantenimiento al día y certificado municipal.",
      "Atención de urgencias las 24 horas.",
    ],
    term: "Inicio inmediato; contrato por 6 meses.",
    warranty: "Incluida durante la vigencia del contrato.",
    amount: "0,0020",
  },
  {
    file: "luminarias-electricidad-serrana.pdf",
    supplier: "electricidad",
    number: "ES-2026-0420",
    issue: "Cambio de luminarias del estacionamiento",
    items: [
      "Retiro de 24 luminarias fluorescentes existentes.",
      "Provisión e instalación de 24 luminarias LED de 40 W.",
      "Sensores de movimiento en los 2 accesos.",
      "Disposición de los tubos retirados en punto limpio.",
    ],
    term: "3 días hábiles.",
    warranty: "24 meses sobre las luminarias.",
    amount: "0,0009",
  },
];


await writeProposals(PROPOSALS, "Córdoba, 3 de noviembre de 2026", new URL("./propuestas/", import.meta.url));
