# estado/zustand: preferencias, tareas y contador con Zustand

## Qué hace este PR

Pasa todo el estado compartido de la app a Zustand, sin ningún Provider en "main.jsx":

- **Preferencias** (clase 28): tema y modo compacto en un store con "persist".
- **Tareas** (clase 29): la lógica de "useTasks" pasa a un store con acciones asíncronas, y se borra "useTasks.js".
- **Contador** (clase 29): "AppHeader" fuera de "TaskPage", con "X pendientes" por selector y "Cargando…" mientras carga.

> **No mergear a main.** Esta rama queda como la versión con Zustand. Main sigue siendo la base para las otras ramas ("estado/context" y "estado/redux").

## Cambios

### Preferencias (clase 28)
- "src/stores/preferences.js": "theme", "compact", "toggleTheme", "toggleCompact" y "resetPreferences", con "persist" (clave "kopius-preferences").
- "TaskHeader" lee cada valor con su propio selector y suma los botones "Modo oscuro", "Modo compacto" y "Restablecer".
- "TaskItem" selecciona solo "compact".
- "ThemeSync" aplica "data-theme" en "<html>". El efecto vive ahí y no en "App", para no re-renderizar toda la app al cambiar el tema.

### Tareas (clase 29)
- "src/stores/tasks.js": "tasks", "loading" (arranca en "true") y "error", más las acciones "load", "addTask", "toggleTask", "editTask" y "removeTask".
- Cada acción hace "await" a "api.js" y recién después llama a "set". Si la API falla, no llega al "set": la lista queda igual y el error sube a quien llamó a la acción.
- "toggleTask" usa "get()" para leer la tarea actual sin suscribirse.
- "TaskPage" lee el store con un selector envuelto en "useShallow", porque arma un objeto. Sin "useShallow", Zustand 5 tira "Maximum update depth exceeded".
- "TaskPage" llama a "load" en un "useEffect" con "[load]". El botón "Reintentar" usa la misma acción.
- "filter", "query" y "editingTask" siguen siendo estado local de "TaskPage". "visibleTasks" y el resumen se siguen calculando en el render.
- Se borra "src/hooks/useTasks.js": ningún archivo lo importa.

### Contador (clase 29)
- "src/components/AppHeader.jsx", renderizado en "App" fuera de "TaskPage".
- "pending" se calcula con un selector que devuelve un número. No se guarda un "pendingCount" en el store, porque es un dato derivado.
- Extra: "loading" tiene su propio selector y el header muestra "Cargando…" mientras es "true".

## Re-renders (React DevTools, Highlight updates)

### Clase 28: preferencias

| Acción | Context | Zustand |
|---|---|---|
| Cambiar tema | PreferencesProvider, TaskHeader y todos los TaskItem | ThemeSync y TaskHeader |
| Modo compacto | PreferencesProvider, TaskHeader y todos los TaskItem | TaskHeader y todos los TaskItem |

### Clase 29: tareas

| Acción | Context | Zustand |
|---|---|---|
| Completar una tarea | TasksProvider, AppHeader, TaskPage y los TaskItem | AppHeader, TaskPage y los TaskItem |
| Borrar una tarea pendiente | AppHeader, TaskPage y la lista | AppHeader, TaskPage y la lista |
| Borrar una tarea completada | AppHeader **se pinta** | AppHeader **no se pinta** |

Al borrar una tarea completada, la cantidad de pendientes no cambia. Con Zustand, el selector de "AppHeader" devuelve el mismo número y el componente no se re-renderiza. Con Context, "AppHeader" recibe el "value" entero del Provider, que cambia con cada cambio de "tasks".

## Cómo probarlo

1. "npm install" y "npm run dev".
2. Recargar: el header muestra "Cargando…" y después "X pendientes".
3. Crear, completar, editar y borrar tareas: todo funciona igual que antes.
4. Los seis estados de la clase 26: cargando, error con "Reintentar", vacío, sin resultados, lista y falla al guardar.
5. Falla forzada: descomentar en "api.js" la línea que hace fallar "updateTask" para el id 2 y completar esa tarea. La lista queda igual y se ve el error en el "TaskItem". Después, volver a comentarla.
6. Cambiar el tema y el modo compacto, y recargar: las preferencias se mantienen.