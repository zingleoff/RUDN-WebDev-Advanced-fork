import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import { deleteCard, fetchCards, updateCardDone } from "./api/cards";
import { useBoardFiltersStore } from "./store/boardFilters";

function App() {
  const queryClient = useQueryClient();
  const hideDone = useBoardFiltersStore((state) => state.hideDone);
  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards", hideDone],
    queryFn: () => fetchCards(hideDone),
  });
  const deleteMutation = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });
  const doneMutation = useMutation({
    mutationFn: ({ id, isDone }: { id: string; isDone: boolean }) =>
      updateCardDone(id, isDone),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isLoading ? (
            <p className={styles.loading}>Загрузка…</p>
          ) : (
            <BoardColumn
              cards={cards}
              onDeleteCard={(id) => deleteMutation.mutate(id)}
              onToggleDone={(id, isDone) => doneMutation.mutate({ id, isDone })}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
