export type Plan = "free" | "pro";

export const FREE_PRINT_EXPORTS = 7;

/** Pode exportar? Pro: sempre. Grátis: até 7 exportações por conta. */
export function canExport(exportsUsed: number, plan: Plan | null): boolean {
  if (plan === "pro") return true;
  return exportsUsed < FREE_PRINT_EXPORTS;
}

/** Modelos premium só exportam no plano Pro. */
export function canUseTemplate(isPremium: boolean, plan: Plan | null): boolean {
  return !isPremium || plan === "pro";
}

export function exportsLeft(exportsUsed: number, plan: Plan | null): number | null {
  if (plan === "pro") return null;
  return Math.max(0, FREE_PRINT_EXPORTS - exportsUsed);
}
