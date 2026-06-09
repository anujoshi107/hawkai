// pages/RemoveObject.jsx
import React, { useState, useRef } from 'react';
import { Sparkles, Upload, Image } from 'lucide-react';

export default function RemoveObject() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [objectName, setObjectName] = useState('');
  const [processedImage, setProcessedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveObject = async () => {
    if (!selectedFile || !objectName.trim()) return;

    setLoading(true);
    try {
      // Simulate API call – replace with real backend later
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Dummy processed image (in reality, you'd get a new image URL from your backend)
      const dummyProcessed = 'https://placehold.co/600x400/1e1e2f/4A7AFF?text=Object+Removed';
      setProcessedImage(dummyProcessed);
    } catch (error) {
      console.error('Error removing object:', error);
    } finally {
      setLoading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="max-w-4xl mx-auto text-white">
      {/* Header with sparkle */}
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-6 text-[#4A7AFF]" />
        <h1 className="text-2xl font-bold">Object Removal</h1>
      </div>

      {/* Upload Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 mb-6 shadow-lg">
        {/* Upload image */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Upload image
          </label>
          <div className="flex items-center gap-3">
            <button
              onClick={triggerFileInput}
              className="bg-gray-800 hover:bg-gray-700 text-gray-200 px-4 py-2 rounded-lg border border-gray-700 transition flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              Choose File
            </button>
            <span className="text-sm text-gray-400">
              {selectedFile ? selectedFile.name : 'No file chosen'}
            </span>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        {/* Describe object name */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Describe object name to remove
          </label>
          <input
            type="text"
            value={objectName}
            onChange={(e) => setObjectName(e.target.value)}
            placeholder="e.g., watch or spoon, Only single object name"
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
          />
        </div>

        {/* Preview (optional, but helpful) */}
        {preview && (
          <div className="mb-6">
            <p className="text-sm text-gray-300 mb-2">Preview:</p>
            <img
              src={preview}
              alt="Preview"
              className="max-h-48 rounded-lg border border-gray-700"
            />
          </div>
        )}

        {/* Remove Object Button */}
        <button
          onClick={handleRemoveObject}
          disabled={loading || !selectedFile || !objectName.trim()}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing...' : 'Remove Object'}
        </button>
      </div>

      {/* Processed Image Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
          <Image className="w-5 text-indigo-400" />
          Processed Image
        </h2>
        {processedImage ? (
          <div className="flex justify-center">
            <img
              src={processedImage}
              alt="Processed"
              className="max-w-full rounded-lg border border-gray-700"
            />
          </div>
        ) : (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 text-center">
            <p className="text-gray-400">
              Upload an image and click "Remove Object" to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}