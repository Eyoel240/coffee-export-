import React from 'react';
import { Check, ShieldCheck, Zap, Globe, Sparkles, ArrowRight, Building2, ChevronRight } from 'lucide-react';

interface ForExportersViewProps {
  navigate: (route: string) => void;
  isAmharic?: boolean;
}

export const ForExportersView: React.FC<ForExportersViewProps> = ({
  navigate,
  isAmharic = false
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 sm:p-12 text-center space-y-4 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/80 border border-amber-800/40 text-amber-300 text-xs font-semibold">
          <Globe className="w-4 h-4" />
          <span>{isAmharic ? 'ለኢትዮጵያ ቡና ላኪዎች የቀረበ ገጽ' : 'For Ethiopian Coffee Exporters & Unions'}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-100 font-serif leading-tight">
          {isAmharic ? (
            <>ቡናዎን በቀጥታ ለዓለም አቀፍ ገዢዎች ያስተዋውቁ</>
          ) : (
            <>Connect Your Coffee House Directly with Global Green Buyers</>
          )}
        </h1>

        <p className="text-xs sm:text-sm text-stone-300 max-w-2xl mx-auto leading-relaxed">
          {isAmharic ? (
            'የኢትዮጵያ ቡና እና ሻይ ባለስልጣን (ECTA) ፍቃድ ያለው የቡና ላኪ ድርጅትዎን በ5 ደቂቃ ውስጥ በድረገጻችን ላይ ይመዝግቡ። የውጭ ሀገር ገዢዎች በቀጥታ የቡና ጥያቄ እንዲልኩልዎ ያድርጉ።'
          ) : (
            'List your licensed Ethiopian coffee export enterprise on EthiopianCoffeeExport.com. Receive direct container inquiry leads from specialty roasters, importers, and coffee chains across North America, Europe, Asia, and the Middle East.'
          )}
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => navigate('/onboarding')}
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-xl transition-all cursor-pointer flex items-center gap-2"
          >
            <span>{isAmharic ? 'ምዝገባ ጀምር (በነፃ)' : 'Start Free Exporter Onboarding'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {!isAmharic ? (
            <button
              onClick={() => navigate('/for-exporters/am')}
              className="px-5 py-3 rounded-xl bg-amber-950/60 hover:bg-amber-900/60 border border-amber-600/40 text-amber-300 font-bold text-xs transition-colors cursor-pointer"
            >
              አማርኛ መመሪያዎች (Amharic Guide)
            </button>
          ) : (
            <button
              onClick={() => navigate('/for-exporters')}
              className="px-5 py-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs border border-stone-700 cursor-pointer"
            >
              English Version
            </button>
          )}
        </div>
      </div>

      {/* Pricing Tier Grid */}
      <section className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
            Flexible Subscription Plans
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
            Select Your Exporter Directory Tier
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Free Tier */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase font-semibold text-stone-400">Free Starter</span>
                <div className="text-3xl font-extrabold text-stone-100 mt-1 font-mono">$0 <span className="text-xs font-normal text-stone-500">/ forever</span></div>
              </div>

              <p className="text-xs text-stone-400">
                Essential directory presence for small exporters and cooperatives starting out.
              </p>

              <ul className="space-y-2.5 text-xs text-stone-300 pt-2 border-t border-stone-800">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Standard directory listing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI Profile Creation Wizard</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Monthly lead summary digest</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/onboarding')}
              className="w-full py-3 rounded-xl bg-stone-800 hover:bg-stone-750 text-stone-200 font-semibold text-xs transition-colors cursor-pointer"
            >
              Select Free Listing
            </button>
          </div>

          {/* Standard Tier */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 flex flex-col justify-between space-y-6 relative">
            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase font-semibold text-emerald-400">Standard Growth</span>
                <div className="text-3xl font-extrabold text-stone-100 mt-1 font-mono">$29 <span className="text-xs font-normal text-stone-500">/ month</span></div>
              </div>

              <p className="text-xs text-stone-400">
                Enhanced visibility with instant unblurred lead routing and lot management.
              </p>

              <ul className="space-y-2.5 text-xs text-stone-300 pt-2 border-t border-stone-800">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Priority search placement</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Instant unblurred lead email routing</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>List up to 10 active coffee lots</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Company photo gallery</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/onboarding')}
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs shadow-md transition-all cursor-pointer"
            >
              Get Standard Plan
            </button>
          </div>

          {/* Verified Badge Tier */}
          <div className="bg-gradient-to-b from-stone-900 via-stone-900 to-emerald-950 border-2 border-emerald-500/60 rounded-3xl p-6 flex flex-col justify-between space-y-6 relative shadow-2xl">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-3 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow">
              Most Popular Tier
            </span>

            <div className="space-y-4">
              <div>
                <span className="text-xs uppercase font-semibold text-amber-300 flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>ECTA Verified Plan</span>
                </span>
                <div className="text-3xl font-extrabold text-stone-100 mt-1 font-mono">$79 <span className="text-xs font-normal text-stone-400">/ month</span></div>
              </div>

              <p className="text-xs text-stone-300">
                Maximum trust badge status, top search ranking, and priority buyer lead broadcast.
              </p>

              <ul className="space-y-2.5 text-xs text-stone-200 pt-2 border-t border-emerald-800/60">
                <li className="flex items-center gap-2 font-semibold text-emerald-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ECTA Verified Badge ✓ on profile & directory</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Top #1 Directory Search Ranking</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Broadcast RFQ Priority Lead Allocation</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited Coffee Lots & Galleries</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => navigate('/onboarding')}
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs shadow-lg transition-all cursor-pointer"
            >
              Apply for ECTA Verification
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
