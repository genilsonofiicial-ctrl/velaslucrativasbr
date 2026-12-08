import { useEffect, useMemo, useState } from "react";
import { FileDown, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { renderArtCanvas, type ArtImage, type ArtTransform } from "@/lib/art-render";
import { MSG_TOO_BIG_FOR_SHEET, SHEETS, layoutSheet, type Sheet } from "@/lib/candle";
import { deliverFile } from "@/lib/download";
import { buildSheetPdf } from "@/lib/pdf";

/** iPhones não desenham imagens acima de ~16 milhões de pixels (mesmo limite do StepExport). */
const MAX_PIXELS = 16_000_000;

interface Props {
  image: ArtImage;
  transform: ArtTransform;
  artW: number;
  artH: number;
  sheet: Sheet;
  printerMarginCm: number;
  cutMarks: boolean;
  canDownload: boolean;
  filename: string;
  onDownloaded: () => void;
}

/** Folha com várias estampas: download sem cobrança e sem desconto de exportação nesta fase. */
export function SheetLayoutBlock({ image, transform, artW, artH, sheet, printerMarginCm, cutMarks, canDownload, filename, onDownloaded }: Props) {
  const layout = useMemo(() => layoutSheet(artW, artH, sheet, printerMarginCm), [artW, artH, sheet, printerMarginCm]);
  const [filled, setFilled] = useState<boolean[]>(() => layout.slots.map(() => true));
  const [thumb, setThumb] = useState<string | null>(null);
  const [pdf, setPdf] = useState<Blob | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Blob | null>(null);

  useEffect(() => setFilled(layout.slots.map(() => true)), [layout]);

  const used = filled.filter(Boolean).length;

  useEffect(() => {
    if (!layout.count) return;
    try {
      const c = renderArtCanvas(image, artW, artH, transform, 40, "#ffffff");
      setThumb(c.toDataURL("image/jpeg", 0.7));
    } catch { setThumb(null); }
  }, [image, artW, artH, transform, layout.count]);

  useEffect(() => {
    if (!layout.count || used === 0) { setPdf(null); return; }
    let cancelled = false;
    setPreparing(true);
    setError(null);
    const t = setTimeout(async () => {
      try {
        const dpi = Math.min(300, Math.floor(Math.sqrt(MAX_PIXELS / ((artW / 2.54) * (artH / 2.54)))));
        const canvas = renderArtCanvas(image, artW, artH, transform, dpi, "#ffffff");
        const blob = await buildSheetPdf({ artCanvas: canvas, artW, artH, sheet, printerMarginCm, cutMarks, layout, filled });
        if (!cancelled) setPdf(blob);
      } catch {
        if (!cancelled) setError("Não foi possível preparar a folha. Tente de novo.");
      } finally {
        if (!cancelled) setPreparing(false);
      }
    }, 300);
    return () => { cancelled = true; clearTimeout(t); };
  }, [image, artW, artH, transform, sheet, printerMarginCm, cutMarks, layout, filled, used]);

  const page = layout.orientation === "portrait" ? SHEETS[sheet] : { w: SHEETS[sheet].h, h: SHEETS[sheet].w };
  const orientationText = layout.orientation === "portrait" ? "em pé" : "deitada";

  async function download() {
    if (!pdf || !canDownload) return;
    if (matchMedia("(pointer: coarse)").matches) setPending(pdf);
    else await deliverFile(pdf, filename);
    onDownloaded();
  }

  return (
    <div className="rounded-2xl border-2 border-border p-4">
      <p className="font-semibold text-primary">Folha com várias estampas</p>
      {layout.count === 0 ? (
        <p className="mt-1 text-sm text-muted-foreground">{MSG_TOO_BIG_FOR_SHEET}</p>
      ) : (
        <>
          <p className="mt-1 text-sm text-muted-foreground" aria-live="polite">
            Cabem {layout.count} {layout.count === 1 ? "estampa" : "estampas"} nesta folha ({SHEETS[sheet].label} {orientationText}).
          </p>
          <div className="mx-auto mt-4 max-w-xs">
            <svg viewBox={`0 0 ${page.w} ${page.h}`} className="w-full rounded-md bg-white shadow-sm" role="group" aria-label="Prévia da folha">
              <rect x={printerMarginCm} y={printerMarginCm} width={page.w - 2 * printerMarginCm} height={page.h - 2 * printerMarginCm} fill="none" stroke="#d4a94c" strokeWidth={0.05} strokeDasharray="0.3 0.2" />
              {layout.slots.map((s, i) => (
                <g key={i} role="button" tabIndex={0} aria-pressed={filled[i] ?? false} aria-label={`Encaixe ${i + 1}`} className="cursor-pointer outline-hidden"
                  onClick={() => setFilled(f => f.map((v, j) => (j === i ? !v : v)))}
                  onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFilled(f => f.map((v, j) => (j === i ? !v : v))); } }}>
                  {filled[i] && thumb ? (
                    layout.rotated ? (
                      <image href={thumb} x={0} y={0} width={s.h} height={s.w} preserveAspectRatio="none" transform={`translate(${s.x + s.w} ${s.y}) rotate(90)`} />
                    ) : (
                      <image href={thumb} x={s.x} y={s.y} width={s.w} height={s.h} preserveAspectRatio="none" />
                    )
                  ) : null}
                  <rect x={s.x} y={s.y} width={s.w} height={s.h} fill={filled[i] ? "transparent" : "#fff8ec"} stroke="#4e0d1a" strokeWidth={0.04} />
                </g>
              ))}
            </svg>
          </div>
          <p className="mt-2 text-center text-sm text-muted-foreground">Toque num encaixe para esvaziar ou preencher.</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium">{used} de {layout.count} encaixes usados</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => setFilled(layout.slots.map(() => true))} disabled={used === layout.count}>Preencher todos</Button>
              <Button variant="gold" onClick={() => void download()} disabled={!canDownload || preparing || !pdf || used === 0}>
                {preparing ? <Loader2 className="animate-spin" /> : <FileDown />} Baixar folha (PDF)
              </Button>
            </div>
          </div>
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
          {pending && <Button variant="gold" className="mt-3 w-full" onClick={() => { void deliverFile(pending, filename); setPending(null); }}>Salvar folha</Button>}
        </>
      )}
    </div>
  );
}
