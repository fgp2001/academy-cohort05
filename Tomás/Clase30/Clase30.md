# Clase 30 — Redux Toolkit, primera parte

En la práctica 1 armé el slice de preferencias, configuré el store y conecté la app con `Provider`. En la práctica 2 conecté los botones de tema y modo compacto. También guardé las dos preferencias en `localStorage` para recuperarlas al recargar.

## 1. ¿Qué recorrido hace un clic en «Modo compacto»?

1. En `TaskHeader`, el botón ejecuta `dispatch(toggleCompact())`.
2. `toggleCompact()` crea una acción con el tipo `preferences/toggleCompact` y `dispatch` la envía al store.
3. El reducer de preferencias recibe la acción e invierte `state.preferences.compact`.
4. `TaskHeader` y `TaskItem` leen el nuevo valor con `useSelector`. El botón actualiza su `aria-pressed` y las tarjetas del listado agregan o quitan la clase `styles.compact`.

La tarea destacada conserva su estilo compacto por `variant="compact"`.

## 2. ¿Qué `type` tiene la acción del botón de tema? ¿De dónde sale?

Tiene el tipo `preferences/toggleTheme`. `createSlice` lo genera al combinar el nombre del slice (`preferences`) con el nombre del reducer (`toggleTheme`). El botón llama a `toggleTheme()` para crear la acción y la envía con `dispatch`.

## 3. ¿Qué componentes leen las preferencias y con qué selector?

| Componente | Selector | Para qué lo usa |
| --- | --- | --- |
| `TaskHeader` | `(state) => state.preferences.theme` y `(state) => state.preferences.compact` | Refleja si cada botón está activado mediante `aria-pressed`. |
| `TaskItem` | `(state) => state.preferences.compact` | Aplica el estilo compacto a la tarjeta. |
| `ThemeSync` | `(state) => state.preferences.theme` | Actualiza `data-theme` en el `<html>` para que el CSS aplique el tema. |

## 4. ¿Dónde trabaja Immer? ¿Cómo sería sin él?

Immer trabaja dentro de `toggleTheme` y `toggleCompact`, en `src/store/preferencesSlice.js`. El `state` de esos reducers es un borrador de las preferencias, así que puedo asignar `state.compact = !state.compact`. Immer usa ese cambio para producir un nuevo estado de forma inmutable.

Sin Immer, haría una copia del estado de preferencias y devolvería el nuevo objeto. Los dos casos quedarían así:

```js
function toggleTheme(state) {
  return {
    ...state,
    theme: state.theme === "light" ? "dark" : "light",
  };
}

function toggleCompact(state) {
  return {
    ...state,
    compact: !state.compact,
  };
}
```