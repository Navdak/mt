import { useSettingsStore, THEMES } from "@/store";
import { LOCALES } from "@/lib/i18n";
import { PageTransition } from "@/components/design/PageTransition";
import { GlassCard } from "@/components/design/GlassCard";
import { cn } from "@/lib/cn";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="flex items-center justify-between gap-4 py-2"><span className="text-sm">{label}</span>{children}</div>;
}
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!on)} className={cn("h-7 w-12 rounded-full p-1 transition", on ? "bg-cyan" : "bg-white/15")}>
      <span className={cn("block h-5 w-5 rounded-full bg-void transition", on && "translate-x-5")} />
    </button>
  );
}

export function Settings() {
  const s = useSettingsStore();
  return (
    <PageTransition>
      <h1 className="display text-3xl font-bold mb-5">Settings</h1>

      <GlassCard className="mb-4 space-y-1">
        <p className="display font-semibold mb-2">Theme</p>
        <div className="flex gap-3">
          {THEMES.map((t) => (
            <button key={t.id} onClick={() => s.set("themeId", t.id)}
              className={cn("h-12 w-12 rounded-2xl", s.themeId === t.id && "ring-2 ring-cyan")}
              style={{ background: `linear-gradient(135deg, ${t.accentFrom}, ${t.accentTo})` }} aria-label={t.name} />
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mb-4">
        <p className="display font-semibold mb-2">Sound</p>
        <Row label="Music"><input type="range" min={0} max={1} step={0.1} value={s.music} onChange={(e) => s.set("music", +e.target.value)} /></Row>
        <Row label="Effects"><input type="range" min={0} max={1} step={0.1} value={s.sfx} onChange={(e) => s.set("sfx", +e.target.value)} /></Row>
        <Row label="Host voice">
          <select value={s.hostVoice} onChange={(e) => s.set("hostVoice", e.target.value as any)} className="glass rounded-xl px-3 py-1.5">
            <option className="bg-deep" value="hype">Hype</option>
            <option className="bg-deep" value="calm">Calm</option>
            <option className="bg-deep" value="witty">Witty</option>
          </select>
        </Row>
      </GlassCard>

      <GlassCard className="mb-4">
        <p className="display font-semibold mb-2">Accessibility</p>
        <Row label="Reduced motion"><Toggle on={s.reducedMotion} onChange={(v) => s.set("reducedMotion", v)} /></Row>
        <Row label="High contrast"><Toggle on={s.highContrast} onChange={(v) => s.set("highContrast", v)} /></Row>
        <Row label="Haptics"><Toggle on={s.hapticsOn} onChange={(v) => s.set("hapticsOn", v)} /></Row>
        <Row label="Text size"><input type="range" min={0.9} max={1.4} step={0.1} value={s.textScale} onChange={(e) => s.set("textScale", +e.target.value)} /></Row>
      </GlassCard>

      <GlassCard>
        <Row label="Language">
          <select value={s.language} onChange={(e) => s.set("language", e.target.value)} className="glass rounded-xl px-3 py-1.5 max-w-40">
            {LOCALES.map((l) => <option key={l.code} className="bg-deep" value={l.code}>{l.label}</option>)}
          </select>
        </Row>
      </GlassCard>
    </PageTransition>
  );
}
