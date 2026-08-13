import React, { useState, useEffect } from 'react';
import { MapPin, ChevronRight, HelpCircle, ChevronDown, ChevronUp, Coffee, ShieldCheck } from 'lucide-react';
import { Exporter } from '../types';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface RegionLandingViewProps {
  regionSlug: string;
  exporters: Exporter[];
  navigate: (route: string) => void;
  onOpenInquiry: (exporter: Exporter) => void;
}

export const RegionLandingView: React.FC<RegionLandingViewProps> = ({
  regionSlug,
  exporters,
  navigate,
  onOpenInquiry
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const regionInfoMap: Record<string, {
    name: string;
    altitude: string;
    flavorProfile: string;
    description: string;
    faqs: Array<{ q: string; a: string }>;
  }> = {
    yirgacheffe: {
      name: 'Yirgacheffe',
      altitude: '1,800m - 2,200m',
      flavorProfile: 'Jasmine Floral, Bergamot Citrus, Sweet Lemongrass, Tea-like delicate body',
      description: 'Yirgacheffe is globally renowned as the gold standard for washed specialty Arabica coffee. Grown in the Gedeo zone of southern Ethiopia at extreme altitudes up to 2,200 meters, Yirgacheffe coffees feature explosive floral jasmine aromatics, bergamot citrus acidity, and silky honey sweetness.',
      faqs: [
        {
          q: 'What makes Yirgacheffe coffee exporters unique?',
          a: 'Yirgacheffe coffee exporters specialize in high-elevation washed and natural micro-lots. The combination of heirloom Arabica cultivars (Kurume, 74110) and traditional African bed drying creates unmatched floral jasmine cup scores.'
        },
        {
          q: 'What is the harvest season for Yirgacheffe green coffee?',
          a: 'The main harvest in Yirgacheffe runs from October to January. Export shipments of fresh crop green coffee typically begin in February and continue through August.'
        },
        {
          q: 'What defect tolerances exist for Grade 1 Yirgacheffe?',
          a: 'Grade 1 Yirgacheffe requires under 3 physical defect points per 300g sample and a cupping score exceeding 86 points.'
        }
      ]
    },
    sidama: {
      name: 'Sidama',
      altitude: '1,600m - 2,400m',
      flavorProfile: 'Sweet Red Berries, Cane Sugar, Cane Citric Acidity, Milk Chocolate',
      description: 'Sidama (formerly Sidamo) encompasses vast high-altitude highlands in southern Ethiopia. From Bensa to Arbegona and Dale, Sidama produces vibrant red-berry naturals and clean washed micro-lots that consistently dominate international Cup of Excellence competitions.',
      faqs: [
        {
          q: 'Why source green coffee from Sidama exporters?',
          a: 'Sidama offers tremendous micro-climate diversity, allowing roasters to source both high-volume Grade 2 commercial washed coffees and rare Grade 1 anaerobic natural micro-lots.'
        },
        {
          q: 'What are the top Sidama coffee producing zones?',
          a: 'Bensa, Arbegona, Chire, and Dale are premier high-elevation zones producing competition-winning Sidama lots.'
        }
      ]
    },
    guji: {
      name: 'Guji',
      altitude: '1,900m - 2,350m',
      flavorProfile: 'Peach Nectar, Wild Strawberry, Jasmine Blossom, Candy Sweetness',
      description: 'Guji has emerged as Ethiopia’s premier specialty coffee power origin. Located south of Sidama, Guji’s rich volcanic soil and ancient forest canopy produce complex peaches-and-cream profiles with striking floral intensity.',
      faqs: [
        {
          q: 'How does Guji coffee differ from Yirgacheffe?',
          a: 'Guji coffees tend to have heavier peach nectar body, intense wild berry sweetness, and darker chocolate notes compared to the delicate, tea-like profile of Yirgacheffe.'
        }
      ]
    },
    limu: {
      name: 'Limu',
      altitude: '1,700m - 2,000m',
      flavorProfile: 'Clean Lime Citric, Stonefruit, Toasted Almond, Cocoa',
      description: 'Limu coffee is grown in the western coffee belt of Ethiopia. Famous for shade-grown organic washed processing, Limu beans offer crisp lime acidity and a well-balanced winey body.',
      faqs: [
        {
          q: 'Are Limu coffee exports certified organic?',
          a: 'Yes, a large proportion of Limu coffee washing stations and farms hold USDA Organic and Fairtrade certifications due to traditional shade-grown agroforestry farming.'
        }
      ]
    },
    harrar: {
      name: 'Harrar',
      altitude: '1,600m - 1,900m',
      flavorProfile: 'Sun-dried Blueberry, Cardamom Spice, Dark Cocoa, Heavy Body',
      description: 'Harrar in Eastern Ethiopia produces ancestral sun-dried natural Arabica longberry and shortberry beans. Grown in dry arid mountain climates, Harrar delivers iconic blueberry jam aromatics and rich mocha body.',
      faqs: [
        {
          q: 'What is the difference between Harrar Longberry and Shortberry?',
          a: 'Longberry refers to larger, elongated green beans that traditionally yield intense fruit and spice complexity, whereas shortberry comprises smaller rounded beans.'
        }
      ]
    },
    jimma: {
      name: 'Jimma',
      altitude: '1,400m - 1,800m',
      flavorProfile: 'Full-bodied Nutty, Milk Chocolate, Winey Acidity',
      description: 'Jimma is Ethiopia’s largest coffee producing zone by volume. Producing both specialty washed Limu/Jimma lots and high-volume commercial Grade 4 and 5 beans.',
      faqs: [
        {
          q: 'Can Jimma exporters supply commercial volume green coffee?',
          a: 'Yes, Jimma exporters handle large container volume shipments ideal for espresso blends and large-scale roasteries.'
        }
      ]
    },
    kaffa: {
      name: 'Kaffa',
      altitude: '1,500m - 2,100m',
      flavorProfile: 'Ancestral Wild Forest, Black Tea, Cardamom, Molasses',
      description: 'Kaffa is the historical birthplace of Arabica coffee. The UNESCO Kaffa Biosphere Reserve harbors thousands of wild coffee tree species growing naturally under dense forest canopies.',
      faqs: [
        {
          q: 'Why is Kaffa forest coffee special?',
          a: 'Kaffa coffee is harvested from semi-wild forest coffee trees that retain ancient genetic traits, yielding complex spicy cup profiles.'
        }
      ]
    },
    'bench-maji': {
      name: 'Bench Maji',
      altitude: '1,500m - 2,000m',
      flavorProfile: 'Native Wild Gesha, Apricot Nectar, Lemongrass, Jasmine',
      description: 'Bench Maji in Southwest Ethiopia is home to the original wild Gesha coffee trees. Bench Maji exporters produce rare wild-harvested Gesha micro-lots that command top prices worldwide.',
      faqs: [
        {
          q: 'Is Bench Maji Gesha coffee authentic native Gesha?',
          a: 'Yes, Bench Maji is the native botanical origin of the Gesha variety. Exporters source directly from forest harvest cooperatives.'
        }
      ]
    }
  };

  const regionData = regionInfoMap[regionSlug.toLowerCase()] || regionInfoMap['yirgacheffe'];

  const matchingExporters = exporters.filter(
    e => e.profile_approved && e.regions.some(r => r.toLowerCase() === regionData.name.toLowerCase())
  );

  // Inject FAQPage Schema.org
  useEffect(() => {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: regionData.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema-jsonld';
    script.innerHTML = JSON.stringify(jsonLd);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('faq-schema-jsonld');
      if (existing) document.head.removeChild(existing);
    };
  }, [regionData]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-stone-400">
        <button onClick={() => navigate('/')} className="hover:text-stone-200">Home</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <button onClick={() => navigate('/exporters')} className="hover:text-stone-200">Regions</button>
        <ChevronRight className="w-3.5 h-3.5 text-stone-600" />
        <span className="text-stone-200 font-semibold">{regionData.name} Coffee Exporters</span>
      </nav>

      {/* Hero Header */}
      <section className="bg-stone-900 border border-stone-800 rounded-3xl p-8 space-y-4 relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            <span>Ethiopian Origin Spotlight</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-100 font-serif">
            Verified {regionData.name} Coffee Exporters
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
            {regionData.description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
            <div className="px-3 py-1.5 rounded-lg bg-stone-950 border border-stone-800 text-stone-200 font-mono">
              Elevation: {regionData.altitude}
            </div>
            <div className="px-3 py-1.5 rounded-lg bg-amber-950/60 border border-amber-800/40 text-amber-300 italic">
              Flavor Profile: {regionData.flavorProfile}
            </div>
          </div>
        </div>
      </section>

      {/* Exporters List for Region */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-stone-800 pb-4">
          <h2 className="text-xl font-bold text-stone-100 font-serif">
            {regionData.name} Coffee Exporters ({matchingExporters.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchingExporters.map(exporter => (
            <div
              key={exporter.id}
              className="bg-stone-900 border border-stone-800 hover:border-emerald-600/50 rounded-2xl p-5 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <img
                    src={exporter.logo_url}
                    alt={exporter.name}
                    className="w-12 h-12 rounded-xl object-cover border border-stone-800"
                  />
                  <VerifiedBadge exporter={exporter} size="sm" variant="dark" />
                </div>

                <div>
                  <h3
                    onClick={() => navigate(`/exporters/${exporter.slug}`)}
                    className="font-bold text-stone-100 text-base hover:text-emerald-400 cursor-pointer"
                  >
                    {exporter.name}
                  </h3>
                  <p className="text-xs text-amber-400 line-clamp-1 mt-0.5">
                    {exporter.tagline || 'Specialty Exporter'}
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
                  Profile
                </button>
                <button
                  onClick={() => onOpenInquiry(exporter)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs cursor-pointer"
                >
                  Inquire
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion Section with FAQ Schema */}
      <section className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
            Frequently Asked Questions
          </span>
          <h3 className="text-xl font-bold text-stone-100 font-serif">
            Sourcing {regionData.name} Green Coffee
          </h3>
        </div>

        <div className="space-y-3">
          {regionData.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="border border-stone-800 rounded-xl overflow-hidden bg-stone-950/60"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full text-left p-4 font-bold text-stone-200 text-xs sm:text-sm flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-emerald-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-500 shrink-0" />}
                </button>

                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-stone-300 leading-relaxed border-t border-stone-800/60 bg-stone-900/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
