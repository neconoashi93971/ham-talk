import type { Expression } from "@/types/game";
import styles from "./HamsterSprite.module.css";

/**
 * Character art is isolated here so expression-specific PNG files can later
 * replace the single starter sprite without changing chat or game components.
 */
export default function HamsterSprite({
  expression = "normal",
  large = false,
  animating = false,
}: {
  expression?: Expression;
  large?: boolean;
  animating?: boolean;
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <span
      className={`${styles.sprite} ${styles[expression]} ${large ? styles.large : ""} ${animating ? styles.animating : ""}`}
      role="img"
      aria-label={`ハムスター・${expression}`}
      data-expression={expression}
    >
      <img src={`${basePath}/hamster-pixel.png`} alt="" draggable={false} />
      <i className={styles.effect} aria-hidden="true" />
    </span>
  );
}
