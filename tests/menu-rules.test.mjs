import assert from "node:assert/strict";
import test from "node:test";

import {
  filterUnambiguousMenuItems,
  isInventoryRecipeAvailable,
  isOrderStatusStale,
  selectAvailableVariant,
  STALE_ORDER_REVIEW_MINUTES,
} from "../lib/catalog/menu-rules.ts";

test("defaults to the first available variant instead of an exhausted one", () => {
  const variants = [
    { id_tamano: 1, disponible: false },
    { id_tamano: 2, disponible: true },
    { id_tamano: 3, disponible: true },
  ];

  assert.equal(selectAvailableVariant(variants)?.id_tamano, 2);
});

test("uses a selected available variant and falls back when it is exhausted", () => {
  const variants = [
    { id_tamano: 1, disponible: false },
    { id_tamano: 2, disponible: true },
  ];

  assert.equal(selectAvailableVariant(variants, "2")?.id_tamano, 2);
  assert.equal(selectAvailableVariant(variants, "1")?.id_tamano, 2);
  assert.equal(selectAvailableVariant(variants, "not-a-size")?.id_tamano, 2);
});

test("hides every active extra whose normalized name is ambiguous", () => {
  const ingredients = [
    { id: 1, name: " Champiñón " },
    { id: 2, name: "CHAMPINON" },
    { id: 3, name: "Jamón" },
  ];

  assert.deepEqual(filterUnambiguousMenuItems(ingredients), [ingredients[2]]);
});

test("requires every recipe line to be active, stocked, and an ingredient", () => {
  const availableLine = {
    active: true,
    ingredient: true,
    aboveMinimum: true,
    enoughStock: true,
  };

  assert.equal(isInventoryRecipeAvailable([]), false);
  assert.equal(isInventoryRecipeAvailable([availableLine]), true);
  assert.equal(
    isInventoryRecipeAvailable([{ ...availableLine, enoughStock: false }]),
    false,
  );
  assert.equal(
    isInventoryRecipeAvailable([{ ...availableLine, aboveMinimum: false }]),
    false,
  );
  assert.equal(
    isInventoryRecipeAvailable([{ ...availableLine, ingredient: false }]),
    false,
  );
});

test("flags only active-order status changes at or beyond the review threshold", () => {
  const now = Date.parse("2026-11-20T12:00:00Z");
  const threshold = STALE_ORDER_REVIEW_MINUTES * 60_000;

  assert.equal(
    isOrderStatusStale(new Date(now - threshold), now),
    true,
  );
  assert.equal(isOrderStatusStale(now - threshold + 1, now), false);
  assert.equal(isOrderStatusStale(now + 1, now), false);
  assert.equal(isOrderStatusStale("not a date", now), false);
});
