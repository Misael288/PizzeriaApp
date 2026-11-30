export type MenuVariant = {
  id_tamano: number;
  disponible: boolean;
};

export type NamedMenuItem = {
  name: string;
};

export type InventoryRecipeLine = {
  active: boolean;
  ingredient: boolean;
  aboveMinimum: boolean;
  enoughStock: boolean;
};

export const STALE_ORDER_REVIEW_MINUTES = 120;

export const selectAvailableVariant = <T extends MenuVariant>(
  variants: T[],
  selectedVariantId?: string,
): T | undefined => {
  const selected = variants.find(
    (variant) =>
      variant.disponible &&
      String(variant.id_tamano) === selectedVariantId,
  );
  return selected ?? variants.find((variant) => variant.disponible);
};

const normalizeMenuName = (name: string): string =>
  name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLocaleLowerCase("es-MX");

export const filterUnambiguousMenuItems = <T extends NamedMenuItem>(
  items: T[],
): T[] => {
  const counts = new Map<string, number>();
  for (const item of items) {
    const name = normalizeMenuName(item.name);
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return items.filter((item) => counts.get(normalizeMenuName(item.name)) === 1);
};

export const isInventoryRecipeAvailable = (
  lines: InventoryRecipeLine[],
): boolean =>
  lines.length > 0 &&
  lines.every(
    (line) =>
      line.active &&
      line.ingredient &&
      line.aboveMinimum &&
      line.enoughStock,
  );

export const isOrderStatusStale = (
  lastStatusChangedAt: string | number | Date,
  now: number,
  thresholdMinutes = STALE_ORDER_REVIEW_MINUTES,
): boolean => {
  const changedAt =
    lastStatusChangedAt instanceof Date
      ? lastStatusChangedAt.getTime()
      : typeof lastStatusChangedAt === "number"
        ? lastStatusChangedAt
        : new Date(lastStatusChangedAt).getTime();
  return (
    Number.isFinite(changedAt) &&
    now >= changedAt &&
    now - changedAt >= thresholdMinutes * 60_000
  );
};
