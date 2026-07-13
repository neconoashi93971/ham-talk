import { toys } from "@/data/items";
import type { FoodItem } from "@/types/game";
import styles from "./ActionPanel.module.css";

export default function ActionPanel({
  mode,
  foods,
  onFood,
  onToy,
  onClose,
}: {
  mode: "food" | "toy";
  foods: FoodItem[];
  onFood: (id: string) => void;
  onToy: (id: string) => void;
  onClose: () => void;
}) {
  const items = mode === "food" ? foods : toys;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className={styles.panel}>
      <div className={styles.head}>
        <b>{mode === "food" ? "ごはんを えらぶ" : "おもちゃを えらぶ"}</b>
        <button onClick={onClose} aria-label="閉じる">×</button>
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <button
            key={item.id}
            disabled={"count" in item && item.count <= 0}
            onClick={() => mode === "food" ? onFood(item.id) : onToy(item.id)}
          >
            {mode === "food" ? (
              <img src={`${basePath}/items/${item.id}.png`} alt="" draggable={false} />
            ) : (
              <i>{item.icon}</i>
            )}
            <span>{item.name}</span>
            {"count" in item && (
              <small>あと {item.count}こ<br />{item.preference}</small>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
