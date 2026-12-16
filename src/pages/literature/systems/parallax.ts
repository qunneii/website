import { gsap } from "@/animations/gsap.ts";

/**
 * Moves every [data-depth] element inside `root` a little against the scroll.
 * depth 0.1 → drifts 10% slower than the page (feels farther away);
 * negative values drift faster (feel closer). One loop for all layers,
 * and it only does work when the scroll position or the size changed.
 */
export function startParallax(root: HTMLElement): () => void {
  type Layer = { el: HTMLElement; depth: number; center: number; offset: number };
  let layers: Layer[] = [];
  let lastScroll = -1;

  const measure = () => {
    const scrollY = window.scrollY;
    layers = [...root.querySelectorAll<HTMLElement>("[data-depth]")].map((el) => {
      const previous = layers.find((l) => l.el === el)?.offset ?? 0;
      const rect = el.getBoundingClientRect();
      return {
        el,
        depth: Number(el.dataset.depth) || 0,
        // Position without the current parallax shift.
        center: rect.top + scrollY - previous + rect.height / 2,
        offset: previous,
      };
    });
    lastScroll = -1;
  };

  const tick = () => {
    const scrollY = window.scrollY;
    if (scrollY === lastScroll) return;
    lastScroll = scrollY;
    const vh = window.innerHeight;
    const viewCenter = scrollY + vh / 2;

    for (const layer of layers) {
      const distance = viewCenter - layer.center;
      if (Math.abs(distance) > vh * 1.5) continue; // far off screen
      layer.offset = distance * layer.depth;
      layer.el.style.translate = `0 ${layer.offset.toFixed(1)}px`;
    }
  };

  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(root);
  gsap.ticker.add(tick);

  return () => {
    gsap.ticker.remove(tick);
    resize.disconnect();
    for (const layer of layers) layer.el.style.translate = "";
  };
}
