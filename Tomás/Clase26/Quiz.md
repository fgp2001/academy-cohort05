1) ¿Qué imprime y cuánto vale count después del click?

Imprime 0 y count queda en 1, porque las dos llamadas usan el mismo count de ese render.


2) ¿Por qué la pantalla no cambia? Corregilo.

splice modifica el mismo array y React no re-renderiza porque recibe la misma referencia.

Corrección:
function removeTask(id) {
  setTasks((prev) => prev.filter((t) => t.id !== id));
}


3) En TaskPage, ¿cuáles guardarías en state y cuáles calcularías?

filter: lo guardaría en state porque lo elige el usuario.
visibleTasks: lo calcularía porque sale de tasks, si se guarda aparte queda desactualizada cuando cambia tasks.
completedCount: lo calcularía porque sale de tasks, si se guarda aparte queda desactualizada cuando cambia tasks.
query: lo guardaría en state porque lo escribe el usuario.


4) Completás una tarea y el título de la pestaña no cambia. ¿Por qué?

Las dependencias están vacías ([]), así que el efecto corre solo al montar y no vuelve a correr cuando cambia pending. Se corrige agregándole el [pending] en las dependencias al final.


5) ¿Qué hace este return y en qué dos momentos corre?

Es el cleanup: cancela el pedido con controller.abort(). Corre antes de volver a ejecutar el efecto y cuando se desmonta el componente.


6) Si el código ya tiene try/catch, ¿por qué hace falta revisar res.ok? Dá un ejemplo de respuesta que lo necesite.

Porque fetch solo falla si no hay respuesta (es decir que la API esté apagada o sin red). Con un 404 o un 500 devuelve la respuesta normal con res.ok en false, y sin revisarlo el código sigue como si hubiera salido bien. Por eso se hace if (!res.ok) throw new Error(...).



7) ¿Qué significa que un input sea controlado? ¿Qué dos props lo hacen controlado y qué pasa si falta una? 

Un input controlado es cuando su valor vive en el state. Lo hacen controlado value (desde el state) y onChange (hacia el state).

-Sin onChange: el input queda fijo, no se puede escribir.
-Sin value: deja de ser controlado; el input guarda su propio valor y el state puede no coincidir con lo que se ve.


8) Encontrá tres problemas y corregilos.

-Falta e.preventDefault(): al enviar, el navegador recarga la página.
-No valida el título: se puede agregar una tarea vacía o con solo espacios. Falta trim() y un mensaje de error.
-El input no tiene label: no se sabe qué campo es (ni con lector de pantalla).

function NewTaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) {
      setError("Escribí un título para la tarea.");
      return;
    }
    onAdd({ title: clean });
    setTitle("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="new-title">Título</label>
      <input
        id="new-title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "title-error" : undefined}
      />
      {error && <p id="title-error">{error}</p>}
      <button type="submit">Agregar</button>
    </form>
  );
}