import React, { useEffect } from 'react';
import { ShieldCheck, Calendar, Award, MapPin, Mail, Phone, ExternalLink, Coffee, ChevronRight, CheckCircle2, PackageCheck } from 'lucide-react';
import { Exporter, CoffeeLot } from '../types';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface ExporterProfileViewProps {
  exporter: Exporter;
  lots: CoffeeLot[];
  navigate: (route: string) => void;
  onOpenInquiry: (exporter: Exporter, prefilledProduct?: string) => void;
}

export const ExporterProfileView: React.FC<ExporterProfileViewProps> = ({
  exporter,
  lots,
  navigate,
  onOpenInquiry
}) => {
  // Inject Schema.org Organization + Product structured metadata
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: exporter.name,
      description: exporter.description,
      url: exporter.website || `https://ethiopiancoffeeexport.com/exporters/${exporter.slug}`,
      logo: exporter.logo_url,
      knowsAbout: exporter.regions.map(r => `${r} Coffee`),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${exporter.name} Coffee Lots`,
        itemListElement: lots.map(lot => ({
          '@type': 'Product',
          name: lot.name,
          category: 'Green Coffee Beans',
          description: lot.description
        }))
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'schema-org-jsonld';
    script.innerHTML = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('schema-org-jsonld');
      if (existing) document.head.removeChild(existing);
    };
  }, [exporter, lots]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-400">
        <button onClick={() => navigate('/')} className="hover:text-stone-200">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <button onClick={() => navigate('/exporters')} className="hover:text-stone-200">Exporters</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <span className="text-stone-200 font-semibold truncate">{exporter.name}</span>
      </nav>

      {/* Main Profile Header Banner */}
      <section className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-start sm:items-center gap-5">
            <img
              src={exporter.logo_url}
              alt={exporter.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-stone-700 bg-stone-950 shrink-0 shadow-md"
            />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-100 font-serif">
                  {exporter.name}
                </h1>
                <VerifiedBadge exporter={exporter} size="lg" variant="emerald" />
              </div>

              <p className="text-xs sm:text-sm text-amber-400 font-semibold">
                {exporter.tagline || 'Specialty Green Coffee Exporter'}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-stone-400 pt-1">
                {exporter.year_founded && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-stone-500" />
                    <span>Est. {exporter.year_founded}</span>
                  </span>
                )}

                {exporter.capacity_tons_yr && (
                  <span className="flex items-center gap-1 font-mono">
                    <PackageCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Capacity: {exporter.capacity_tons_yr.toLocaleString()} Tons/Yr</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Sticky Inquiry CTA Button */}
          <div className="w-full md:w-auto shrink-0 space-y-2">
            <button
              onClick={() => onOpenInquiry(exporter)}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl hover:shadow-emerald-900/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Inquire Direct to Exporter</span>
            </button>

            <p className="text-[10px] text-stone-500 text-center">
              Direct routing · Privacy protected
            </p>
          </div>
        </div>

        {/* Regions & Certifications Bar */}
        <div className="pt-4 border-t border-stone-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-400 font-medium">Export Origins:</span>
            {exporter.regions.map(r => (
              <span
                key={r}
                onClick={() => navigate(`/regions/${r.toLowerCase()}`)}
                className="px-2.5 py-1 rounded-lg bg-stone-950 border border-stone-800 text-stone-200 hover:border-emerald-600 cursor-pointer"
              >
                {r}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-400 font-medium">Certifications:</span>
            {exporter.certifications.length === 0 ? (
              <span className="text-stone-500 italic">Standard ECTA Inspection</span>
            ) : (
              exporter.certifications.map(c => (
                <span key={c} className="px-2.5 py-1 rounded-lg bg-amber-950/60 border border-amber-800/40 text-amber-300 font-bold uppercase text-[11px]">
                  {c}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {exporter.photo_urls && exporter.photo_urls.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
            Washing Stations & Origin Photos
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {exporter.photo_urls.map((photo, idx) => (
              <div key={idx} className="h-48 rounded-2xl overflow-hidden border border-stone-800 shadow-sm">
                <img
                  src={photo}
                  alt={`${exporter.name} washing station ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Company Overview & ECTA License Statement */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-stone-100 font-serif">
              About {exporter.name}
            </h2>
            <div className="text-xs sm:text-sm text-stone-300 leading-relaxed whitespace-pre-line">
              {exporter.description}
            </div>
          </div>

          {/* Available Coffee Lots Table */}
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
                  Export Offerings
                </span>
                <h3 className="text-lg font-bold text-stone-100 font-serif">
                  Available Green Coffee Lots ({lots.length})
                </h3>
              </div>
            </div>

            {lots.length === 0 ? (
              <div className="p-6 text-center text-stone-500 text-xs border border-dashed border-stone-800 rounded-xl">
                No specific coffee lots listed currently. Contact exporter for live crop availability.
              </div>
            ) : (
              <div className="space-y-4">
                {lots.map(lot => (
                  <div
                    key={lot.id}
                    className="p-4 bg-stone-950 border border-stone-800 rounded-xl space-y-3 hover:border-emerald-600/40 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-stone-100 text-sm">{lot.name}</h4>
                          <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-300 font-bold border border-emerald-800">
                            Grade {lot.grade}
                          </span>
                        </div>
                        <p className="text-xs text-stone-400 mt-0.5">
                          Region: <span className="text-stone-200">{lot.region}</span> · Process: <span className="text-stone-200 capitalize">{lot.process}</span>
                        </p>
                      </div>

                      <button
                        onClick={() => onOpenInquiry(exporter, lot.name)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shrink-0 cursor-pointer"
                      >
                        Request Sample
                      </button>
                    </div>

                    {lot.description && (
                      <p className="text-xs text-stone-300 italic bg-stone-900/60 p-2.5 rounded-lg border border-stone-800/80">
                        "{lot.description}"
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-stone-400 font-mono">
                      {lot.altitude_m && <span>Altitude: {lot.altitude_m}m</span>}
                      {lot.variety && <span>Variety: {lot.variety}</span>}
                      {lot.min_order && <span>Min Order: {lot.min_order}</span>}
                      {lot.availability && (
                        <span className="text-emerald-400 font-semibold">Status: {lot.availability}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info & Trust Box */}
        <aside className="space-y-6">
          <div className="bg-stone-900 border border-stone-800 rounded-2xl p-5 space-y-4">
            <h3 className="font-bold text-stone-100 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ECTA License Verification</span>
            </h3>

            <div className="space-y-2 text-xs text-stone-300">
              <div className="flex justify-between py-1.5 border-b border-stone-800">
                <span className="text-stone-400">ECTA Status:</span>
                <span className="font-semibold text-emerald-400 uppercase">
                  {exporter.verification}
                </span>
              </div>

              {exporter.license_no && (
                <div className="flex justify-between py-1.5 border-b border-stone-800">
                  <span className="text-stone-400">License No:</span>
                  <span className="font-mono text-stone-200">{exporter.license_no}</span>
                </div>
              )}

              <div className="flex justify-between py-1.5 border-b border-stone-800">
                <span className="text-stone-400">Direct Contact:</span>
                <span className="text-emerald-400 font-medium">Encrypted Relay</span>
              </div>
            </div>

            <p className="text-[11px] text-stone-500 leading-relaxed">
              To protect exporter security and ensure anti-spam compliance, direct email addresses and phone numbers are handled through encrypted lead relay. Submitting an inquiry routes your buyer profile directly to the exporter's sales director.
            </p>

            <button
              onClick={() => onOpenInquiry(exporter)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow cursor-pointer transition-colors"
            >
              Contact Sales Department
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
