import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete: (id: string) => void;
  onToggleDone: (id: string, isDone: boolean) => void;
};

export function BoardCard({
  id,
  title,
  isDone,
  onDelete,
  onToggleDone,
}: BoardCardProps) {
  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <label className={styles.doneLabel}>
        <input
          className={styles.done}
          type="checkbox"
          checked={isDone}
          onChange={(event) => onToggleDone(id, event.target.checked)}
          aria-label={`Отметить карточку «${title}» выполненной`}
        />
        <span className={styles.title}>{title}</span>
      </label>
      <button
        className={styles.delete}
        type="button"
        aria-label={`Удалить карточку «${title}»`}
        onClick={() => onDelete(id)}
      >
        Удалить
      </button>
    </div>
  );
}
