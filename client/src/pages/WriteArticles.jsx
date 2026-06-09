// pages/WriteArticles.jsx
import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function WriteArticles() {
  const [topic, setTopic] = useState('');
  const [length, setLength] = useState('short');
  const [generatedArticle, setGeneratedArticle] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic.trim()) return;

    setLoading(true);
    try {
      // Simulate API call – replace with real backend later
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Dummy generated content
      const dummyArticle = `# The Future of Artificial Intelligence

Artificial intelligence is rapidly transforming every aspect of our lives. From healthcare to finance, AI's impact is profound and far-reaching.

## Key Trends

1. **Generative AI** – Models like GPT and DALL-E are revolutionizing content creation.
2. **AI in Healthcare** – Diagnostics, drug discovery, and personalized treatment.
3. **Autonomous Systems** – Self-driving cars and robotics.

## Challenges Ahead

- Ethical considerations and bias.
- Regulatory frameworks.
- Job displacement and reskilling.

In conclusion, the future of AI holds immense promise, but requires careful stewardship.`;

      setGeneratedArticle(dummyArticle);
    } catch (error) {
      console.error('Error generating article:', error);
      setGeneratedArticle('Failed to generate article. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-white">
      {/* Header with sparkle */}
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 text-[#4A7AFF]" />
        <h1 className="text-2xl font-bold">Article Configuration</h1>
      </div>

      {/* Configuration Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 mb-6 shadow-lg">
        {/* Article Topic */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Article Topic
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="The future of artificial intelligence is..."
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          />
        </div>

        {/* Article Length - Radio Options */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Article Length
          </label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 p-2 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 transition">
              <input
                type="radio"
                name="length"
                value="short"
                checked={length === 'short'}
                onChange={() => setLength('short')}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-sm text-gray-200">Short (500-800 word)</span>
            </label>
            <label className="flex items-center gap-2 p-2 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 transition">
              <input
                type="radio"
                name="length"
                value="medium"
                checked={length === 'medium'}
                onChange={() => setLength('medium')}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-sm text-gray-200">Medium (800-1200 word)</span>
            </label>
            <label className="flex items-center gap-2 p-2 bg-gray-800 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-700 transition">
              <input
                type="radio"
                name="length"
                value="long"
                checked={length === 'long'}
                onChange={() => setLength('long')}
                className="w-4 h-4 accent-indigo-500"
              />
              <span className="text-sm text-gray-200">Long (1200+ word)</span>
            </label>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !topic.trim()}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : 'Generate article'}
        </button>
      </div>

      {/* Response Box */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-white">Article Configuration</h2>
        {generatedArticle ? (
          <div className="prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-gray-200">
              {generatedArticle}
            </div>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">
            Enter a topic and click "Generate article" to get started
          </p>
        )}
      </div>
    </div>
  );
}