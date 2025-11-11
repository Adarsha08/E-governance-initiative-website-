import { useState } from 'react';
import Card from './Card';

export default function SuggestionBox() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [showMessage, setShowMessage] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.message.trim().length < 5) {
      alert('Please enter a more detailed suggestion.');
      return;
    }

    // Save suggestion to localStorage
    const existingSuggestions = JSON.parse(localStorage.getItem('suggestions')) || [];
    const newSuggestion = {
      id: Date.now(),
      ...formData,
      timestamp: new Date().toLocaleString()
    };
    existingSuggestions.push(newSuggestion);
    localStorage.setItem('suggestions', JSON.stringify(existingSuggestions));

    console.log('Suggestion submitted and saved:', newSuggestion);
    setFormData({ name: '', email: '', message: '' });
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
  };

  return (
    <Card>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-700">Suggestion Box</h2>
        <div className="h-1 w-16 bg-gradient-to-r from-blue-900 to-blue-600 rounded-full mt-3"></div>
      </div>
      <p className="text-blue-900 mb-5 font-medium">Share your ideas or feedback to help improve Nepal's digital governance.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-bold text-blue-900 mb-2">
            Your Name (optional)
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-bold text-blue-900 mb-2">
            Email (optional)
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="example@email.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-bold text-blue-900 mb-2">
            Your Suggestion
          </label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your suggestion here..."
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 border-blue-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200 transition-all resize-none"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-800 to-blue-900 text-white py-3 px-4 rounded-lg font-bold hover:from-blue-900 hover:to-blue-950 transition-all transform hover:scale-105 shadow-md"
        >
          ✉️ Send Suggestion
        </button>
      </form>

      {showMessage && (
        <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-500 rounded-lg">
          <p className="text-green-700 font-bold">✓ Thank you for your suggestion! It has been recorded.</p>
        </div>
      )}
    </Card>
  );
}
