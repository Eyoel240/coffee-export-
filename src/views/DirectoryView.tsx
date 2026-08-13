import React, { useState, useMemo } from 'react';
import { Search, Filter, ShieldCheck, Check, RotateCcw, X, Award, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { Exporter } from '../types';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface DirectoryViewProps {
  exporters: Exporter[];
  navigate: (route: string) => void;
  onOpenInquiry: (exporter: Exporter) => void;
  initialSearch?: string;
  initialRegion?: string;
}

export const DirectoryView: React.FC<DirectoryViewProps> = ({
  exporters,
  navigate,
  onOpenInquiry,
  initialSearch = '',
  initialRegion = ''
}) => {
  const [search, setSearch] = useState(initialSearch);
  const [selectedRegions, setSelectedRegions] = useState<string[]>(
    initialRegion ? [initialRegion] : []
  );
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [planFilter, setPlanFilter] = useState<'all' | 'verified' | 'standard' | 'free'>('all');

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const allRegions = ['Yirgacheffe', 'Sidama', 'Guji', 'Limu', 'Harrar', 'Jimma', 'Kaffa', 'Bench Maji'];
  const allFormats = ['green', 'roasted', 'ground'];
  const allCerts = ['organic', 'fairtrade', 'ra', 'utz'];

  const toggleRegion = (region: string) => {
    setSelectedRegions(prev =>
      prev.includes(region) ? prev.filter(r => r !== region) : [...prev, region]
    );
  };

  const toggleFormat = (format: string) => {
    setSelectedFormats(prev =>
      prev.includes(format) ? prev.filter(f => f !== format) : [...prev, format]
    );
  };

  const toggleCert = (cert: string) => {
    setSelectedCerts(prev =>
      prev.includes(cert) ? prev.filter(c => c !== cert) : [...prev, cert]
    );
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedRegions([]);
    setSelectedFormats([]);
    setSelectedCerts([]);
    setVerifiedOnly(false);
    setPlanFilter('all');
  };

  // Filter and Sort: Verified Plan -> Standard Plan -> Free Plan
  const filteredExporters = useMemo(() => {
    let result = exporters.filter(e => e.profile_approved);

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        e =>
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.tagline?.toLowerCase().includes(q) ||
          e.regions.some(r => r.toLowerCase().includes(q))
      );
    }

    if (selectedRegions.length > 0) {
      result = result.filter(e =>
        e.regions.some(r => selectedRegions.some(sr => sr.toLowerCase() === r.toLowerCase()))
      );
    }

    if (selectedFormats.length > 0) {
      result = result.filter(e =>
        e.formats.some(f => selectedFormats.includes(f))
      );
    }

    if (selectedCerts.length > 0) {
      result = result.filter(e =>
        e.certifications.some(c => selectedCerts.includes(c))
      );
    }

    if (verifiedOnly) {
      result = result.filter(e => e.verification === 'verified');
    }

    if (planFilter !== 'all') {
      result = result.filter(e => e.plan === planFilter);
    }

    // Sort order MUST BE: Verified plan (rank 3) -> Standard plan (rank 2) -> Free plan (rank 1)
    const planRank: Record<string, number> = { verified: 3, standard: 2, free: 1 };
    return result.sort((a, b) => {
      const rankA = planRank[a.plan] || 1;
      const rankB = planRank[b.plan] || 1;
      if (rankB !== rankA) return rankB - rankA;
      if (a.verification === 'verified' && b.verification !== 'verified') return -1;
      if (b.verification === 'verified' && a.verification !== 'verified') return 1;
      return a.name.localeCompare(b.name);
    });
  }, [exporters, search, selectedRegions, selectedFormats, selectedCerts, verifiedOnly, planFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Directory Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DCE6D2] pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1B3316] font-serif">
            Ethiopian Coffee Exporters Directory
          </h1>
          <p className="text-xs text-[#527048] mt-1 font-medium">
            Showing <span className="text-[#38622B] font-bold">{filteredExporters.length}</span> verified & active coffee exporters
          </p>
        </div>

        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden px-4 py-2.5 rounded-full bg-white border border-[#DCE6D2] text-[#1B3316] text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
        >
          <SlidersHorizontal className="w-4 h-4 text-[#38622B]" />
          <span>Filters ({selectedRegions.length + selectedFormats.length + selectedCerts.length + (verifiedOnly ? 1 : 0)})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block space-y-6 bg-white border border-[#DCE6D2] rounded-[28px] p-5 h-fit sticky top-24 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B3316] flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#38622B]" />
              <span>Filters</span>
            </span>
            <button
              onClick={resetFilters}
              className="text-[11px] text-[#527048] hover:text-rose-600 flex items-center gap-1 cursor-pointer transition-colors font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Search Box */}
          <div>
            <label className="block text-xs font-bold text-[#1B3316] mb-1.5">Search Keywords</label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-[#6E8765]" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Name, region, process..."
                className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full pl-9 pr-3 py-1.5 text-xs text-[#1B3316] focus:outline-none focus:border-[#38622B] font-medium"
              />
            </div>
          </div>

          {/* Verified Only Toggle */}
          <div className="pt-1">
            <label className="flex items-center gap-2 cursor-pointer p-2.5 rounded-full bg-[#E5EDE0] border border-[#DCE6D2]">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={e => setVerifiedOnly(e.target.checked)}
                className="rounded text-[#38622B] focus:ring-0"
              />
              <span className="text-xs font-bold text-[#2B4F21] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38622B]" />
                <span>Verified ECTA Only</span>
              </span>
            </label>
          </div>

          {/* Regions Filter */}
          <div>
            <label className="block text-xs font-bold text-[#1B3316] mb-2">Regions</label>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              {allRegions.map(reg => {
                const checked = selectedRegions.includes(reg);
                return (
                  <button
                    key={reg}
                    onClick={() => toggleRegion(reg)}
                    className={`w-full text-left px-3 py-1.5 rounded-full text-xs flex items-center justify-between transition-colors cursor-pointer font-medium ${
                      checked
                        ? 'bg-[#38622B] text-white font-bold shadow-sm'
                        : 'text-[#4B6B40] hover:bg-[#F2F6EF] hover:text-[#1B3316]'
                    }`}
                  >
                    <span>{reg}</span>
                    {checked && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Formats Filter */}
          <div>
            <label className="block text-xs font-bold text-[#1B3316] mb-2">Coffee Formats</label>
            <div className="flex flex-wrap gap-1.5">
              {allFormats.map(fmt => {
                const checked = selectedFormats.includes(fmt);
                return (
                  <button
                    key={fmt}
                    onClick={() => toggleFormat(fmt)}
                    className={`px-3 py-1 rounded-full text-[11px] uppercase font-bold border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#38622B] text-white border-[#38622B]'
                        : 'bg-[#F2F6EF] text-[#4B6B40] border-[#DCE6D2] hover:border-[#38622B]'
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Certifications Filter */}
          <div>
            <label className="block text-xs font-bold text-[#1B3316] mb-2">Certifications</label>
            <div className="flex flex-wrap gap-1.5">
              {allCerts.map(cert => {
                const checked = selectedCerts.includes(cert);
                return (
                  <button
                    key={cert}
                    onClick={() => toggleCert(cert)}
                    className={`px-3 py-1 rounded-full text-[11px] uppercase font-bold border cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#2B4F21] text-white border-[#2B4F21]'
                        : 'bg-[#F2F6EF] text-[#4B6B40] border-[#DCE6D2] hover:border-[#38622B]'
                    }`}
                  >
                    {cert}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end lg:hidden">
            <div className="w-full bg-white rounded-t-[32px] p-6 space-y-6 max-h-[85vh] overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#DCE6D2] pb-3">
                <h3 className="font-bold text-[#1B3316] text-base">Filter Exporters</h3>
                <button onClick={() => setMobileFilterOpen(false)} className="p-1 text-[#4B6B40]">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Verified Toggle */}
              <label className="flex items-center gap-2 p-3 rounded-full bg-[#E5EDE0] border border-[#DCE6D2]">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={e => setVerifiedOnly(e.target.checked)}
                />
                <span className="text-xs font-bold text-[#2B4F21]">Verified ECTA Only</span>
              </label>

              {/* Regions */}
              <div>
                <label className="block text-xs font-bold text-[#1B3316] mb-2">Regions</label>
                <div className="grid grid-cols-2 gap-2">
                  {allRegions.map(reg => (
                    <button
                      key={reg}
                      onClick={() => toggleRegion(reg)}
                      className={`p-2 rounded-full text-xs text-center border font-bold ${
                        selectedRegions.includes(reg)
                          ? 'bg-[#38622B] text-white border-[#38622B]'
                          : 'bg-[#F2F6EF] text-[#4B6B40] border-[#DCE6D2]'
                      }`}
                    >
                      {reg}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  onClick={resetFilters}
                  className="flex-1 py-3 rounded-full bg-[#F2F6EF] text-[#1B3316] text-xs font-bold"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 py-3 rounded-full bg-[#38622B] text-white text-xs font-bold shadow-md"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Exporter Cards Grid */}
        <main className="lg:col-span-3 space-y-4">
          {filteredExporters.length === 0 ? (
            <div className="bg-white border border-[#DCE6D2] rounded-[28px] p-12 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-full bg-[#E5EDE0] text-[#38622B] flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#1B3316]">No Exporters Matched</h3>
              <p className="text-xs text-[#527048] max-w-sm mx-auto">
                No coffee exporters match your exact filter selection. Try unchecking some certification or region requirements to broaden your search.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-full bg-[#38622B] text-white text-xs font-bold cursor-pointer shadow-md"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredExporters.map(exporter => (
                <div
                  key={exporter.id}
                  className="bg-white border border-[#DCE6D2] hover:border-[#38622B] rounded-[28px] p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <img
                      src={exporter.logo_url}
                      alt={exporter.name}
                      className="w-16 h-16 rounded-2xl object-cover border border-[#DCE6D2] bg-stone-50 shrink-0"
                    />

                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          onClick={() => navigate(`/exporters/${exporter.slug}`)}
                          className="font-bold text-[#1B3316] text-lg hover:text-[#38622B] transition-colors cursor-pointer"
                        >
                          {exporter.name}
                        </h3>

                        <VerifiedBadge exporter={exporter} size="sm" variant="light" />

                        {exporter.plan === 'verified' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-[#E5EDE0] text-[#2B4F21] border border-[#DCE6D2] font-bold uppercase">
                            Verified Tier
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[#38622B] font-bold line-clamp-1">
                        {exporter.tagline || 'Ethiopian Specialty Green Coffee Exporter'}
                      </p>

                      <p className="text-xs text-[#527048] line-clamp-2 leading-relaxed">
                        {exporter.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs">
                        <span className="text-[#6E8765] font-semibold">Origins:</span>
                        {exporter.regions.map(r => (
                          <span
                            key={r}
                            onClick={() => navigate(`/regions/${r.toLowerCase()}`)}
                            className="px-2.5 py-0.5 rounded-full bg-[#F2F6EF] border border-[#DCE6D2] text-[11px] font-bold text-[#2B4F21] hover:border-[#38622B] cursor-pointer"
                          >
                            {r}
                          </span>
                        ))}

                        {exporter.capacity_tons_yr && (
                          <span className="text-[11px] text-[#6E8765] font-mono ml-auto">
                            Cap: {exporter.capacity_tons_yr.toLocaleString()} Tons/yr
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions matching Pill Style in Image */}
                  <div className="flex md:flex-col gap-2 shrink-0 border-t md:border-t-0 md:border-l border-[#E0E8D7] pt-3 md:pt-0 md:pl-6">
                    <button
                      onClick={() => navigate(`/exporters/${exporter.slug}`)}
                      className="flex-1 md:flex-none px-5 py-2.5 rounded-full bg-[#F2F6EF] hover:bg-[#E5EDE0] text-[#1B3316] font-bold text-xs text-center cursor-pointer transition-colors"
                    >
                      View Profile
                    </button>
                    <button
                      onClick={() => onOpenInquiry(exporter)}
                      className="flex-1 md:flex-none px-5 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-sm text-center cursor-pointer transition-colors"
                    >
                      Inquire Direct
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
