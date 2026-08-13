import React, { useState } from 'react';
import { X, Send, ShieldCheck, CheckCircle2, Sparkles, Building, Globe, Mail, User } from 'lucide-react';
import { Exporter } from '../types';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  exporter: Exporter;
  prefilledProduct?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  exporter,
  prefilledProduct = ''
}) => {
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerCompany, setBuyerCompany] = useState('');
  const [buyerCountry, setBuyerCountry] = useState('United States');
  const [productInterest, setProductInterest] = useState(prefilledProduct);
  const [volume, setVolume] = useState('1+ container');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Anti-bot trap

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return; // Silent discard for bot fill

    if (!buyerName || !buyerEmail || !buyerCountry || !message) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exporter_id: exporter.id,
          buyer_name: buyerName,
          buyer_email: buyerEmail,
          buyer_company: buyerCompany,
          buyer_country: buyerCountry,
          product_interest: productInterest,
          volume,
          message
        })
      });

      const data = await res.json();
      if (res.ok) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.error?.message || 'Failed to send inquiry.');
      }
    } catch (err) {
      setErrorMsg('Network error sending inquiry. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const countries = [
    'United States', 'United Kingdom', 'Germany', 'Japan', 'South Korea',
    'Saudi Arabia', 'United Arab Emirates', 'Canada', 'Australia', 'Netherlands',
    'Italy', 'France', 'Sweden', 'China', 'Switzerland', 'Norway', 'Taiwan', 'Other'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white border border-[#DCE6D2] rounded-[32px] shadow-2xl p-6 sm:p-8 overflow-hidden text-[#1B3316]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-4 mb-5">
          <div className="pr-4">
            <span className="text-xs uppercase tracking-wider text-[#38622B] font-bold block">
              Direct B2B Trade Inquiry
            </span>
            <h3 className="text-lg font-bold text-[#1B3316] truncate">
              {exporter.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#4B6B40] hover:bg-[#F2F6EF] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E5EDE0] text-[#38622B] flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8 text-[#38622B]" />
            </div>
            <h4 className="text-xl font-bold text-[#1B3316]">Inquiry Delivered</h4>
            <p className="text-xs text-[#527048] max-w-sm mx-auto leading-relaxed">
              Your trade request has been securely routed to <span className="text-[#38622B] font-bold">{exporter.name}</span>. The exporter's sales team will contact you at <span className="underline font-bold">{buyerEmail}</span> with pricing and sample details.
            </p>
            <div className="pt-4">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-md cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-medium">
            {/* Honeypot field hidden from users */}
            <input
              type="text"
              name="b_website"
              value={honeypot}
              onChange={e => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            {errorMsg && (
              <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#1B3316] font-bold mb-1">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-[#6E8765]" />
                  <input
                    type="text"
                    required
                    value={buyerName}
                    onChange={e => setBuyerName(e.target.value)}
                    placeholder="e.g. Marcus Vance"
                    className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full pl-9 pr-3 py-2 text-[#1B3316] focus:outline-none focus:border-[#38622B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">
                  Business Email <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-[#6E8765]" />
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={e => setBuyerEmail(e.target.value)}
                    placeholder="marcus@roastery.com"
                    className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full pl-9 pr-3 py-2 text-[#1B3316] focus:outline-none focus:border-[#38622B]"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Company / Organization</label>
                <div className="relative">
                  <Building className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-[#6E8765]" />
                  <input
                    type="text"
                    value={buyerCompany}
                    onChange={e => setBuyerCompany(e.target.value)}
                    placeholder="e.g. Nordic Roasters"
                    className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full pl-9 pr-3 py-2 text-[#1B3316] focus:outline-none focus:border-[#38622B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">
                  Destination Country <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <Globe className="w-3.5 h-3.5 absolute left-3.5 top-2.5 text-[#6E8765]" />
                  <select
                    value={buyerCountry}
                    onChange={e => setBuyerCountry(e.target.value)}
                    className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full pl-9 pr-3 py-2 text-[#1B3316] focus:outline-none focus:border-[#38622B] appearance-none cursor-pointer"
                  >
                    {countries.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Product Interest / Grade</label>
                <input
                  type="text"
                  value={productInterest}
                  onChange={e => setProductInterest(e.target.value)}
                  placeholder="e.g. Yirgacheffe G1 Washed"
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full px-4 py-2 text-[#1B3316] focus:outline-none focus:border-[#38622B]"
                />
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Volume Tier</label>
                <select
                  value={volume}
                  onChange={e => setVolume(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-full px-4 py-2 text-[#1B3316] focus:outline-none focus:border-[#38622B] appearance-none cursor-pointer"
                >
                  <option value="1+ container">1+ Container (FCL 19+ Metric Tons)</option>
                  <option value="1+ pallet">1+ Pallet (approx 1,000 kg)</option>
                  <option value="<1 pallet">5 to 10 Bags (300-600 kg)</option>
                  <option value="sample">Sample Request (1-2 kg)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[#1B3316] font-bold mb-1">
                Trade Message & Specifications <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Include details about delivery timeline, preferred port (e.g., FOB Djibouti), target moisture level, or packaging specs..."
                className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-2xl p-3 text-[#1B3316] focus:outline-none focus:border-[#38622B]"
              />
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-[#E0E8D7]">
              <span className="text-[11px] text-[#527048] flex items-center gap-1 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38622B]" />
                <span>Encrypted B2B routing</span>
              </span>

              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Qualifying Lead...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Inquiry</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
