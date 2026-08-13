import React, { useState } from 'react';
import { LayoutDashboard, Mail, Coffee, ShieldCheck, CreditCard, Sparkles, Plus, CheckCircle2, Lock, FileText, Upload, Activity } from 'lucide-react';
import { Exporter, CoffeeLot, Inquiry, ExporterActivity } from '../types';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { RecentActivityWidget } from '../components/RecentActivityWidget';

interface ExporterDashboardProps {
  exporter: Exporter;
  lots: CoffeeLot[];
  inquiries: Inquiry[];
  navigate: (route: string) => void;
  onAddLot: (newLot: Partial<CoffeeLot>) => void;
  onUpdatePlan: (plan: 'free' | 'standard' | 'verified') => void;
  onApplyVerificationRequest?: (exporterId: string, licenseNo: string, docPath: string) => void;
}

export const ExporterDashboard: React.FC<ExporterDashboardProps> = ({
  exporter,
  lots,
  inquiries,
  navigate,
  onAddLot,
  onUpdatePlan,
  onApplyVerificationRequest
}) => {
  const [activeTab, setActiveTab] = useState<'leads' | 'lots' | 'activity' | 'billing'>('leads');

  // New lot modal state
  const [showAddLot, setShowAddLot] = useState(false);
  const [lotName, setLotName] = useState('');
  const [lotRegion, setLotRegion] = useState(exporter.regions[0] || 'Yirgacheffe');
  const [lotProcess, setLotProcess] = useState<'washed' | 'natural' | 'honey' | 'anaerobic'>('washed');
  const [lotGrade, setLotGrade] = useState('1');
  const [lotDesc, setLotDesc] = useState('');

  // Paddle Checkout simulation state
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  // Verification Request state & modal
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [reqLicenseNo, setReqLicenseNo] = useState(exporter.license_no || 'ECTA/EXP/2026/0892');
  const [reqTin, setReqTin] = useState('TIN-008492019');
  const [reqBranch, setReqBranch] = useState('ECTA Central Office - Addis Ababa');
  const [reqDocFileName, setReqDocFileName] = useState(exporter.license_doc_path || 'ecta_official_export_license_2026.pdf');
  const [reqAgreed, setReqAgreed] = useState(true);
  const [reqSubmitting, setReqSubmitting] = useState(false);
  const [reqSubmittedSuccess, setReqSubmittedSuccess] = useState(false);

  // Initial activities list derived from props
  const initialActivities: ExporterActivity[] = [
    ...inquiries.slice(0, 3).map((inq, idx) => ({
      id: `act_inq_${inq.id}`,
      type: 'inquiry_received' as const,
      title: 'Inquiry received',
      description: `Trade request from ${inq.buyer_name} (${inq.buyer_company || 'Roastery'}, ${inq.buyer_country}) for ${inq.product_interest || 'Green Coffee Sample'}.`,
      timestamp: idx === 0 ? '15 mins ago' : idx === 1 ? '2 hours ago' : '1 day ago'
    })),
    ...lots.slice(0, 2).map((lot, idx) => ({
      id: `act_lot_${lot.id}`,
      type: 'lot_added' as const,
      title: 'Coffee lot added',
      description: `Listed green coffee offer "${lot.name}" (${lot.region}, Grade ${lot.grade}, ${lot.process} process).`,
      timestamp: `${idx + 1} day ago`
    })),
    {
      id: 'act_prof_1',
      type: 'profile_updated',
      title: 'Profile updated',
      description: `Company profile details and ECTA License (${exporter.license_no || 'ECTA/EXP/2026'}) verified.`,
      timestamp: '2 days ago'
    },
    {
      id: 'act_verif_1',
      type: 'verification_status',
      title: 'ECTA audit status updated',
      description: `ECTA license verification status confirmed as "${exporter.verification.toUpperCase()}".`,
      timestamp: '3 days ago'
    }
  ];

  const [activities, setActivities] = useState<ExporterActivity[]>(initialActivities);

  const handleCreateLot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lotName) return;

    onAddLot({
      exporter_id: exporter.id,
      name: lotName,
      region: lotRegion,
      process: lotProcess,
      grade: lotGrade,
      description: lotDesc,
      format: 'green',
      min_order: '1 container',
      availability: 'Harvest 2026 Ready'
    });

    const newLotActivity: ExporterActivity = {
      id: `act_lot_${Date.now()}`,
      type: 'lot_added',
      title: 'Coffee lot added',
      description: `Listed new green coffee offer "${lotName}" (${lotRegion}, Grade ${lotGrade}, ${lotProcess} process).`,
      timestamp: 'Just now'
    };
    setActivities(prev => [newLotActivity, ...prev]);

    setLotName('');
    setLotDesc('');
    setShowAddLot(false);
  };

  const handleUploadLicenseDoc = () => {
    setShowVerificationModal(true);
  };

  const handleSimulateUpgrade = (targetPlan: 'standard' | 'verified') => {
    setCheckoutLoading(true);
    setTimeout(() => {
      onUpdatePlan(targetPlan);
      setCheckoutLoading(false);

      const newPlanActivity: ExporterActivity = {
        id: `act_plan_${Date.now()}`,
        type: 'plan_upgraded',
        title: 'Subscription plan updated',
        description: `Account subscription upgraded to ${targetPlan.toUpperCase()} tier via Paddle checkout simulation.`,
        timestamp: 'Just now'
      };
      setActivities(prev => [newPlanActivity, ...prev]);

      alert(`Success! Subscription upgraded to ${targetPlan.toUpperCase()} tier via Paddle Checkout simulation.`);
    }, 1200);
  };

  const handleExecuteVerificationSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqLicenseNo || !reqDocFileName) return;

    setReqSubmitting(true);
    setTimeout(() => {
      setReqSubmitting(false);
      setReqSubmittedSuccess(true);

      if (onApplyVerificationRequest) {
        onApplyVerificationRequest(exporter.id, reqLicenseNo, reqDocFileName);
      }

      const newVerifActivity: ExporterActivity = {
        id: `act_verif_${Date.now()}`,
        type: 'verification_status',
        title: 'Verification Request Enqueued',
        description: `ECTA License Certificate #${reqLicenseNo} and document "${reqDocFileName}" submitted for Admin Portal audit.`,
        timestamp: 'Just now'
      };
      setActivities(prev => [newVerifActivity, ...prev]);

      setTimeout(() => {
        setShowVerificationModal(false);
        setReqSubmittedSuccess(false);
      }, 1200);
    }, 800);
  };

  const isFreeTier = exporter.plan === 'free';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Portal Header */}
      <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={exporter.logo_url}
            alt={exporter.name}
            className="w-16 h-16 rounded-2xl object-cover border border-stone-700 bg-stone-950"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-stone-100 font-serif">{exporter.name}</h1>
              {exporter.verification === 'verified' && <VerifiedBadge size="sm" />}
            </div>
            <p className="text-xs text-stone-400 mt-0.5">
              Plan: <span className="text-emerald-400 font-bold uppercase">{exporter.plan} Tier</span> · ECTA License: <span className="font-mono text-stone-300">{exporter.license_no || 'Pending'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {exporter.verification === 'pending' ? (
            <span className="px-3.5 py-2 rounded-xl bg-amber-950/80 text-amber-300 border border-amber-600/40 text-xs font-bold flex items-center gap-1.5 animate-pulse">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Verification Audit Pending Admin Review</span>
            </span>
          ) : exporter.verification !== 'verified' ? (
            <button
              onClick={() => setShowVerificationModal(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-md transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>Submit License Verification Request</span>
            </button>
          ) : (
            <VerifiedBadge exporter={exporter} size="sm" variant="emerald" />
          )}
          <button
            onClick={() => navigate(`/exporters/${exporter.slug}`)}
            className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-750 text-stone-200 text-xs font-semibold cursor-pointer"
          >
            Preview Public Profile
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl space-y-1">
          <div className="text-2xl font-extrabold text-stone-100 font-mono">{inquiries.length}</div>
          <div className="text-xs text-stone-400 font-medium">Inquiry Leads Received</div>
        </div>
        <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl space-y-1">
          <div className="text-2xl font-extrabold text-emerald-400 font-mono">{lots.length}</div>
          <div className="text-xs text-stone-400 font-medium">Active Coffee Lots</div>
        </div>
        <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl space-y-1">
          <div className="text-2xl font-extrabold text-amber-400 font-mono capitalize">{exporter.verification}</div>
          <div className="text-xs text-stone-400 font-medium">ECTA Audit Status</div>
        </div>
        <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl space-y-1">
          <div className="text-2xl font-extrabold text-stone-100 font-mono capitalize">{exporter.plan}</div>
          <div className="text-xs text-stone-400 font-medium">Current Subscription</div>
        </div>
      </div>

      {/* Main Grid: Tabs + Sidebar Recent Activity Widget */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Tab Area (2 Cols on lg) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="flex items-center gap-2 border-b border-stone-800 pb-3 overflow-x-auto">
            <button
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === 'leads'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                  : 'text-stone-400 hover:bg-stone-900'
              }`}
            >
              Inquiry Lead Pipeline ({inquiries.length})
            </button>
            <button
              onClick={() => setActiveTab('lots')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === 'lots'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                  : 'text-stone-400 hover:bg-stone-900'
              }`}
            >
              Coffee Lot Manager ({lots.length})
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 flex items-center gap-1.5 ${
                activeTab === 'activity'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                  : 'text-stone-400 hover:bg-stone-900'
              }`}
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Recent Activity ({activities.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('billing')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0 ${
                activeTab === 'billing'
                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/40'
                  : 'text-stone-400 hover:bg-stone-900'
              }`}
            >
              Verification & Billing
            </button>
          </div>

          {/* TAB 1: INQUIRIES LEADS */}
          {activeTab === 'leads' && (
            <div className="space-y-4">
              {isFreeTier && (
                <div className="p-4 rounded-2xl bg-amber-950/60 border border-amber-800/60 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs text-amber-200">
                    <span className="font-bold block">Free Tier Notice — Monthly Lead Digest Active</span>
                    <p>
                      On the Free Starter plan, buyer contact details are delivered in a aggregated monthly digest. Upgrade to Standard ($29/mo) or ECTA Verified ($79/mo) to unblur buyer emails and receive instant email routing!
                    </p>
                    <button
                      onClick={() => setActiveTab('billing')}
                      className="mt-2 px-3 py-1 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs cursor-pointer"
                    >
                      Upgrade to Unblur Leads
                    </button>
                  </div>
                </div>
              )}

              <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-stone-800 font-bold text-stone-200 text-xs">
                  Inbound Buyer Trade Requests
                </div>

                <div className="divide-y divide-stone-800">
                  {inquiries.map(inq => (
                    <div key={inq.id} className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-stone-100 text-sm">{inq.buyer_name}</span>
                          <span className="text-xs text-stone-400">({inq.buyer_company || 'Roastery'}, {inq.buyer_country})</span>
                        </div>

                        <div className="flex items-center gap-2">
                          {inq.lead_score && (
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              inq.lead_score >= 80 ? 'bg-rose-950 text-rose-300 border border-rose-800' : 'bg-amber-950 text-amber-300 border border-amber-800'
                            }`}>
                              Score: {inq.lead_score}/100 {inq.lead_score >= 80 ? '🔥 High Intent' : '🟢 Warm'}
                            </span>
                          )}
                          <span className="text-[10px] text-stone-500">{new Date(inq.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <p className="text-xs text-emerald-400 font-medium">
                        Interest: {inq.product_interest || 'General Sourcing'} · Volume: {inq.volume}
                      </p>

                      <div className={`p-3 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-300 ${
                        isFreeTier ? 'filter blur-xs select-none' : ''
                      }`}>
                        <p className="font-semibold text-stone-200 mb-1">
                          Email: {isFreeTier ? 'buyer***@hidden-digest.com' : inq.buyer_email}
                        </p>
                        <p>"{inq.message}"</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COFFEE LOT MANAGER */}
          {activeTab === 'lots' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-stone-200 text-sm">Listed Coffee Lots</h3>
                <button
                  onClick={() => setShowAddLot(true)}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Lot</span>
                </button>
              </div>

              {showAddLot && (
                <form onSubmit={handleCreateLot} className="bg-stone-900 border border-stone-800 p-5 rounded-2xl space-y-4 text-xs shadow-lg">
                  <h4 className="font-bold text-stone-100 text-sm">Create New Green Coffee Lot Offer</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-300 font-medium mb-1">Lot Name *</label>
                      <input
                        type="text"
                        required
                        value={lotName}
                        onChange={e => setLotName(e.target.value)}
                        placeholder="e.g. Bensa Anaerobic Natural Grade 1"
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-stone-100 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 font-medium mb-1">Region</label>
                      <select
                        value={lotRegion}
                        onChange={e => setLotRegion(e.target.value)}
                        className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-stone-100 focus:border-emerald-500 focus:outline-none"
                      >
                        {exporter.regions.map(r => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-300 font-medium mb-1">Description & Cupping Notes</label>
                    <textarea
                      rows={2}
                      value={lotDesc}
                      onChange={e => setLotDesc(e.target.value)}
                      placeholder="e.g. Cupping score 88.5, jasmine aromatics, bergamot acidity, silk honey finish..."
                      className="w-full bg-stone-950 border border-stone-800 rounded-lg p-2 text-stone-100 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddLot(false)}
                      className="px-3 py-1.5 rounded-lg bg-stone-800 text-stone-300 hover:bg-stone-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold cursor-pointer"
                    >
                      Save Lot Offer
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {lots.map(lot => (
                  <div key={lot.id} className="bg-stone-900 border border-stone-800 p-4 rounded-xl space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-stone-100">{lot.name}</h4>
                      <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-bold">
                        Grade {lot.grade}
                      </span>
                    </div>
                    <p className="text-stone-400">Region: {lot.region} · Process: {lot.process}</p>
                    <p className="text-stone-300 italic">"{lot.description}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: RECENT ACTIVITY FULL WIDGET */}
          {activeTab === 'activity' && (
            <RecentActivityWidget activities={activities} />
          )}

          {/* TAB 4: VERIFICATION & BILLING */}
          {activeTab === 'billing' && (
            <div className="space-y-8">
              {/* ECTA Document Verification Flow Section */}
              <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-950/80 border border-emerald-600/40 flex items-center justify-center text-emerald-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-stone-100 text-lg font-serif">ECTA License Verification Status</h3>
                      <p className="text-xs text-stone-400">Official Ethiopian Coffee & Tea Authority license audit pipeline</p>
                    </div>
                  </div>

                  {exporter.verification === 'verified' ? (
                    <VerifiedBadge exporter={exporter} size="sm" variant="emerald" />
                  ) : exporter.verification === 'pending' ? (
                    <span className="px-3.5 py-1.5 rounded-full bg-amber-950 text-amber-300 border border-amber-600/40 text-xs font-bold flex items-center gap-1.5 self-start sm:self-auto animate-pulse">
                      <Activity className="w-4 h-4 text-amber-400" />
                      <span>Audit Pending in Admin Queue</span>
                    </span>
                  ) : (
                    <span className="px-3.5 py-1.5 rounded-full bg-stone-800 text-stone-300 text-xs font-bold self-start sm:self-auto">
                      Standard Exporter (Unverified)
                    </span>
                  )}
                </div>

                {/* Status-dependent Flow State */}
                {exporter.verification === 'pending' ? (
                  <div className="p-6 bg-amber-950/20 border border-amber-600/30 rounded-2xl space-y-4 text-xs">
                    <div className="flex items-center gap-3 text-amber-300 font-bold text-sm">
                      <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0" />
                      <span>Verification Request Enqueued — Pending Admin Portal Review</span>
                    </div>
                    <p className="text-stone-300 leading-relaxed">
                      Your ECTA license certificate (<span className="font-mono text-emerald-300">{exporter.license_doc_path || reqDocFileName}</span>) and License Registration <span className="font-mono text-amber-300 font-bold">#{exporter.license_no || reqLicenseNo}</span> have been uploaded and submitted. Platform administrators are reviewing your documentation in the Admin Portal queue.
                    </p>

                    {/* Progress Tracker */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                      <div className="p-3 bg-stone-900 border border-emerald-600/40 rounded-xl flex items-center gap-2 text-stone-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <div>
                          <span className="font-bold block">1. License Uploaded</span>
                          <span className="text-[10px] text-stone-400">Document attached</span>
                        </div>
                      </div>
                      <div className="p-3 bg-amber-950/60 border border-amber-500/50 rounded-xl flex items-center gap-2 text-amber-200">
                        <Activity className="w-4 h-4 text-amber-400 shrink-0 animate-spin" />
                        <div>
                          <span className="font-bold block">2. Admin Queue Review</span>
                          <span className="text-[10px] text-amber-300/80">In Progress</span>
                        </div>
                      </div>
                      <div className="p-3 bg-stone-900 border border-stone-800 rounded-xl flex items-center gap-2 text-stone-500">
                        <Lock className="w-4 h-4 shrink-0" />
                        <div>
                          <span className="font-bold block">3. Badge Issuance</span>
                          <span className="text-[10px]">Awaiting Approval</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center gap-2">
                      <button
                        onClick={() => setShowVerificationModal(true)}
                        className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold cursor-pointer"
                      >
                        Update Submitted License Document
                      </button>
                    </div>
                  </div>
                ) : exporter.verification === 'verified' ? (
                  <div className="p-6 bg-emerald-950/30 border border-emerald-600/40 rounded-2xl space-y-3 text-xs">
                    <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                      <VerifiedBadge size="md" showLabel={true} />
                      <span>Official ECTA Verified Exporter Active</span>
                    </div>
                    <p className="text-stone-300">
                      License Registration #: <span className="font-mono text-emerald-400 font-bold">{exporter.license_no}</span> · Document Certificate: <span className="font-mono text-stone-200">{exporter.license_doc_path || 'ecta_verified_license.pdf'}</span>
                    </p>
                    <p className="text-stone-400 text-[11px]">
                      Verified status grants your profile top search ranking, direct buyer RFQ broadcasts, and unblurred lead contacts.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleExecuteVerificationSubmission} className="space-y-4">
                    <div className="p-5 bg-stone-950 border border-stone-800 rounded-2xl space-y-4 text-xs">
                      <div className="space-y-1">
                        <h4 className="font-bold text-stone-100 text-sm">Submit ECTA License Verification Request</h4>
                        <p className="text-stone-400">
                          Standard tier exporters can upload official license documentation to request verification audit by platform admins.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-stone-300 font-bold text-[11px]">ECTA License Registration Number *</label>
                          <input
                            type="text"
                            required
                            value={reqLicenseNo}
                            onChange={(e) => setReqLicenseNo(e.target.value)}
                            placeholder="e.g. ECTA/EXP/2026/0892"
                            className="w-full px-3.5 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 font-mono focus:border-emerald-500 focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-stone-300 font-bold text-[11px]">Taxpayer ID (TIN) *</label>
                          <input
                            type="text"
                            required
                            value={reqTin}
                            onChange={(e) => setReqTin(e.target.value)}
                            placeholder="e.g. TIN-008492019"
                            className="w-full px-3.5 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 font-mono focus:border-emerald-500 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-stone-300 font-bold text-[11px]">Issuing ECTA Regional Branch</label>
                        <select
                          value={reqBranch}
                          onChange={(e) => setReqBranch(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-stone-900 border border-stone-800 rounded-xl text-stone-100 focus:border-emerald-500 focus:outline-none"
                        >
                          <option value="ECTA Central Office - Addis Ababa">ECTA Central Office - Addis Ababa</option>
                          <option value="ECTA Sidama Regional Branch - Hawassa">ECTA Sidama Regional Branch - Hawassa</option>
                          <option value="ECTA Oromia Regional Branch - Jimma">ECTA Oromia Regional Branch - Jimma</option>
                          <option value="ECTA SNNPR Branch - Dilla">ECTA SNNPR Branch - Dilla</option>
                        </select>
                      </div>

                      {/* File Upload Dropzone */}
                      <div className="p-6 border-2 border-dashed border-stone-800 rounded-2xl text-center space-y-3 bg-stone-900/60">
                        <Upload className="w-8 h-8 text-emerald-400 mx-auto" />
                        <div>
                          <p className="text-stone-200 font-bold text-xs">{reqDocFileName}</p>
                          <p className="text-stone-400 text-[11px] mt-0.5">Official ECTA Export License Certificate (PDF or JPG, Max 10MB)</p>
                        </div>
                        <div className="flex items-center justify-center gap-2">
                          <label className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 font-bold rounded-xl cursor-pointer text-xs transition-colors">
                            <span>Browse & Attach Document</span>
                            <input
                              type="file"
                              accept=".pdf,.jpg,.jpeg,.png"
                              className="hidden"
                              onChange={(e) => {
                                if (e.target.files && e.target.files[0]) {
                                  setReqDocFileName(e.target.files[0].name);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      <label className="flex items-start gap-2.5 pt-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={reqAgreed}
                          onChange={(e) => setReqAgreed(e.target.checked)}
                          className="mt-0.5 rounded bg-stone-900 border-stone-800 text-emerald-500 focus:ring-emerald-500"
                        />
                        <span className="text-stone-300 text-[11px] leading-snug">
                          I declare that the attached license document is an authentic, active export license issued by the Ethiopian Coffee and Tea Authority for the 2026/2027 export season.
                        </span>
                      </label>

                      <button
                        type="submit"
                        disabled={reqSubmitting || !reqAgreed}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-lg transition-all disabled:opacity-50"
                      >
                        {reqSubmitting ? (
                          <>
                            <Activity className="w-4 h-4 animate-spin" />
                            <span>Enqueuing Verification Request...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4" />
                            <span>Submit Verification Request to Admin Queue</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Paddle Checkout Simulation */}
              <div className="space-y-4">
                <h3 className="font-bold text-stone-100 text-base">Upgrade Subscription Tier</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 bg-stone-900 border border-stone-800 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-stone-100 text-sm">Standard Tier</h4>
                      <span className="font-mono text-emerald-400 font-bold">$29/mo</span>
                    </div>
                    <p className="text-xs text-stone-400">
                      Instant lead unblurring, email routing, and 10 coffee lot offers.
                    </p>
                    <button
                      onClick={() => handleSimulateUpgrade('standard')}
                      disabled={checkoutLoading}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs cursor-pointer"
                    >
                      Upgrade via Paddle Checkout
                    </button>
                  </div>

                  <div className="p-5 bg-stone-900 border border-emerald-600/50 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-stone-100 text-sm flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        <span>Verified ECTA Tier</span>
                      </h4>
                      <span className="font-mono text-amber-300 font-bold">$79/mo</span>
                    </div>
                    <p className="text-xs text-stone-400">
                      Includes Verified Badge ✓, #1 top search rank, and broadcast RFQ routing priority.
                    </p>
                    <button
                      onClick={() => handleSimulateUpgrade('verified')}
                      disabled={checkoutLoading}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs cursor-pointer"
                    >
                      Upgrade to Verified Tier
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Column: Compact Activity Feed (1 Col on lg) */}
        {activeTab !== 'activity' && (
          <div className="lg:col-span-1 space-y-4">
            <RecentActivityWidget activities={activities} maxItems={4} compact={true} />
          </div>
        )}
      </div>

      {/* VERIFICATION REQUEST MODAL OVERLAY */}
      {showVerificationModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-stone-900 border border-stone-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 text-xs text-stone-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-600/40 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-stone-100 text-base">ECTA License Verification Request</h3>
                  <p className="text-stone-400 text-[11px]">Upload license documents to request Admin Portal audit</p>
                </div>
              </div>
              <button
                onClick={() => setShowVerificationModal(false)}
                className="px-3 py-1.5 rounded-full bg-stone-800 text-stone-300 hover:bg-stone-750 font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

            {reqSubmittedSuccess ? (
              <div className="p-8 bg-emerald-950/40 border border-emerald-600/40 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="font-bold text-stone-100 text-base">Verification Request Submitted!</h4>
                <p className="text-stone-300 text-xs">
                  Your license documents and registration details have been enqueued in the Admin Portal queue.
                </p>
              </div>
            ) : (
              <form onSubmit={handleExecuteVerificationSubmission} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-stone-300 font-bold text-[11px]">ECTA License Registration Number *</label>
                  <input
                    type="text"
                    required
                    value={reqLicenseNo}
                    onChange={(e) => setReqLicenseNo(e.target.value)}
                    placeholder="e.g. ECTA/EXP/2026/0892"
                    className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-100 font-mono focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-stone-300 font-bold text-[11px]">Taxpayer ID (TIN) *</label>
                  <input
                    type="text"
                    required
                    value={reqTin}
                    onChange={(e) => setReqTin(e.target.value)}
                    placeholder="e.g. TIN-008492019"
                    className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-100 font-mono focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-stone-300 font-bold text-[11px]">Issuing Authority Office</label>
                  <select
                    value={reqBranch}
                    onChange={(e) => setReqBranch(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-xl text-stone-100 focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="ECTA Central Office - Addis Ababa">ECTA Central Office - Addis Ababa</option>
                    <option value="ECTA Sidama Regional Branch - Hawassa">ECTA Sidama Regional Branch - Hawassa</option>
                    <option value="ECTA Oromia Regional Branch - Jimma">ECTA Oromia Regional Branch - Jimma</option>
                    <option value="ECTA SNNPR Branch - Dilla">ECTA SNNPR Branch - Dilla</option>
                  </select>
                </div>

                {/* Upload File Box */}
                <div className="p-5 border-2 border-dashed border-stone-800 rounded-2xl bg-stone-950 text-center space-y-2">
                  <Upload className="w-6 h-6 text-emerald-400 mx-auto" />
                  <p className="text-stone-200 font-bold text-xs">{reqDocFileName}</p>
                  <label className="inline-block px-3.5 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-bold rounded-lg cursor-pointer">
                    Change Attached PDF
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setReqDocFileName(e.target.files[0].name);
                        }
                      }}
                    />
                  </label>
                </div>

                <label className="flex items-start gap-2 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={reqAgreed}
                    onChange={(e) => setReqAgreed(e.target.checked)}
                    className="mt-0.5 rounded bg-stone-950 border-stone-800 text-emerald-500 focus:ring-emerald-500"
                  />
                  <span className="text-stone-400 text-[11px]">
                    I confirm that this document is an authentic, active export license issued by the ECTA authority.
                  </span>
                </label>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => setShowVerificationModal(false)}
                    className="px-4 py-2 bg-stone-800 text-stone-300 rounded-xl font-bold hover:bg-stone-750 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reqSubmitting || !reqAgreed}
                    className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl flex items-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                  >
                    {reqSubmitting ? (
                      <>
                        <Activity className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Submit Request</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

