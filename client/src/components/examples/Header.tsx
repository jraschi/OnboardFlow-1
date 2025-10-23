import { ThemeProvider } from "../ThemeProvider";
import { Header } from "../Header";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <div className="bg-background">
        <Header />
      </div>
    </ThemeProvider>
  );
}
