import React, { useState, useEffect } from 'react';
import HomeDashboard from './components/HomeDashboard.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import FacetStructureScreen from './components/FacetStructureScreen.jsx';
import HistoryScreen from './components/HistoryScreen.jsx';
import SavedScreen from './components/SavedScreen.jsx';
import SettingsScreen from './components/SettingsScreen.jsx';
import ChaptersReader from './components/ChaptersReader.jsx';
import SchedulesViewer from './components/SchedulesViewer.jsx';
import BookNumberCalculator from './components/BookNumberCalculator.jsx';
import ResearchPaperView from './components/ResearchPaperView.jsx';
import BottomNavBar from './components/BottomNavBar.jsx';
import { classifyTitle } from './utils/ccClassifier.js';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');

  const [screenHistory, setScreenHistory] = useState([]);
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);

  // Navigation with History Stack for Android Back Button
  const navigateTo = (nextScreen) => {
    if (nextScreen === activeScreen) return;
    setScreenHistory((prev) => [...prev, activeScreen]);
    setActiveScreen(nextScreen);
  };

  const navigateBack = () => {
    if (screenHistory.length > 0) {
      const prev = screenHistory[screenHistory.length - 1];
      setScreenHistory((h) => h.slice(0, -1));
      setActiveScreen(prev);
      return true;
    } else if (activeScreen !== 'home' && activeScreen !== 'onboarding') {
      setActiveScreen('home');
      return true;
    }
    return false; // Tells Android activity to minimize/exit
  };

  // Register Android Hardware Back Button handler
  useEffect(() => {
    window.__handleAndroidBack = () => {
      return navigateBack();
    };
  }, [screenHistory, activeScreen]);

  // Persistent History
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('cc_history_list');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: '1',
        title: 'Treatment of tuberculosis of lungs in India',
        classNumber: "L45:421:6.44'N60",
        timestamp: Date.now() - 3600000
      },
      {
        id: '2',
        title: 'Women’s diseases and their treatment',
        classNumber: 'L9F:4:6',
        timestamp: Date.now() - 7200000
      },
      {
        id: '3',
        title: 'Education of children in India',
        classNumber: 'T1.44',
        timestamp: Date.now() - 10800000
      },
      {
        id: '4',
        title: 'Library automation in colleges',
        classNumber: 'Z675.2',
        timestamp: Date.now() - 14400000
      }
    ];
  });

  // Persistent Saved Items
  const [savedItems, setSavedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('cc_saved_list');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      {
        id: 's1',
        title: 'Treatment of tuberculosis of lungs in India',
        classNumber: "L45:421:6.44'N60",
        timestamp: Date.now() - 5000000
      },
      {
        id: 's2',
        title: 'Women’s diseases and their treatment',
        classNumber: 'L9F:4:6',
        timestamp: Date.now() - 9000000
      },
      {
        id: 's3',
        title: 'Library automation in colleges',
        classNumber: 'Z675.2',
        timestamp: Date.now() - 15000000
      }
    ];
  });

  useEffect(() => {
    try {
      localStorage.setItem('cc_history_list', JSON.stringify(history));
    } catch (e) {}
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem('cc_saved_list', JSON.stringify(savedItems));
    } catch (e) {}
  }, [savedItems]);

  const handleGetStarted = () => {
    localStorage.setItem('cc_onboarded_v2', 'true');
    setScreenHistory([]);
    setActiveScreen('home');
  };

  const handleSearch = (searchQuery) => {
    const text = searchQuery !== undefined ? searchQuery : query;
    if (!text || !text.trim()) return;

    const res = classifyTitle(text);
    if (res) {
      setResult(res);
      navigateTo('result');

      setHistory((prev) => {
        const filtered = prev.filter((h) => h.title.toLowerCase() !== res.rawTitle.toLowerCase());
        const newItem = {
          id: Date.now().toString(),
          title: res.rawTitle,
          classNumber: res.classNumber,
          timestamp: Date.now()
        };
        return [newItem, ...filtered].slice(0, 50);
      });
    }
  };

  const handleSelectSample = (sampleTitle) => {
    setQuery(sampleTitle);
    handleSearch(sampleTitle);
  };

  const handleSelectItem = (item) => {
    setQuery(item.title);
    const res = classifyTitle(item.title);
    if (res) {
      setResult(res);
      navigateTo('result');
    }
  };

  const handleToggleSave = () => {
    if (!result) return;
    const exists = savedItems.some(
      (s) => s.title.toLowerCase() === result.rawTitle.toLowerCase()
    );
    if (exists) {
      setSavedItems((prev) =>
        prev.filter((s) => s.title.toLowerCase() !== result.rawTitle.toLowerCase())
      );
    } else {
      const newItem = {
        id: Date.now().toString(),
        title: result.rawTitle,
        classNumber: result.classNumber,
        timestamp: Date.now()
      };
      setSavedItems((prev) => [newItem, ...prev]);
    }
  };

  const isCurrentResultSaved = result
    ? savedItems.some((s) => s.title.toLowerCase() === result.rawTitle.toLowerCase())
    : false;

  const handleClearHistory = () => {
    if (window.confirm('Clear all search history?')) {
      setHistory([]);
    }
  };

  const handleDeleteHistoryItem = (id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleRemoveSaved = (id) => {
    setSavedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetWelcome = () => {
    localStorage.removeItem('cc_onboarded_v2');
    setScreenHistory([]);
    setActiveScreen('home');
  };

  const handleClearAllData = () => {
    if (window.confirm('Reset all cache, history, and bookmarks?')) {
      setHistory([]);
      setSavedItems([]);
      localStorage.clear();
      setScreenHistory([]);
      setActiveScreen('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] text-slate-800 flex flex-col font-sans select-none antialiased">
      {/* Dynamic Screen Viewport with smooth transitions */}
      <main className="flex-1 max-w-md mx-auto w-full transition-all duration-200 screen-fade-in">
        
        {/* SCREEN 1: Home Dashboard (Direct Launch - No Onboarding) */}
        {activeScreen === 'home' && (
          <HomeDashboard
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            onNavigate={(screen) => navigateTo(screen)}
            onSelectSample={handleSelectSample}
          />
        )}

        {/* SCREEN 3: Class Number Result */}
        {activeScreen === 'result' && (
          <ResultScreen
            result={result}
            onBack={navigateBack}
            onOpenFacets={() => navigateTo('facets')}
            isSaved={isCurrentResultSaved}
            onToggleSave={handleToggleSave}
          />
        )}

        {/* SCREEN 4: Facet Structure Breakdown (PMEST) */}
        {activeScreen === 'facets' && (
          <FacetStructureScreen
            result={result}
            onBack={navigateBack}
          />
        )}

        {/* SCREEN 5: History */}
        {activeScreen === 'history' && (
          <HistoryScreen
            history={history}
            onBack={navigateBack}
            onSelectItem={handleSelectItem}
            onClearHistory={handleClearHistory}
            onDeleteItem={handleDeleteHistoryItem}
          />
        )}

        {/* SCREEN 6: Saved */}
        {activeScreen === 'saved' && (
          <SavedScreen
            savedItems={savedItems}
            onBack={navigateBack}
            onSelectItem={handleSelectItem}
            onRemoveSaved={handleRemoveSaved}
          />
        )}

        {/* SCREEN 7: Settings & Architecture Queue */}
        {activeScreen === 'settings' && (
          <SettingsScreen
            onBack={navigateBack}
            onResetWelcome={handleResetWelcome}
            onClearAllData={handleClearAllData}
          />
        )}

        {/* SCREEN 8: 200+ Pages Chapters Reader */}
        {activeScreen === 'chapters' && (
          <ChaptersReader onBack={navigateBack} />
        )}

        {/* SCREEN 9: Complete 35+ Schedules Viewer */}
        {activeScreen === 'schedules' && (
          <SchedulesViewer onBack={navigateBack} />
        )}

        {/* SCREEN 10: Ranganathan Book Number Calculator */}
        {activeScreen === 'booknumber' && (
          <BookNumberCalculator onBack={navigateBack} />
        )}

        {/* SCREEN 11: Research Paper (PDF) View */}
        {activeScreen === 'research' && (
          <ResearchPaperView onBack={navigateBack} />
        )}
      </main>

      {/* Persistent Bottom Floating Pill Navbar on Primary Screens */}
      {(activeScreen === 'home' || activeScreen === 'saved' || activeScreen === 'history') && (
        <BottomNavBar
          activeScreen={activeScreen}
          onNavigate={(screen) => navigateTo(screen)}
        />
      )}
    </div>
  );
}
