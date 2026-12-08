import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import { useBoardFiltersStore } from "../../store/boardFilters";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
  onDeleteCard: (id: string) => void;
  onToggleDone: (id: string, isDone: boolean) => void;
};

export function BoardColumn(props: Props) {
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const visibleCards = props.cards.filter((card) => !hideDone || !card.isDone);

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>К выполнению</h2>
      <div className={styles.cards}>
        {visibleCards.map(card => 
        <BoardCard 
          key={card.id}
          id={card.id}
          title={card.title} 
          isDone={card.isDone} 
          onDelete={props.onDeleteCard}
          onToggleDone={props.onToggleDone}
          />)}
      </div>
    </section>
  );
}
