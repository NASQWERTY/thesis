// Generates the fictitious supplier proposals (one-page PDFs) for the December demo
// (docs/demo/demo-diciembre/guion.md): issue #6, repair of the water booster pump.
//
//   node docs/demo/demo-diciembre/make-proposals.mjs   → docs/demo/demo-diciembre/propuestas/*.pdf
import { writeProposals } from "../proposal-pdf.mjs";

const ISSUE = "Reparación de la bomba presurizadora de agua";

const PROPOSALS = [
  {
    file: "bomba-electricidad-serrana.pdf",
    supplier: "electricidad",
    number: "ES-2026-0517",
    issue: ISSUE,
    items: [
      "Desarme de la bomba y diagnóstico del motor y del cuerpo hidráulico.",
      "Rebobinado del motor eléctrico y cambio del capacitor de arranque.",
      "Reemplazo del sello mecánico y de los dos rodamientos.",
      "Reemplazo del presostato y ajuste de las presiones de arranque y corte.",
      "Prueba de funcionamiento a caudal máximo con la administración.",
    ],
    term: "3 días hábiles desde la adjudicación.",
    warranty: "6 meses sobre mano de obra y repuestos.",
    amount: "0,0006",
  },
  {
    file: "bomba-ascensores-andinos.pdf",
    supplier: "ascensores",
    number: "AA-2026-0133",
    issue: ISSUE,
    items: [
      "Retiro de la bomba existente y entrega del equipo viejo al consorcio.",
      "Provisión e instalación de una bomba presurizadora nueva de 1,5 HP.",
      "Tablero con variador de velocidad: arranque suave y menor consumo.",
      "Tanque hidroneumático nuevo de 100 litros y válvulas de retención.",
      "Puesta en marcha y capacitación al encargado del edificio.",
    ],
    term: "7 días hábiles desde la adjudicación.",
    warranty: "24 meses sobre el equipo completo.",
    amount: "0,00095",
  },
  {
    file: "bomba-pinturas-del-sur.pdf",
    supplier: "pinturas",
    number: "PS-2026-1244",
    issue: ISSUE,
    items: [
      "Cambio del sello mecánico y de los rodamientos (técnico mecánico asociado).",
      "Ajuste del presostato existente.",
      "Tratamiento antióxido y pintura epoxi de la bomba y las cañerías de la sala.",
      "Impermeabilización del piso de la sala de bombas.",
    ],
    term: "5 días hábiles desde la adjudicación.",
    warranty: "6 meses sobre la reparación; 24 meses sobre la pintura.",
    amount: "0,0008",
  },
];

await writeProposals(PROPOSALS, "Córdoba, 18 de diciembre de 2026", new URL("./propuestas/", import.meta.url));
