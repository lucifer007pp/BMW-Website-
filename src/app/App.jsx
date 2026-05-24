import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen.jsx";
import { PremiumNav } from "./components/PremiumNav.jsx";
import { PremiumHero } from "./components/PremiumHero.jsx";
import { FeaturedModels } from "./components/FeaturedModels.jsx";
import { EnhancedConfigurator } from "./components/EnhancedConfigurator.jsx";
import { PerformanceTech } from "./components/PerformanceTech.jsx";
import { ElectricVision } from "./components/ElectricVision.jsx";
import { Innovation } from "./components/Innovation.jsx";
import { Experience } from "./components/Experience.jsx";
import { DealerLocator } from "./components/DealerLocator.jsx";
import { Profile } from "./components/Profile.jsx";
import { PremiumFooter } from "./components/PremiumFooter.jsx";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("home");

  return (
      <div className="relative size-full bg-[--bmw-black]">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

        {!isLoading && (
            <>
              <PremiumNav currentPage={currentPage} onPageChange={setCurrentPage} />

              {currentPage === "home" ? (
                  <>
                    <PremiumHero />
                    <FeaturedModels />
                    <EnhancedConfigurator />
                    <PerformanceTech />
                    <ElectricVision />
                    <Innovation />
                    <Experience />
                    <DealerLocator />
                  </>
              ) : (
                  <Profile />
              )}

              <PremiumFooter />
            </>
        )}
      </div>
  );
}