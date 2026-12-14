import { useEffect } from "react";
import { usePreferences } from "../stores/preferences";

export default function ThemeSync() {
  const theme = usePreferences((s) => s.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return null;
}