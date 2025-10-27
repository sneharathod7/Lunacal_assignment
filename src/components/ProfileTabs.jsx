import React, { useState } from 'react';

const ProfileTabs = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' }
  ];

  const content = {
    about: `Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.

I was born and raised in Albany, NY& have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calender is usually blocked between 9-10 AM. This is a...`,
    experiences: `I have over 8 years of experience in sales and customer relationship management. Started my career at a small startup and worked my way up through various roles.

Key achievements include leading a team of 15 sales representatives, implementing new CRM strategies that increased customer retention by 35%, and consistently exceeding quarterly targets. I specialize in B2B sales and enterprise solutions.`,
    recommended: `Based on your profile and interests, I recommend connecting with our enterprise solutions team. They can provide tailored demos of our latest features.

I also suggest checking out our customer success stories and case studies. Many companies in your industry have seen significant improvements in their sales processes using our platform.`
  };

  return (
    <section 
      className="w-[720px] h-[316px] bg-widgetBg rounded-card shadow-outer-card relative"
      aria-label="Profile information"
    >
      {/* Icons positioned in top-left corner */}
      <div className="absolute top-3 left-4 flex flex-col gap-4 z-10">
        {/* Help icon with outline - larger size */}
        <button 
          className="w-7 h-7 rounded-full bg-iconGray flex items-center justify-center text-white text-[11px] font-semibold hover:bg-opacity-80 transition-colors shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)]"
          aria-label="Help"
        >
          ?
        </button>

        {/* Grid icon - 6 boxes (2x3 vertical) centered */}
        <button 
          className="w-7 h-7 rounded-[6px] bg-iconGray flex items-center justify-center hover:bg-opacity-80 transition-colors"
          aria-label="Grid view"
        >
          <svg width="11" height="16" viewBox="0 0 11 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="0.5" y="0.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="6.5" y="0.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="0.5" y="6" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="6.5" y="6" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="0.5" y="11.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
            <rect x="6.5" y="11.5" width="3.5" height="3.5" rx="0.5" fill="white" fillOpacity="0.5"/>
          </svg>
        </button>
      </div>

      {/* Content with padding - add left margin to avoid icon overlap */}
      <div className="pl-[50px] pr-[60px] pt-4 pb-5">

      {/* Tabs navigation with background - 597x49 */}
      <nav className="flex gap-1 mb-5 h-[49px] bg-primaryDark rounded-pill p-1.5" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveTab(tab.id);
              }
            }}
            className={`
              px-5 py-2.5 rounded-pill text-[15px] font-medium transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primaryDark
              ${activeTab === tab.id 
                ? 'bg-primaryDark text-textActive shadow-[0_4px_12px_rgba(0,0,0,0.4)]' 
                : 'bg-transparent text-textInactive hover:text-textActive hover:bg-opacity-80'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content area with custom scrollbar */}
      <div 
        id={`panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="h-[175px] overflow-y-auto custom-scrollbar pr-3"
      >
        <p className="text-[#969696] text-[14px] leading-[1.7] whitespace-pre-line">
          {content[activeTab]}
        </p>
      </div>
      </div>
    </section>
  );
};

export default ProfileTabs;
