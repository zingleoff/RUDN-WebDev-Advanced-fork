import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import styles from "./NewCardForm.module.css";
import { createCard } from "../../api/cards";

export function NewCardForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createCard,
    onSuccess: () => {
      setTitle("");
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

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
        disabled={mutation.isPending}
        onClick={() => mutation.mutate(title)}
      >
        Добавить
      </button>
    </div>
  );
}
