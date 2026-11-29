import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import { useAuth } from "@/hooks/useAuth";
import { ThemeMenu } from "@/components/ThemeCompo/ThemeMenu";

function Header() {
  const { auth } = useAuth();
  const appName = import.meta.env.VITE_APP_NAME || "Dice";

  return (
    <header
      className="relative z-10 w-full border-b border-border bg-background/80 px-6 py-3 backdrop-blur sm:px-10 lg:px-12"
      style={{
        backgroundImage: "linear-gradient(to right, color-mix(in oklch, var(--border) 50%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--border) 15%, transparent) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    >
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link
          to="/"
          className="rounded-sm text-lg font-semibold tracking-[-0.04em] transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {appName}
        </Link>

        <div className="flex items-center gap-3">
          <ThemeMenu />
          {auth === null ? (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline">Log in</Button>
              </Link>
              <Link to="/signup">
                <Button>Sign up</Button>
              </Link>
            </div>
          ) : (
            <Link to="/c">
              <Button variant="outline">Dashboard</Button>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;