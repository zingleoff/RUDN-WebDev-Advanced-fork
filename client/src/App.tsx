import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";
import { deleteCard, fetchCards } from "./api/cards";

function App() {
  const queryClient = useQueryClient();
  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });
  const deleteMutation = useMutation({
    mutationFn: deleteCard,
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
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
