// WHAT MAKES YOU DIFFERENT (Santino 2026-12-07): the client's APPROVED brand
// story, one store in the app (rpc company_brand_story_public). sync-deploy
// writes src/data/brand-story.json (scripts/site_brand_story.py): approved
// items only, each one claims_lint checked first (a failing item is skipped
// and logged, never shipped). No file, or an empty one = every export below
// is empty and the site renders exactly as before. Held facts-line sites get
// no file until their January wave (site_features_rollout.HELD_VISIBLE_FROM).
type Linked = { text: string; url?: string };
type Guarantee = { text: string; terms?: string };
type Story = {
  tagline?: string;
  sellingPoints?: Linked[];
  guarantees?: Guarantee[];
  community?: Linked[];
  responseMinutes?: number | null;
  freeEstimates?: boolean | null;
};

// optional file: a site without it builds as before
const _files = import.meta.glob("../data/brand-story.json", { eager: true, import: "default" });
const S = (Object.values(_files)[0] || {}) as Story;
const ok = (i: { text?: unknown } | null | undefined) => Boolean(i && typeof i.text === "string" && i.text.trim());

export const storyTagline: string = String(S.tagline || "").trim();
export const sellingPoints: Linked[] = (S.sellingPoints || []).filter(ok);
export const guarantees: Guarantee[] = (S.guarantees || []).filter(ok);
export const community: Linked[] = (S.community || []).filter(ok);
const _rm = Number(S.responseMinutes);
// approved on-site minutes; null = the site keeps what it said before
export const storyResponseMinutes: number | null = Number.isFinite(_rm) && _rm > 0 ? Math.round(_rm) : null;
export const onsiteMinutes = (fallback: number): number => storyResponseMinutes ?? fallback;
// only an explicit "no free estimates" changes a free-estimate line
export const freeEstimatesOff: boolean = S.freeEstimates === false;
export const hasWhy: boolean = sellingPoints.length > 0 || guarantees.length > 0;
