// Decides where each A4 page ends so no .pdf-avoid block (card, day table, meal…) and no table row
// is cut in half. Returns cut positions in CSS px from the top of the rendered image.
// `scale` = rendered image height ÷ live element height (the rendered copy can differ slightly).
const MIN_PAGE_FILL = 0.35; // never push a block if that would leave a page less than 35% full
const GAP = 7; // cut in the middle of the 14px space above a pushed block (blocks are 14px apart, see css)
const EDGE = 8; // a block ending this close to the cut also moves (the rendered copy can drift a few px)

export function computePageCuts(element, pageHeightPx, scale = 1) {
  const top = element.getBoundingClientRect().top;
  const blocks = [...element.querySelectorAll('.pdf-avoid, tr')].map((node) => {
    const rect = node.getBoundingClientRect();
    return [(rect.top - top) * scale, (rect.bottom - top) * scale];
  });
  const total = Math.floor(element.scrollHeight * scale);
  const cuts = [0];
  let start = 0;
  while (start + pageHeightPx < total) {
    const pageEnd = start + pageHeightPx;
    let cut = pageEnd;
    const minCut = start + pageHeightPx * MIN_PAGE_FILL;
    let moved = true;
    while (moved) {
      moved = false;
      for (const [blockTop, blockBottom] of blocks) {
        if (
          blockTop - GAP < cut &&
          blockBottom > (cut === pageEnd ? cut - EDGE : cut) &&
          blockTop - GAP >= minCut
        ) {
          cut = blockTop - GAP; // start this block on the next page
          moved = true;
        }
      }
    }
    cuts.push(Math.floor(cut));
    start = Math.floor(cut);
  }
  cuts.push(total);
  return cuts;
}
