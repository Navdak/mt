import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Swords, Loader2, Globe } from "lucide-react";
import { PageTransition } from "@/components/design/PageTransition";
import { GlassCard } from "@/components/design/GlassCard";
import { NeonButton } from "@/components/design/NeonButton";

export function MultiplayerLobby() {
  const nav = useNavigate();
  const [searching, setSearching] = useState(false);

  const match = () => {
    setSearching(true);
    // In prod: open a WebSocket / WebRTC channel and pair players.
    setTimeout(() => nav("/game"), 2200);
  };

  return (
    <PageTransition>
      <h1 className="display text-3xl font-bold mb-5">Duel Mode</h1>
      <GlassCard glow="violet" hi className="text-center space-y-4">
        <Swords size={40} className="text-violet mx-auto" />
        <p className="display text-xl font-semibold">1v1 real-time</p>
        <p className="text-muted text-sm">Same questions, fastest correct answer wins the rung. Best of 15.</p>

        {searching ? (
          <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.4 }}
            className="flex items-center justify-center gap-2 text-cyan">
            <Loader2 className="animate-spin" /> Finding an opponent…
          </motion.div>
        ) : (
          <NeonButton variant="primary" onClick={match}>
            <span className="flex items-center gap-2"><Globe size={18} /> Quick match</span>
          </NeonButton>
        )}
      </GlassCard>
      <p className="mt-4 text-center text-xs text-muted">Private rooms & friend invites slot in below.</p>
    </PageTransition>
  );
}
