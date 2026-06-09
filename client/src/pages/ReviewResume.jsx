// pages/ReviewResume.jsx
import React, { useState, useRef } from 'react';
import { Sparkles, Upload, FileText } from 'lucide-react';

export default function ReviewResume() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [reviewResult, setReviewResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check if it's a PDF
    if (file.type !== 'application/pdf') {
      alert('Please upload a PDF file only.');
      return;
    }

    setSelectedFile(file);
  };

  const handleReview = async () => {
    if (!selectedFile) return;

    setLoading(true);
    try {
      // Simulate API call – replace with real backend later
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Dummy review result
      const dummyReview = `
## Resume Review Summary

**Overall Rating:** 7.5/10

**Strengths:**
- Clear work experience section
- Good use of action verbs
- Relevant skills highlighted

**Areas for Improvement:**
- Summary could be more impactful
- Add quantifiable achievements
- Consider tailoring to specific job descriptions

**Formatting:**
- Use consistent font sizes
- Ensure proper spacing between sections

**Suggestions:**
- Add a projects section if applicable
- Include links to LinkedIn/GitHub
- Proofread for minor typos
      `;

      setReviewResult(dummyReview);
    } catch (error) {
      console.error('Error reviewing resume:', error);
      setReviewResult('Failed to review resume. Please try again.');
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
        <h1 className="text-2xl font-bold">Resume Review</h1>
      </div>

      {/* Upload Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 mb-6 shadow-lg">
        {/* Upload Resume */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Upload Resume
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
            accept=".pdf,application/pdf"
            className="hidden"
          />
          <p className="text-xs text-gray-500 mt-2">
            Supports PDF resume only.
          </p>
        </div>

        {/* Review Button */}
        <button
          onClick={handleReview}
          disabled={loading || !selectedFile}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Reviewing...' : 'Review Resume'}
        </button>
      </div>

      {/* Review Result Card */}
      <div className="bg-gray-900 rounded-xl border border-indigo-500/30 p-6 shadow-lg">
        <h2 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
          <FileText className="w-5 text-indigo-400" />
          Review Result
        </h2>
        {reviewResult ? (
          <div className="prose prose-invert max-w-none">
            <div className="whitespace-pre-wrap text-gray-200">
              {reviewResult}
            </div>
          </div>
        ) : (
          <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 text-center">
            <p className="text-gray-400">
              Upload a resume and click "Review Resume" to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
}