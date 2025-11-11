import { useState } from 'react';
import Header from './components/Header';
import TimelineCard from './components/TimelineCard';
import RecentInitiatives from './components/RecentInitiatives';
import CyberLaw from './components/CyberLaw';
import CopySummary from './components/CopySummary';
import OfficialLinks from './components/OfficialLinks';
import SuggestionBox from './components/SuggestionBox';
import ViewSuggestions from './components/ViewSuggestions';
import Footer from './components/Footer';
import './index.css'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 via-white to-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-8">
            <TimelineCard />
            <RecentInitiatives />
            <CyberLaw />
            <CopySummary />
            <ViewSuggestions />
          </div>

          {/* Right column */}
          <div className="space-y-8">
            <OfficialLinks />
            <SuggestionBox />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
