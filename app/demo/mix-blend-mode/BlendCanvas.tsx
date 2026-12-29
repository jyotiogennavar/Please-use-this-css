import type { CSSProperties } from "react";
import type { BlendModeName } from "./states";
import styles from "./page.module.css";

type BlendCanvasProps = {
  mode: BlendModeName;
  blendBackdrop: boolean;
};

const midtoneModes: BlendModeName[] = ["difference", "exclusion"];

const primaryClasses = [
  styles.circleRed,
  styles.circleBlue,
  styles.circleYellow,
] as const;

const midtoneClasses = [
  styles.circleLight,
  styles.circleMid,
  styles.circleDark,
] as const;

export function BlendCanvas({ mode, blendBackdrop }: BlendCanvasProps) {
  const midtone = midtoneModes.includes(mode);
  const toneClasses = midtone ? midtoneClasses : primaryClasses;

  return (
    <div className={styles.canvas}>
      <div
        className={styles.shapeGroup}
        data-blend-backdrop={blendBackdrop ? "true" : "false"}
        data-tone={midtone ? "midtone" : "primary"}
        style={{ "--blend-mode": mode } as CSSProperties}
      >
        {toneClasses.map((toneClass, slot) => (
          <span
            key={slot}
            className={`${styles.circle} ${toneClass}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}