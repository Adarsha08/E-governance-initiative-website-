import { useState } from 'react';
import RoleSelector from './components/RoleSelector';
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
  const [userRole, setUserRole] = useState(null);

  const handleSelectRole = (role) => {
    setUserRole(role);
  };

  const handleLogout = () => {
    setUserRole(null);
  };

  // Show RoleSelector if no role is selected
  if (!userRole) {
    return <RoleSelector onSelectRole={handleSelectRole} />;
  }

  // Show Portal with role-based content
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
            {/* ViewSuggestions only visible to Admin */}
            {userRole === 'admin' && <ViewSuggestions />}
          </div>

          {/* Right column */}
          <div className="space-y-8">
            <OfficialLinks />
            <SuggestionBox />
            {/* Role indicator and logout button */}
            <div className="bg-white rounded-xl shadow-lg border-2 border-blue-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-blue-900">
                  {userRole === 'admin' ? '👨‍💼 Admin Mode' : '👤 User Mode'}
                </h3>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  userRole === 'admin' 
                    ? 'bg-blue-100 text-blue-900' 
                    : 'bg-green-100 text-green-900'
                }`}>
                  {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {userRole === 'admin' 
                  ? 'You are logged in as Admin. You can view all citizen suggestions.' 
                  : 'You are logged in as a User. You can submit suggestions but cannot view others.'}
              </p>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 bg-gradient-to-r from-blue-900 to-blue-800 text-white font-bold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                🚪 Switch Role / Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
