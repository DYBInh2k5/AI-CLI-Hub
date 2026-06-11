'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { cliTools, CLITool } from '@/lib/data';
import { ToolCard } from '@/components/ToolCard';
import { SearchFilter } from '@/components/SearchFilter';
import { Terminal } from 'lucide-react';
import Fuse from 'fuse.js';
import { useRouter, useSearchParams } from 'next/navigation';

function AIHubContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('c') || 'All');

  // Sync state with URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (selectedCategory !== 'All') params.set('c', selectedCategory);
    
    const queryString = params.toString();
    router.push(queryString ? `?${queryString}` : '/', { scroll: false });
  }, [searchQuery, selectedCategory, router]);

  const fuse = useMemo(() => {
    return new Fuse(cliTools, {
      keys: ['name', 'description', 'tags'],
      threshold: 0.3, // Lower is stricter
      distance: 100,
    });
  }, []);

  const filteredTools = useMemo(() => {
    let results: CLITool[] = cliTools;

    if (searchQuery) {
      results = fuse.search(searchQuery).map(r => r.item);
    }

    if (selectedCategory !== 'All') {
      results = results.filter(tool => tool.category === selectedCategory);
    }

    return results;
  }, [searchQuery, selectedCategory, fuse]);

  return (
    <>
      <header className="pt-20 pb-16 px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold mb-6">
          <Terminal size={16} />
          Terminal-First AI
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4">
          AI <span className="text-blue-600">CLI</span> Hub
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          The ultimate collection of Command Line Interfaces for the AI era. 
          Build, code, and deploy faster with terminal-first agents.
        </p>

        <SearchFilter 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </header>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-400 text-lg">No tools found matching your criteria.</p>
            <button 
              onClick={() => {setSearchQuery(''); setSelectedCategory('All');}}
              className="mt-4 text-blue-600 font-medium hover:underline"
            >
              Reset all filters
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fcfcfd] text-gray-900">
      <Suspense fallback={<div className="text-center py-20">Loading...</div>}>
        <AIHubContent />
      </Suspense>

      <footer className="py-12 border-t border-gray-100 text-center">
        <p className="text-gray-400 text-sm">
          &copy; 2026 AI CLI Hub. Curated for developers.
        </p>
      </footer>
    </main>
  );
}
