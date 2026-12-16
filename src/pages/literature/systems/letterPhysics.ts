import Matter from "matter-js";
import { gsap } from "@/animations/gsap.ts";

const { Engine, Bodies, Body, Composite, Sleeping } = Matter;

/** Letters still simulated as moving bodies; older ones are frozen into the pile. */
const MAX_DYNAMIC = 220;
/** Bodies kept in the world at all; beyond this the oldest stay as still images only. */
const MAX_BODIES = 650;
const STEP = 1000 / 60;
const WALL = 200;

type Letter = {
  body: Matter.Body;
  el: HTMLSpanElement;
  w: number;
  h: number;
  /** Taken out of the world to save work; it stays on screen where it landed. */
  retired: boolean;
};

/**
 * One small physics world per visit to the Literature page.
 *
 * Letters copied out of a text block fall inside a fixed layer the size of the
 * screen, bounce on its bottom edge and pile up there. Nothing is stored:
 * destroying the world (leaving the page) clears every letter.
 */
export class LetterPhysics {
  private engine = Engine.create({ enableSleeping: true, positionIterations: 6, velocityIterations: 4 });
  private letters: Letter[] = [];
  private bounds: Matter.Body[] = [];
  private layer: HTMLElement;
  private reducedMotion: boolean;
  private lastTime = 0;
  private viewport = { w: window.innerWidth, h: window.innerHeight };
  private accumulator = 0;

  constructor(layer: HTMLElement, reducedMotion: boolean) {
    this.layer = layer;
    this.reducedMotion = reducedMotion;
    this.engine.gravity.y = 1.1;
    this.buildBounds();
    window.addEventListener("resize", this.onResize);
    gsap.ticker.add(this.tick);
  }

  /** Turns the given character elements into falling letters. */
  scatter(chars: HTMLElement[]): void {
    const added: Letter[] = [];

    for (const char of chars) {
      const text = char.textContent ?? "";
      if (!text.trim()) continue;

      const rect = char.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const style = getComputedStyle(char);
      const fontSize = parseFloat(style.fontSize);
      const el = document.createElement("span");
      el.textContent = text;
      el.setAttribute("aria-hidden", "true");
      Object.assign(el.style, {
        position: "absolute",
        left: "0",
        top: "0",
        width: `${rect.width}px`,
        height: `${rect.height}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        fontStyle: style.fontStyle,
        letterSpacing: style.letterSpacing,
        lineHeight: `${rect.height}px`,
        color: style.color,
        whiteSpace: "pre",
        willChange: "transform",
      });

      // The body is a little smaller than the glyph box so letters settle close together.
      const w = Math.max(rect.width * 0.9, 2);
      const h = Math.max(Math.min(rect.height, fontSize * 0.78), 2);
      const body = Bodies.rectangle(rect.left + rect.width / 2, rect.top + rect.height / 2, w, h, {
        restitution: 0.28,
        friction: 0.55,
        frictionStatic: 0.8,
        frictionAir: 0.012 + Math.random() * 0.02,
        density: 0.0012,
        chamfer: { radius: Math.min(w, h) * 0.2 },
      });
      Body.setVelocity(body, { x: (Math.random() - 0.5) * 3, y: -Math.random() * 2.5 });
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12);

      this.layer.appendChild(el);
      // Leave a faint imprint where the letter was: the block stays visibly broken.
      char.style.opacity = "0.07";
      added.push({ body, el, w: rect.width, h: rect.height, retired: false });
    }

    if (added.length === 0) return;
    Composite.add(this.engine.world, added.map((l) => l.body));
    this.letters.push(...added);
    this.enforceLimits();

    if (this.reducedMotion) {
      // No falling: work out where the letters would land and place them there at once.
      for (let i = 0; i < 360; i++) Engine.update(this.engine, STEP);
    }
    this.render(true);
  }

  destroy(): void {
    gsap.ticker.remove(this.tick);
    window.removeEventListener("resize", this.onResize);
    Composite.clear(this.engine.world, false);
    Engine.clear(this.engine);
    for (const letter of this.letters) letter.el.remove();
    this.letters = [];
  }

  private buildBounds(): void {
    if (this.bounds.length) Composite.remove(this.engine.world, this.bounds);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const opts = { isStatic: true, friction: 0.9, restitution: 0.2 };
    this.bounds = [
      Bodies.rectangle(vw / 2, vh + WALL / 2, vw * 3, WALL, opts), // floor
      Bodies.rectangle(-WALL / 2, vh / 2 - vh, WALL, vh * 4, opts), // left
      Bodies.rectangle(vw + WALL / 2, vh / 2 - vh, WALL, vh * 4, opts), // right
    ];
    Composite.add(this.engine.world, this.bounds);
  }

  private onResize = () => {
    const dy = window.innerHeight - this.viewport.h;
    const maxX = window.innerWidth;
    this.viewport = { w: window.innerWidth, h: window.innerHeight };
    this.buildBounds();
    // The pile moves with the floor; letters pushed off the right edge come back in.
    for (const letter of this.letters) {
      const { body } = letter;
      const dx = Math.min(0, maxX - letter.w / 2 - body.position.x);
      Body.setPosition(body, { x: body.position.x + dx, y: body.position.y + dy });
      if (!body.isStatic) Sleeping.set(body, false);
    }
    this.render(true);
  };

  private enforceLimits(): void {
    const dynamic = this.letters.filter((l) => !l.body.isStatic);
    for (let i = 0; i < dynamic.length - MAX_DYNAMIC; i++) {
      Body.setStatic(dynamic[i].body, true);
    }
    const inWorld = this.letters.filter((l) => !l.retired);
    for (let i = 0; i < inWorld.length - MAX_BODIES; i++) {
      Composite.remove(this.engine.world, inWorld[i].body);
      inWorld[i].retired = true;
    }
  }

  private tick = (time: number) => {
    const now = time * 1000;
    const delta = this.lastTime ? Math.min(now - this.lastTime, 100) : STEP;
    this.lastTime = now;

    // Nothing moving: skip the simulation entirely.
    const awake = this.letters.some((l) => !l.body.isStatic && !l.body.isSleeping);
    if (!awake || this.reducedMotion) {
      this.accumulator = 0;
      return;
    }

    this.accumulator += delta;
    let steps = 0;
    while (this.accumulator >= STEP && steps < 3) {
      Engine.update(this.engine, STEP);
      this.accumulator -= STEP;
      steps++;
    }
    this.render(false);
  };

  private render(all: boolean): void {
    for (const { body, el, w, h } of this.letters) {
      if (!all && (body.isSleeping || body.isStatic)) continue;
      const { x, y } = body.position;
      el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${body.angle}rad)`;
    }
  }
}
