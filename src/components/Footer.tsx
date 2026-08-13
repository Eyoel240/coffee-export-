import React from 'react';
import { Coffee, ShieldCheck, Mail, MapPin, ExternalLink, Leaf } from 'lucide-react';

interface FooterProps {
  navigate: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const regions = [
    { name: 'Yirgacheffe', slug: 'yirgacheffe' },
    { name: 'Sidama', slug: 'sidama' },
    { name: 'Guji', slug: 'guji' },
    { name: 'Limu', slug: 'limu' },
    { name: 'Harrar', slug: 'harrar' },
    { name: 'Jimma', slug: 'jimma' },
    { name: 'Kaffa', slug: 'kaffa' },
    { name: 'Bench Maji', slug: 'bench-maji' },
  ];

  const combos = [
    { label: 'Washed Yirgacheffe Green Coffee', slug: 'washed-yirgacheffe-green' },
    { label: 'Natural Sidama G1 Beans', slug: 'natural-sidama-green' },
    { label: 'Organic Guji Honey Coffee', slug: 'honey-guji-green' },
    { label: 'Shade Grown Limu Washed G2', slug: 'washed-limu-green' },
    { label: 'Sundried Harrar Longberry', slug: 'natural-harrar-green' },
    { label: 'Wild Forest Bench Maji Gesha', slug: 'wild-bench-maji-gesha' },
  ];

  return (
    <footer className="bg-[#1B3316] text-[#A8C49F] border-t border-[#2B4F21] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Col 1: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#38622B] text-white flex items-center justify-center font-bold text-lg">
                <Coffee className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight font-serif">
                Ethiopian<span className="text-emerald-400">Coffee</span>
              </span>
            </div>

            <p className="text-xs text-[#A8C49F] leading-relaxed max-w-sm">
              The official B2B directory connecting international coffee roasters and green importers directly with verified Ethiopian coffee exporters licensed by the Ethiopian Coffee & Tea Authority (ECTA).
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-300 font-bold bg-[#2B4F21]/80 border border-emerald-500/30 px-3.5 py-2 rounded-full max-w-sm">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>ECTA License Audit & Verification Supported</span>
            </div>
          </div>

          {/* Col 2: Coffee Origins */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Coffee Regions
            </h4>
            <ul className="space-y-2 text-xs">
              {regions.map(r => (
                <li key={r.slug}>
                  <button
                    onClick={() => navigate(`/regions/${r.slug}`)}
                    className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                  >
                    {r.name} Exporters
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Popular Green Coffee Types */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Specialty Sourcing
            </h4>
            <ul className="space-y-2 text-xs">
              {combos.map(c => (
                <li key={c.slug}>
                  <button
                    onClick={() => navigate(`/coffee/${c.slug}`)}
                    className="hover:text-emerald-300 transition-colors text-left cursor-pointer"
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Platform & Legal */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Platform & Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => navigate('/exporters')} className="hover:text-emerald-300 text-left">
                  Full Directory
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/learn')} className="hover:text-emerald-300 text-left">
                  Sourcing Articles
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/testimonials')} className="hover:text-emerald-300 text-left font-semibold text-emerald-300">
                  Global Buyer Reviews
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/rfq')} className="hover:text-emerald-300 text-left">
                  Submit Bulk RFQ
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/for-exporters')} className="hover:text-emerald-300 text-left">
                  For Exporters (Pricing)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/for-exporters/am')} className="text-amber-300 hover:text-amber-200 text-left font-bold">
                  ለቡና ላኪዎች መመሪያ (Amharic)
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/admin')} className="hover:text-emerald-300 text-left">
                  Admin Verification Queue
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-6 border-t border-[#2B4F21] flex flex-col md:flex-row items-center justify-between text-xs text-[#8BAA81] gap-4">
          <p>© 2026 EthiopianCoffeeExport.com. Managed by Digital Construct (Owner: Joel Talargie).</p>
          <div className="flex items-center gap-6">
            <span>Addis Ababa, Ethiopia · Global Direct Trade</span>
            <button onClick={() => navigate('/admin')} className="hover:text-white underline">
              Admin Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
