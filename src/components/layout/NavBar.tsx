import { NavLink } from "react-router-dom";
import { Home, User, Trophy, CalendarDays, Map } from "lucide-react";
import { cn } from "@/lib/cn";

const TABS = [
  { to: "/dashboard", icon: Home, label: "Home" },
  { to: "/leaderboards", icon: Trophy, label: "Ranks" },
  { to: "/daily", icon: CalendarDays, label: "Daily" },
  { to: "/journey", icon: Map, label: "Journey" },
  { to: "/profile", icon: User, label: "You" },
];

/** Floating bottom navigation — mobile-first, glass, neon active state. */
export function NavBar() {
  return (
    <nav className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 glass glass-hi px-2 py-2 rounded-3xl flex gap-1">
      {TABS.map(({ to, icon: Icon, label }) => (
        <NavLink key={to} to={to} className={({ isActive }) =>
          cn("flex flex-col items-center gap-0.5 rounded-2xl px-4 py-2 text-[10px] transition",
            isActive ? "bg-gradient-to-br from-cyan/30 to-violet/30 text-cyan neon-cyan" : "text-muted hover:text-ink")
        }>
          <Icon size={20} /><span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
