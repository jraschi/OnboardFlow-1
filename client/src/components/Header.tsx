import { ThemeToggle } from "./ThemeToggle";
import logoUrl from "@assets/banner1_1761183033569.png";

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <img
            src={logoUrl}
            alt="US Electrical Services"
            className="h-10 object-contain"
            data-testid="img-company-logo"
          />
          <div className="border-l pl-4 h-8 flex items-center">
            <h1 className="text-xl font-semibold" data-testid="text-app-title">
              Onboarding Management
            </h1>
          </div>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
