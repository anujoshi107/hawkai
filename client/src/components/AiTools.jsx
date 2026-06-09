import React from 'react'
import { useNavigate } from 'react-router-dom'
import { AiToolsData } from '../assets/assets'
import { useUser } from "@clerk/clerk-react";

function AiTools() {
  const navigate = useNavigate()
const {user} = useUser()
  return (
    <>
      {/* Heading Section */}
      <div className="text-center px-4 sm:px-20 xl:px-32 my-24">
        <h1 className="text-white/90 text-2xl sm:text-3xl xl:text-[42px] font-semibold">
          Powerful AI Tools
        </h1>
        <p className="text-slate-400 mt-4">
          Everything you need to create, enhance, and optimize your content.
        </p>
      </div>

      {/* Cards Section */}
      <div className="flex flex-wrap justify-center px-4 sm:px-20 xl:px-32 mb-24">
        {AiToolsData.map((tool, index) => (
          <div 
            key={index}
            className="p-8 m-4 max-w-xs rounded-lg bg-[#32789D] shadow-lg border border-black
                       hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            onClick={() => user && navigate(tool.path)}
          >
            <tool.Icon
              className="w-12 h-12 p-3 text-white rounded-xl"
              style={{
                background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`,
              }}
            />

            <h3 className="mt-6 mb-3 text-lg font-semibold text-black">
              {tool.title}
            </h3>

            <p className="text-gray-900 text-sm max-w-[95%]">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}

export default AiTools
