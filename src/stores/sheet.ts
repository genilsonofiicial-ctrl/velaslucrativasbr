import { create } from "zustand";

/** Composição da folha com várias estampas. Só na memória da sessão (canvas não é persistido), mas sobrevive à troca de etapas. */
export interface SheetItem { id: number; w: number; h: number; canvas: HTMLCanvasElement; thumb: string }

interface SheetState {
  items: SheetItem[];
  add: (item: Omit<SheetItem, "id">) => void;
  remove: (id: number) => void;
  clear: () => void;
}

let nextId = 1;

export const useSheetStore = create<SheetState>((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, { ...item, id: nextId++ }] })),
  remove: (id) => set((s) => ({ items: s.items.filter((x) => x.id !== id) })),
  clear: () => set({ items: [] }),
}));
