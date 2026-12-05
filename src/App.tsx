import React, { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import { VoiceProvider, useVoiceContext } from "./context/VoiceContext";
import { Sidebar } from "./components/layout/Sidebar";
import { TopHeader } from "./components/layout/TopHeader";
import { MobileNav } from "./components/layout/MobileNav";
import { Footer } from "./components/layout/Footer";
import { GuidedTour } from "./components/help/GuidedTour";
import { HomePage } from "./pages/HomePage";
import { ExplorePage } from "./pages/ExplorePage";
import { LearningSpacePage } from "./pages/LearningSpacePage";
import { AskAgamiPage } from "./pages/AskAgamiPage";
import { MyLearningPage } from "./pages/MyLearningPage";
import { UserGuidePage } from "./pages/UserGuidePage";
import { ProfilePage } from "./pages/ProfilePage";
import { InfoPage } from "./pages/InfoPage";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const { stop } = useVoiceContext();
  useEffect(() => {
    window.scrollTo(0, 0);
    stop();
  }, [pathname, stop]);
  return null;
};

const AppShell: React.FC = () => {
  const { state } = useApp();
  const { pathname } = useLocation();
  const isRight = state.prefs.sidebarPosition === "right";
  const isEditorialHome = pathname === "/";

  return (
    <div
      className={`app-shell ${isRight ? "app-shell--sidebar-right" : ""} ${
        isEditorialHome ? "app-shell--editorial-home" : ""
      }`}
    >
      <Sidebar />
      <div className="app-content-column">
        <TopHeader isEditorialHome={isEditorialHome} />
        <main id="main-content" className="site-main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/learn/:lessonId" element={<LearningSpacePage />} />
            <Route path="/ask" element={<AskAgamiPage />} />
            <Route path="/my-learning" element={<MyLearningPage />} />
            <Route path="/guide" element={<UserGuidePage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/info/:topic" element={<InfoPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <MobileNav />
      </div>
      <GuidedTour />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <VoiceProvider>
        <HashRouter>
          <ScrollToTop />
          <AppShell />
        </HashRouter>
      </VoiceProvider>
    </AppProvider>
  );
};

export default App;
