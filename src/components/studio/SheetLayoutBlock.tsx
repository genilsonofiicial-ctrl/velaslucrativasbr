import { useEffect, useMemo, useState } from "react";
import { FileDown, Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { renderArtCanvas, type ArtImage, type ArtTransform } from "@/lib/art-render";
import { MSG_TOO_BIG_FOR_SHEET, SHEETS, extraCopiesFit, formatCm, packSheet, type Sheet } from "@/lib/candle";
import { deliverFile } from "@/lib/download";
import { buildSheetPdf } from "@/lib/pdf";
import { useSheetStore } from "@/stores/sheet";

/** iPhones não desenham imagens acima de ~16 milhões de pixels; dividimos esse limite entre as estampas. */
const MAX_PIXELS = 16_000_000;
const ITEM_PIXELS = 4_000_000;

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


/** Folha com várias estampas (tamanhos diferentes): download sem cobrança e sem desconto de exportação nesta fase. */
export function SheetLayoutBlock({ image, transform, artW, artH, sheet, printerMarginCm, cutMarks, canDownload, filename, onDownloaded }: Props) {
  const items = useSheetStore(s => s.items);
  const addItem = useSheetStore(s => s.add);
  const removeItem = useSheetStore(s => s.remove);
  const [pdf, setPdf] = useState<Blob | null>(null);
  const [preparing, setPreparing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<Blob | null>(null);

  const sizes = useMemo(() => items.map(i => ({ w: i.w, h: i.h })), [items]);
  const pack = useMemo(() => packSheet(sizes, sheet, printerMarginCm), [sizes, sheet, printerMarginCm]);
  const moreFit = useMemo(() => extraCopiesFit(sizes, artW, artH, sheet, printerMarginCm), [sizes, artW, artH, sheet, printerMarginCm]);
  const aloneFit = packSheet([{ w: artW, h: artH }], sheet, printerMarginCm).fits;

  function add() {
    if (!moreFit) { toast.error("Esta estampa não cabe mais nesta folha."); return; }
    try {
      const budget = Math.min(ITEM_PIXELS, MAX_PIXELS / (items.length + 1));
      const dpi = Math.min(300, Math.floor(Math.sqrt(budget / ((artW / 2.54) * (artH / 2.54)))));
      const canvas = renderArtCanvas(image, artW, artH, transform, dpi, "#ffffff");
      const thumb = renderArtCanvas(image, artW, artH, transform, 40, "#ffffff").toDataURL("image/jpeg", 0.7);
      addItem({ w: artW, h: artH, canvas, thumb });
      toast.success("Estampa adicionada à folha. Volte às etapas para escolher outra.");
    } catch {
      toast.error("Não foi possível adicionar a estampa. Tente de novo.");
    }
  }

  useEffect(() => {
    if (!items.length || !pack.fits) { setPdf(null); return; }
    let cancelled = false;
    setPreparing(true);
    setError(null);
    const t = setTimeout(async () => {
      try {
        const blob = await buildSheetPdf({
          sheet, orientation: pack.orientation, printerMarginCm, cutMarks,
          items: pack.placements.map(p => ({ ...p, canvas: items[p.index]!.canvas })),
        });
        if (!cancelled) setPdf(blob);
      } catch {
        if (!cancelled) setError("Não foi possível preparar a folha. Tente de novo.");
      } finally {
        if (!cancelled) setPreparing(false);
      }
    }, 300);
    return () => { cancelled = true; clearTimeout(t); };
  }, [items, pack, sheet, printerMarginCm, cutMarks]);

  const page = pack.orientation === "portrait" ? SHEETS[sheet] : { w: SHEETS[sheet].h, h: SHEETS[sheet].w };
  const orientationText = pack.orientation === "portrait" ? "em pé" : "deitada";

  async function download() {
    if (!pdf || !canDownload) return;
    if (matchMedia("(pointer: coarse)").matches) setPending(pdf);
    else await deliverFile(pdf, filename);
    onDownloaded();
  }

  return (
    <div className="rounded-2xl border-2 border-border p-4">
      <p className="font-semibold text-primary">Folha com várias estampas</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Ajuste a estampa nas etapas anteriores e adicione. Troque a arte ou as medidas e adicione outra.
      </p>
      {!aloneFit ? (
        <p className="mt-2 text-sm text-destructive">{MSG_TOO_BIG_FOR_SHEET}</p>
      ) : (
        <p className="mt-2 text-sm" aria-live="polite">
          Estampa atual: {formatCm(artW)} × {formatCm(artH)} cm · ainda {moreFit === 1 ? "cabe 1 cópia" : `cabem ${moreFit} cópias`} nesta folha.
        </p>
      )}
      <Button variant="gold" className="mt-3" onClick={add} disabled={!aloneFit || moreFit === 0}>
        <Plus /> {items.length ? "Adicionar outra estampa" : `Adicionar à folha ${SHEETS[sheet].label}`}
      </Button>

      {items.length > 0 && (
        <>
          <div className="mx-auto mt-4 max-w-xs">
            <svg viewBox={`0 0 ${page.w} ${page.h}`} className="w-full rounded-md bg-white shadow-sm" role="img" aria-label={`Prévia da folha ${SHEETS[sheet].label} ${orientationText}`}>
              <rect x={printerMarginCm} y={printerMarginCm} width={page.w - 2 * printerMarginCm} height={page.h - 2 * printerMarginCm} fill="none" stroke="#d4a94c" strokeWidth={0.05} strokeDasharray="0.3 0.2" />
              {pack.placements.map(p => {
                const it = items[p.index]!;
                return (
                  <g key={it.id}>
                    {p.rotated ? (
                      <image href={it.thumb} x={0} y={0} width={p.h} height={p.w} preserveAspectRatio="none" transform={`translate(${p.x + p.w} ${p.y}) rotate(90)`} />
                    ) : (
                      <image href={it.thumb} x={p.x} y={p.y} width={p.w} height={p.h} preserveAspectRatio="none" />
                    )}
                    <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="none" stroke="#4e0d1a" strokeWidth={0.04} />
                    <text x={p.x + 0.3} y={p.y + 0.9} fontSize={0.8} fill="#4e0d1a">{p.index + 1}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-2 text-center text-sm text-muted-foreground">Folha {SHEETS[sheet].label} {orientationText} em tamanho real ({formatCm(page.w)} × {formatCm(page.h)} cm).</p>
          <ul className="mt-3 space-y-1 text-sm">
            {items.map((it, i) => (
              <li key={it.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                <span className="min-w-0 truncate">{i + 1}. Estampa {formatCm(it.w)} × {formatCm(it.h)} cm</span>
                <Button variant="outline" size="sm" onClick={() => removeItem(it.id)} aria-label={`Remover estampa ${i + 1}`}>
                  <Trash2 /> Remover
                </Button>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium">{items.length} {items.length === 1 ? "estampa" : "estampas"} na folha</p>
            <Button variant="gold" onClick={() => void download()} disabled={!canDownload || preparing || !pdf}>
              {preparing ? <Loader2 className="animate-spin" /> : <FileDown />} Baixar folha (PDF)
            </Button>
          </div>
          {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
          {pending && <Button variant="gold" className="mt-3 w-full" onClick={() => { void deliverFile(pending, filename); setPending(null); }}>Salvar folha</Button>}
        </>
      )}
    </div>
  );
}
