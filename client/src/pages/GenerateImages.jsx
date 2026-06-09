// pages/GenerateImages.jsx
import React, { useState } from 'react';
import { Sparkles, Image } from 'lucide-react';

export default function GenerateImages() {
  const [description, setDescription] = useState('');
  const [style, setStyle] = useState('Realistic');
  const [isPublic, setIsPublic] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const styles = [
    'Realistic', 'Ghibli style', 'Anime style', 'Cartoon style',
    'Fantasy style', 'Realistic style', '3D style', 'Portrait style'
  ];

  const handleGenerate = async () => {
    if (!description.trim()) return;

    setLoading(true);
    try {
      // Simulate API call – replace with real backend later
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Dummy generated image placeholder
      // In a real app, this would be an image URL from your backend
      const dummyImageUrl = 'https://placehold.co/600x400/1e1e2f/4A7AFF?text=Generated+Image';
      
      setGeneratedImage(dummyImageUrl);
    } catch (error) {
      console.error('Error generating image:', error);
      // Optionally show error state
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto text-white">
      {/* Header with sparkle */}
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 text-[#4A7AFF]" />
        <h1 className="text-2xl font-bold">All Image Generator</h1>
      </div>

      {/* Configuration Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 mb-6 shadow-lg">
        {/* Image Description */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Describe Your Image
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what you want to see in the image..."
            rows="3"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition resize-none"
          />
        </div>

        {/* Style Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Style
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {styles.map((s) => (
              <label
                key={s}
                className={`flex items-center gap-2 p-2 border rounded-lg cursor-pointer transition ${
                  style === s
                    ? 'bg-indigo-900/50 border-indigo-400 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <input
                  type="radio"
                  name="style"
                  value={s}
                  checked={style === s}
                  onChange={() => setStyle(s)}
                  className="w-4 h-4 accent-indigo-500"
                />
                <span className="text-sm">{s}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Public Checkbox */}
        <div className="mb-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="w-4 h-4 rounded border-gray-600 bg-gray-800 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-0"
            />
            <span className="text-sm text-gray-300">Make this image Public</span>
          </label>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !description.trim()}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Generating...' : 'Generate Image'}
        </button>
      </div>

      {/* Generated Image Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
          <Image className="w-5 text-indigo-400" />
          Generated image
        </h2>
        {generatedImage ? (
          <div className="flex justify-center">
            <img
              src={generatedImage}
              alt="Generated"
              className="max-w-full rounded-lg border border-gray-700"
            />
          </div>
        ) : (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 text-center">
            <p className="text-gray-400">
              Enter a description and click "Generate Image" to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}