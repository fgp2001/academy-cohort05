# Prácticas de React: Context API y Zustand

## Objetivo

Centralizar el manejo de preferencias y tareas utilizando Zustand, reemplazando progresivamente el estado local y Context API. También se busca comprender cómo se comportan los componentes ante los cambios de estado y analizar sus renders mediante React DevTools.

## 1. Preferencias globales

Se implementó un store independiente en `src/stores/preferences.js` para administrar las preferencias de la aplicación.

### Estado administrado

- `theme`: permite alternar entre modo claro y oscuro.
- `compact`: permite activar o desactivar la vista compacta.

### Acciones

- `toggleTheme`: cambia entre tema claro y oscuro.
- `toggleCompact`: alterna el modo compacto.
- `resetPreferences`: restablece las preferencias a sus valores iniciales.

### Persistencia

Se utilizó el middleware `persist` de Zustand para guardar las preferencias en `localStorage`.

La clave utilizada es `kopius-preferences`.

De esta manera, las preferencias se mantienen después de recargar la página.

## 2. Migración del estado de tareas a Zustand

Se creó `src/stores/tasks.js` para centralizar el estado y las operaciones relacionadas con las tareas.

Esta implementación reemplaza el hook `useTasks`, que anteriormente administraba el estado mediante `useState` y `useEffect`.

### Estado administrado

- `tasks`: listado de tareas.
- `loading`: indica si se están cargando las tareas.
- `error`: almacena los errores producidos durante la carga.

### Acciones disponibles

- `loadTasks`: obtiene las tareas desde la API.
- `reload`: vuelve a ejecutar la carga.
- `addTask`: crea una tarea.
- `toggleTask`: cambia el estado de completada o pendiente.
- `updateTask`: actualiza los datos de una tarea.
- `removeTask`: elimina una tarea.

### Operaciones asíncronas: get, set y await

Las operaciones esperan la respuesta de la API antes de modificar el estado global.

Ejemplo de actualización:

```js
toggleTask: async (id) => {
    const task = get().tasks.find((task) => task.id === id);

    if (!task) return;

    const updatedTask = await updateTask(id, {
        completed: !task.completed
    });

    set((state) => ({
        tasks: state.tasks.map((task) =>
            task.id === id
                ? { ...task, ...updatedTask }
                : task
        )
    }));
}
```

- `get()`: permite consultar el estado actual del store sin generar una suscripción.
- `await`: espera la respuesta de la API.
- `set()`: actualiza el estado global una vez recibida una respuesta exitosa.

Si la API devuelve un error, no se ejecuta `set()` y la tarea conserva su estado anterior.

## 3. AppHeader y contador de pendientes

Se creó `AppHeader.jsx` como componente independiente, ubicado fuera de `TaskPage`.

Su responsabilidad es mostrar la cantidad de tareas pendientes mediante un selector de Zustand.

```jsx
const pending = useTasksStore((state) =>
    state.tasks.filter((task) => !task.completed).length
);
```

También utiliza el estado `loading` para mostrar el mensaje `Cargando...` mientras se obtiene la información.

De esta manera, `AppHeader` y `TaskPage` consumen el mismo store sin necesidad de utilizar Context API ni pasar las tareas mediante props desde un componente padre.

## 4. Integración en TaskPage

`TaskPage` dejó de utilizar `useTasks` y pasó a consumir directamente el store de Zustand.

Se utilizó `useShallow` para agrupar los selectores:

```jsx
const {
    tasks,
    loading,
    error,
    loadTasks,
    toggleTask,
    reload,
    addTask,
    updateTask,
    removeTask
} = useTasksStore(
    useShallow((state) => ({
        tasks: state.tasks,
        loading: state.loading,
        error: state.error,
        loadTasks: state.loadTasks,
        toggleTask: state.toggleTask,
        reload: state.reload,
        addTask: state.addTask,
        updateTask: state.updateTask,
        removeTask: state.removeTask
    }))
);
```

La carga inicial se ejecuta desde un `useEffect` en `TaskPage`:

```jsx
useEffect(() => {
    const controller = new AbortController();

    loadTasks(controller.signal);

    return () => controller.abort();
}, [loadTasks]);
```

Se utiliza `AbortController` para cancelar la petición cuando corresponde.

`main.jsx` continúa sin Providers.

## 5. Los seis estados de la práctica

Se mantuvieron los estados globales y locales necesarios para representar las distintas situaciones de la aplicación.

