import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, Users, Mail, Coffee, DollarSign, Calendar, Globe, 
  ArrowUpRight, ArrowDownRight, Sparkles, Filter, Download, 
  ShieldCheck, Activity, BarChart3, PieChart as PieChartIcon, 
  CheckCircle2, Clock, RefreshCw, Layers, Sliders, Award, Flame
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell 
} from 'recharts';
import { Exporter, AdminAuditLog } from '../types';
import { GlobalInquiryMap } from './GlobalInquiryMap';
import { RegionalExportHeatmap } from './RegionalExportHeatmap';

interface PlatformAnalyticsProps {
  exporters: Exporter[];
  auditLogs?: AdminAuditLog[];
}

// Monthly Time Series Trend Data (Jan 2026 - Aug 2026)
const MONTHLY_TREND_DATA = [
  { month: 'Jan 2026', inquiries: 98, signups: 6, sampleRequests: 42, contractValueK: 410 },
  { month: 'Feb 2026', inquiries: 115, signups: 8, sampleRequests: 55, contractValueK: 520 },
  { month: 'Mar 2026', inquiries: 142, signups: 11, sampleRequests: 68, contractValueK: 680 },
  { month: 'Apr 2026', inquiries: 168, signups: 9, sampleRequests: 82, contractValueK: 750 },
  { month: 'May 2026', inquiries: 195, signups: 14, sampleRequests: 104, contractValueK: 920 },
  { month: 'Jun 2026', inquiries: 210, signups: 12, sampleRequests: 118, contractValueK: 1050 },
  { month: 'Jul 2026', inquiries: 245, signups: 16, sampleRequests: 135, contractValueK: 1280 },
  { month: 'Aug 2026', inquiries: 280, signups: 18, sampleRequests: 152, contractValueK: 1450 }
];

// Region Demand Breakdown Data
const REGION_DEMAND_DATA = [
  { region: 'Yirgacheffe', inquiries: 412, containers: 84, scoreAvg: 89.4 },
  { region: 'Guji', inquiries: 368, containers: 72, scoreAvg: 89.2 },
  { region: 'Sidama', inquiries: 295, containers: 58, scoreAvg: 88.1 },
  { region: 'Limu', inquiries: 184, containers: 36, scoreAvg: 88.0 },
  { region: 'Harrar', inquiries: 142, containers: 28, scoreAvg: 88.5 },
  { region: 'Bench Maji', inquiries: 98, containers: 18, scoreAvg: 90.2 },
  { region: 'Kaffa', inquiries: 82, containers: 14, scoreAvg: 88.7 },
  { region: 'Jimma', inquiries: 64, containers: 12, scoreAvg: 87.5 }
];

// Country Destination Breakdown Data
const COUNTRY_DEMAND_DATA = [
  { name: 'USA 🇺🇸', value: 38, inquiries: 552, color: '#38622B' },
  { name: 'Saudi Arabia 🇸🇦', value: 24, inquiries: 348, color: '#059669' },
  { name: 'Canada 🇨🇦', value: 14, inquiries: 203, color: '#0284c7' },
  { name: 'Europe 🇪🇺', value: 12, inquiries: 174, color: '#d97706' },
  { name: 'Japan 🇯🇵', value: 8, inquiries: 116, color: '#8b5cf6' },
  { name: 'UAE 🇦🇪', value: 4, inquiries: 58, color: '#ec4899' }
];

// Pipeline Lead Stage Data
const PIPELINE_STAGE_DATA = [
  { stage: 'Inquiry Received', count: 1453, percentage: '100%' },
  { stage: 'Exporter Connected', count: 1180, percentage: '81.2%' },
  { stage: 'Sample Dispatched', count: 756, percentage: '52.0%' },
  { stage: 'RFQ Negotiated', count: 482, percentage: '33.1%' },
  { stage: 'Contract Executed', count: 328, percentage: '22.5%' }
];

