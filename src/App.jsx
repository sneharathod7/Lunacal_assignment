import React from 'react';
import ProfileTabs from './components/ProfileTabs';
import GalleryWidget from './components/GalleryWidget';

function App() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center">
      <div className="w-[1600px] h-[689px] flex">
        {/* Left half - Empty reserved area (836x689) */}
        <div className="w-[836px] h-full" aria-hidden="true"></div>
        
        {/* Right half - Widgets stacked vertically */}
        <div className="flex flex-col gap-6 items-start justify-center">
          <ProfileTabs />
          <GalleryWidget />
        </div>
      </div>
    </main>
  );
}

export default App;
