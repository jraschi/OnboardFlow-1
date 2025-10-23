import { ThemeProvider } from "../../components/ThemeProvider";
import { Header } from "../../components/Header";
import NewHireDetail from "../NewHireDetail";

export default function NewHireDetailExample() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header />
        <NewHireDetail />
      </div>
    </ThemeProvider>
  );
}