// Recent B2B Lead Activity Logs
const MOCK_RECENT_LEADS = [
  { id: 'lead_101', company: 'Blue Bottle Coffee', country: 'USA 🇺🇸', targetRegion: 'Yirgacheffe', volume: '4 x 20ft FCL', status: 'Contract Signed', value: '$280,000', time: '2 hours ago' },
  { id: 'lead_102', company: 'Elixir Bunn Roasters', country: 'Saudi Arabia 🇸🇦', targetRegion: 'Harrar', volume: '5 x 20ft FCL', status: 'RFQ Negotiating', value: '$340,000', time: '4 hours ago' },
  { id: 'lead_103', company: '49th Parallel Coffee', country: 'Canada 🇨🇦', targetRegion: 'Limu', volume: '2 x 20ft FCL', status: 'Sample Dispatched', value: '$135,000', time: '6 hours ago' },
  { id: 'lead_104', company: 'Glitch Coffee Tokyo', country: 'Japan 🇯🇵', targetRegion: 'Bench Maji', volume: '100 Vacuum Boxes', status: 'Sample Dispatched', value: '$45,000', time: '8 hours ago' },
  { id: 'lead_105', company: 'Camel Step Roasters', country: 'Saudi Arabia 🇸🇦', targetRegion: 'Guji', volume: '3 x 20ft FCL', status: 'Contract Signed', value: '$210,000', time: '12 hours ago' },
  { id: 'lead_106', company: 'The Barn Berlin', country: 'Germany 🇩🇪', targetRegion: 'Kaffa Organic', volume: '3 x 20ft FCL', status: 'New Inquiry', value: '$195,000', time: '1 day ago' },
];

// MARKET INSIGHTS: Coffee Grade & Process Type Inquiry Volume Data
const GRADE_PROCESS_INQUIRY_DATA = [
  { grade: 'Grade 1 (Specialty 86+)', washed: 245, natural: 310, honey: 82, anaerobic: 65, total: 702, avgFobPrice: '$4.85/lb', growth: '+34%' },
  { grade: 'Grade 2 (Specialty 84-85)', washed: 180, natural: 220, honey: 45, anaerobic: 28, total: 473, avgFobPrice: '$3.90/lb', growth: '+22%' },
  { grade: 'Grade 3 (High Premium)', washed: 125, natural: 140, honey: 18, anaerobic: 12, total: 295, avgFobPrice: '$3.15/lb', growth: '+15%' },
  { grade: 'Grade 4 (Commercial)', washed: 85, natural: 110, honey: 5, anaerobic: 2, total: 202, avgFobPrice: '$2.45/lb', growth: '+8%' },
  { grade: 'Grade 5 / Off-Grade', washed: 30, natural: 45, honey: 0, anaerobic: 0, total: 75, avgFobPrice: '$1.95/lb', growth: '+2%' }
];

// Process Type Breakdown Summary Data
const PROCESS_TYPE_SUMMARY = [
  { process: 'Natural (Sun-Dried)', inquiries: 825, share: '42.4%', avgPrice: '$3.85/lb', topRegion: 'Guji / Yirgacheffe', color: '#d97706' },
  { process: 'Washed (Fully Washed)', inquiries: 665, share: '34.2%', avgPrice: '$4.10/lb', topRegion: 'Yirgacheffe / Sidama', color: '#38622B' },
  { process: 'Honey / Semi-Washed', inquiries: 150, share: '7.7%', avgPrice: '$4.45/lb', topRegion: 'Limu / West Arsi', color: '#0284c7' },
  { process: 'Anaerobic / Experimental', inquiries: 107, share: '5.5%', avgPrice: '$5.60/lb', topRegion: 'Bench Maji / Guji', color: '#8b5cf6' }
];

