import { ThemeProvider } from "../../components/ThemeProvider";
import { Header } from "../../components/Header";
import Dashboard from "../Dashboard";

export default function DashboardExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <Dashboard />
      </div>
    </ThemeProvider>
  );
}
