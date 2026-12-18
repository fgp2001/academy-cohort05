# Estado compartido con Zustand (preferencias con selectores y persist)
 
> **No mergear a main.** Es una rama alternativa de estado compartido con Zustand. Según lo hablado en clase, la lógica de tareas queda en la base (main) y cada forma de compartir el estado vive en su propia rama: estado/context, estado/zustand y estado/redux, todas saliendo de la misma base para poder compararlas.
 
## Descripción
 
Las preferencias (tema y modo compacto) pasan a un store de Zustand. A diferencia de Context, el store guarda el estado fuera de React, no necesita Provider y cada componente se suscribe con un selector solo al dato que usa. Con persist, las preferencias sobreviven a una recarga.
 
## Práctica 1: el store de preferencias, sin Provider
 
- Rama estado/zustand creada desde main e instalación de zustand.
- src/stores/preferences.js: create devuelve el hook usePreferences, con el state theme ("light" / "dark") y compact, y las acciones toggleTheme y toggleCompact. Es un .js: no hay JSX ni componente.
- TaskHeader: los toggles "Modo oscuro" y "Modo compacto" leen el state y las acciones con un selector por dato (usePreferences((s) => s.theme), etc.) y usan aria-pressed. Las acciones son funciones que no cambian, así que seleccionarlas no provoca renders.
- TaskItem lee compact con un selector. TaskPage y TaskList no reciben ni pasan compact; la tarea destacada mantiene su variant="compact" porque es el diseño de esa tarjeta, no la preferencia del usuario.
- main.jsx no suma ningún Provider.
- El tema se aplica con un efecto que pone data-theme en el <html>, y en index.css :root[data-theme="light"] y :root[data-theme="dark"] redefinen las variables de color, así cambia toda la página.
- El efecto está en un componente ThemeSync (lee theme y devuelve null), no en App. Si App leyera theme, al cambiar el tema se volvería a renderizar con todos sus hijos, incluidos los TaskItem, y se perdería la ventaja de los selectores.
 
## Práctica 2: persist y la nueva medición
 
- El store está envuelto con persist y name: "kopius-preferences". Se guarda el state como JSON en localStorage; las funciones no.
- Al recargar, el tema y el modo compacto se mantienen.
- La clave aparece en DevTools → Application → Local Storage → kopius-preferences, con un valor como {"state":{"theme":"dark","compact":true},"version":0}.
- Extra: acción resetPreferences (set con un valor fijo: theme "light" y compact false) y botón "Restablecer" en TaskHeader.
 
### Medición con React DevTools
 
Se activó "Highlight updates when components render" (y el Profiler). Para la prueba se comentó el timer de "Actualizado hace X s", que re-renderiza TaskPage y sus hijos cada segundo.
 
Comprobación: al cambiar el tema no se pinta ningún TaskItem; al cambiar el modo compacto se pintan todos.
 
| | Context (clase 27) | Zustand (clase 28) |
|---|---|---|
| Cambiar el tema | PreferencesProvider, TaskHeader y todos los TaskItem | ThemeSync y TaskHeader. Ningún TaskItem |
| Cambiar el modo compacto | PreferencesProvider, TaskHeader y todos los TaskItem | TaskHeader y todos los TaskItem |
| Por qué | useContext entrega el value entero: todos los que leen el contexto se renderizan ante cualquier cambio | Cada componente se suscribe con un selector y solo se renderiza si cambia lo que devuelve |
 
Conclusión: con Context, TaskItem se renderiza al cambiar el tema aunque solo usa compact; con Zustand, el selector hace que solo escuche compact.
 
## Tarea: qué cambió en los re-renders respecto de Context
 
Comparando la lista de la clase 27 (Context) con la de hoy (Zustand):
 
- **Al cambiar el tema**, con Context se renderizaban TaskHeader y todos los TaskItem. Con Zustand se renderizan solo ThemeSync y TaskHeader: ningún TaskItem.
- **Al cambiar el modo compacto**, en los dos casos se renderizan TaskHeader y todos los TaskItem, porque los dos usan compact.
 
**Por qué:** con Context, useContext entrega el value entero y no hay selectores. Cualquier cambio en el value (tema o modo compacto) vuelve a renderizar a todos los que leen el contexto, aunque usen solo una parte. Con Zustand, cada componente se suscribe con un selector y solo se renderiza si cambia el valor que devuelve. TaskItem lee usePreferences((s) => s.compact): al cambiar el tema su selector devuelve lo mismo, así que no se renderiza.
 
Un detalle que apareció al medir: si App leyera theme para aplicar el tema, al cambiarlo App se volvería a renderizar con todos sus hijos, y los TaskItem se pintarían igual (no por el store, sino porque se renderiza el padre). Por eso el efecto del tema está en ThemeSync, un componente que no tiene hijos.
 
## Preguntas de la clase
 
**01. ¿Dónde vive el estado ahora? ¿Quién importa el store?**
Vive en un módulo de JavaScript, src/stores/preferences.js, fuera de React y sin Provider. Lo importan los componentes que lo usan: TaskHeader (theme, compact y las acciones), TaskItem (compact) y ThemeSync (theme). TaskPage, TaskList y App no lo importan.
 
**02. ¿Qué guardó persist y qué no?**
Guardó el state, theme y compact, como JSON en localStorage bajo la clave "kopius-preferences". No guardó las acciones (toggleTheme, toggleCompact, resetPreferences), porque las funciones no se pueden pasar a JSON; se vuelven a crear al cargar el store.
 
**03. ¿Dónde usarías getState y dónde no?**
Lo usaría fuera de los componentes (en un test, una utilidad o api.js) o para leer un valor puntual dentro de un handler, por ejemplo al exportar las tareas con el compact actual. No lo usaría en el render de un componente: getState no suscribe, así que el componente no se actualizaría cuando el valor cambie. En el render va el hook con un selector.
 
**04. ¿Qué cambió en los re-renders al cambiar el tema? ¿Por qué?**
Con Context se renderizaban TaskHeader y todos los TaskItem; con Zustand solo ThemeSync y TaskHeader. Los TaskItem dejaron de renderizarse porque leen compact con un selector, y al cambiar el tema ese valor no cambia. Con Context no había selectores: useContext entregaba el value entero.
 
## Context vs. Zustand
 
| | Context | Zustand |
|---|---|---|
| Dónde vive el estado | En un componente (el Provider) | En un módulo de JavaScript, fuera de React |
| Provider | Hace falta envolver la app | No: se importa el hook |
| Suscripción | El value entero | Un selector por dato |
| Guardar en localStorage | A mano | Con el middleware persist |
 
## Capturas
 
Clave kopius-preferences en Local Storage:
 
![alt text](image.png)