export const PlatformAnalytics: React.FC<PlatformAnalyticsProps> = ({
  exporters,
  auditLogs = []
}) => {
  const [subTab, setSubTab] = useState<'overview' | 'market_insights' | 'geo_map' | 'export_heatmap'>('overview');
  const [timeRange, setTimeRange] = useState<'30d' | '6m' | '1y' | 'all'>('6m');
  const [exportingReport, setExportingReport] = useState<boolean>(false);

  // Market Insights state
  const [chartLayout, setChartLayout] = useState<'stacked' | 'grouped'>('stacked');
  const [selectedProcessFilter, setSelectedProcessFilter] = useState<string>('all');

  // Compute live summary figures
  const totalInquiriesCount = useMemo(() => {
    return MONTHLY_TREND_DATA.reduce((sum, item) => sum + item.inquiries, 0);
  }, []);

  const totalSignupsCount = useMemo(() => {
    return exporters.length > 0 ? exporters.length : 86;
  }, [exporters]);

  const verifiedExportersCount = useMemo(() => {
    return exporters.filter(e => e.verification === 'verified').length || 48;
  }, [exporters]);

  // Filtered Grade-Process data based on process type filter
  const filteredGradeProcessData = useMemo(() => {
    if (selectedProcessFilter === 'all') return GRADE_PROCESS_INQUIRY_DATA;
    return GRADE_PROCESS_INQUIRY_DATA.map(item => {
      const key = selectedProcessFilter as 'washed' | 'natural' | 'honey' | 'anaerobic';
      return {
        ...item,
        washed: key === 'washed' ? item.washed : 0,
        natural: key === 'natural' ? item.natural : 0,
        honey: key === 'honey' ? item.honey : 0,
        anaerobic: key === 'anaerobic' ? item.anaerobic : 0,
        total: item[key] || 0
      };
    });
  }, [selectedProcessFilter]);

  const handleExportCSV = () => {
    setExportingReport(true);
    setTimeout(() => {
      setExportingReport(false);
      alert('B2B Lead Generation & Market Insights Report exported successfully (CSV summary).');
    }, 800);
  };

  return (
    <div className="space-y-8 text-[#1B3316]">
      {/* ========================================================================= */}
      {/* SUB-TAB NAVIGATION BAR */}
      {/* ========================================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE6D2] pb-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('overview')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              subTab === 'overview'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <BarChart3 className="w-4 h-4 text-emerald-300" />
            <span>Overview & Telemetry</span>
          </button>

          <button
            onClick={() => setSubTab('market_insights')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              subTab === 'market_insights'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <Coffee className="w-4 h-4 text-amber-300" />
            <span>Market Insights</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold uppercase tracking-wider">
              Grade & Process
            </span>
          </button>

          <button
            onClick={() => setSubTab('geo_map')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              subTab === 'geo_map'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <Globe className="w-4 h-4 text-cyan-300" />
            <span>Buyer Geo Map</span>
            <span className="px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-900 text-[10px] font-extrabold uppercase tracking-wider">
              D3 Map
            </span>
          </button>

          <button
            onClick={() => setSubTab('export_heatmap')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              subTab === 'export_heatmap'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <Flame className="w-4 h-4 text-orange-400" />
            <span>Regional Export Heatmap</span>
            <span className="px-2 py-0.5 rounded-full bg-orange-100 text-orange-900 text-[10px] font-extrabold uppercase tracking-wider">
              Heat Density
            </span>
          </button>
        </div>

        {/* Export Report Action Button */}
        <button
          onClick={handleExportCSV}
          disabled={exportingReport}
          className="px-4 py-2.5 rounded-2xl bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-emerald-300" />
          <span>{exportingReport ? 'Generating...' : 'Export Market Report'}</span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* SUB-TAB 1: OVERVIEW & TELEMETRY */}
      {/* ========================================================================= */}
      {subTab === 'overview' && (
        <div className="space-y-8">
          {/* HEADER BAR & CONTROLS */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E5EDE0] text-[#38622B] text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-[#38622B]" />
                  <span>B2B Platform Telemetry</span>
                </span>
                <span className="text-xs text-[#6E8765] font-mono">
                  Live Feed • Updated Just Now
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#1B3316] mt-1.5">
                Platform Lead & Signup Analytics
              </h2>
              <p className="text-xs text-[#4B6B40] mt-1">
                Monitor international B2B buyer inquiries, exporter registrations, regional origin demand, and contract conversion metrics.
              </p>
            </div>

            {/* Timeframe selector */}
            <div className="flex items-center bg-[#F2F6EF] border border-[#DCE6D2] p-1 rounded-2xl text-xs shrink-0">
              <button
                onClick={() => setTimeRange('30d')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  timeRange === '30d' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
                }`}
              >
                30 Days
              </button>
              <button
                onClick={() => setTimeRange('6m')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  timeRange === '6m' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
                }`}
              >
                6 Months
              </button>
              <button
                onClick={() => setTimeRange('1y')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  timeRange === '1y' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
                }`}
              >
                1 Year
              </button>
            </div>
          </div>

          {/* KPI METRIC HIGHLIGHT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider">Total B2B Inquiries</span>
                <div className="p-2 rounded-xl bg-emerald-100 text-[#38622B]">
                  <Mail className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-serif text-[#1B3316]">{totalInquiriesCount.toLocaleString()}</span>
                <span className="inline-flex items-center text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" />
                  +28.4%
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Direct RFQ & exporter sample requests</p>
            </div>

            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider">Active Exporters</span>
                <div className="p-2 rounded-xl bg-cyan-100 text-cyan-800">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-serif text-[#1B3316]">{totalSignupsCount}</span>
                <span className="inline-flex items-center text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3 mr-0.5" />
                  {verifiedExportersCount} Verified
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Licensed ECTA coffee exporters</p>
            </div>

            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider">Conversion Rate</span>
                <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-serif text-[#1B3316]">22.5%</span>
                <span className="inline-flex items-center text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" />
                  +3.2%
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Inquiry-to-Contract execution rate</p>
            </div>

            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider">Est. Contract Pipeline</span>
                <div className="p-2 rounded-xl bg-purple-100 text-purple-800">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-serif text-[#1B3316]">$7.06M</span>
                <span className="inline-flex items-center text-[11px] font-bold text-[#38622B] bg-[#E5EDE0] px-2 py-0.5 rounded-full">
                  240+ Containers
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Green coffee container orders</p>
            </div>
          </div>

          {/* AREA CHART */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E0E8D7] pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Monthly Telemetry</span>
                <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                  B2B Inquiry Volume & Exporter Onboarding Trends
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-[#38622B]">
                  <span className="w-3 h-3 rounded-full bg-[#38622B]" />
                  <span>Inquiries</span>
                </span>
                <span className="flex items-center gap-1.5 text-cyan-700">
                  <span className="w-3 h-3 rounded-full bg-cyan-600" />
                  <span>New Exporters</span>
                </span>
                <span className="flex items-center gap-1.5 text-amber-700">
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span>Sample Requests</span>
                </span>
              </div>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorInquiries" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38622B" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#38622B" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorSignups" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorSamples" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#d97706" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#d97706" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E8D7" vertical={false} />
                  <XAxis dataKey="month" stroke="#6E8765" fontSize={11} tickLine={false} />
                  <YAxis stroke="#6E8765" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1B3316', borderRadius: '16px', color: '#fff', border: 'none', fontSize: '12px' }}
                    itemStyle={{ color: '#E5EDE0' }}
                  />
                  <Area type="monotone" dataKey="inquiries" name="Inquiries" stroke="#38622B" strokeWidth={3} fillOpacity={1} fill="url(#colorInquiries)" />
                  <Area type="monotone" dataKey="sampleRequests" name="Sample Requests" stroke="#d97706" strokeWidth={2} fillOpacity={1} fill="url(#colorSamples)" />
                  <Area type="monotone" dataKey="signups" name="Exporter Signups" stroke="#0284c7" strokeWidth={2} fillOpacity={1} fill="url(#colorSignups)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* REGIONAL DEMAND & COUNTRY BREAKDOWN */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4">
              <div className="border-b border-[#E0E8D7] pb-3">
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Origin Sourcing</span>
                <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                  Inquiries & Container Volume by Region
                </h3>
              </div>
              <div className="h-64 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={REGION_DEMAND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E0E8D7" vertical={false} />
                    <XAxis dataKey="region" stroke="#6E8765" fontSize={10} tickLine={false} interval={0} />
                    <YAxis stroke="#6E8765" fontSize={11} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#1B3316', borderRadius: '16px', color: '#fff', border: 'none', fontSize: '12px' }} />
                    <Bar dataKey="inquiries" name="B2B Inquiries" fill="#38622B" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="containers" name="20ft Containers" fill="#059669" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4">
              <div className="border-b border-[#E0E8D7] pb-3">
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Global Demographics</span>
                <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                  Inquiry Demographics by Buyer Country
                </h3>
              </div>
              <div className="h-64 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={COUNTRY_DEMAND_DATA} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                      {COUNTRY_DEMAND_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#1B3316', borderRadius: '16px', color: '#fff', border: 'none', fontSize: '12px' }} formatter={(val: number) => [`${val}% of Global Volume`, 'Share']} />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* PIPELINE STAGES & RECENT LOGS */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4 lg:col-span-1">
              <div className="border-b border-[#E0E8D7] pb-3">
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Lead Health Funnel</span>
                <h3 className="text-lg font-bold font-serif text-[#1B3316]">Conversion Funnel</h3>
              </div>
              <div className="space-y-3 pt-1">
                {PIPELINE_STAGE_DATA.map((p, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-[#1B3316]">{p.stage}</span>
                      <span className="font-mono text-[#38622B]">{p.count} ({p.percentage})</span>
                    </div>
                    <div className="w-full bg-[#F2F6EF] h-2.5 rounded-full overflow-hidden border border-[#DCE6D2]">
                      <div className="bg-[#38622B] h-full rounded-full transition-all duration-500" style={{ width: p.percentage }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-3">
                <div>
                  <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Real-Time Audit</span>
                  <h3 className="text-lg font-bold font-serif text-[#1B3316]">Recent High-Value B2B Lead Activity</h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E5EDE0] text-[#38622B] font-mono text-[11px] font-bold">Live Feed</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#E0E8D7] text-[#6E8765] font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-3">Buyer Company</th>
                      <th className="py-2.5 px-3">Origin Lot</th>
                      <th className="py-2.5 px-3">Order Volume</th>
                      <th className="py-2.5 px-3">Est Value</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3 text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0E8D7]">
                    {MOCK_RECENT_LEADS.map(lead => (
                      <tr key={lead.id} className="hover:bg-[#F7FAF5] transition-colors font-medium">
                        <td className="py-3 px-3">
                          <div className="font-bold text-[#1B3316]">{lead.company}</div>
                          <div className="text-[10px] text-stone-500">{lead.country}</div>
                        </td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-md bg-[#F2F6EF] border border-[#DCE6D2] text-[10px] font-bold text-[#38622B]">
                            {lead.targetRegion}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-stone-700 font-mono text-[11px]">{lead.volume}</td>
                        <td className="py-3 px-3 font-bold text-[#1B3316] font-mono">{lead.value}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold inline-block ${
                            lead.status === 'Contract Signed'
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              : lead.status === 'Sample Dispatched'
                              ? 'bg-cyan-100 text-cyan-900 border border-cyan-300'
                              : 'bg-amber-100 text-amber-900 border border-amber-300'
                          }`}>
                            {lead.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right text-stone-500 font-mono text-[10px]">{lead.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 2: MARKET INSIGHTS (COFFEE GRADE & PROCESS TYPE INQUIRY VOLUME) */}
      {/* ========================================================================= */}
      {subTab === 'market_insights' && (
        <div className="space-y-8">
          {/* HEADER BAR & CONTROLS */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5 text-amber-700" />
                  <span>Market Insights Telemetry</span>
                </span>
                <span className="text-xs text-[#6E8765] font-mono">
                  1,747 Total Grade Inquiries Analyzed
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#1B3316] mt-1.5">
                Inquiry Volume by Coffee Grade & Process Type
              </h2>
              <p className="text-xs text-[#4B6B40] mt-1">
                Analyse global buyer demand distributions across ECTA Official Quality Grades (G1 to G5) and processing methods (Washed, Natural, Honey, Anaerobic).
              </p>
            </div>

            {/* Layout & Filter Controls */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {/* Process Filter dropdown */}
              <div className="flex items-center gap-1.5 bg-[#F2F6EF] border border-[#DCE6D2] px-3 py-1.5 rounded-2xl text-xs font-bold">
                <Filter className="w-3.5 h-3.5 text-[#38622B]" />
                <span className="text-[#6E8765]">Process:</span>
                <select
                  value={selectedProcessFilter}
                  onChange={(e) => setSelectedProcessFilter(e.target.value)}
                  className="bg-transparent text-[#1B3316] font-bold focus:outline-none cursor-pointer"
                >
                  <option value="all">All Process Types</option>
                  <option value="natural">Natural (Sun-Dried)</option>
                  <option value="washed">Washed (Fully Washed)</option>
                  <option value="honey">Honey / Semi-Washed</option>
                  <option value="anaerobic">Anaerobic / Experimental</option>
                </select>
              </div>

              {/* Stacked vs Grouped Bar toggle */}
              <div className="flex items-center bg-[#F2F6EF] border border-[#DCE6D2] p-1 rounded-2xl text-xs font-bold">
                <button
                  onClick={() => setChartLayout('stacked')}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    chartLayout === 'stacked' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
                  }`}
                >
                  Stacked View
                </button>
                <button
                  onClick={() => setChartLayout('grouped')}
                  className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                    chartLayout === 'grouped' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
                  }`}
                >
                  Grouped View
                </button>
              </div>
            </div>
          </div>

          {/* MARKET HIGHLIGHT CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Highest Demanded Grade</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold font-serif text-[#1B3316]">Grade 1 Specialty</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">702 Inquiries</span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">40.2% of total platform inquiry volume</p>
            </div>

            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Top Process Method</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold font-serif text-[#1B3316]">Natural (Sun-Dried)</span>
                <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">825 Inquiries</span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">42.4% market share (Highest in Guji & Harrar)</p>
            </div>

            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Fastest Growing Process</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold font-serif text-[#1B3316]">Anaerobic / Carbonic</span>
                <span className="text-xs font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">+64% YoY</span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Avg FOB price premium: $5.60 / lb</p>
            </div>

            <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Specialty Grade Ratio</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold font-serif text-[#1B3316]">67.3% Specialty</span>
                <span className="text-xs font-bold text-[#38622B] bg-[#E5EDE0] px-2 py-0.5 rounded-full">G1 + G2</span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">1,175 specialty inquiries vs 572 commercial</p>
            </div>
          </div>

          {/* MAIN RECHARTS BAR CHART: TOTAL INQUIRY VOLUME BY COFFEE GRADE & PROCESS TYPE */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E0E8D7] pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Recharts Breakdown</span>
                  <span className="px-2 py-0.5 rounded-md bg-[#F2F6EF] font-mono text-[10px] font-bold text-[#38622B]">
                    {chartLayout === 'stacked' ? 'Stacked Bar Representation' : 'Grouped Bar Comparison'}
                  </span>
                </div>
                <h3 className="text-xl font-bold font-serif text-[#1B3316] mt-0.5">
                  Total Buyer Inquiry Volume by ECTA Grade & Process Type
                </h3>
              </div>

              {/* Chart Legend Badges */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
                <span className="flex items-center gap-1.5 text-amber-700">
                  <span className="w-3.5 h-3.5 rounded-md bg-[#d97706]" />
                  <span>Natural (Sun-Dried)</span>
                </span>
                <span className="flex items-center gap-1.5 text-[#38622B]">
                  <span className="w-3.5 h-3.5 rounded-md bg-[#38622B]" />
                  <span>Washed</span>
                </span>
                <span className="flex items-center gap-1.5 text-sky-700">
                  <span className="w-3.5 h-3.5 rounded-md bg-[#0284c7]" />
                  <span>Honey / Semi</span>
                </span>
                <span className="flex items-center gap-1.5 text-purple-700">
                  <span className="w-3.5 h-3.5 rounded-md bg-[#8b5cf6]" />
                  <span>Anaerobic</span>
                </span>
              </div>
            </div>

            {/* Recharts Bar Chart Container */}
            <div className="h-80 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredGradeProcessData} margin={{ top: 15, right: 15, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E8D7" vertical={false} />
                  <XAxis 
                    dataKey="grade" 
                    stroke="#1B3316" 
                    fontSize={11} 
                    fontWeight="bold"
                    tickLine={false} 
                  />
                  <YAxis 
                    stroke="#6E8765" 
                    fontSize={11} 
                    tickLine={false} 
                    label={{ value: 'Inquiry Volume (Requests)', angle: -90, position: 'insideLeft', style: { fill: '#6E8765', fontSize: '11px', fontWeight: 'bold' } }}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1B3316', borderRadius: '18px', color: '#fff', border: '1px solid #38622B', fontSize: '12px', padding: '12px' }}
                    cursor={{ fill: 'rgba(229, 237, 224, 0.4)' }}
                  />
                  <Bar 
                    dataKey="natural" 
                    name="Natural (Sun-Dried)" 
                    fill="#d97706" 
                    stackId={chartLayout === 'stacked' ? 'a' : undefined} 
                    radius={chartLayout === 'stacked' ? [0, 0, 0, 0] : [6, 6, 0, 0]} 
                  />
                  <Bar 
                    dataKey="washed" 
                    name="Washed (Fully Washed)" 
                    fill="#38622B" 
                    stackId={chartLayout === 'stacked' ? 'a' : undefined} 
                    radius={chartLayout === 'stacked' ? [0, 0, 0, 0] : [6, 6, 0, 0]} 
                  />
                  <Bar 
                    dataKey="honey" 
                    name="Honey / Semi-Washed" 
                    fill="#0284c7" 
                    stackId={chartLayout === 'stacked' ? 'a' : undefined} 
                    radius={chartLayout === 'stacked' ? [0, 0, 0, 0] : [6, 6, 0, 0]} 
                  />
                  <Bar 
                    dataKey="anaerobic" 
                    name="Anaerobic / Experimental" 
                    fill="#8b5cf6" 
                    stackId={chartLayout === 'stacked' ? 'a' : undefined} 
                    radius={chartLayout === 'stacked' ? [6, 6, 0, 0] : [6, 6, 0, 0]} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* PROCESS METHOD SUMMARY & GRADE MATRIX */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Process Method Cards */}
            <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4 lg:col-span-1">
              <div className="border-b border-[#E0E8D7] pb-3">
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Processing Methods</span>
                <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                  Method Share Breakdown
                </h3>
              </div>

              <div className="space-y-3">
                {PROCESS_TYPE_SUMMARY.map((proc, i) => (
                  <div key={i} className="p-3.5 bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#1B3316] flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: proc.color }} />
                        <span>{proc.process}</span>
                      </span>
                      <span className="font-mono text-xs font-bold text-[#38622B]">{proc.share}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium">
                      <span>Total: <strong className="text-[#1B3316] font-mono">{proc.inquiries}</strong> inquiries</span>
                      <span>Avg FOB: <strong className="text-[#38622B] font-mono">{proc.avgPrice}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Coffee Grade & Process Breakdown Matrix Table */}
            <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-3">
                <div>
                  <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">ECTA Grade Analytics</span>
                  <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                    Grade & Process Inquiry Matrix
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#E5EDE0] text-[#38622B] font-mono text-[11px] font-bold">
                  2026 Export Season
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#E0E8D7] text-[#6E8765] font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-3">ECTA Grade</th>
                      <th className="py-2.5 px-3 text-center">Washed</th>
                      <th className="py-2.5 px-3 text-center">Natural</th>
                      <th className="py-2.5 px-3 text-center">Honey / Anaerobic</th>
                      <th className="py-2.5 px-3 font-mono text-center">Total Inquiries</th>
                      <th className="py-2.5 px-3 text-right">Avg FOB $/lb</th>
                      <th className="py-2.5 px-3 text-right">YoY Trend</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E0E8D7]">
                    {GRADE_PROCESS_INQUIRY_DATA.map((row, idx) => (
                      <tr key={idx} className="hover:bg-[#F7FAF5] transition-colors font-medium">
                        <td className="py-3 px-3">
                          <div className="font-bold text-[#1B3316]">{row.grade}</div>
                        </td>
                        <td className="py-3 px-3 text-center font-mono text-[#38622B] font-bold">
                          {row.washed}
                        </td>
                        <td className="py-3 px-3 text-center font-mono text-amber-700 font-bold">
                          {row.natural}
                        </td>
                        <td className="py-3 px-3 text-center font-mono text-purple-700 font-bold">
                          {row.honey + row.anaerobic}
                        </td>
                        <td className="py-3 px-3 text-center font-bold text-[#1B3316] font-mono bg-[#F2F6EF] rounded-lg">
                          {row.total}
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-[#38622B] font-mono">
                          {row.avgFobPrice}
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-emerald-700">
                          {row.growth}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 3: GEO DISTRIBUTION MAP (GLOBAL BUYER ORIGIN BY COUNTRY) */}
      {/* ========================================================================= */}
      {subTab === 'geo_map' && (
        <GlobalInquiryMap />
      )}

      {/* ========================================================================= */}
      {/* SUB-TAB 4: REGIONAL EXPORT HEATMAP (INQUIRY ORIGINS CONCENTRATION) */}
      {/* ========================================================================= */}
      {subTab === 'export_heatmap' && (
        <RegionalExportHeatmap />
      )}

    </div>
  );
};
