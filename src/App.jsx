import { UnitProvider, useUnit } from "./context/UnitContext";
import Home from "./pages/Home";

function ThemedApp() {
  const { theme } = useUnit();

  const bg =
    theme === "sky"
      ? "bg-gradient-to-br from-sky-300 via-sky-400 to-blue-500"
      : theme === "dark"
      ? "bg-gray-900"
      : "bg-white";

  return (
    <div className={`min-h-screen transition-all duration-500 ${bg}`}>
      <Home />
    </div>
  );
}

export default function App() {
  return (
    <UnitProvider>
      <ThemedApp />
    </UnitProvider>
  );
}