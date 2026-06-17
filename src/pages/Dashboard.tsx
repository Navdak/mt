import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Play, Swords, CalendarDays, Map, Trophy, Crown, Settings as Cog } from "lucide-react";
import { useUserStore } from "@/store";
import { PageTransition } from "@/components/design/PageTransition";
import { GlassCard } from "@/components/design/GlassCard";
import { NeonButton } from "@/components/design/NeonButton";
import { Stat } from "@/components/design/Stat";
import { fmtMoney } from "@/lib/money";

export function Dashboard() {
  const nav = useNavigate();
  const p = useUserStore((s) => s.profile);
  if (!p) { nav("/login"); return null; }

  const tiles = [
    { to: "/multiplayer", icon: Swords, label: "Duel Mode", sub: "1v1 live", glow: "violet" as const },
    { to: "/daily", icon: CalendarDays, label: "Daily Challenge", sub: "Resets in 7h", glow: "cyan" as const },
    { to: "/journey", icon: Map, label: "Journey Map", sub: `Node ${p.journeyNode}`, glow: "none" as const },
    { to: "/season", icon: Crown, label: "Season Pass", sub: `Tier ${p.seasonTier}`, glow: "gold" as const },
  ];

  return (
    <PageTransition>
      <header className="flex items-center justify-between mb-6">
        <div>
          <p className="text-muted text-sm">Welcome back</p>
          <h1 className="display text-3xl font-bold">{p.name}</h1>
        </div>
        <button onClick={() => nav("/settings")} className="glass rounded-full p-3" aria-label="Settings">
          <Cog size={20} className="text-cyan" />
        </button>
      </header>

      <GlassCard glow="gold" className="mb-6 flex items-center justify-between" hi>
        <div>
          <p className="text-muted text-xs uppercase tracking-wide">Classic Mode</p>
          <p className="display text-xl font-bold">Chase the million</p>
        </div>
        <NeonButton variant="gold" onClick={() => nav("/game")}>
          <span className="flex items-center gap-2"><Play size={18} /> Play</span>
        </NeonButton>
      </GlassCard>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {tiles.map((t, i) => (
          <motion.button key={t.to} onClick={() => nav(t.to)}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <GlassCard glow={t.glow} className="h-full text-left">
              <t.icon size={26} className="text-cyan mb-3" />
              <p className="display font-semibold">{t.label}</p>
              <p className="text-xs text-muted">{t.sub}</p>
            </GlassCard>
          </motion.button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <Stat label="Best win" value={fmtMoney(p.stats.bestWinnings)} accent />
        <Stat label="Level" value={String(p.stats.level)} />
        <Stat label="Streak" value={String(p.stats.longestStreak)} />
      </div>

      <button onClick={() => nav("/leaderboards")} className="mt-4 w-full">
        <GlassCard className="flex items-center gap-3"><Trophy className="text-gold" /><span>View global & country rankings</span></GlassCard>
      </button>
    </PageTransition>
  );
}
