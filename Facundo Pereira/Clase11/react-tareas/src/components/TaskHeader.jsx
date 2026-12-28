
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, toggleCompact } from "../store/preferencesSlice";
import "./TaskHeader.css";

export default function TaskHeader({ title, subtitle }) {
    const theme = useSelector((state) => state.preferences.theme);

    const compact = useSelector((state) => state.preferences.compact);

    const dispatch = useDispatch();

    return (
        <div className="task-header">
            <div>
                <h1 className="task-header__title">{title}</h1>
                <h3>{subtitle}</h3>
            </div>

            <div className="task-header__actions">
                <button
                    type="button"
                    onClick={() => dispatch(toggleTheme())}
                >
                    {theme === "light" ? "Modo oscuro" : "Modo claro"}
                </button>

                <button
                    type="button"
                    onClick={() => dispatch(toggleCompact())}
                >
                    {compact ? "Desactivar compacto" : "Activar compacto"}
                </button>

                <button type="button">+ Nueva Tarea</button>
            </div>
        </div>
    );
}
