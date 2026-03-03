import "./App.css";
import { ThemeProvider } from "./components/Theme/theme-provider";
import { Landing } from "./components/landing/landing";

function App() {
  return (
    <>
      <ThemeProvider>
        <Landing/>
      </ThemeProvider>
    </>
  );
}

export default App;
