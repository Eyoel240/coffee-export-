import React, { useState } from 'react';
import { Search, ShieldCheck, ArrowRight, Coffee, Sparkles, Building2, MapPin, Award, CheckCircle2, ChevronRight, FileText, Leaf, Globe2 } from 'lucide-react';
import { Exporter, Article, SiteConfig, RegionConfig } from '../types';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface HomeViewProps {
  exporters: Exporter[];
  articles: Article[];
  siteConfig?: SiteConfig | null;
  navigate: (route: string) => void;
  onOpenInquiry: (exporter: Exporter) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  exporters,
  articles,
  siteConfig,
  navigate,
  onOpenInquiry
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedProcess, setSelectedProcess] = useState('');

  const featuredExporters = exporters
    .filter(e => e.verification === 'verified' && e.profile_approved)
    .slice(0, 6);

  const heroBg = siteConfig?.hero?.backgroundImage || "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&auto=format&fit=crop&q=85";
  const heroTitle = siteConfig?.hero?.title || "Find Eco-Friendly Ethiopian Coffee Easily";
  const heroSubtitle = siteConfig?.hero?.subtitle || "Connect directly with ECTA-licensed washing stations, cooperatives, and specialty exporters across Yirgacheffe, Sidama, Guji, and Harrar.";
  const heroBadge = siteConfig?.hero?.badgeText || "100% Traceable Direct Trade Coffee";

  const showcaseBadge = siteConfig?.showcase?.badgeText || "Welcome to Ethiopian Coffee Export";
  const showcaseHeading = siteConfig?.showcase?.heading || "Direct Trade Green Coffee Straight From Ethiopian Origin";
  const showcaseDesc = siteConfig?.showcase?.description || "We bridge international coffee roasters, importers, and brokers directly with top ECTA-verified Ethiopian export houses. Compare harvest lot specs, cup scores, process varieties, and request official container quotes in one click.";
  const showcaseImage = siteConfig?.showcase?.image || "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80";

  const defaultRegions: RegionConfig[] = [
    { name: 'Yirgacheffe', slug: 'yirgacheffe', flavor: 'Jasmine Floral, Bergamot, Sweet Honey', altitude: '1,800 - 2,200m', photo: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=600&auto=format&fit=crop&q=80' },
    { name: 'Sidama', slug: 'sidama', flavor: 'Red Berry Jam, Cane Sugar, Citrus Acidity', altitude: '1,600 - 2,400m', photo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80' },
    { name: 'Guji', slug: 'guji', flavor: 'Peach Nectar, Wild Strawberry, Jasmine', altitude: '1,900 - 2,350m', photo: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80' },
    { name: 'Limu', slug: 'limu', flavor: 'Clean Lime Citric, Stonefruit, Dark Cocoa', altitude: '1,700 - 2,000m', photo: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80' },
    { name: 'Harrar', slug: 'harrar', flavor: 'Sun-dried Blueberry, Cardamom Spice, Cocoa', altitude: '1,600 - 1,900m', photo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80' },
    { name: 'Jimma', slug: 'jimma', flavor: 'Full-bodied Nutty, Milk Chocolate, Winey', altitude: '1,400 - 1,800m', photo: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&auto=format&fit=crop&q=80' },
    { name: 'Kaffa', slug: 'kaffa', flavor: 'Ancestral Wild Forest, Spice, Molasses', altitude: '1,500 - 2,100m', photo: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop&q=80' },
    { name: 'Bench Maji', slug: 'bench-maji', flavor: 'Native Wild Gesha, Apricot, Lemongrass', altitude: '1,500 - 2,000m', photo: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=600&auto=format&fit=crop&q=80' },
  ];

  const regionsData: RegionConfig[] = siteConfig?.regions ? Object.values(siteConfig.regions) : defaultRegions;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let url = '/exporters';
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedRegion) params.set('region', selectedRegion);
    if (params.toString()) url += `?${params.toString()}`;
    navigate(url);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. HERO SECTION - Matching Image layout & sunburst highland photo */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-2">
        <div className="relative rounded-[36px] overflow-hidden shadow-2xl min-h-[480px] sm:min-h-[540px] flex items-center p-8 sm:p-14 text-white">
          
          {/* High Resolution Origin Farm Landscape Photo */}
          <img
            src={heroBg}
            alt="Ethiopian Coffee Farm Highlands"
            className="absolute inset-0 w-full h-full object-cover brightness-75 scale-105"
          />
          
          {/* Subtle gradient overlay to enhance readable contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B3316]/90 via-[#1B3316]/60 to-transparent" />

          {/* Hero Content Overlay */}
          <div className="relative z-10 max-w-xl space-y-6">
            
            {/* Top Floating Pill Badge matching Image */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2B4F21]/80 border border-white/20 text-white text-xs font-semibold backdrop-blur-md shadow-md">
              <Leaf className="w-3.5 h-3.5 text-emerald-300" />
              <span>{heroBadge}</span>
            </div>

            {/* Display Title matching Image typography */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-serif leading-[1.1] text-white">
              {heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-normal">
              {heroSubtitle}
            </p>

            {/* Pill Action Button inside Hero */}
            <div>
              <button
                onClick={() => navigate('/exporters')}
                className="px-7 py-3 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-2.5 border border-white/20"
              >
                <span>Browse Exporters</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. FLOATING OVERLAPPING SEARCH BAR - Matching Image Pill Search Box */}
        <form
          onSubmit={handleSearchSubmit}
          className="max-w-4xl mx-auto bg-white rounded-full shadow-2xl border border-[#DCE6D2] p-2 sm:p-2.5 flex flex-col md:flex-row items-center justify-between gap-2 relative -mt-10 sm:-mt-12 z-20"
        >
          {/* Segment 1: Search Input */}
          <div className="flex-1 flex items-center px-4 py-2 w-full">
            <Search className="w-4 h-4 text-[#38622B] shrink-0 mr-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search origin, lot or exporter name..."
              className="w-full bg-transparent text-[#1B3316] placeholder-[#6E8765] text-xs sm:text-sm font-medium focus:outline-none"
            />
          </div>

          {/* Vertical Divider */}
          <div className="hidden md:block w-px h-8 bg-[#DCE6D2]" />

          {/* Segment 2: Region Dropdown */}
          <div className="px-3 py-1 w-full md:w-auto">
            <select
              value={selectedRegion}
              onChange={e => setSelectedRegion(e.target.value)}
              className="w-full bg-transparent text-[#1B3316] text-xs font-bold focus:outline-none appearance-none cursor-pointer py-1.5"
            >
              <option value="">All Regions</option>
              {regionsData.map(r => (
                <option key={r.slug} value={r.name}>{r.name}</option>
              ))}
            </select>
          </div>

          {/* Vertical Divider */}
          <div className="hidden md:block w-px h-8 bg-[#DCE6D2]" />

          {/* Segment 3: Process Filter */}
          <div className="px-3 py-1 w-full md:w-auto">
            <select
              value={selectedProcess}
              onChange={e => setSelectedProcess(e.target.value)}
              className="w-full bg-transparent text-[#1B3316] text-xs font-bold focus:outline-none appearance-none cursor-pointer py-1.5"
            >
              <option value="">All Processes</option>
              <option value="washed">Washed Process</option>
              <option value="natural">Natural (Sundried)</option>
              <option value="honey">Honey / Anaerobic</option>
            </select>
          </div>

          {/* Search Action Pill Button - Green */}
          <button
            type="submit"
            className="w-full md:w-auto px-7 py-3 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>
        </form>

        {/* Quick Query Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs pt-4 text-[#4B6B40]">
          <span className="font-bold text-[#2B4F21]">Popular:</span>
          {['Yirgacheffe G1 Washed', 'Guji Anaerobic', 'Sidama Organic', 'Harrar Longberry', 'Bench Maji Wild Gesha'].map(tag => (
            <button
              key={tag}
              onClick={() => navigate(`/exporters?search=${encodeURIComponent(tag)}`)}
              className="px-3 py-1 rounded-full bg-white border border-[#DCE6D2] text-[#2B4F21] hover:bg-[#E5EDE0] font-medium transition-colors cursor-pointer text-[11px]"
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* 3. VALUE STATS STRIP - Matching Organic Eco Style */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white border border-[#DCE6D2] rounded-[28px] shadow-sm text-center">
          <div className="p-2 space-y-1">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#38622B] font-mono">20+</div>
            <div className="text-xs text-[#4B6B40] font-bold">Verified Exporters</div>
          </div>
          <div className="p-2 space-y-1 border-l border-[#DCE6D2]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#38622B] font-mono">8</div>
            <div className="text-xs text-[#4B6B40] font-bold">Coffee Growing Regions</div>
          </div>
          <div className="p-2 space-y-1 border-l border-[#DCE6D2]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#38622B] font-mono">65,000+</div>
            <div className="text-xs text-[#4B6B40] font-bold">Annual Metric Tons</div>
          </div>
          <div className="p-2 space-y-1 border-l border-[#DCE6D2]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[#38622B] font-mono">100%</div>
            <div className="text-xs text-[#4B6B40] font-bold">ECTA License Verified</div>
          </div>
        </div>
      </section>

      {/* 4. FEATURE SHOWCASE SECTION - Matching "Welcome on Treopps?" from Image */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[32px] border border-[#DCE6D2] p-6 sm:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left Column: Image with Corner Leaf Badge matching Image */}
          <div className="relative rounded-[28px] overflow-hidden border border-[#DCE6D2] shadow-md h-72 sm:h-80 group">
            <img
              src={showcaseImage}
              alt="Direct Trade Coffee Farm"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Floating Circular Green Badge on Corner */}
            <div className="w-14 h-14 rounded-full bg-[#38622B] text-white flex items-center justify-center shadow-lg absolute top-4 left-4 border-2 border-white">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md rounded-2xl p-3 border border-white/40 shadow-sm text-xs">
              <span className="font-bold text-[#1B3316] block">Direct Washing Station Traceability</span>
              <span className="text-[#4B6B40] text-[11px]">No middleman markups. Full harvest visibility.</span>
            </div>
          </div>

          {/* Right Column: Text & Pill Actions */}
          <div className="space-y-4">
            <span className="px-3.5 py-1 rounded-full bg-[#E5EDE0] text-[#2B4F21] text-xs font-bold inline-block">
              {showcaseBadge}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B3316] font-serif leading-tight">
              {showcaseHeading}
            </h2>

            <p className="text-xs sm:text-sm text-[#4B6B40] leading-relaxed">
              {showcaseDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => navigate('/exporters')}
                className="px-6 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Explore Exporters</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => navigate('/rfq')}
                className="text-xs font-bold text-[#38622B] hover:underline px-3 py-2 cursor-pointer"
              >
                Submit Bulk RFQ →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CARDS GRID SECTION - Matching "10 Whilalagy Ear Tains?" Cards Grid in Image */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B3316] font-serif">
            Top ECTA Verified Exporters
          </h2>
          <p className="text-xs text-[#4B6B40] font-medium">
            Explore audited green coffee suppliers with active 2026 harvest container allocations.
          </p>
        </div>

        {/* 3-Column Eco Cards Grid matching Image cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredExporters.map(exporter => (
            <div
              key={exporter.id}
              className="group bg-white rounded-[28px] border border-[#DCE6D2] p-3.5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Image Container with Rounded Top Corners */}
                <div className="relative rounded-[22px] overflow-hidden h-44 bg-stone-100">
                  <img
                    src={exporter.logo_url}
                    alt={exporter.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 right-2.5">
                    <VerifiedBadge exporter={exporter} size="sm" variant="dark" />
                  </div>
                </div>

                {/* Content Details */}
                <div className="px-1.5 space-y-1">
                  <h3 className="font-bold text-[#1B3316] text-base group-hover:text-[#38622B] transition-colors line-clamp-1">
                    {exporter.name}
                  </h3>
                  <p className="text-xs text-[#38622B] font-bold line-clamp-1">
                    {exporter.tagline || 'Specialty Green Coffee Exporter'}
                  </p>
                  <p className="text-xs text-[#527048] line-clamp-2 leading-relaxed pt-1">
                    {exporter.description}
                  </p>
                </div>

                {/* Region tags */}
                <div className="flex flex-wrap gap-1 px-1.5 pt-1">
                  {exporter.regions.map(r => (
                    <span key={r} className="px-2 py-0.5 rounded-full bg-[#F2F6EF] border border-[#DCE6D2] text-[10px] font-semibold text-[#2B4F21]">
                      {r}
                    </span>
                  ))}
                  {exporter.certifications.slice(0, 2).map(c => (
                    <span key={c} className="px-2 py-0.5 rounded-full bg-[#E5EDE0] text-[10px] font-bold text-[#38622B] uppercase">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons matching Pill Style in Image */}
              <div className="pt-4 mt-3 border-t border-[#E0E8D7] flex items-center gap-2">
                <button
                  onClick={() => navigate(`/exporters/${exporter.slug}`)}
                  className="flex-1 py-2.5 rounded-full bg-[#F2F6EF] hover:bg-[#E5EDE0] text-[#1B3316] font-bold text-xs text-center transition-colors cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  onClick={() => onOpenInquiry(exporter)}
                  className="py-2.5 px-4 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-sm transition-colors cursor-pointer"
                >
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Dots Pagination Indicator matching Image bottom */}
        <div className="flex items-center justify-center gap-1.5 pt-4">
          <div className="w-2.5 h-2.5 rounded-full bg-[#38622B]" />
          <div className="w-2 h-2 rounded-full bg-[#DCE6D2]" />
          <div className="w-2 h-2 rounded-full bg-[#DCE6D2]" />
          <div className="w-2 h-2 rounded-full bg-[#DCE6D2]" />
        </div>
      </section>

      {/* 6. REGIONAL ORIGINS GRID */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#38622B] block mb-1">
              Regional Terroirs
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B3316] font-serif">
              Ethiopian Coffee Origins
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {regionsData.map(reg => (
            <div
              key={reg.slug}
              onClick={() => navigate(`/regions/${reg.slug}`)}
              className="group relative h-52 rounded-[28px] overflow-hidden border border-[#DCE6D2] shadow-sm cursor-pointer"
            >
              <img
                src={reg.photo}
                alt={reg.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1B3316] via-[#1B3316]/40 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-4 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {reg.name}
                  </h3>
                  <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded-full backdrop-blur-md font-mono">
                    {reg.altitude}
                  </span>
                </div>
                <p className="text-xs text-stone-200 line-clamp-1 italic">
                  "{reg.flavor}"
                </p>
                <span className="inline-flex items-center text-[11px] text-emerald-300 font-bold pt-1">
                  Browse {reg.name} Exporters →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. MARKET INTELLIGENCE CONTENT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#38622B] block mb-1">
              Sourcing Intelligence
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B3316] font-serif">
              Latest Harvest & Market Guides
            </h2>
          </div>
          <button
            onClick={() => navigate('/learn')}
            className="text-xs font-bold text-[#38622B] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Content Hub</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map(art => (
            <div
              key={art.id}
              onClick={() => navigate(`/learn/${art.slug}`)}
              className="group bg-white rounded-[28px] border border-[#DCE6D2] overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <img
                  src={art.hero_image}
                  alt={art.title}
                  className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E5EDE0] text-[#38622B] font-bold">
                      {art.category}
                    </span>
                    <span className="text-[#6E8765]">{art.read_time_min} min read</span>
                  </div>
                  <h3 className="font-bold text-[#1B3316] text-base group-hover:text-[#38622B] transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                </div>
              </div>
              <div className="p-5 pt-0 text-xs text-[#38622B] font-bold flex items-center gap-1">
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7B. GLOBAL BUYER REVIEWS HIGHLIGHT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-[32px] border border-[#DCE6D2] p-8 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E0E8D7] pb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#38622B] flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5" />
                <span>Verified Global Feedback</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#1B3316] mt-1">
                Trusted by Top Roasters Worldwide
              </h2>
              <p className="text-xs text-[#4B6B40] mt-1">
                Read authentic sourcing stories from specialty coffee importers across USA 🇺🇸, Canada 🇨🇦, Saudi Arabia 🇸🇦, Japan 🇯🇵, and Europe 🇪🇺.
              </p>
            </div>

            <button
              onClick={() => navigate('/testimonials')}
              className="px-5 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow transition-colors cursor-pointer flex items-center gap-2 shrink-0 self-start sm:self-auto"
            >
              <span>View All 12+ Buyer Reviews</span>
              <ArrowRight className="w-4 h-4 text-emerald-300" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Review 1 - USA */}
            <div className="bg-[#F7FAF5] border border-[#DCE6D2] p-5 rounded-2xl space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1B3316]">Blue Bottle Coffee</span>
                  <span className="text-xs">🇺🇸 USA</span>
                </div>
                <p className="text-xs text-[#385232] italic leading-relaxed">
                  "Direct transparency and flawless Grade 1 Yirgacheffe consistency. Pre-shipment sample matching was 100% accurate."
                </p>
              </div>
              <div className="pt-2 border-t border-[#E0E8D7] flex items-center justify-between text-[10px] text-stone-500">
                <span className="font-bold text-[#38622B]">4 x 20ft Containers</span>
                <span className="font-mono font-bold text-amber-600">★ 5.0 Rating</span>
              </div>
            </div>

            {/* Review 2 - Saudi Arabia */}
            <div className="bg-[#F7FAF5] border border-[#DCE6D2] p-5 rounded-2xl space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1B3316]">Elixir Bunn Roasters</span>
                  <span className="text-xs">🇸🇦 Saudi Arabia</span>
                </div>
                <p className="text-xs text-[#385232] italic leading-relaxed">
                  "Direct trade bridge between Ethiopia and Saudi Arabia. Export documentation and SFDA compliance were handled flawlessly."
                </p>
              </div>
              <div className="pt-2 border-t border-[#E0E8D7] flex items-center justify-between text-[10px] text-stone-500">
                <span className="font-bold text-[#38622B]">5 x 20ft Containers</span>
                <span className="font-mono font-bold text-amber-600">★ 5.0 Rating</span>
              </div>
            </div>

            {/* Review 3 - Canada */}
            <div className="bg-[#F7FAF5] border border-[#DCE6D2] p-5 rounded-2xl space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1B3316]">49th Parallel Coffee</span>
                  <span className="text-xs">🇨🇦 Canada</span>
                </div>
                <p className="text-xs text-[#385232] italic leading-relaxed">
                  "Contracted a direct trade lot from Limu that arrived at Vancouver Port in pristine GrainPro packaging with zero moisture loss."
                </p>
              </div>
              <div className="pt-2 border-t border-[#E0E8D7] flex items-center justify-between text-[10px] text-stone-500">
                <span className="font-bold text-[#38622B]">2 x 20ft Containers</span>
                <span className="font-mono font-bold text-amber-600">★ 5.0 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. EXPORTER ONBOARDING CALLOUT */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-[#1B3316] text-white rounded-[32px] p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          
          <div className="space-y-3 max-w-xl text-center md:text-left relative z-10">
            <span className="text-xs font-bold text-emerald-300 tracking-wider uppercase bg-[#2B4F21] px-3 py-1 rounded-full inline-block">
              For Ethiopian Coffee Exporters & Unions
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold font-serif">
              List Your Export House on EthiopianCoffeeExport.com
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Create your verified listing in under 5 minutes with our AI Onboarding Agent. Receive direct inbound inquiries from international roasters worldwide.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 relative z-10">
            <button
              onClick={() => navigate('/onboarding')}
              className="px-6 py-3 rounded-full bg-[#38622B] hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm shadow-lg transition-all cursor-pointer text-center border border-white/20"
            >
              Start Free Onboarding
            </button>
            <button
              onClick={() => navigate('/for-exporters/am')}
              className="px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-colors cursor-pointer text-center"
            >
              አማርኛ መመሪያ (Amharic)
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
