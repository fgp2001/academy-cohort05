## Implementación de Context API y análisis de re-renders

### Cambios realizados

**Práctica 1 – PreferencesContext**
- Se creó `PreferencesContext` para centralizar las preferencias visuales de la aplicación.
- Se implementaron los estados `theme` y `compact`, junto con las funciones `toggleTheme` y `toggleCompact`.
- Se creó el hook personalizado `usePreferences()`, con validación para evitar su uso fuera del Provider.
- Se envolvió la aplicación con `PreferencesProvider` desde `main.jsx`.
- `TaskHeader` consume el contexto para permitir cambiar el tema y el modo compacto.
- `TaskItem` consume directamente `compact` para adaptar su presentación, evitando pasar esta propiedad por varios componentes.
- Se agregaron estilos para los temas claro/oscuro y el modo compacto.

**Práctica 2 – TasksContext**
- Se creó `TasksContext` y su correspondiente `TasksProvider`.
- Se implementó `useTasksContext()` para acceder globalmente a los datos y operaciones de las tareas.
- `useTasks()` ahora se ejecuta una sola vez dentro de `TasksProvider`.
- Se modificó `TaskPage` para consumir las tareas desde el contexto, eliminando la llamada directa al hook.
- Se agregó `AppHeader`, que muestra la cantidad de tareas pendientes y el estado de carga.
- Se integró `TasksProvider` en `main.jsx`, compartiendo el mismo estado entre `AppHeader` y `TaskPage`.

### Observaciones con React DevTools

Se utilizó la opción **Highlight updates when components render** para observar los re-renders.

- Al cambiar el tema, se resaltan `TaskHeader` y `TaskItem`.
- Al activar o desactivar el modo compacto, también se resaltan ambos componentes.
- Al completar una tarea, se observan re-renders en `AppHeader`, `TaskPage` y sus componentes descendientes, incluidos los elementos de la lista.

Esto permitió observar cómo los cambios en el valor de un contexto pueden provocar re-renders en sus consumidores, incluso cuando no todos necesitan utilizar la propiedad que cambió.

### Preguntas

**1. ¿Qué props desaparecieron del camino?**

Las relacionadas con las preferencias visuales, principalmente `compact`. Ya no es necesario pasarlas desde `TaskPage` o `TaskList` hasta `TaskItem`, porque el componente accede directamente a `PreferencesContext`.

**2. ¿Dónde se llama `useTasks` ahora? ¿Cuántas veces?**

Se llama únicamente dentro de `TasksProvider`, una sola vez. De esta manera, `AppHeader` y `TaskPage` comparten la misma instancia del estado.

**3. ¿Por qué preferencias y tareas van en contextos separados?**

Porque representan responsabilidades diferentes. `PreferencesContext` administra las preferencias visuales, mientras que `TasksContext` administra los datos y las operaciones de las tareas. Separarlos evita mezclar responsabilidades y permite que cada contexto tenga sus propios consumidores.

**4. ¿Qué se re-renderiza al completar una tarea?**

Se actualiza `TasksProvider` y pueden volver a renderizarse sus consumidores, como `AppHeader` y `TaskPage`. También se vuelven a ejecutar los componentes descendientes de `TaskPage`, incluyendo `TaskList` y sus `TaskItem`, ya que no estamos utilizando optimizaciones como `React.memo`.

### Resultado

Se completaron ambas prácticas, verificando el funcionamiento de los contextos, la actualización compartida del estado y el comportamiento de los re-renders mediante React DevTools.