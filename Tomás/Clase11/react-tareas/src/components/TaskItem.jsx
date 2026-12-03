import { useState } from "react";
import styles from "./TaskItem.module.css";

export default function TaskItem({ task, onToggle, onEdit, onRemove, variant = "default" }) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");
  const [confirming, setConfirming] = useState(false);
  const isPending = Boolean(task.pending);

  async function handleToggle() {
    setBusy(true);
    setFailed("");
    try {
      await onToggle(task.id);
    } catch {
      setFailed("No se pudo actualizar. Probá de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    setBusy(true);
    setFailed("");
    try {
      await onRemove(task.id);
    } catch {
      setFailed("No se pudo borrar. Probá de nuevo.");
      setConfirming(false);
    } finally {
      setBusy(false);
    }
  }

  const className = [
    styles.item,
    task.completed && styles.completed,
    isPending && styles.pending,
    variant === "compact" && styles.compact
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <div className={styles.row}>
        <span className={styles.title}>{task.title}</span>
        <span className={styles.status}>
          {isPending ? "Guardando…" : task.completed ? "Completada" : "Pendiente"}
        </span>

        {!confirming && (
          <>
            <button type="button" className={styles.button} onClick={handleToggle} disabled={busy || isPending}>
              {busy ? "Guardando…" : task.completed ? "Marcar pendiente" : "Completar"}
            </button>
            <button type="button" className={styles.button} onClick={() => onEdit(task)} disabled={busy || isPending}>
              Editar
            </button>
            <button type="button" className={styles.button} onClick={() => setConfirming(true)} disabled={busy || isPending}>
              Borrar
            </button>
          </>
        )}
      </div>

      {confirming && (
        <div className={styles.confirm}>
          <p>¿Borrar «{task.title}»?</p>
          <button type="button" className={styles.button} onClick={handleDelete} disabled={busy}>
            {busy ? "Borrando…" : "Sí, borrar"}
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={() => setConfirming(false)}
            disabled={busy}
            autoFocus
          >
            Cancelar
          </button>
        </div>
      )}

      {failed && <p className={styles.error} role="alert">{failed}</p>}

      {task.description && (
        <details className={styles.details}>
          <summary>Ver descripción</summary>
          <p>{task.description}</p>
        </details>
      )}
    </div>
  );
}