import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./NewCardForm.module.css";
import { createCard } from "../../api/cards";

export function NewCardForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();
  const trimmedTitle = title.trim();
  const mutation = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      setTitle("");
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  const handleAdd = () => {
    if (!trimmedTitle || mutation.isPending) return;
    mutation.mutate(trimmedTitle);
  };

  return (
    <div className={styles.form}>
      <input
        className={styles.input}
        placeholder="Название карточки"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <button
        className={styles.button}
        type="button"
        disabled={mutation.isPending || !trimmedTitle}
        onClick={handleAdd}
      >
        Добавить
      </button>
    </div>
  );
}
