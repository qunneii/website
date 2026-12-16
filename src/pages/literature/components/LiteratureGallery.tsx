import { useRef, useState, type RefObject } from "react";
import { ASSETS, type LiteratureAsset } from "../data/assets.ts";
import { GALLERY_LAYOUT, type GalleryPlacement } from "../data/galleryLayout.ts";
import { findReference } from "../data/references.ts";
import { useDraggable } from "../systems/useDraggable.ts";
import { Placed } from "./Placed.tsx";
import { ReferenceReveal } from "./ReferenceReveal.tsx";
import styles from "./literature-gallery.module.css";

type Props = { bounds: RefObject<HTMLElement | null> };

/** Images, scans and media slots, placed from data/galleryLayout.ts. */
export function LiteratureGallery({ bounds }: Props) {
  return (
    <>
      {GALLERY_LAYOUT.map((placement) => {
        const asset = ASSETS.find((a) => a.id === placement.assetId);
        if (!asset) return null;
        return (
          <Placed key={placement.assetId} place={placement.place} depth={placement.depth} className={styles.slot}>
            <GalleryItem asset={asset} placement={placement} bounds={bounds} />
          </Placed>
        );
      })}
    </>
  );
}

type ItemProps = Props & { asset: LiteratureAsset; placement: GalleryPlacement };

function GalleryItem({ asset, placement, bounds }: ItemProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  useDraggable(ref, bounds, Boolean(placement.draggable));

  const reveal = placement.reveal;
  const reference = findReference(reveal?.referenceId);
  const media = <Media asset={asset} />;

  return (
    <figure ref={ref} className={placement.draggable ? `${styles.item} ${styles.draggable}` : styles.item}>
      {reveal ? (
        <button
          type="button"
          className={styles.revealButton}
          aria-expanded={revealed}
          aria-label={`${asset.alt} — uncover the note`}
          onClick={() => setRevealed((open) => !open)}
        >
          {media}
        </button>
      ) : (
        media
      )}

      {reveal && revealed && (
        <figcaption className={styles.caption}>
          {reference ? <ReferenceReveal reference={reference} /> : <span className={styles.note}>{reveal.text}</span>}
        </figcaption>
      )}
    </figure>
  );
}

function Media({ asset }: { asset: LiteratureAsset }) {
  if (asset.kind === "placeholder" || !asset.src) {
    return (
      <span className={styles.placeholder} style={{ aspectRatio: `${asset.width} / ${asset.height}` }}>
        <span className={styles.placeholderLabel}>gif / video</span>
      </span>
    );
  }

  if (asset.kind === "video") {
    return (
      <video
        className={styles.media}
        src={asset.src}
        width={asset.width}
        height={asset.height}
        aria-label={asset.alt}
        autoPlay
        muted
        loop
        playsInline
      />
    );
  }

  return (
    <img
      className={styles.media}
      src={asset.src}
      width={asset.width}
      height={asset.height}
      alt={asset.alt}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}
