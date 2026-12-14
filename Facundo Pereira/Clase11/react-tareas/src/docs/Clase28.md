# Clase 28 – Zustand, persist y re-renders

## 1. Implementación de Zustand

Se reemplazó el uso de React Context API y Provider por Zustand para administrar las preferencias visuales de la aplicación.

Se creó `src/stores/preferences.js`, utilizando `create` para definir un store global.

El store contiene:

- `theme`: almacena el tema actual (`light` o `dark`).
- `compact`: indica si está activado el modo compacto.
- `toggleTheme`: alterna entre tema claro y oscuro.
- `toggleCompact`: activa o desactiva el modo compacto.
- `resetPreferences`: restablece las preferencias a sus valores iniciales.

Los componentes acceden al estado mediante selectores:

```jsx
const theme = usePreferencesStore((state) => state.theme);
const toggleTheme = usePreferencesStore((state) => state.toggleTheme);
```

De esta manera, cada componente se suscribe únicamente a los valores que necesita.

### Distribución del store

- `App` consume `theme` para aplicar el atributo `data-theme` al contenedor principal.
- `TaskHeader` consume `theme`, `compact` y sus acciones para controlar las preferencias.
- `TaskItem` consume únicamente `compact` para adaptar su presentación.

No se utiliza ningún Provider ni se pasan las preferencias mediante props a través de los componentes intermedios.

## 2. Persistencia con persist

Se incorporó el middleware `persist` de Zustand para conservar las preferencias entre recargas de página.

Se configuró la clave:

```javascript
{
    name: "kopius-preferences"
}
```

El almacenamiento utilizado es `localStorage`.

### ¿Qué guardó persist y qué no?

**Guardó:**
- El valor de `theme`.
- El valor de `compact`.

**No guardó:**
- Las funciones y acciones del store, como `toggleTheme`, `toggleCompact` y `resetPreferences`.
- Los componentes React.
- Los estados locales de otros componentes.

Las acciones siguen disponibles porque se definen nuevamente al inicializar el store. Persist guarda los datos serializables del estado, no las funciones.

Se comprobó su funcionamiento modificando las preferencias, recargando la página y verificando que los valores se mantuvieran.

## 3. Preguntas del REVIEW

### 01. ¿Dónde vive el estado ahora? ¿Quién importa el store?

El estado vive en el store global definido en `src/stores/preferences.js`.

Los componentes que necesitan acceder a las preferencias importan `usePreferencesStore` directamente.

En nuestra implementación lo utilizan `App`, `TaskHeader` y `TaskItem`.

No necesitamos Provider porque Zustand administra el estado fuera del árbol de componentes de React.

### 02. ¿Qué guardó persist y qué no?

Persist guardó los valores de `theme` y `compact` en Local Storage.

No guardó las funciones del store ni los estados locales de los componentes. Las acciones se vuelven a definir cuando se inicializa el store.

### 03. ¿Dónde usarías getState y dónde no?

Utilizaría `getState()` cuando necesito consultar el estado actual de manera imperativa, fuera del ciclo de renderizado de React.

Por ejemplo, en una función externa, un servicio o una operación que necesite consultar una preferencia puntual sin suscribirse a sus cambios.

No lo utilizaría para obtener valores que deben actualizar automáticamente la interfaz, como el tema o el modo compacto dentro de un componente.

Para esos casos utilizaría los selectores:

```jsx
const theme = usePreferencesStore((state) => state.theme);
```

De esta manera, el componente queda suscripto al valor y se actualiza cuando corresponde.

### 04. ¿Qué cambió en los re-renders al cambiar el tema? ¿Por qué?

Con Zustand, los selectores permiten que cada componente se suscriba únicamente a la parte del estado que necesita.

Sin embargo, también hay que considerar los re-renders provocados por los componentes padres.

En nuestra implementación, `App` consume `theme`. Cuando cambia el tema, `App` vuelve a renderizarse y React vuelve a ejecutar sus componentes descendientes.

Por eso observamos que se resaltan `TaskHeader`, `Panel`, `TaskList`, `TaskItem`, `TaskSummary` y otros componentes de la página.

En cambio, al cambiar el modo compacto, observamos principalmente `TaskHeader` y `TaskItem`, porque ambos consumen directamente `compact`, mientras que `App` no está suscripto a ese valor.

## 4. Observaciones con React DevTools

Se utilizó la opción **Highlight updates when components render** para identificar visualmente los componentes que vuelven a renderizarse.

### Al cambiar el tema

Se observó:
- `App` (identificado por el contorno exterior).
- `TaskHeader`.
- `Panel`.
- `TaskList`.
- `TaskItem`.
- `TaskSummary`.

Esto sucede porque `App` está suscripto a `theme`. Al actualizarse, React vuelve a ejecutar sus componentes descendientes.

### Al cambiar el modo compacto

Se observó:
- `TaskHeader`.
- `TaskItem`.

Esto sucede porque ambos componentes consumen `compact` mediante selectores de Zustand.

Los componentes que no consumen ese valor no reciben una actualización directa del store.

## 5. Comparación con Context API – Clase 27

En la práctica anterior se utilizaron `PreferencesContext` y `PreferencesProvider`.

La observación realizada en aquella implementación fue:

| Acción | Context API – Clase 27 |
|---|---|
| Cambiar tema | TaskHeader y TaskItem |
| Cambiar compacto | TaskHeader y TaskItem |

En la implementación actual con Zustand:

| Acción | Zustand – Clase 28 |
|---|---|
| Cambiar tema | App y sus componentes descendientes |
| Cambiar compacto | TaskHeader y TaskItem |

### ¿Por qué existe esta diferencia?

Con Context API, `TaskHeader` y `TaskItem` consumían el mismo contexto. Cuando cambiaba cualquier propiedad de su `value`, ambos podían volver a renderizarse.

Con Zustand, los selectores permiten suscribirse a valores específicos.

Sin embargo, en nuestra implementación `App` también consume `theme` para aplicar el tema al contenedor principal. Por eso, cuando cambia ese valor, se vuelve a renderizar `App` y sus descendientes.

La diferencia observada no se debe únicamente a Context API frente a Zustand, sino también a dónde ubicamos los consumidores del estado.

## 6. Conclusión

Con esta práctica incorporamos Zustand como alternativa a React Context API para administrar estado global.

Aprendimos a:

- Crear un store global con `create`.
- Utilizar selectores para consumir valores específicos.
- Evitar la necesidad de Provider.
- Persistir preferencias utilizando `persist` y Local Storage.
- Restablecer el estado mediante una acción del store.
- Observar y analizar los re-renders con React DevTools.
- Diferenciar las actualizaciones provocadas por un cambio en el store de las provocadas por los componentes padres.

La principal conclusión es que Zustand permite seleccionar qué parte del estado consume cada componente, pero no evita automáticamente los re-renders que se producen cuando un componente padre vuelve a renderizarse.