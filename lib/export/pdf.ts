import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

// La fuente estándar de jsPDF (Helvetica) no tiene el símbolo ₡ ni los espacios
// especiales que Intl usa como separador: se normalizan para que no salgan rotos.
function limpiar(valor: string | number): string | number {
  if (typeof valor !== "string") return valor;
  return valor.replace(/[\u00a0\u202f\u2009]/g, " ").replace(/₡\s?/g, "CRC ");
}

// Genera un PDF con título, fecha y una tabla; dispara la descarga en el browser.
export function exportarPDF(
  titulo: string,
  columnas: string[],
  filas: (string | number)[][],
  nombreArchivo: string,
) {
  const doc = new jsPDF();

  doc.setFontSize(14);
  doc.text(titulo, 14, 16);
  doc.setFontSize(10);
  doc.setTextColor(120);
  doc.text(`Generado: ${limpiar(new Date().toLocaleString("es-CR"))}`, 14, 22);

  autoTable(doc, {
    head: [columnas],
    body: filas.map((fila) => fila.map(limpiar)),
    startY: 28,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [2, 132, 199] },
  });

  doc.save(`${nombreArchivo}.pdf`);
}
