import { describe, expect, it } from "vitest";
import { publicTemplatePaths } from "@/lib/template-file-access";

const premium = { image_path: "premium/original.svg", thumb_path: "premium/thumb.webp", cover_path: "premium/cover.webp", is_active: true, is_premium: true };
const free = { image_path: "free/original.png", thumb_path: "free/thumb.webp", cover_path: null, is_active: true, is_premium: false };

describe("public file authorization", () => {
  it("never signs an active premium original for a public caller", () => {
    expect(publicTemplatePaths([premium], [], [premium.image_path])).toEqual([]);
  });
  it("keeps distinct premium covers and thumbnails public", () => {
    expect(publicTemplatePaths([premium], ["pack/thumb.webp"], [premium.thumb_path, premium.cover_path, "pack/thumb.webp"])).toEqual([premium.thumb_path, premium.cover_path, "pack/thumb.webp"]);
  });
  it("blocks originals mislabeled as covers or thumbnails", () => {
    expect(publicTemplatePaths([{ ...premium, thumb_path: premium.image_path, cover_path: premium.image_path }], [premium.image_path], [premium.image_path])).toEqual([]);
  });
  it("does not expose a premium original via a free template alias", () => {
    expect(publicTemplatePaths([premium, { ...free, image_path: premium.image_path }], [], [premium.image_path])).toEqual([]);
  });
  it("preserves anonymous access to active free legacy originals", () => {
    expect(publicTemplatePaths([free], [], [free.image_path])).toEqual([free.image_path]);
  });
  it("blocks arbitrary files and inactive models", () => {
    expect(publicTemplatePaths([{ ...free, is_active: false }], [], [free.image_path, "backup.sql", "other-user/private.png"])).toEqual([]);
  });
});