import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppShell } from "@/components/layout/AppShell";
import { Splash } from "@/pages/Splash";
import { Login } from "@/pages/Login";
import { Dashboard } from "@/pages/Dashboard";
import { Profile } from "@/pages/Profile";
import { Leaderboards } from "@/pages/Leaderboards";
import { DailyChallenge } from "@/pages/DailyChallenge";
import { JourneyMap } from "@/pages/JourneyMap";
import { Game } from "@/pages/Game";
import { Results } from "@/pages/Results";
import { Achievements } from "@/pages/Achievements";
import { Settings } from "@/pages/Settings";
import { SeasonPass } from "@/pages/SeasonPass";
import { MultiplayerLobby } from "@/pages/MultiplayerLobby";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/leaderboards" element={<Leaderboards />} />
          <Route path="/daily" element={<DailyChallenge />} />
          <Route path="/journey" element={<JourneyMap />} />
          <Route path="/game" element={<Game />} />
          <Route path="/results" element={<Results />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/season" element={<SeasonPass />} />
          <Route path="/multiplayer" element={<MultiplayerLobby />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
