import { useState } from "react";
import styles from "./TaskItem.module.css";
import { usePreferencesStore } from "../stores/preferences";


export default function TaskItem({
    task,
    label = "Tarea",
    variant = "default",
    onToggleTask,
    onEdit,
    onDelete
}) {
    const compact = usePreferencesStore((state) => state.compact);

    const [isToggling, setIsToggling] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [error, setError] = useState("");

    const handleToggle = async () => {
        setIsToggling(true);
        setError("");

        try {
            await onToggleTask(task.id);
        } catch (err) {
            setError(err.message || "No se pudo actualizar la tarea.");
        } finally {
            setIsToggling(false);
        }
    };

    const handleDelete = async () => {
        setIsDeleting(true);
        setError("");

        try {
            await onDelete(task.id);
        } catch (err) {
            setError(err.message || "No se pudo eliminar la tarea.");
        } finally {
            setIsDeleting(false);
        }
    };

    const isBusy = isToggling || isDeleting;


    return (
        <div
            className={`
                ${styles["task-item"]}
                ${task.completed ? styles["task-item--completed"] : ""}
                ${compact ? styles.compact : ""}
            `}
        >
            <p className={styles["task-item__title"]}>
                {label}: {task.title}
            </p>

            <span className={styles["task-item__status"]}>
                {task.completed ? "Hecha" : "Pendiente"}
            </span>

            <button
                type="button"
                onClick={handleToggle}
                disabled={isBusy}
                aria-pressed={task.completed}
            >
                {isToggling
                    ? "Actualizando..."
                    : task.completed
                        ? "Marcar como pendiente"
                        : "Completar tarea"}
            </button>

            <button
                type="button"
                onClick={() => onEdit(task)}
                disabled={isBusy}
                aria-label={`Editar tarea: ${task.title}`}
            >
                Editar
            </button>

            {!confirmDelete ? (
                <button
                    type="button"
                    onClick={() => {
                        setError("");
                        setConfirmDelete(true);
                    }}
                    disabled={isBusy}
                >
                    Eliminar
                </button>
            ) : (
                <div className={styles["task-item__delete-confirm"]}>
                    <p>¿Seguro que querés eliminar esta tarea?</p>

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={isBusy}
                    >
                        {isDeleting ? "Eliminando..." : "Sí, eliminar"}
                    </button>

                    <button
                        type="button"
                        onClick={() => setConfirmDelete(false)}
                        disabled={isBusy}
                    >
                        Cancelar
                    </button>
                </div>
            )}

            {error && (
                <p className={styles["task-item__error"]} role="alert">
                    {error}
                </p>
            )}

            <details className={styles["task-item__details"]}>
                <summary>Detalle</summary>
                <p>{task.description || task.title}</p>
            </details>
        </div>
    );
}