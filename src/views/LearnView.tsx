import React, { useState } from 'react';
import { BookOpen, Search, ArrowRight, Clock, Tag } from 'lucide-react';
import { Article } from '../types';

interface LearnViewProps {
  articles: Article[];
  navigate: (route: string) => void;
}

export const LearnView: React.FC<LearnViewProps> = ({ articles, navigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');

  const categories = ['All', 'Sourcing Guide', 'Region Spotlight', 'Market Insights', 'Certifications'];

  const filteredArticles = articles.filter(art => {
    if (!art.published) return false;
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch =
      art.title.toLowerCase().includes(search.toLowerCase()) ||
      art.body_mdx.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800/40 text-emerald-400 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>SEO Content Hub & Intelligence</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 font-serif">
          Ethiopian Green Coffee Sourcing & Market Guides
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 max-w-2xl leading-relaxed">
          In-depth technical guides, origin flavor comparisons, ECTA regulatory updates, and direct trade practices for international coffee roasters, importers, and buyers.
        </p>

        {/* Filter Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'bg-stone-950 text-stone-400 hover:bg-stone-800 hover:text-stone-200 border border-stone-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-stone-500" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search guides..."
              className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map(article => (
          <article
            key={article.id}
            onClick={() => navigate(`/learn/${article.slug}`)}
            className="group bg-stone-900 border border-stone-800 hover:border-emerald-600/50 rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-sm"
          >
            <div>
              <div className="h-48 overflow-hidden relative">
                <img
                  src={article.hero_image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-stone-950/90 backdrop-blur-sm text-amber-300 border border-amber-800/40 text-[11px] font-semibold">
                  {article.category}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-stone-500">
                  <Clock className="w-3 h-3" />
                  <span>{article.read_time_min} min read</span>
                </div>

                <h3 className="font-bold text-stone-100 text-base group-hover:text-emerald-400 transition-colors line-clamp-2 font-serif">
                  {article.title}
                </h3>

                <p className="text-xs text-stone-400 line-clamp-3 leading-relaxed">
                  {article.seo_description || article.body_mdx.replace(/#/g, '').slice(0, 140) + '...'}
                </p>
              </div>
            </div>

            <div className="p-5 pt-0 text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
              <span>Read Full Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
