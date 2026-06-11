'use client';

import React, { useState } from 'react';
import { Copy, Check, ExternalLink, Terminal, Sparkles, Cpu, Code, HardDrive, Code2, Zap, MessageSquare, Bot, LucideIcon } from 'lucide-react';
import { CLITool } from '@/lib/data';

const iconMap: Record<string, LucideIcon> = {
  Terminal, Sparkles, Cpu, Code, HardDrive, Code2, Zap, MessageSquare, Bot
};

interface ToolCardProps {
  tool: CLITool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const [copied, setCopied] = useState(false);
  const IconComponent = iconMap[tool.icon] || Terminal;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(tool.installCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
          <IconComponent size={24} />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          tool.category === 'Official' ? 'bg-green-100 text-green-700' :
          tool.category === 'Local' ? 'bg-purple-100 text-purple-700' :
          'bg-orange-100 text-orange-700'
        }`}>
          {tool.category}
        </span>
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
      <p className="text-gray-600 text-sm mb-4 flex-grow">{tool.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {tool.tags.map((tag) => (
          <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">
            {tag}
          </span>
        ))}
      </div>
      
      <div className="space-y-4">
        <div className="relative group">
          <div className="bg-gray-50 rounded-lg p-3 pr-12 font-mono text-xs text-gray-700 overflow-x-auto whitespace-nowrap border border-gray-200">
            {tool.installCommand}
          </div>
          <button
            onClick={copyToClipboard}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-200 rounded-md transition-colors"
            title="Copy command"
          >
            {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} className="text-gray-400" />}
          </button>
        </div>
        
        <a
          href={tool.website}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm font-medium"
        >
          Documentation <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
};
