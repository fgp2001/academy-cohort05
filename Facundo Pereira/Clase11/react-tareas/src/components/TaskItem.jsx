import styles from "./TaskItem.module.css";

export default function TaskItem({
    task,
    label = "Tarea",
    variant = "default",
    onToggleTask,
    onEdit
}) {
    return (
        <div
            className={`
                ${styles["task-item"]}
                ${task.completed ? styles["task-item--completed"] : ""}
                ${variant === "compact" ? styles.compact : ""}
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
                onClick={() => onToggleTask(task.id)}
                aria-pressed={task.completed}
            >
                {task.completed ? "Marcar como pendiente" : "Completar tarea"}
            </button>

            <button
                type="button"
                onClick={() => onEdit(task)}
                aria-label={`Editar tarea: ${task.title}`}
            >
                Editar
            </button>
            
            <details className={styles["task-item__details"]}>
                <summary>Detalle</summary>
                <p>{task.description || task.title}</p>
            </details>
        </div>
    );
}