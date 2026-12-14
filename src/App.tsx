import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useTheme } from "./hooks/useTheme";
import { useRoute } from "./lib/router";
import { GamePage } from "./pages/GamePage";
import { HomePage } from "./pages/HomePage";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const route = useRoute();

  return (
    <div className="flex min-h-dvh flex-col">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        {route.name === "game" ? <GamePage key={route.id} id={route.id} /> : <HomePage />}
      </main>
      <Footer />
    </div>
  );
}
