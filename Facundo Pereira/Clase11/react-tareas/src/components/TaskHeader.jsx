import "./TaskHeader.css"
import { usePreferencesStore } from "../stores/preferences";

export default function TaskHeader({ title, subtitle }) {
    const theme = usePreferencesStore((state) => state.theme);
    const toggleTheme = usePreferencesStore((state) => state.toggleTheme);

    const compact = usePreferencesStore((state) => state.compact);
    const toggleCompact = usePreferencesStore((state) => state.toggleCompact);

    const resetPreferences = usePreferencesStore((state) => state.resetPreferences);
    return (
        <div className="task-header">
            <div>
                <h1 className="task-header__title">{title}</h1>
                <h3>{subtitle}</h3>
            </div>

            <div className="task-header__actions">
                <button type="button" onClick={toggleTheme}>
                    {theme === "light" ? "Modo oscuro" : "Modo claro"}
                </button>

                <button type="button" onClick={toggleCompact}>
                    {compact ? "Desactivar compacto" : "Activar compacto"}
                </button>

                <button type="button" onClick={resetPreferences}>
                    Restablecer
                </button>
            </div>
        </div>
    );

    //0: No TaskHeader, No cambia DOM.
    //1: Si TaskHeader, Si cambia DOM.
    //2: Si TaskHeader, No cambia DOM.
    //3: No TaskHeader, No cambia DOM.
    //4: Si TaskHeader, Si cambia DOM.
    //5: Si TaskHeader, Si cambia DOM.

    //Se visualiza un numero mayor que 1, se ve 2 ya que la variable esta fuera del componente
    //Cada vez que React ejecuta TaskHeader, se incrementa una variable que ya existia
}