import { useTheme } from "../../context/ThemeContext";

export default function AppearanceSettings() {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <div>
      <h2>Appearance</h2>
      <button onClick={toggleTheme}>
        Switch to {darkMode ? "Light" : "Dark"} Mode
      </button>
    </div>
  );
}