import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Globe, Building, Mail, User, FileText, Sparkles } from 'lucide-react';

interface RfqViewProps {
  navigate: (route: string) => void;
}

export const RfqView: React.FC<RfqViewProps> = ({ navigate }) => {
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerCompany, setBuyerCompany] = useState('');
  const [buyerCountry, setBuyerCountry] = useState('United States');
  const [targetRegions, setTargetRegions] = useState<string[]>(['Yirgacheffe', 'Sidama']);
  const [volume, setVolume] = useState('1+ container');
  const [targetGrade, setTargetGrade] = useState('Grade 1');
  const [deliveryTerms, setDeliveryTerms] = useState('FOB Djibouti');
  const [specifications, setSpecifications] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleRegion = (r: string) => {
    setTargetRegions(prev =>
      prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Route RFQ to general endpoint
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exporter_id: 'exp_001', // General broadcasting route
          buyer_name: buyerName,
          buyer_email: buyerEmail,
          buyer_company: buyerCompany,
          buyer_country: buyerCountry,
          product_interest: `Bulk RFQ: ${targetRegions.join(', ')} (${targetGrade})`,
          volume,
          message: `Delivery Terms: ${deliveryTerms}\n\nSpecifications:\n${specifications}`
        })
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const regionsList = ['Yirgacheffe', 'Sidama', 'Guji', 'Limu', 'Harrar', 'Jimma', 'Kaffa', 'Bench Maji'];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 block">
          Bulk B2B Trade Sourcing
        </span>
        <h1 className="text-3xl font-extrabold text-stone-100 font-serif">
          Broadcast Request for Quotation (RFQ)
        </h1>
        <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
          Submit your container sourcing requirements once. Our AI routing engine verifies your trade profile and broadcasts your request directly to verified Ethiopian coffee exporters matching your region and grade criteria.
        </p>
      </div>

      {submitted ? (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-stone-100">RFQ Broadcast Successfully</h2>
          <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed">
            Your bulk sourcing request has been qualified and routed to verified exporters specializing in <span className="text-emerald-400 font-semibold">{targetRegions.join(', ')}</span>. Expect direct pro-forma quotations sent to <span className="underline">{buyerEmail}</span>.
          </p>
          <button
            onClick={() => navigate('/exporters')}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs cursor-pointer"
          >
            Browse Verified Exporters
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-300 font-medium mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={buyerName}
                onChange={e => setBuyerName(e.target.value)}
                placeholder="e.g. Elena Rostova"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-stone-300 font-medium mb-1">Business Email *</label>
              <input
                type="email"
                required
                value={buyerEmail}
                onChange={e => setBuyerEmail(e.target.value)}
                placeholder="elena@nordiccoffee.com"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-stone-300 font-medium mb-1">Company / Roastery</label>
              <input
                type="text"
                value={buyerCompany}
                onChange={e => setBuyerCompany(e.target.value)}
                placeholder="e.g. Nordic Specialty Coffee Importers"
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-stone-300 font-medium mb-1">Destination Country *</label>
              <select
                value={buyerCountry}
                onChange={e => setBuyerCountry(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              >
                {['United States', 'Germany', 'Japan', 'United Kingdom', 'South Korea', 'Saudi Arabia', 'Canada', 'Australia', 'Other'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Regions selection */}
          <div>
            <label className="block text-stone-300 font-medium mb-2">Target Origins / Regions</label>
            <div className="flex flex-wrap gap-2">
              {regionsList.map(r => {
                const selected = targetRegions.includes(r);
                return (
                  <button
                    type="button"
                    key={r}
                    onClick={() => toggleRegion(r)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                      selected
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                        : 'bg-stone-950 text-stone-400 border-stone-800'
                    }`}
                  >
                    {r}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-stone-300 font-medium mb-1">Volume Requirement</label>
              <select
                value={volume}
                onChange={e => setVolume(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="1+ container">1 FCL Container (approx 19.2 Tons)</option>
                <option value="2-5 containers">2 - 5 FCL Containers</option>
                <option value="1+ pallet">1+ Pallet (1,000 kg)</option>
                <option value="sample">Sample Box First</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-300 font-medium mb-1">Target Grade</label>
              <select
                value={targetGrade}
                onChange={e => setTargetGrade(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="Grade 1">Grade 1 (Specialty 86+ points)</option>
                <option value="Grade 2">Grade 2 (Premium Washed)</option>
                <option value="Grade 3">Grade 3 (Commercial Washed)</option>
                <option value="Grade 4">Grade 4 (Commercial Natural)</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-300 font-medium mb-1">Incoterms</label>
              <select
                value={deliveryTerms}
                onChange={e => setDeliveryTerms(e.target.value)}
                className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="FOB Djibouti">FOB Port of Djibouti</option>
                <option value="CIF Destination">CIF Destination Port</option>
                <option value="EXW Addis Ababa">EXW Addis Ababa Warehouse</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-stone-300 font-medium mb-1">
              Detailed Sourcing Specifications & Timelines
            </label>
            <textarea
              rows={4}
              value={specifications}
              onChange={e => setSpecifications(e.target.value)}
              placeholder="Specify target moisture level (e.g. 10-11.5%), screen size, cup score minimum, shipment window, or certification needs (Organic, Fairtrade)..."
              className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-stone-100 focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-stone-800">
            <span className="text-[11px] text-stone-500 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Broadcasts to ECTA-verified exporters only</span>
            </span>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              {loading ? (
                <span>Broadcasting RFQ...</span>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Broadcast RFQ Now</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
