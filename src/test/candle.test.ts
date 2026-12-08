import { describe, expect, it } from "vitest";

import {
  MSG_MARGIN_TOO_BIG,
  MSG_TOO_BIG_FOR_SHEET,
  calculateCandle,
  extraCopiesFit,
  packSheet,
  cmToPx,
  effectiveDpi,
  formatCm,
  layoutSheet,
  parseDecimal,
  round2,
} from "@/lib/candle";

function ok(input: Parameters<typeof calculateCandle>[0]) {
  const calc = calculateCandle(input);
  if (!calc.ok) throw new Error(calc.errors.join(" | "));
  return calc.result;
}

describe("calculateCandle", () => {
  it("d=7,5 h=15 margem 0,5 wrap → 22,56 × 14,00, cabe no A4 em paisagem", () => {
    const r = ok({ diameterCm: 7.5, heightCm: 15, marginCm: 0.5, mode: "wrap", sheet: "A4" });
    expect(round2(r.artWidth)).toBe(22.56);
    expect(round2(r.artHeight)).toBe(14);
    expect(r.fits).toBe(true);
    expect(r.orientation).toBe("landscape");
    expect(round2(r.usableSheet.w)).toBe(27.7);
    expect(round2(r.usableSheet.h)).toBe(19);
  });

  it("d=7,5 h=15 margem 0,5 front 120° → 6,85 × 14,00", () => {
    const r = ok({ diameterCm: 7.5, heightCm: 15, marginCm: 0.5, mode: "front", arcDegrees: 120, sheet: "A4" });
    expect(round2(r.artWidth)).toBe(6.85);
    expect(round2(r.artHeight)).toBe(14);
  });

  it("d=5 h=10 margem 0,5 wrap → 14,71 × 9,00", () => {
    const r = ok({ diameterCm: 5, heightCm: 10, marginCm: 0.5, mode: "wrap", sheet: "A4" });
    expect(round2(r.artWidth)).toBe(14.71);
    expect(round2(r.artHeight)).toBe(9);
  });

  it("d=10 h=15 margem 0,5 wrap → 30,42 × 14,00 e não cabe no A4", () => {
    const r = ok({ diameterCm: 10, heightCm: 15, marginCm: 0.5, mode: "wrap", sheet: "A4" });
    expect(round2(r.artWidth)).toBe(30.42);
    expect(round2(r.artHeight)).toBe(14);
    expect(r.fits).toBe(false);
    expect(r.orientation).toBeNull();
    expect(r.message).toBe(MSG_TOO_BIG_FOR_SHEET);
  });

  it("margem 4 em vela de diâmetro 2 → erro de validação", () => {
    const calc = calculateCandle({ diameterCm: 2, heightCm: 10, marginCm: 4, mode: "wrap", sheet: "A4" });
    expect(calc.ok).toBe(false);
    if (!calc.ok) expect(calc.errors).toContain(MSG_MARGIN_TOO_BIG);
  });

  it("uses 1 cm printer margin by default (Carta útil 19,59 × 25,94)", () => {
    const r = ok({ diameterCm: 5, heightCm: 10, mode: "wrap", sheet: "LETTER" });
    expect(r.orientation).toBe("landscape");
    expect(round2(r.usableSheet.w)).toBe(25.94);
    expect(round2(r.usableSheet.h)).toBe(19.59);
  });

  it("prefers portrait when art is tall and narrow", () => {
    const r = ok({ diameterCm: 7.5, heightCm: 25, marginCm: 0.5, mode: "front", arcDegrees: 120, sheet: "A4" });
    expect(r.orientation).toBe("portrait");
  });

  it("keeps full precision internally", () => {
    const r = ok({ diameterCm: 7.5, heightCm: 15, marginCm: 0.5, mode: "wrap", sheet: "A4" });
    expect(r.artWidth).toBeCloseTo(Math.PI * 7.5 - 1, 10);
  });

  it("rejects diameter outside 2–20 cm", () => {
    expect(calculateCandle({ diameterCm: 25, heightCm: 10, mode: "wrap", sheet: "A4" }).ok).toBe(false);
  });
});