| Estado | Implementación | Responsabilidad |
|---|---|---|
| Carga inicial | `loading` en Zustand | Indica que se están obteniendo las tareas. |
| Error de carga | `error` en Zustand | Permite mostrar el error y ofrecer reintentar. |
| Actualización en curso | `isToggling` en TaskItem | Indica que se está completando o descompletando una tarea. |
| Eliminación en curso | `isDeleting` en TaskItem | Indica que se está eliminando una tarea. |
| Confirmación de eliminación | `confirmDelete` en TaskItem | Controla la confirmación antes de eliminar. |
| Error de operación | `error` local en TaskItem | Muestra errores al completar o eliminar una tarea. |

Los estados visuales particulares de cada `TaskItem` permanecen locales porque no necesitan ser compartidos globalmente.

## 6. API simulada y manejo de errores

Se conserva la API simulada utilizada en las prácticas anteriores.

Las operaciones de creación, actualización y eliminación tienen una demora de 800 ms.

Además, se fuerza un error HTTP 500 al intentar actualizar la tarea con ID `2`.

```js
if (id === 2) {
    throw new Error("HTTP 500");
}
```

Esto permite comprobar que:

- La interfaz muestra el estado de actualización.
- La API devuelve el error.
- El estado global no se modifica.
- La tarea conserva su estado anterior.
- El error se muestra en `TaskItem`.
- Los botones vuelven a habilitarse al finalizar la operación.

También se mantienen los errores aleatorios simulados de la API.

## 7. Comparación de renders con React DevTools

Se utilizó la opción **Highlight updates when components render** para observar qué componentes vuelven a renderizarse ante distintos cambios.

### Clase 27: Context API

Se probaron los cambios de preferencias utilizando Context API.

Observaciones registradas:

- Al cambiar el tema, se resaltaron `TaskHeader` y `TaskItem`.
- Al cambiar el modo compacto, también se resaltaron `TaskHeader` y `TaskItem`.

Esto permitió observar que los consumidores de un contexto pueden volver a renderizarse cuando cambia el valor del Provider.

### Clase 28: Zustand y preferencias

Se migraron las preferencias a Zustand mediante selectores.

Observaciones registradas:

- Al cambiar el tema, se resaltó `App` y también sus componentes descendientes.
- Al cambiar el modo compacto, se resaltaron `TaskHeader` y `TaskItem`.

La diferencia se relaciona con las suscripciones y la ubicación de los selectores.

`App` consume `theme`, por lo que al cambiar esa propiedad vuelve a renderizarse. Como consecuencia, React también puede volver a evaluar sus descendientes.

En cambio, el cambio de `compact` afecta directamente a los componentes que consumen esa propiedad.

### Práctica actual: Zustand y tareas

Se incorporó el store global de tareas y el contador de pendientes en `AppHeader`.

Al completar o eliminar tareas, se observó que se resaltaban varios componentes de la interfaz.

Esto se explica principalmente porque `TaskPage` consume `tasks` y vuelve a renderizarse cuando cambia el listado. Sus componentes descendientes pueden volver a renderizarse como consecuencia de la reconciliación de React.

`useShallow` permite comparar superficialmente las propiedades seleccionadas, pero no evita los renders provocados por un componente padre.

Por otro lado, `AppHeader` utiliza un selector que devuelve un valor numérico: la cantidad de pendientes.

- Si se completa una tarea pendiente, cambia el contador y `AppHeader` necesita actualizarse.
- Si se elimina una tarea pendiente, también cambia el contador.
- Si se elimina una tarea completada, el contador no cambia y el selector no debería provocar por sí solo un nuevo render de `AppHeader`.

**Importante:** que React DevTools resalte un componente no significa necesariamente que haya cambiado su contenido visual. Puede haber vuelto a renderizarse como consecuencia de un cambio en un componente superior.

## 8. Estructura de stores

La aplicación mantiene dos stores independientes:

```text
src/
├── stores/
│   ├── preferences.js
│   └── tasks.js
├── components/
│   ├── AppHeader.jsx
│   ├── TaskPage.jsx
│   ├── TaskItem.jsx
│   └── ...
```

- `preferences.js`: administra las preferencias visuales.
- `tasks.js`: administra las tareas, sus estados y las operaciones con la API.

Esta separación permite mantener responsabilidades independientes y seleccionar únicamente los datos que necesita cada componente.

## Conclusión

Se migró el manejo de preferencias y tareas a Zustand, incorporando persistencia, selectores y operaciones asíncronas.

También se implementó un contador global de tareas pendientes fuera de `TaskPage`.

Las pruebas con React DevTools permitieron comparar el comportamiento de Context API y Zustand, comprender el impacto de las suscripciones y distinguir entre renders provocados por cambios en el store y renders derivados de componentes padres.