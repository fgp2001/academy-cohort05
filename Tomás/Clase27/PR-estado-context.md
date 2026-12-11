# Estado compartido con Context (preferencias, tareas y header con pendientes)
 
> **No mergear a main.** Es una rama alternativa de estado compartido con Context. Según lo hablado en clase, la lógica de tareas queda en la base (main) y cada forma de compartir el estado vive en su propia rama: estado/context, estado/zustand y estado/redux, todas saliendo de la misma base para poder compararlas.
 
## Descripción
 
Se usa Context para compartir estado sin prop drilling: un PreferencesProvider para el tema y el modo compacto, y un TasksProvider para que un header fuera de TaskPage muestre las tareas pendientes. Además, se midieron los re-renders con React DevTools.
 
## Práctica 1: PreferencesProvider (tema y modo compacto)
 
- src/context/PreferencesContext.jsx: PreferencesContext con createContext(null), PreferencesProvider con el state theme ("light" / "dark") y compact, y las funciones toggleTheme y toggleCompact.
- Hook usePreferences: lee el contexto y, si se usa fuera del Provider, tira el error "usePreferences va dentro de <PreferencesProvider>".
- Un efecto en el Provider pone data-theme en el <html>: es algo externo a React. En index.css, :root[data-theme="light"] y :root[data-theme="dark"] redefinen las variables de color, así el tema cambia toda la página.
- La app está envuelta en main.jsx.
- TaskHeader tiene dos toggles, "Modo oscuro" y "Modo compacto", con aria-pressed.
- TaskItem lee compact del contexto. TaskPage y TaskList no reciben ni pasan compact; la tarea destacada mantiene su variant="compact" porque es el diseño de esa tarjeta, no la preferencia del usuario.
- Comprobado: sin el Provider, la app falla con el mensaje del hook.
 
## Práctica 2: TasksProvider y header con "X pendientes"
 
- src/context/TasksContext.jsx: TasksProvider llama a useTasks una sola vez y comparte lo que devuelve. useTasks no cambió.
- Hook useTasksContext, con el mismo error claro si se usa fuera del Provider.
- TaskPage dejó de llamar a useTasks y usa useTasksContext.
- AppHeader, fuera de TaskPage, muestra "X pendientes". pending es derivado: se calcula en el render desde tasks. Mientras loading es true muestra "Cargando…" (extra), y tiene aria-live="polite" para anunciar los cambios.
- Por qué un Provider y no llamar useTasks en cada componente: un hook comparte lógica, no state. Cada llamada tendría su propia copia de las tareas y su propio fetch, y el header no se enteraría de los cambios de la lista.
- Completar, agregar o borrar una tarea actualiza el contador del header.
- Comprobación: si un guardado falla en la API simulada, el header queda igual que la lista. Los dos leen el mismo tasks, y como setTasks no se ejecuta, ninguno cambia.
 
## Tarea: re-renders con React DevTools
 
Se activó "Highlight updates when components render" y se confirmó con el Profiler ("What caused this update"). Para la prueba se comentó el timer de "Actualizado hace X s", porque re-renderiza TaskPage y todos sus hijos cada segundo y tapaba el resultado.
 
| Cambiar el tema | Completar una tarea |
|---|---|
| PreferencesProvider (causa del update) | Primero, solo el TaskItem de esa tarea (busy) |
| TaskHeader | TasksProvider (causa del update) |
| TaskItem de la tarea destacada y todos los de la lista | AppHeader |
| | TaskPage y todos sus hijos: TaskHeader, Panel, TaskSummary, NewTaskForm, TaskList, todos los TaskItem y Footer |
| No se renderizan: TasksProvider, App, TaskPage, Panel, TaskList, NewTaskForm, TaskSummary | No se renderiza: PreferencesProvider |
 
Conclusiones:
 
- Context solo vuelve a renderizar a los componentes que lo leen. Los del medio (TaskPage, Panel, TaskList) quedan sin renderizar al cambiar el tema.
- No hay selectores: useContext entrega el value entero. TaskItem solo usa compact, pero se renderiza también al cambiar theme.
- Por eso conviene separar los contextos por motivo de cambio: las preferencias y las tareas en Providers distintos.
- El timer de segundos re-renderiza TaskPage y todos sus hijos cada segundo, porque su state vive en TaskPage.