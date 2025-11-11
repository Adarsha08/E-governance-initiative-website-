import { useState, useEffect } from 'react';
import Card from './Card';

export default function ViewSuggestions() {
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    const savedSuggestions = JSON.parse(localStorage.getItem('suggestions')) || [];
    setSuggestions(savedSuggestions);
  }, []);

  const handleRefresh = () => {
    const savedSuggestions = JSON.parse(localStorage.getItem('suggestions')) || [];
    setSuggestions(savedSuggestions);
  };

  const handleDelete = (id) => {
    const updatedSuggestions = suggestions.filter(s => s.id !== id);
    localStorage.setItem('suggestions', JSON.stringify(updatedSuggestions));
    setSuggestions(updatedSuggestions);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to delete all suggestions?')) {
      localStorage.setItem('suggestions', JSON.stringify([]));
      setSuggestions([]);
    }
  };

  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Recorded Suggestions</h2>
          <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
        </div>
        <button
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="bg-gradient-to-r from-blue-800 to-blue-900 text-white px-6 py-2 rounded-lg hover:from-blue-900 hover:to-blue-950 transition-all font-bold shadow-md transform hover:scale-105"
        >
          {showSuggestions ? '📋 Hide' : '👁️ Show'} ({suggestions.length})
        </button>
      </div>

      {showSuggestions && (
        <>
          {suggestions.length === 0 ? (
            <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <p className="text-gray-600 italic text-lg">No suggestions recorded yet. Be the first to share your ideas!</p>
            </div>
          ) : (
            <>
              <div className="space-y-3 max-h-96 overflow-y-auto mb-4 pr-2">
                {suggestions.map((suggestion, idx) => (
                  <div key={suggestion.id} className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border-l-4 border-blue-900 shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-grow">
                        <div className="flex items-center gap-2">
                          <span className="text-xs bg-blue-900 text-white px-3 py-1 rounded-full font-bold">#{suggestions.length - idx}</span>
                          <p className="font-bold text-blue-900 text-lg">
                            {suggestion.name || '👤 Anonymous'}
                          </p>
                        </div>
                        {suggestion.email && (
                          <p className="text-sm text-blue-700 mt-1">📧 {suggestion.email}</p>
                        )}
                        <p className="text-xs text-blue-500 mt-1">🕐 {suggestion.timestamp}</p>
                      </div>
                      <button
                        onClick={() => handleDelete(suggestion.id)}
                        className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded-lg font-bold transition-all"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                    <p className="text-blue-900 leading-relaxed bg-white p-3 rounded border border-blue-200 mt-2">{suggestion.message}</p>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleRefresh}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all text-sm font-bold transform hover:scale-105"
                >
                  🔄 Refresh
                </button>
                <button
                  onClick={handleClearAll}
                  className="flex-1 bg-gradient-to-r from-red-600 to-red-700 text-white py-2 px-3 rounded-lg hover:from-red-700 hover:to-red-800 transition-all text-sm font-bold transform hover:scale-105"
                >
                  🔥 Clear All
                </button>
              </div>
            </>
          )}
        </>
      )}
    </Card>
  );
}
