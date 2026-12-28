import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function ThemeSync() {
  const theme = useSelector((state) => state.preferences.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return null;
}