import React, { useEffect } from 'react';
import { ChevronRight, Clock, User, Calendar, BookOpen, Share2, ArrowLeft } from 'lucide-react';
import { Article } from '../types';

interface ArticleDetailViewProps {
  article: Article;
  navigate: (route: string) => void;
}

export const ArticleDetailView: React.FC<ArticleDetailViewProps> = ({ article, navigate }) => {
  // Inject Schema.org Article metadata
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seo_description,
      image: [article.hero_image],
      datePublished: article.created_at,
      author: [{
        '@type': 'Organization',
        name: 'Ethiopian Coffee Export Market Intelligence'
      }]
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'article-schema-jsonld';
    script.innerHTML = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('article-schema-jsonld');
      if (existing) document.head.removeChild(existing);
    };
  }, [article]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-400">
        <button onClick={() => navigate('/')} className="hover:text-stone-200">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <button onClick={() => navigate('/learn')} className="hover:text-stone-200">Content Hub</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <span className="text-stone-200 font-semibold truncate">{article.title}</span>
      </nav>

      {/* Article Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/40 font-semibold">
            {article.category}
          </span>
          <span className="text-stone-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{article.read_time_min} min read</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-100 font-serif leading-tight">
          {article.title}
        </h1>

        <p className="text-sm sm:text-base text-stone-300 leading-relaxed italic border-l-2 border-emerald-500 pl-4 py-1">
          {article.seo_description}
        </p>
      </header>

      {/* Hero Image */}
      <div className="h-80 sm:h-96 rounded-3xl overflow-hidden border border-stone-800 shadow-xl">
        <img
          src={article.hero_image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Body Content */}
      <article className="prose prose-invert max-w-none text-stone-300 text-sm sm:text-base leading-relaxed space-y-4">
        {article.body_mdx.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('# ')) {
            return <h1 key={idx} className="text-2xl font-bold text-stone-100 font-serif mt-6 mb-2">{paragraph.replace('# ', '')}</h1>;
          }
          if (paragraph.startsWith('## ')) {
            return <h2 key={idx} className="text-xl font-bold text-stone-100 font-serif mt-6 mb-2">{paragraph.replace('## ', '')}</h2>;
          }
          if (paragraph.startsWith('### ')) {
            return <h3 key={idx} className="text-lg font-bold text-stone-100 font-serif mt-4 mb-2">{paragraph.replace('### ', '')}</h3>;
          }
          if (paragraph.startsWith('- ')) {
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1 text-stone-300 text-xs sm:text-sm">
                {paragraph.split('\n').map((item, i) => (
                  <li key={i}>{item.replace('- ', '')}</li>
                ))}
              </ul>
            );
          }
          return <p key={idx} className="text-stone-300 text-xs sm:text-sm leading-relaxed">{paragraph}</p>;
        })}
      </article>

      {/* Bottom CTA Box */}
      <div className="bg-gradient-to-r from-emerald-950 to-stone-900 border border-emerald-800/40 rounded-2xl p-6 sm:p-8 space-y-4">
        <h3 className="text-xl font-bold text-stone-100 font-serif">
          Ready to Source Verified Ethiopian Coffee?
        </h3>
        <p className="text-xs text-stone-300 leading-relaxed max-w-2xl">
          Browse our verified exporter directory or submit a B2B request for quotation (RFQ) to receive direct price offers from licensed Ethiopian exporters.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => navigate('/exporters')}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs cursor-pointer"
          >
            Browse Verified Exporters
          </button>
          <button
            onClick={() => navigate('/rfq')}
            className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs border border-stone-700 cursor-pointer"
          >
            Submit Bulk RFQ
          </button>
        </div>
      </div>
    </div>
  );
};
