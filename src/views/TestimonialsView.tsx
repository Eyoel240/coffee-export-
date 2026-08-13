import React, { useState, useMemo } from 'react';
import { 
  Star, ShieldCheck, MapPin, Coffee, Search, Filter, Quote, 
  CheckCircle2, Building2, Sparkles, PlusCircle, Award, Globe, 
  ExternalLink, ArrowRight, MessageSquarePlus, X, ThumbsUp, Layers
} from 'lucide-react';
import { TESTIMONIALS_DATA, Testimonial } from '../data/testimonialsData';

interface TestimonialsViewProps {
  navigate: (route: string) => void;
  onOpenInquiry?: (exporter: any, product?: string) => void;
}

export const TestimonialsView: React.FC<TestimonialsViewProps> = ({ navigate, onOpenInquiry }) => {
  // Filter States
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedProcess, setSelectedProcess] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Custom Reviews state (merges static + user submitted)
  const [reviewsList, setReviewsList] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState<boolean>(false);
  const [submittedAlert, setSubmittedAlert] = useState<boolean>(false);

  // New Review Form State
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newReviewerName, setNewReviewerName] = useState('');
  const [newReviewerRole, setNewReviewerRole] = useState('');
  const [newCountry, setNewCountry] = useState('USA');
  const [newCity, setNewCity] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newLotPurchased, setNewLotPurchased] = useState('Yirgacheffe Grade 1 Washed');
  const [newRegion, setNewRegion] = useState('Yirgacheffe');
  const [newCuppingScore, setNewCuppingScore] = useState('88.5');
  const [newCupNotes, setNewCupNotes] = useState('Jasmine, Bergamot, Meyer Lemon');

  // Country Flags & Badges map
  const countryList = [
    { code: 'all', label: 'All Countries', flag: '🌐' },
    { code: 'USA', label: 'USA', flag: '🇺🇸' },
    { code: 'Canada', label: 'Canada', flag: '🇨🇦' },
    { code: 'Saudi Arabia', label: 'Saudi Arabia', flag: '🇸🇦' },
    { code: 'Japan', label: 'Japan', flag: '🇯🇵' },
    { code: 'Germany', label: 'Germany', flag: '🇩🇪' },
    { code: 'United Arab Emirates', label: 'UAE', flag: '🇦🇪' },
  ];

  const regionList = ['all', 'Yirgacheffe', 'Guji', 'Sidama', 'Limu', 'Harrar', 'Kaffa', 'Bench Maji'];

  // Filtered Testimonials Calculation
  const filteredTestimonials = useMemo(() => {
    return reviewsList.filter(t => {
      // Country Filter
      if (selectedCountry !== 'all' && t.country !== selectedCountry) {
        return false;
      }
      // Region Filter
      if (selectedRegion !== 'all' && t.region !== selectedRegion) {
        return false;
      }
      // Process Filter
      if (selectedProcess !== 'all' && t.process !== selectedProcess) {
        return false;
      }
      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchComp = t.companyName.toLowerCase().includes(query);
        const matchName = t.reviewerName.toLowerCase().includes(query);
        const matchTitle = t.reviewTitle.toLowerCase().includes(query);
        const matchLot = t.lotPurchased.toLowerCase().includes(query);
        const matchCity = t.city.toLowerCase().includes(query);
        const matchNotes = t.cupNotes.some(n => n.toLowerCase().includes(query));
        return matchComp || matchName || matchTitle || matchLot || matchCity || matchNotes;
      }
      return true;
    });
  }, [reviewsList, selectedCountry, selectedRegion, selectedProcess, searchQuery]);

  // Handle New Review Submission
  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompanyName || !newReviewerName || !newReviewText) return;

    const flagMap: Record<string, { flag: string; code: string }> = {
      'USA': { flag: '🇺🇸', code: 'US' },
      'Canada': { flag: '🇨🇦', code: 'CA' },
      'Saudi Arabia': { flag: '🇸🇦', code: 'SA' },
      'Japan': { flag: '🇯🇵', code: 'JP' },
      'Germany': { flag: '🇩🇪', code: 'DE' },
      'United Arab Emirates': { flag: '🇦🇪', code: 'AE' },
      'United Kingdom': { flag: '🇬🇧', code: 'GB' },
    };

    const cInfo = flagMap[newCountry] || { flag: '🌐', code: 'INT' };

    const createdReview: Testimonial = {
      id: `rev_${Date.now()}`,
      companyName: newCompanyName,
      reviewerName: newReviewerName,
      reviewerRole: newReviewerRole || 'Green Coffee Buyer',
      reviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
      country: newCountry,
      countryCode: cInfo.code,
      flagEmoji: cInfo.flag,
      city: newCity || `${newCountry} City`,
      rating: 5.0,
      reviewTitle: newTitle || 'Exceptional Direct Trade Coffee Sourcing Experience',
      reviewText: newReviewText,
      lotPurchased: newLotPurchased,
      region: newRegion,
      process: 'washed',
      cuppingScore: parseFloat(newCuppingScore) || 88.5,
      cupNotes: newCupNotes.split(',').map(n => n.trim()).filter(Boolean),
      contractDate: 'Harvest Season 2026',
      verifiedContract: true,
      orderVolume: '1 x 20ft Green Container',
      highlightMetric: 'Verified Buyer Review'
    };

    setReviewsList([createdReview, ...reviewsList]);
    setIsSubmitModalOpen(false);
    setSubmittedAlert(true);
    setTimeout(() => setSubmittedAlert(false), 4000);

    // Reset Form
    setNewCompanyName('');
    setNewReviewerName('');
    setNewReviewerRole('');
    setNewTitle('');
    setNewReviewText('');
  };

  return (
    <div className="min-h-screen bg-[#F7FAF5] text-[#1B3316] pb-20">
      {/* ========================================================================= */}
      {/* HERO BANNER SECTION */}
      {/* ========================================================================= */}
      <section className="bg-[#1B3316] text-white pt-12 pb-16 sm:pb-20 px-4 sm:px-6 relative overflow-hidden">
        {/* Subtle Background Pattern & Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#38622B]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto space-y-8 relative z-10">
          {/* Top Breadcrumb Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#2B4F21] text-emerald-300 text-xs font-bold border border-emerald-500/30 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified Global Roaster Feedback</span>
            </span>
            <span className="text-stone-400 text-xs">
              ECTA Verified Direct Exporter Contracts
            </span>
          </div>

          {/* Main Title & Subtitle */}
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold font-serif leading-tight">
              Global Coffee Buyer <span className="text-emerald-400">Testimonials</span> & Reviews
            </h1>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Read authentic feedback and sourcing stories from world-class specialty coffee roasters and green importers across the <strong className="text-white font-bold">USA 🇺🇸</strong>, <strong className="text-white font-bold">Canada 🇨🇦</strong>, <strong className="text-white font-bold">Saudi Arabia 🇸🇦</strong>, <strong className="text-white font-bold">Japan 🇯🇵</strong>, <strong className="text-white font-bold">Germany 🇩🇪</strong>, and the <strong className="text-white font-bold">GCC region</strong>.
            </p>
          </div>

          {/* Key Impact Stats Header */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2B4F21]">
            <div className="bg-[#2B4F21]/60 border border-emerald-500/20 p-4 rounded-2xl backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold font-serif text-white block">180+</span>
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block mt-0.5">Containers Sourced</span>
              <span className="text-[10px] text-stone-400 mt-1 block">Full 20ft FCL Direct Trade</span>
            </div>

            <div className="bg-[#2B4F21]/60 border border-emerald-500/20 p-4 rounded-2xl backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold font-serif text-emerald-400 block">89.15</span>
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block mt-0.5">Avg Cupping Score</span>
              <span className="text-[10px] text-stone-400 mt-1 block">Certified Q-Grader Rated</span>
            </div>

            <div className="bg-[#2B4F21]/60 border border-emerald-500/20 p-4 rounded-2xl backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold font-serif text-white block">28+</span>
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block mt-0.5">Countries Represented</span>
              <span className="text-[10px] text-stone-400 mt-1 block">USA, CA, SA, JP, DE, UAE...</span>
            </div>

            <div className="bg-[#2B4F21]/60 border border-emerald-500/20 p-4 rounded-2xl backdrop-blur-xs">
              <span className="text-2xl sm:text-3xl font-extrabold font-serif text-emerald-400 block">100%</span>
              <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-wider block mt-0.5">ECTA Verification</span>
              <span className="text-[10px] text-stone-400 mt-1 block">Audited Export License</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INTERACTIVE CONTROLS & FILTER BAR */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative z-20 space-y-6">
        <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-5 sm:p-6 shadow-md space-y-5">
          
          {/* Top Action Row & Search Bar */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#38622B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search reviews by company, country, coffee lot, or cupping notes..."
                className="w-full bg-[#F7FAF5] border border-[#DCE6D2] focus:border-[#38622B] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#1B3316] font-semibold outline-none transition-all placeholder:text-stone-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Submit Review CTA Button */}
            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="px-5 py-2.5 rounded-2xl bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4 text-emerald-300" />
              <span>Submit Buyer Review</span>
            </button>
          </div>

          {/* Country Filter Bar with Flags */}
          <div className="space-y-2 pt-2 border-t border-[#E0E8D7]">
            <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#38622B]" />
              <span>Filter by Buyer Country:</span>
            </span>

            <div className="flex flex-wrap gap-2">
              {countryList.map(c => {
                const isActive = selectedCountry === c.label || (c.code === 'all' && selectedCountry === 'all');
                return (
                  <button
                    key={c.code}
                    onClick={() => setSelectedCountry(c.code === 'all' ? 'all' : c.label)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#38622B] text-white shadow-xs'
                        : 'bg-[#F2F6EF] border border-[#DCE6D2] text-[#1B3316] hover:bg-[#E5EDE0]'
                    }`}
                  >
                    <span className="text-sm">{c.flag}</span>
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Region & Process Filters */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs pt-2 border-t border-[#E0E8D7]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#6E8765] font-bold">Coffee Region:</span>
              <select
                value={selectedRegion}
                onChange={e => setSelectedRegion(e.target.value)}
                className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-1.5 text-[#1B3316] font-bold text-xs cursor-pointer outline-none"
              >
                {regionList.map(r => (
                  <option key={r} value={r}>
                    {r === 'all' ? 'All Ethiopian Regions' : `Region: ${r}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[#6E8765] font-bold">Process Method:</span>
              <select
                value={selectedProcess}
                onChange={e => setSelectedProcess(e.target.value)}
                className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-1.5 text-[#1B3316] font-bold text-xs cursor-pointer outline-none"
              >
                <option value="all">All Process Types</option>
                <option value="washed">Washed Process</option>
                <option value="natural">Natural Sun-dried</option>
                <option value="honey">Honey Process</option>
              </select>
            </div>

            <span className="text-stone-500 font-mono text-[11px] italic">
              Showing {filteredTestimonials.length} verified buyer reviews
            </span>
          </div>

        </div>

        {/* Success Alert Toast */}
        {submittedAlert && (
          <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-between shadow-sm animate-fadeIn">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Thank you! Your buyer review has been submitted and published successfully.</span>
            </div>
            <button onClick={() => setSubmittedAlert(false)} className="text-emerald-800 font-bold hover:underline">
              Dismiss
            </button>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* TESTIMONIAL CARDS GRID */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        {filteredTestimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTestimonials.map(t => (
              <div
                key={t.id}
                className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 sm:p-7 shadow-xs hover:shadow-md transition-all space-y-5 flex flex-col justify-between relative group"
              >
                <div className="space-y-4">
                  
                  {/* Top Header Row: Reviewer Avatar, Company Name, Country Flag */}
                  <div className="flex items-start justify-between gap-3 border-b border-[#E0E8D7] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden bg-stone-200 border-2 border-[#DCE6D2] shrink-0">
                        <img src={t.reviewerAvatar} alt={t.reviewerName} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0 right-0 text-xs">
                          {t.flagEmoji}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-[#1B3316] font-serif text-base">{t.companyName}</h3>
                          {t.verifiedContract && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-[#E5EDE0] text-[#38622B] px-2 py-0.5 rounded-full" title="Verified ECTA Export Contract">
                              <ShieldCheck className="w-3 h-3 text-[#38622B]" />
                              <span>Verified Contract</span>
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-[#6E8765] font-semibold">
                          {t.reviewerName} • <span className="text-stone-500 font-normal">{t.reviewerRole}</span>
                        </p>

                        <p className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#38622B]" />
                          <span>{t.city}, <strong className="text-[#1B3316] font-bold">{t.country} {t.flagEmoji}</strong></span>
                        </p>
                      </div>
                    </div>

                    {/* Star Rating Badge */}
                    <div className="flex flex-col items-end shrink-0">
                      <div className="flex items-center text-amber-500 gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono font-bold text-stone-400 mt-0.5">
                        {t.rating.toFixed(1)} / 5.0
                      </span>
                    </div>
                  </div>

                  {/* Highlight Metric Pill if available */}
                  {t.highlightMetric && (
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2F6EF] border border-[#DCE6D2] text-[#38622B] text-[11px] font-bold">
                        <Sparkles className="w-3.5 h-3.5 text-[#38622B]" />
                        <span>{t.highlightMetric}</span>
                      </span>
                    </div>
                  )}

                  {/* Review Title & Content Body */}
                  <div className="space-y-2">
                    <h4 className="font-bold text-[#1B3316] font-serif text-lg leading-snug">
                      "{t.reviewTitle}"
                    </h4>

                    <p className="text-xs sm:text-sm text-[#385232] leading-relaxed relative">
                      <Quote className="w-6 h-6 text-[#DCE6D2] absolute -top-2 -left-2 -z-10 opacity-60" />
                      {t.reviewText}
                    </p>
                  </div>
                </div>

                {/* Bottom Box: Coffee Lot Specifications & Cupping Profile */}
                <div className="bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl p-4 space-y-3 pt-3">
                  <div className="flex items-center justify-between text-xs border-b border-[#E0E8D7] pb-2">
                    <span className="font-bold text-[#1B3316] flex items-center gap-1.5">
                      <Coffee className="w-3.5 h-3.5 text-[#38622B]" />
                      <span>{t.lotPurchased}</span>
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full bg-[#38622B] text-white font-mono text-[11px] font-bold shadow-xs">
                      {t.cuppingScore} Cup Score
                    </span>
                  </div>

                  {/* Cup Notes Tags */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider mr-1">Cupping Notes:</span>
                    {t.cupNotes.map((note, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-[#DCE6D2] text-[#1B3316] text-[10px] font-medium">
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Order Volume & Contract Info */}
                  <div className="flex items-center justify-between text-[10px] text-stone-500 pt-1 font-mono">
                    <span>Volume: <strong className="text-[#1B3316] font-bold">{t.orderVolume}</strong></span>
                    <span>{t.contractDate}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-12 text-center max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F2F6EF] text-[#38622B] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-serif text-[#1B3316]">No Buyer Reviews Found</h3>
              <p className="text-xs text-[#6E8765] mt-1">
                No testimonials match your current filters ({selectedCountry !== 'all' ? selectedCountry : ''} {selectedRegion !== 'all' ? selectedRegion : ''}).
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedCountry('all');
                setSelectedRegion('all');
                setSelectedProcess('all');
                setSearchQuery('');
              }}
              className="px-5 py-2 rounded-full bg-[#38622B] text-white text-xs font-bold shadow"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </section>

      {/* ========================================================================= */}
      {/* CONVERSION BOTTOM CALL TO ACTION */}
      {/* ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16">
        <div className="bg-[#1B3316] rounded-[32px] p-8 sm:p-12 text-white text-center space-y-6 relative overflow-hidden shadow-lg border border-[#2B4F21]">
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="px-3.5 py-1 rounded-full bg-[#2B4F21] text-emerald-300 text-xs font-bold border border-emerald-500/30 inline-block">
              Connect Direct with Ethiopian Exporters
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-serif">
              Ready to Source Premium Ethiopian Specialty Coffee?
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Join leading roasters from North America, Europe, Saudi Arabia, and East Asia. Connect directly with ECTA-licensed Ethiopian exporters today.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 relative z-10 pt-2">
            <button
              onClick={() => navigate('/exporters')}
              className="px-6 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-[#1B3316] font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Browse Exporters Directory</span>
              <ArrowRight className="w-4 h-4 text-[#38622B]" />
            </button>

            <button
              onClick={() => navigate('/rfq')}
              className="px-6 py-3.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-md border border-emerald-500/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Submit Bulk RFQ Sourcing Spec</span>
              <ExternalLink className="w-4 h-4 text-emerald-300" />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SUBMIT BUYER REVIEW MODAL */}
      {/* ========================================================================= */}
      {isSubmitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[32px] max-w-2xl w-full p-6 sm:p-8 space-y-6 border border-[#DCE6D2] max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Verified Buyer Feedback</span>
                <h3 className="text-xl font-bold font-serif text-[#1B3316]">Submit Your Roastery Review</h3>
              </div>
              <button
                onClick={() => setIsSubmitModalOpen(false)}
                className="p-2 rounded-full bg-[#F2F6EF] text-stone-500 hover:text-stone-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Company / Roastery Name *</label>
                  <input
                    type="text"
                    required
                    value={newCompanyName}
                    onChange={e => setNewCompanyName(e.target.value)}
                    placeholder="e.g. Arabica Roasters"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                  />
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={newReviewerName}
                    onChange={e => setNewReviewerName(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                  />
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Your Role / Job Title</label>
                  <input
                    type="text"
                    value={newReviewerRole}
                    onChange={e => setNewReviewerRole(e.target.value)}
                    placeholder="e.g. Head of Coffee Sourcing"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                  />
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Country *</label>
                  <select
                    value={newCountry}
                    onChange={e => setNewCountry(e.target.value)}
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-bold cursor-pointer"
                  >
                    <option value="USA">USA 🇺🇸</option>
                    <option value="Canada">Canada 🇨🇦</option>
                    <option value="Saudi Arabia">Saudi Arabia 🇸🇦</option>
                    <option value="Japan">Japan 🇯🇵</option>
                    <option value="Germany">Germany 🇩🇪</option>
                    <option value="United Arab Emirates">UAE 🇦🇪</option>
                    <option value="United Kingdom">United Kingdom 🇬🇧</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[#1B3316] font-bold mb-1">City & Region</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={e => setNewCity(e.target.value)}
                    placeholder="e.g. Riyadh or Toronto, ON"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                  />
                </div>
              </div>

              {/* Review Title & Content */}
              <div className="space-y-3 pt-2 border-t border-[#E0E8D7]">
                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Review Headline Title *</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="e.g. Outstanding Guji Natural harvest & seamless direct contracting"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Detailed Review Paragraph *</label>
                  <textarea
                    rows={4}
                    required
                    value={newReviewText}
                    onChange={e => setNewReviewText(e.target.value)}
                    placeholder="Describe your experience sourcing green coffee from Ethiopian exporters, sample match quality, export logistics, and cupping results..."
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl p-3 text-[#1B3316] leading-relaxed"
                  />
                </div>
              </div>

              {/* Coffee Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E0E8D7]">
                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Coffee Lot / Grade Purchased</label>
                  <input
                    type="text"
                    value={newLotPurchased}
                    onChange={e => setNewLotPurchased(e.target.value)}
                    placeholder="e.g. Yirgacheffe Washed G1"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                  />
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Origin Region</label>
                  <select
                    value={newRegion}
                    onChange={e => setNewRegion(e.target.value)}
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-bold cursor-pointer"
                  >
                    <option value="Yirgacheffe">Yirgacheffe</option>
                    <option value="Guji">Guji</option>
                    <option value="Sidama">Sidama</option>
                    <option value="Limu">Limu</option>
                    <option value="Harrar">Harrar</option>
                    <option value="Kaffa">Kaffa</option>
                    <option value="Bench Maji">Bench Maji</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Cupping Score (Q-Grade)</label>
                  <input
                    type="number"
                    step="0.25"
                    min="80"
                    max="100"
                    value={newCuppingScore}
                    onChange={e => setNewCuppingScore(e.target.value)}
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[#1B3316] font-bold mb-1">Flavor Cupping Notes (Comma separated)</label>
                  <input
                    type="text"
                    value={newCupNotes}
                    onChange={e => setNewCupNotes(e.target.value)}
                    placeholder="Jasmine, Bergamot, Honey"
                    className="w-full bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsSubmitModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#F2F6EF] text-[#1B3316] font-bold hover:bg-[#E5EDE0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#38622B] text-white font-bold shadow hover:bg-[#2B4F21]"
                >
                  Submit Review Now
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
