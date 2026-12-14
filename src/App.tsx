import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { useTheme } from "./hooks/useTheme";
import { countPageView, initGoatCounter } from "./lib/analytics";
import { useRoute } from "./lib/router";
import { GamePage } from "./pages/GamePage";
import { HomePage } from "./pages/HomePage";
import { StatsPage } from "./pages/StatsPage";

export function App() {
  const { theme, toggleTheme } = useTheme();
  const route = useRoute();

  useEffect(() => {
    initGoatCounter();
  }, []);

  // One GoatCounter page view per route (hash routes aren't counted by default).
  useEffect(() => {
    if (route.name !== "stats") countPageView();
  }, [route]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="flex-1">
        {route.name === "game" ? (
          <GamePage key={route.id} id={route.id} />
        ) : route.name === "stats" ? (
          <StatsPage />
        ) : (
          <HomePage />
        )}
      </main>
      <Footer />
    </div>
  );
}
