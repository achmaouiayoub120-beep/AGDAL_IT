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
  const report = portalRepository.getReport(session, id);
  if (!report) {
    return NextResponse.json({ error: "Rapport introuvable" }, { status: 404 });
  }

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawRectangle({ x: 0, y: 740, width: 595, height: 102, color: rgb(0.01, 0.07, 0.16) });
  page.drawText("AGDAL IT — RAPPORT CLIENT (DÉMONSTRATION)", {
    x: 42,
    y: 795,
    size: 16,
    font: bold,
    color: rgb(0.95, 0.71, 0.27),
  });
  page.drawText("La confiance comme infrastructure. | Portail Client AGDAL IT", {
    x: 42,
    y: 770,
    size: 10,
    font: regular,
    color: rgb(0.85, 0.9, 0.96),
  });

  const lines = [
    `Titre : ${report.title}`,
    `Catégorie : ${report.category}`,
    `Date : ${report.date}`,
    report.score !== undefined ? `Indice mesuré : ${report.score} / 100` : "",
    `Client : ${session.name}`,
    "",
    `Synthèse : ${report.summary}`,
    "",
    "Rappel méthodologique : Les rapports BabScan sont réalisés de façon non intrusive sur périmètre autorisé.",
  ].filter(Boolean);

  let y = 690;
  for (const line of lines) {
    page.drawText(toWinAnsiSafe(line), { x: 42, y, size: 11, font: regular, color: rgb(0.1, 0.14, 0.22), maxWidth: 510 });
    y -= 28;
  }

  const bytes = await pdfDoc.save();
  return new NextResponse(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="AGDAL-IT-${report.id}.pdf"`,
    },
  });
}
