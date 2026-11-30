import React, { useMemo, useState } from 'react';
import { FAUNA_SPECIES } from './data/fauna';
import { FLORA_SPECIES } from './data/flora';
import Navbar from './components/Navbar';
import HeroCover from './components/HeroCover';
import IntroductionSection from './components/IntroductionSection';
import CatalogSection from './components/CatalogSection';
import SpeciesModal from './components/SpeciesModal';
import KazakhstanMapSection from './components/KazakhstanMapSection';
import CuriositiesSection from './components/CuriositiesSection';
import QrHubSection from './components/QrHubSection';
import ConservationSection from './components/ConservationSection';
import QuizAndStatsSection from './components/QuizAndStatsSection';
import ConclusionSection from './components/ConclusionSection';

export default function App() {
  const [selectedSpecies, setSelectedSpecies] = useState(null);

  const allSpecies = useMemo(() => [...FAUNA_SPECIES, ...FLORA_SPECIES], []);

  const handlePrintAll = () => {
    document.body.classList.remove('printing-species-modal');
    setSelectedSpecies(null);
    setTimeout(() => window.print(), 100);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141816]">
      <div className="encyclopedia-main">
        {/* Sticky Editorial Top Navigation */}
        <Navbar onPrintAll={handlePrintAll} />

        <main>
          {/* 1. Мұқаба (Hero Cover) */}
          <HeroCover />

          {/* 2. Кіріспе (Introduction & 5 Rarity Categories) */}
          <IntroductionSection />

          {/* 3. Жануарлар бөлімі (Fauna Catalog — 20 Rare Animals) */}
          <CatalogSection
            id="fauna"
            chapterLabel="III Бөлім • Қазақстан фаунасы"
            title="Жануарлар бөлімі"
            subtitle="Қазақстанның Қызыл кітабына енген 20 сирек және жойылып кету қаупі төнген омыртқалы жануарлардың ғылыми каталогы."
            speciesList={FAUNA_SPECIES}
            accent="crimson"
            onSelectSpecies={setSelectedSpecies}
          />

          {/* 4. Өсімдіктер бөлімі (Flora Catalog — 20 Rare Plants) */}
          <CatalogSection
            id="flora"
            chapterLabel="IV Бөлім • Қазақстан флорасы"
            title="Өсімдіктер бөлімі"
            subtitle="Қазақстанның эндемдік, реликт және жойылып кету қаупі төнген 20 бірегей өсімдік түрлерінің ботаникалық каталогы."
            speciesList={FLORA_SPECIES}
            accent="sage"
            onSelectSpecies={setSelectedSpecies}
          />

          {/* 6. Қазақстанның интерактивті картасы (Distribution Map) */}
          <KazakhstanMapSection
            allSpecies={allSpecies}
            onSelectSpecies={setSelectedSpecies}
          />

          {/* 7. Қызықты деректер (Scientific Curiosities) */}
          <CuriositiesSection
            allSpecies={allSpecies}
            onSelectSpecies={setSelectedSpecies}
          />

          {/* 8. QR-кодтар орталығы (QR Directory & Media Hub) */}
          <QrHubSection />

          {/* 9. Табиғатты қорғау (Conservation & Protected Areas) */}
          <ConservationSection />

          {/* 10. Білімді тексеру / Эко-викторина (Interactive Quiz & Rarity Statistics) */}
          <QuizAndStatsSection allSpecies={allSpecies} />

          {/* 11. Қорытынды және пайдаланылған дереккөздер (Conclusion & Bibliography) */}
          <ConclusionSection onPrintAll={handlePrintAll} />
        </main>
      </div>

      {/* 5. Түрдің жеке ғылыми төлқұжаты (Detailed Species Modal) */}
      <SpeciesModal
        species={selectedSpecies}
        onClose={() => setSelectedSpecies(null)}
      />
    </div>
  );
}
