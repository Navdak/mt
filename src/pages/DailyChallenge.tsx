import { useNavigate } from "react-router-dom";
import { CalendarDays, Flame } from "lucide-react";
import { PageTransition } from "@/components/design/PageTransition";
import { GlassCard } from "@/components/design/GlassCard";
import { NeonButton } from "@/components/design/NeonButton";

export function DailyChallenge() {
  const nav = useNavigate();
  return (
    <PageTransition>
      <h1 className="display text-3xl font-bold mb-5">Daily Challenge</h1>
      <GlassCard glow="cyan" hi className="text-center space-y-3 mb-4">
        <CalendarDays size={36} className="text-cyan mx-auto" />
        <p className="display text-xl font-semibold">5 curated questions</p>
        <p className="text-muted text-sm">Same set worldwide. One attempt. Bonus XP for a perfect run.</p>
        <NeonButton onClick={() => nav("/game")}>Start today's set</NeonButton>
      </GlassCard>
      <GlassCard className="flex items-center gap-3">
        <Flame className="text-gold" />
        <div><p className="font-semibold">Daily streak</p><p className="text-xs text-muted">Keep it alive for multiplier rewards</p></div>
        <span className="ml-auto nums text-2xl font-bold text-gold">4</span>
      </GlassCard>
    </PageTransition>
  );
}
