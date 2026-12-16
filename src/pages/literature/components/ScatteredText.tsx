import { useEffect, useRef, type PointerEvent } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/animations/gsap.ts";
import type { ScatterTextItem } from "../data/texts.ts";
import { useLiteratureRuntime } from "../systems/literatureContext.ts";
import styles from "./scattered-text.module.css";

gsap.registerPlugin(SplitText);

type ScatteredTextProps = {
  text: string;
  variant: ScatterTextItem["variant"];
};

/**
 * A text block whose letters fall away the first time it is hovered
 * (tapped on touch screens). It scatters once per visit; leaving the page
 * and coming back shows it whole again, because nothing is stored.
 */
export function ScatteredText({ text, variant }: ScatteredTextProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  const split = useRef<SplitText | null>(null);
  const scattered = useRef(false);
  const runtime = useLiteratureRuntime();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cancelled = false;

    // Split only once the fonts are in, so every letter has its final size.
    void document.fonts.ready.then(() => {
      if (cancelled) return;
      split.current = SplitText.create(el, {
        type: "words,chars",
        wordsClass: styles.word,
        charsClass: styles.char,
      });
    });

    return () => {
      cancelled = true;
      split.current?.revert();
      split.current = null;
      scattered.current = false;
      delete el.dataset.scattered;
    };
  }, [text]);

  const scatter = () => {
    const physics = runtime.physics;
    if (scattered.current || runtime.dragging || !runtime.armed || !split.current || !physics) return;
    scattered.current = true;
    ref.current?.setAttribute("data-scattered", "true");
    physics.scatter(split.current.chars as HTMLElement[]);
  };

  // Movement over the block (not just entering it) so a cursor already resting
  // here when the page appears can still set it off once the visitor moves.
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse" && event.buttons === 0) scatter();
  };

  const Tag = variant === "title" ? "h1" : "p";

  return (
    <Tag ref={ref} className={`${styles.text} ${styles[variant]}`} onPointerMove={onPointerMove} onClick={scatter}>
      {text}
    </Tag>
  );
}
