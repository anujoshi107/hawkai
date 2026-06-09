import React, { useState } from 'react';
import Markdown from 'react-markdown';
const CreationItem = ({ item }) => {
  console.log('CreationItem received item:', item);
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => setExpanded(prev => !prev);

  return (
    <div
      onClick={toggleExpanded}
      className="p-4 max-w-5xl text-sm bg-white border border-gray-200 rounded-lg cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-center gap-4">
        <div>
          <h1 className="font-medium text-black">{item.prompt}</h1>
          <p className="text-gray-500 text-xs mt-1">
            {item.type} – {new Date(item.created_at).toLocaleDateString()}
          </p>
        </div>
        <button
          className="bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-4 py-1 rounded-full text-xs font-medium"
          onClick={(e) => e.stopPropagation()} // prevent toggling when clicking the button
        >
          {item.type}
        </button>
      </div>

      {expanded && (
        <div className="mt-3">
          {item.type === 'image' ? (
            <img
              src={item.content}
              alt="Generated"
              className="w-full max-w-md rounded"
            />
          ) : (
            <div className="h-48 overflow-y-scroll text-sm text-slate-700 p-2 bg-gray-50 rounded ">
              <div className='reset-tw'>
              <Markdown>
              {item.content}
              </Markdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;