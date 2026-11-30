import { useState, useRef, useEffect } from "react";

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

    const titleRef = useRef(null);

    useEffect(() => {
        setTitle(initialTitle);
        setDescription(initialDescription);
        setError("");
        titleRef.current?.focus();
    }, [initialTitle, initialDescription]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("El título es obligatorio.");
            titleRef.current?.focus();
            return;
        }

        onSubmit({
            title: title.trim(),
            description: description.trim()
        });

        setTitle("");
        setDescription("");
        setError("");
    };

    const handleTitleChange = (e) => {
        setTitle(e.target.value);

        if (error) {
            setError("");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="new-task-title">
                    Título *
                </label>

                <input
                    ref={titleRef}
                    id="new-task-title"
                    type="text"
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="Nueva tarea..."
                    maxLength={200}
                    required
                    aria-invalid={!!error}
                    aria-describedby={error ? "title-error" : undefined}
                />

                {error && (
                    <p id="title-error" role="alert">
                        {error}
                    </p>
                )}

                <small>{title.length}/200 caracteres</small>
            </div>

            <div>
                <label htmlFor="new-task-description">
                    Descripción (opcional)
                </label>

                <textarea
                    id="new-task-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Agregar una descripción..."
                />
            </div>

            <button type="submit">
                {submitLabel}
            </button>

            {onCancel && (
                <button
                    type="button"
                    onClick={onCancel}
                >
                    Cancelar
                </button>
            )}
        </form>
    );
}
