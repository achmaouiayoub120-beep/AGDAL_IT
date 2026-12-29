import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { getCurrentSession } from "@/lib/auth/session";
import { portalRepository } from "@/lib/repositories/portal-repo";

function toWinAnsiSafe(text: string): string {
  return text.replace(/[\u202F\u00A0]/g, " ").replace(/[^\x20-\xFF\u20AC\u2018-\u201E\u2026\u2013\u2014\u0152\u0153]/g, "-");
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getCurrentSession();
  if (!session) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  const invoice = portalRepository.getInvoice(session, id);
  if (!invoice) {
    return NextResponse.json({ error: "Facture introuvable" }, { status: 404 });
  }

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawRectangle({ x: 0, y: 740, width: 595, height: 102, color: rgb(0.01, 0.07, 0.16) });
  page.drawText("AGDAL IT — FACTURE DE DÉMONSTRATION", {
    x: 42,
    y: 795,
    size: 16,
    font: bold,
    color: rgb(0.95, 0.71, 0.27),
  });
  page.drawText("La confiance comme infrastructure. | El Jadida, Maroc", {
    x: 42,
    y: 770,
    size: 10,
    font: regular,
    color: rgb(0.85, 0.9, 0.96),
  });

  const formattedAmount = invoice.amountDh.toLocaleString("fr-FR").replace(/[\u202F\u00A0]/g, " ");
  const lines = [
    `Numéro : ${invoice.number}`,
    `Date d'émission : ${invoice.date}`,
    `Statut : ${invoice.status}`,
    `Client : ${session.name} (${session.email})`,
    `Objet : ${invoice.label}`,
    `Montant total : ${formattedAmount} DH HT`,
    "",
    "Mention : Document généré à titre de démonstration dans le cadre de l'Espace Client AGDAL IT.",
  ];

  let y = 690;
  for (const line of lines) {
    page.drawText(toWinAnsiSafe(line), { x: 42, y, size: 11, font: regular, color: rgb(0.1, 0.14, 0.22) });
    y -= 26;
  }

  const bytes = await pdfDoc.save();
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="AGDAL-IT-${invoice.number.replace("#", "")}.pdf"`,
    },
  });
}
