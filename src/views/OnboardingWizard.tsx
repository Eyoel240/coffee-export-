import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ArrowRight, ArrowLeft, Upload, Building, ShieldCheck, FileText, Globe } from 'lucide-react';

interface OnboardingWizardProps {
  navigate: (route: string) => void;
  onComplete: (newExporter: any) => void;
}

export const OnboardingWizard: React.FC<OnboardingWizardProps> = ({
  navigate,
  onComplete
}) => {
  const [step, setStep] = useState(1);

  // Step 1 state
  const [companyName, setCompanyName] = useState('');
  const [tagline, setTagline] = useState('');
  const [website, setWebsite] = useState('');
  const [licenseNo, setLicenseNo] = useState('');
  const [yearFounded, setYearFounded] = useState('2018');
  const [capacity, setCapacity] = useState('3500');

  // Step 2 state
  const [selectedRegions, setSelectedRegions] = useState<string[]>(['Yirgacheffe', 'Sidama']);
  const [selectedFormats, setSelectedFormats] = useState<string[]>(['green']);
  const [selectedCerts, setSelectedCerts] = useState<string[]>(['organic']);

  // Step 3 state: AI Intake
  const [aiAnswers, setAiAnswers] = useState({
    history: '',
    washingStations: '',
    cupProfile: '',
    sustainability: '',
    targetMarkets: ''
  });
  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiGeneratedDescription, setAiGeneratedDescription] = useState('');
  const [editedDescription, setEditedDescription] = useState('');

  // Step 4 state: Images
  const [logoUrl, setLogoUrl] = useState('https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=400&auto=format&fit=crop&q=80');

  // Step 5 state: Submission
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleRegion = (r: string) => {
    setSelectedRegions(prev =>
      prev.includes(r) ? prev.filter(x => x !== r) : [...prev, r]
    );
  };

  const handleGenerateAiProfile = async () => {
    setGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          regions: selectedRegions,
          formats: selectedFormats,
          certifications: selectedCerts,
          answers: aiAnswers
        })
      });

      const data = await res.json();
      if (res.ok && data.description) {
        setAiGeneratedDescription(data.description);
        setEditedDescription(data.description);
      }
    } catch (err) {
      console.error(err);
      // Fallback description
      const fallback = `${companyName} is a premier Ethiopian coffee export house specializing in traceable green coffee beans from ${selectedRegions.join(', ')}. Founded in ${yearFounded}, the enterprise operates direct washing stations with an annual export capacity of ${capacity} metric tons.`;
      setAiGeneratedDescription(fallback);
      setEditedDescription(fallback);
    } finally {
      setGeneratingAi(false);
    }
  };

  const handleSubmitFinal = async () => {
    setSubmitting(true);
    const slug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newExporter = {
      name: companyName,
      slug: slug || 'new-exporter',
      license_no: licenseNo,
      year_founded: parseInt(yearFounded) || 2020,
      capacity_tons_yr: parseInt(capacity) || 1000,
      tagline: tagline || 'Specialty Ethiopian Green Coffee Exporter',
      description: editedDescription || aiGeneratedDescription,
      regions: selectedRegions,
      formats: selectedFormats,
      certifications: selectedCerts,
      logo_url: logoUrl,
      photo_urls: [
        'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80'
      ],
      plan: 'free'
    };

    try {
      const res = await fetch('/api/exporters', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newExporter)
      });

      if (res.ok) {
        const created = await res.json();
        onComplete(created);
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const regionsList = ['Yirgacheffe', 'Sidama', 'Guji', 'Limu', 'Harrar', 'Jimma', 'Kaffa', 'Bench Maji'];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Step Indicator */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-4">
        <div>
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
            Exporter Self-Onboarding
          </span>
          <h1 className="text-2xl font-bold text-stone-100 font-serif">
            Step {step} of 5: {step === 1 ? 'Company Basics' : step === 2 ? 'Regions & Formats' : step === 3 ? 'AI Profile Generator' : step === 4 ? 'Branding & Assets' : 'Review & Submit'}
          </h1>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-stone-400">
          {[1, 2, 3, 4, 5].map(s => (
            <span
              key={s}
              className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold ${
                s === step
                  ? 'bg-emerald-600 text-white'
                  : s < step
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                  : 'bg-stone-900 text-stone-600'
              }`}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {submitted ? (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-stone-100">Application Submitted</h2>
          <p className="text-xs text-stone-300 max-w-md mx-auto leading-relaxed">
            Your exporter listing <span className="text-emerald-400 font-semibold">{companyName}</span> has been submitted for admin verification. Your listing is now pending approval in the admin audit queue.
          </p>
          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-xs cursor-pointer"
            >
              Go to Exporter Dashboard
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 space-y-6 text-xs">
          {/* STEP 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-bold text-stone-100 text-sm">Company Core Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={e => setCompanyName(e.target.value)}
                    placeholder="e.g. Abyssinia Specialty Coffee Export"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">ECTA License Number *</label>
                  <input
                    type="text"
                    required
                    value={licenseNo}
                    onChange={e => setLicenseNo(e.target.value)}
                    placeholder="e.g. ECTA/EXP/2026/894"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Headline Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={e => setTagline(e.target.value)}
                  placeholder="e.g. Direct Trade Yirgacheffe & Guji Specialty Washed Lots"
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Website URL</label>
                  <input
                    type="url"
                    value={website}
                    onChange={e => setWebsite(e.target.value)}
                    placeholder="https://abyssiniacoffee.com"
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Year Founded</label>
                  <input
                    type="number"
                    value={yearFounded}
                    onChange={e => setYearFounded(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Annual Capacity (Tons)</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={e => setCapacity(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100 focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-stone-200 font-semibold mb-2">Export Origins / Regions</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {regionsList.map(r => (
                    <button
                      type="button"
                      key={r}
                      onClick={() => toggleRegion(r)}
                      className={`p-2.5 rounded-xl border text-left cursor-pointer transition-colors ${
                        selectedRegions.includes(r)
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-600 font-semibold'
                          : 'bg-stone-950 text-stone-400 border-stone-800'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-stone-200 font-semibold mb-2">Product Formats</label>
                <div className="flex gap-3">
                  {['green', 'roasted', 'ground'].map(f => (
                    <button
                      type="button"
                      key={f}
                      onClick={() => {
                        setSelectedFormats(prev =>
                          prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]
                        );
                      }}
                      className={`px-4 py-2 rounded-xl border uppercase text-xs font-semibold cursor-pointer ${
                        selectedFormats.includes(f)
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-600'
                          : 'bg-stone-950 text-stone-400 border-stone-800'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: AI Profile Generator */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/40 space-y-1">
                <div className="flex items-center gap-2 text-emerald-400 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Listing Copy Agent</span>
                </div>
                <p className="text-stone-300">
                  Answer a few brief questions about your washing stations and heritage. Gemini AI will generate a professional B2B export description for you to review and edit!
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-stone-300 font-medium mb-1">Company History & Origin Story</label>
                  <textarea
                    rows={2}
                    value={aiAnswers.history}
                    onChange={e => setAiAnswers({ ...aiAnswers, history: e.target.value })}
                    placeholder="e.g. Family-owned business operating since 2018 in Gedeo zone..."
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl p-2.5 text-stone-100"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-medium mb-1">Washing Stations & Processing Capacity</label>
                  <textarea
                    rows={2}
                    value={aiAnswers.washingStations}
                    onChange={e => setAiAnswers({ ...aiAnswers, washingStations: e.target.value })}
                    placeholder="e.g. 4 washing stations in Yirgacheffe and Bensa with 120 raised drying beds..."
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl p-2.5 text-stone-100"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleGenerateAiProfile}
                disabled={generatingAi}
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{generatingAi ? 'Generating AI Profile...' : 'Generate Profile Description with AI'}</span>
              </button>

              {aiGeneratedDescription && (
                <div className="space-y-2 pt-2 border-t border-stone-800">
                  <label className="block text-stone-200 font-bold">Review & Edit Generated Copy:</label>
                  <textarea
                    rows={6}
                    value={editedDescription}
                    onChange={e => setEditedDescription(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-700 rounded-xl p-3 text-stone-100 font-mono text-xs leading-relaxed"
                  />
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Branding */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="font-bold text-stone-100 text-sm">Logo & Visual Assets</h3>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Logo Image URL</label>
                <input
                  type="text"
                  value={logoUrl}
                  onChange={e => setLogoUrl(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3 py-2.5 text-stone-100"
                />
              </div>

              <div className="p-4 bg-stone-950 border border-stone-800 rounded-xl flex items-center gap-4">
                <img src={logoUrl} alt="Logo Preview" className="w-16 h-16 rounded-xl object-cover border border-stone-800" />
                <div>
                  <span className="font-bold text-stone-100 block">{companyName || 'Company Logo Preview'}</span>
                  <span className="text-stone-500 text-[11px]">Rendered on public exporter cards</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Review */}
          {step === 5 && (
            <div className="space-y-4">
              <h3 className="font-bold text-stone-100 text-sm">Final Review Before Submission</h3>

              <div className="p-4 bg-stone-950 border border-stone-800 rounded-xl space-y-2 text-stone-300">
                <p><strong className="text-stone-100">Name:</strong> {companyName}</p>
                <p><strong className="text-stone-100">ECTA License:</strong> {licenseNo}</p>
                <p><strong className="text-stone-100">Regions:</strong> {selectedRegions.join(', ')}</p>
                <p><strong className="text-stone-100">Description:</strong> {editedDescription.slice(0, 150)}...</p>
              </div>

              <button
                type="button"
                onClick={handleSubmitFinal}
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm shadow-xl cursor-pointer"
              >
                {submitting ? 'Submitting to Admin Queue...' : 'Submit Profile for Admin Review'}
              </button>
            </div>
          )}

          {/* Wizard Navigation */}
          {step < 5 && (
            <div className="pt-4 flex items-center justify-between border-t border-stone-800">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 font-semibold"
                >
                  Back
                </button>
              ) : <div />}

              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold cursor-pointer flex items-center gap-1.5"
              >
                <span>Continue Step {step + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
