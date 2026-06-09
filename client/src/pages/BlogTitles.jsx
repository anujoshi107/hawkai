// pages/BlogTitles.jsx
import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function BlogTitles() {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('General');
  const [generatedTitles, setGeneratedTitles] = useState([]);
  const [loading, setLoading] = useState(false);

  const categories = [
    'General', 'Technology', 'Business', 'Health',
    'Lifestyle', 'Education', 'Travel', 'Food'
  ];

  const handleGenerate = async () => {
    if (!keyword.trim()) return;

    setLoading(true);
    try {
      // Simulate API call – replace with real backend later
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Dummy generated titles based on keyword and category
      const dummyTitles = [
        `The Ultimate Guide to ${keyword}`,
        `10 ${keyword} Tips You Need to Know`,
        `Why ${keyword} Matters in ${category}`,
        `The Future of ${keyword}`,
        `${keyword} 101: A Beginner's Overview`,
        `How ${keyword} is Changing the World`,
        `Top ${keyword} Trends to Watch`,
        `Mastering ${keyword} in 2026`
      ];

      setGeneratedTitles(dummyTitles);
    } catch (error) {
      console.error('Error generating titles:', error);
      setGeneratedTitles(['Failed to generate titles. Please try again.']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-white">
      {/* Header with sparkle */}
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 text-[#4A7AFF]" />
        <h1 className="text-2xl font-bold">AI Title Generator</h1>
      </div>

      {/* Configuration Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 mb-6 shadow-lg">
        {/* Keyword Input */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Keyword
          </label>
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="The future of artificial intelligence is..."
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          />
        </div>

        {/* Category Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Category
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {categories.map((cat) => (
              <label
                key={cat}
                className={`flex items-center gap-2 p-2 border rounded-lg cursor-pointer transition ${
                  category === cat
                    ? 'bg-indigo-900/50 border-indigo-400 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={category === cat}
                  onChange={() => setCategory(cat)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !keyword.trim()}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : 'Generate title'}
        </button>
      </div>

      {/* Generated Titles Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-white">Generated titles</h2>
        {generatedTitles.length > 0 ? (
          <ul className="space-y-2 list-disc pl-5 text-gray-200">
            {generatedTitles.map((title, index) => (
              <li key={index} className="text-gray-300">{title}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 text-center py-8">
            Enter a keyword and click "Generate title" to get started
          </p>
        )}
      </div>
    </div>
  );
}