describe("helpers", () => {
  it("parseDecimal accepts comma", () => {
    expect(parseDecimal("7,5")).toBe(7.5);
    expect(parseDecimal("7.5")).toBe(7.5);
    expect(parseDecimal("abc")).toBeNull();
    expect(parseDecimal("")).toBeNull();
  });
  it("formatCm shows 2 decimals with comma", () => {
    expect(formatCm(14)).toBe("14,00");
    expect(formatCm(22.5619)).toBe("22,56");
  });
  it("300 DPI pixels = cm ÷ 2,54 × 300", () => {
    expect(cmToPx(2.54)).toBe(300);
  });
  it("effective DPI = pixels ÷ inches", () => {
    expect(effectiveDpi(1500, 25.4)).toBe(150);
  });
});

describe("layoutSheet", () => {
  it("cabe exatamente 1 quando a arte ocupa a área útil", () => {
    const l = layoutSheet(19, 27.7, "A4", 1);
    expect(l.count).toBe(1);
    expect(l.orientation).toBe("portrait");
  });
  it("encaixa várias cópias com espaçamento de 0,3 cm", () => {
    // área útil 19 × 27,7: (19+0,3)/(6+0,3)=3 colunas, (27,7+0,3)/(8+0,3)=3 linhas
    const l = layoutSheet(6, 8, "A4", 1);
    expect(l.count).toBe(9);
    expect(l.slots).toHaveLength(9);
  });
  it("gira a arte quando cabe mais", () => {
    const l = layoutSheet(25, 4, "A4", 1);
    expect(l.count).toBe(4);
    expect(l.orientation).toBe("portrait");
    expect(l.rotated).toBe(true);
  });
  it("encaixa arte mais larga que a folha em pé girando-a", () => {
    const l = layoutSheet(26, 10, "A4", 1);
    expect(l.count).toBe(1);
    expect(l.rotated).toBe(true);
  });
  it("usa as medidas da folha Carta", () => {
    expect(layoutSheet(19.59, 25.94, "LETTER", 1).count).toBe(1);
    expect(layoutSheet(19.6, 25.94, "LETTER", 1).count).toBe(0);
  });
  it("retorna 0 quando a arte é maior que a folha", () => {
    expect(layoutSheet(40, 30, "A4", 1)).toMatchObject({ count: 0, slots: [] });
  });
  it("mantém os encaixes dentro da área útil e sem sobreposição", () => {
    const l = layoutSheet(5, 7, "A4", 1);
    const pageW = l.orientation === "portrait" ? 21 : 29.7;
    const pageH = l.orientation === "portrait" ? 29.7 : 21;
    for (const s of l.slots) {
      expect(s.x).toBeGreaterThanOrEqual(1 - 1e-9);
      expect(s.y).toBeGreaterThanOrEqual(1 - 1e-9);
      expect(s.x + s.w).toBeLessThanOrEqual(pageW - 1 + 1e-9);
      expect(s.y + s.h).toBeLessThanOrEqual(pageH - 1 + 1e-9);
    }
    for (let i = 0; i < l.slots.length; i++)
      for (let j = i + 1; j < l.slots.length; j++) {
        const a = l.slots[i]!, b = l.slots[j]!;
        const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
        expect(overlap).toBe(false);
      }
  });
});

describe("packSheet", () => {
  const inside = (p: { x: number; y: number; w: number; h: number }, W: number, H: number, m: number) =>
    p.x >= m - 1e-9 && p.y >= m - 1e-9 && p.x + p.w <= W - m + 1e-9 && p.y + p.h <= H - m + 1e-9;
  it("encaixa tamanhos diferentes sem sobrepor e dentro da A4", () => {
    const items = [{ w: 18, h: 8 }, { w: 9, h: 6 }, { w: 6, h: 9 }, { w: 5, h: 5 }];
    const r = packSheet(items, "A4", 1);
    expect(r.fits).toBe(true);
    const W = r.orientation === "portrait" ? 21 : 29.7, H = r.orientation === "portrait" ? 29.7 : 21;
    r.placements.forEach((p, i) => {
      expect(inside(p, W, H, 1)).toBe(true);
      const it = items[p.index]!;
      expect([p.w, p.h].sort()).toEqual([it.w, it.h].sort());
      r.placements.slice(i + 1).forEach(q => {
        expect(p.x + p.w <= q.x || q.x + q.w <= p.x || p.y + p.h <= q.y || q.y + q.h <= p.y).toBe(true);
      });
    });
  });
  it("recusa quando não cabe", () => {
    expect(packSheet([{ w: 30, h: 30 }], "A4", 1).fits).toBe(false);
  });
  it("conta cópias extras", () => {
    expect(extraCopiesFit([], 9, 6, "A4", 1)).toBeGreaterThanOrEqual(6);
  });
});
