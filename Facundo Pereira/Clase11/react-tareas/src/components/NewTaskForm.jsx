import { useState, useRef, useEffect } from "react";
import styles from "./NewTaskForm.module.css";

export default function NewTaskForm({
    onSubmit,
    initialTitle = "",
    initialDescription = "",
    submitLabel = "Agregar tarea",
    onCancel
}) {
    const [title, setTitle] = useState(initialTitle);
    const [description, setDescription] = useState(initialDescription);
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const titleRef = useRef(null);

    const isEditing = submitLabel === "Guardar cambios";

    useEffect(() => {
        setTitle(initialTitle);
        setDescription(initialDescription);
        setError("");
        titleRef.current?.focus();
    }, [initialTitle, initialDescription]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("El título es obligatorio.");
            titleRef.current?.focus();
            return;
        }

        setIsSaving(true);
        setError("");

        try {
            await onSubmit({
                title: title.trim(),
                description: description.trim()
            });

            setTitle("");
            setDescription("");
        } catch (err) {
            setError(err.message || "No se pudo guardar la tarea.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleTitleChange = (e) => {
        setTitle(e.target.value);

        if (error) {
            setError("");
        }
    };

    return (
        <form className={styles["task-form"]} onSubmit={handleSubmit}>
            <div className={styles["task-form__header"]}>
                <span className={styles["task-form__eyebrow"]}>
                    GESTIÓN DE TAREAS
                </span>

                <h3 className={styles["task-form__title"]}>
                    {isEditing ? "Editar tarea" : "Nueva tarea"}
                </h3>

                <p className={styles["task-form__description"]}>
                    {isEditing
                        ? "Modificá los datos de la tarea."
                        : "Completá los campos para agregar una nueva tarea."}
                </p>
            </div>

            <div className={styles["task-form__field"]}>
                <label htmlFor="new-task-title">
                    Título <span>*</span>
                </label>

                <input
                    ref={titleRef}
                    id="new-task-title"
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="Ej. Preparar la presentación"
                    maxLength={200}
                    required
                    disabled={isSaving}
                    aria-invalid={!!error}
                    aria-describedby={error ? "title-error" : undefined}
                />

                <small className={styles["task-form__counter"]}>
                    {title.length}/200 caracteres
                </small>
            </div>

            <div className={styles["task-form__field"]}>
                <label htmlFor="new-task-description">
                    Descripción <span>(opcional)</span>
                </label>

                <textarea
                    id="new-task-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Agregá algunos detalles sobre la tarea..."
                    rows={3}
                    disabled={isSaving}
                />
            </div>

            {error && (
                <p
                    id="title-error"
                    className={styles["task-form__error"]}
                    role="alert"
                >
                    {error}
                </p>
            )}

            <div className={styles["task-form__actions"]}>
                <button
                    type="submit"
                    className={styles["task-form__submit"]}
                    disabled={isSaving}
                >
                    {isSaving ? "Guardando..." : submitLabel}
                </button>

                {onCancel && (
                    <button
                        type="button"
                        className={styles["task-form__cancel"]}
                        onClick={onCancel}
                        disabled={isSaving}
                    >
                        Cancelar
                    </button>
                )}
            </div>
        </form>
    );
}