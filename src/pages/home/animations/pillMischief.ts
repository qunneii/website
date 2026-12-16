import { gsap } from "@/animations/gsap.ts";
import { getPrefersReducedMotion } from "@/utils/motion.ts";

/**
 * Playful, bounded reactions for the fake nav pills.
 * Every move is triggered by the visitor and always returns home.
 * Nothing loops; nothing runs while idle.
 */

type Reaction = "dodge" | "fall" | "tilt";

const GAP = 12; // px kept clear of the title and viewport edges
const RETURN_DELAY = 0.9;

interface Bounds {
  /** Element the pills must never overlap (the big title). */
  obstacle: HTMLElement | null;
}

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)] as T;
}

/** How far the pill may move from its resting place without leaving the screen or touching the title. */
function room(pill: HTMLElement, bounds: Bounds) {
  const current = {
    x: Number(gsap.getProperty(pill, "x")) || 0,
    y: Number(gsap.getProperty(pill, "y")) || 0,
  };
  const rect = pill.getBoundingClientRect();
  const home = {
    left: rect.left - current.x,
    right: rect.right - current.x,
    top: rect.top - current.y,
    bottom: rect.bottom - current.y,
  };
  const floor = bounds.obstacle
    ? bounds.obstacle.getBoundingClientRect().top
    : window.innerHeight;

  return {
    left: -(home.left - GAP),
    right: window.innerWidth - GAP - home.right,
    up: -(home.top - GAP),
    down: Math.max(0, Math.min(floor, window.innerHeight) - GAP - home.bottom),
  };
}

const clamp = gsap.utils.clamp;

function goHome(pill: HTMLElement, delay = RETURN_DELAY) {
  gsap.to(pill, {
    x: 0,
    y: 0,
    rotation: 0,
    duration: 0.7,
    delay,
    ease: "elastic.out(1, 0.55)",
    overwrite: "auto",
  });
}

function dodge(pill: HTMLElement, bounds: Bounds, from?: { x: number; y: number }) {
  const r = room(pill, bounds);
  const rect = pill.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  // Push away from the pointer; keyboard/touch get a random direction.
  const dx = from ? cx - from.x : pick([-1, 1]);
  const dy = from ? cy - from.y : 0.4;
  const len = Math.hypot(dx, dy) || 1;
  const distance = gsap.utils.random(40, 80);

  gsap.to(pill, {
    x: clamp(r.left, r.right, (dx / len) * distance),
    y: clamp(Math.max(r.up, -20), Math.min(r.down, 40), (dy / len) * distance * 0.6),
    rotation: gsap.utils.random(-12, 12),
    duration: 0.35,
    ease: "power3.out",
    overwrite: "auto",
  });
  goHome(pill);
}

function fall(pill: HTMLElement, bounds: Bounds) {
  const r = room(pill, bounds);
  const drop = Math.min(r.down, 140);

  gsap
    .timeline({ overwrite: "auto" })
    .to(pill, {
      y: drop,
      rotation: gsap.utils.random(-25, 25),
      duration: 0.55,
      ease: "bounce.out",
    })
    .to(pill, {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.6,
      delay: 0.5,
      ease: "back.out(1.6)",
    });
}

function tilt(pill: HTMLElement) {
  gsap
    .timeline({ overwrite: "auto" })
    .to(pill, { rotation: pick([-1, 1]) * gsap.utils.random(14, 22), duration: 0.18, ease: "power2.out" })
    .to(pill, { rotation: 0, duration: 0.9, ease: "elastic.out(1.2, 0.3)" });
}

function react(pill: HTMLElement, bounds: Bounds, reaction: Reaction, from?: { x: number; y: number }) {
  if (reaction === "dodge") dodge(pill, bounds, from);
  else if (reaction === "fall") fall(pill, bounds);
  else tilt(pill);
}

/** Wires the pills up. Returns a cleanup function. */
export function attachPillMischief(pills: HTMLElement[], bounds: Bounds): () => void {
  const cleanups: Array<() => void> = [];

  for (const pill of pills) {
    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || getPrefersReducedMotion()) return;
      if (gsap.isTweening(pill)) return; // let the current act finish
      react(pill, bounds, pick(["dodge", "dodge", "fall", "tilt"] as const), {
        x: event.clientX,
        y: event.clientY,
      });
    };

    // Taps, clicks and Enter/Space all arrive here.
    const onActivate = () => {
      if (getPrefersReducedMotion()) return;
      react(pill, bounds, pick(["fall", "tilt", "dodge"] as const));
    };

    const onFocus = () => {
      if (getPrefersReducedMotion() || !pill.matches(":focus-visible")) return;
      tilt(pill);
    };

    pill.addEventListener("pointerenter", onEnter);
    pill.addEventListener("click", onActivate);
    pill.addEventListener("focus", onFocus);
    cleanups.push(() => {
      pill.removeEventListener("pointerenter", onEnter);
      pill.removeEventListener("click", onActivate);
      pill.removeEventListener("focus", onFocus);
    });
  }

  // A resize could leave a displaced pill off-screen: send everyone home.
  const onResize = () => {
    for (const pill of pills) goHome(pill, 0);
  };
  window.addEventListener("resize", onResize);

  return () => {
    for (const cleanup of cleanups) cleanup();
    window.removeEventListener("resize", onResize);
    gsap.killTweensOf(pills);
    gsap.set(pills, { clearProps: "transform" });
  };
}
