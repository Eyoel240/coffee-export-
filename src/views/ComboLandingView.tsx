import React from 'react';
import { Coffee, ChevronRight, ShieldCheck, ArrowRight } from 'lucide-react';
import { Exporter } from '../types';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface ComboLandingViewProps {
  comboSlug: string;
  exporters: Exporter[];
  navigate: (route: string) => void;
  onOpenInquiry: (exporter: Exporter) => void;
}

export const ComboLandingView: React.FC<ComboLandingViewProps> = ({
  comboSlug,
  exporters,
  navigate,
  onOpenInquiry
}) => {
  const comboDetailsMap: Record<string, { title: string; region: string; format: string; process: string; intro: string }> = {
    'washed-yirgacheffe-green': {
      title: 'Washed Yirgacheffe Green Coffee Beans',
      region: 'Yirgacheffe',
      format: 'green',
      process: 'washed',
      intro: 'Washed Yirgacheffe green coffee beans represent the benchmark for specialty floral Arabica. Fermented in clean spring water and dried on elevated bamboo beds, these beans deliver white jasmine aromatics, lemon bergamot acidity, and a silky tea-like body.'
    },
    'natural-sidama-green': {
      title: 'Natural Sidama Grade 1 Green Coffee Beans',
      region: 'Sidama',
      format: 'green',
      process: 'natural',
      intro: 'Natural Sidama Grade 1 green coffee beans are sun-dried in whole cherry across Bensa and Arbegona high plateaus. Renowned for intense wild blueberry jam sweetness, winey acidity, and rich milk chocolate notes.'
    },
    'honey-guji-green': {
      title: 'Organic Guji Honey Processed Green Coffee',
      region: 'Guji',
      format: 'green',
      process: 'honey',
      intro: 'Honey processed Guji green coffee beans combine clean citric brightness with rich honeysuckle and peach nectar sweetness. Sustainable smallholders pulp cherries while retaining sugary mucilage layer during drying.'
    },
    'washed-limu-green': {
      title: 'Shade Grown Limu Washed Grade 2 Green Coffee',
      region: 'Limu',
      format: 'green',
      process: 'washed',
      intro: 'Shade grown Limu washed green coffee beans offer crisp lime citric acidity, stonefruit, and a balanced cocoa finish. Cultivated under native forest tree canopies in western Ethiopia.'
    },
    'natural-harrar-green': {
      title: 'Sundried Harrar Longberry Green Beans',
      region: 'Harrar',
      format: 'green',
      process: 'natural',
      intro: 'Harrar Longberry green beans are dry-processed under the arid mountain sun of Eastern Ethiopia. Signature cup profile features dried blueberry, dark chocolate powder, and fragrant cardamom spice.'
    },
    'wild-bench-maji-gesha': {
      title: 'Wild Forest Bench Maji Gesha Green Coffee',
      region: 'Bench Maji',
      format: 'green',
      process: 'natural',
      intro: 'Wild forest Bench Maji Gesha green coffee beans are harvested directly from native Arabica tree genetics in Southwest Ethiopian biosphere reserves. Delivers wild apricot, lemongrass, and jasmine perfume.'
    }
  };

  const comboInfo = comboDetailsMap[comboSlug] || comboDetailsMap['washed-yirgacheffe-green'];

  const matchingExporters = exporters.filter(
    e => e.profile_approved && e.regions.some(r => r.toLowerCase() === comboInfo.region.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-400">
        <button onClick={() => navigate('/')} className="hover:text-stone-200">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <button onClick={() => navigate('/exporters')} className="hover:text-stone-200">Sourcing</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <span className="text-stone-200 font-semibold">{comboInfo.title}</span>
      </nav>

      {/* Hero */}
      <section className="bg-stone-900 border border-stone-800 rounded-3xl p-8 space-y-4">
        <span className="text-xs font-semibold uppercase text-emerald-400 tracking-wider block">
          Specialty Green Coffee Specification
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 font-serif">
          {comboInfo.title} Exporters
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
          {comboInfo.intro}
        </p>

        <div className="pt-2 flex flex-wrap gap-2 text-xs">
          <span className="px-3 py-1 rounded-lg bg-stone-950 border border-stone-800 text-stone-300">
            Region: {comboInfo.region}
          </span>
          <span className="px-3 py-1 rounded-lg bg-stone-950 border border-stone-800 text-stone-300 uppercase">
            Process: {comboInfo.process}
          </span>
          <span className="px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300 uppercase font-semibold">
            Format: {comboInfo.format}
          </span>
        </div>
      </section>

      {/* Exporters List */}
      <section className="space-y-6">
        <h2 className="text-xl font-bold text-stone-100 font-serif">
          Exporters Offering {comboInfo.title} ({matchingExporters.length})
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchingExporters.map(exporter => (
            <div
              key={exporter.id}
              className="bg-stone-900 border border-stone-800 hover:border-emerald-600/50 rounded-2xl p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <img
                    src={exporter.logo_url}
                    alt={exporter.name}
                    className="w-12 h-12 rounded-xl object-cover border border-stone-800"
                  />
                  {exporter.verification === 'verified' && <VerifiedBadge size="sm" />}
                </div>

                <div>
                  <h3
                    onClick={() => navigate(`/exporters/${exporter.slug}`)}
                    className="font-bold text-stone-100 text-base hover:text-emerald-400 cursor-pointer"
                  >
                    {exporter.name}
                  </h3>
                  <p className="text-xs text-amber-400 line-clamp-1 mt-0.5">
                    {exporter.tagline}
                  </p>
                </div>

                <p className="text-xs text-stone-400 line-clamp-2">
                  {exporter.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-stone-800/80 flex gap-2">
                <button
                  onClick={() => navigate(`/exporters/${exporter.slug}`)}
                  className="flex-1 py-2 rounded-xl bg-stone-800 hover:bg-stone-750 text-stone-200 text-xs font-medium cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  onClick={() => onOpenInquiry(exporter, comboInfo.title)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs cursor-pointer"
                >
                  Inquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Combinations */}
      <section className="bg-stone-900 border border-stone-800 rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-bold text-stone-200 uppercase tracking-wider">
          Explore Related Specialty Combinations
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {Object.entries(comboDetailsMap).map(([key, item]) => (
            <button
              key={key}
              onClick={() => navigate(`/coffee/${key}`)}
              className={`p-3 rounded-xl border text-left text-xs font-medium transition-colors cursor-pointer ${
                key === comboSlug
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                  : 'bg-stone-950 text-stone-300 border-stone-800 hover:border-stone-700'
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
