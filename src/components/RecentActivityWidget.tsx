import React, { useState } from 'react';
import { 
  Activity, Clock, Mail, Coffee, ShieldCheck, Upload, CreditCard, 
  FileText, CheckCircle2, UserCheck, Sparkles, Filter, Search, ArrowRight 
} from 'lucide-react';
import { ExporterActivity } from '../types';

interface RecentActivityWidgetProps {
  activities: ExporterActivity[];
  compact?: boolean;
  maxItems?: number;
}

/**
 * Converts ISO timestamps or date strings into human-readable relative time strings
 * e.g., 'Just now', '15 mins ago', '2 hours ago', '1 day ago', '3 days ago'
 */
export const formatRelativeTime = (timestampStr: string): string => {
  if (!timestampStr) return 'Just now';
  
  const trimmed = timestampStr.trim();
  const lower = trimmed.toLowerCase();

  // If already in relative human format (e.g. "15 mins ago", "Just now", "2 hours ago")
  if (
    lower.includes('ago') || 
    lower === 'just now' || 
    lower === 'today' || 
    lower === 'yesterday'
  ) {
    if (lower === 'just now') return 'Just now';
    return trimmed;
  }

  const date = new Date(trimmed);
  if (isNaN(date.getTime())) {
    return trimmed;
  }

  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 0 || diffInSeconds < 30) {
    return 'Just now';
  }
  if (diffInSeconds < 90) {
    return '1 min ago';
  }
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} mins ago`;
  }
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
  }
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} ${diffInDays === 1 ? 'day' : 'days'} ago`;
  }
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) {
    return `${diffInWeeks} ${diffInWeeks === 1 ? 'week' : 'weeks'} ago`;
  }
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} ${diffInMonths === 1 ? 'month' : 'months'} ago`;
  }
  const diffInYears = Math.floor(diffInDays / 365);
  return `${diffInYears} ${diffInYears === 1 ? 'year' : 'years'} ago`;
};

// Event Type Color Badges Mapping
export const getEventTypeConfig = (type: ExporterActivity['type']) => {
  switch (type) {
    case 'inquiry_received':
      return {
        label: 'Inquiry Received',
        badgeClass: 'bg-emerald-950/90 text-emerald-300 border-emerald-700/60 shadow-xs',
        dotClass: 'bg-emerald-400 ring-emerald-950',
        nodeBorder: 'border-emerald-500/60 bg-emerald-950/80',
        icon: <Mail className="w-3.5 h-3.5 text-emerald-400" />
      };
    case 'lot_added':
      return {
        label: 'Coffee Lot Listed',
        badgeClass: 'bg-cyan-950/90 text-cyan-300 border-cyan-700/60 shadow-xs',
        dotClass: 'bg-cyan-400 ring-cyan-950',
        nodeBorder: 'border-cyan-500/60 bg-cyan-950/80',
        icon: <Coffee className="w-3.5 h-3.5 text-cyan-400" />
      };
    case 'license_uploaded':
      return {
        label: 'License Uploaded',
        badgeClass: 'bg-amber-950/90 text-amber-300 border-amber-700/60 shadow-xs',
        dotClass: 'bg-amber-400 ring-amber-950',
        nodeBorder: 'border-amber-500/60 bg-amber-950/80',
        icon: <Upload className="w-3.5 h-3.5 text-amber-400" />
      };
    case 'verification_status':
      return {
        label: 'ECTA Audit Status',
        badgeClass: 'bg-purple-950/90 text-purple-300 border-purple-700/60 shadow-xs',
        dotClass: 'bg-purple-400 ring-purple-950',
        nodeBorder: 'border-purple-500/60 bg-purple-950/80',
        icon: <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
      };
    case 'plan_upgraded':
      return {
        label: 'Plan Upgraded',
        badgeClass: 'bg-rose-950/90 text-rose-300 border-rose-700/60 shadow-xs font-bold',
        dotClass: 'bg-rose-400 ring-rose-950',
        nodeBorder: 'border-rose-500/60 bg-rose-950/80',
        icon: <Sparkles className="w-3.5 h-3.5 text-rose-400" />
      };
    case 'profile_updated':
    default:
      return {
        label: 'Profile Updated',
        badgeClass: 'bg-stone-800 text-stone-200 border-stone-700 shadow-xs',
        dotClass: 'bg-stone-400 ring-stone-900',
        nodeBorder: 'border-stone-700 bg-stone-900',
        icon: <FileText className="w-3.5 h-3.5 text-stone-300" />
      };
  }
};

export const RecentActivityWidget: React.FC<RecentActivityWidgetProps> = ({
  activities,
  compact = false,
  maxItems
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredActivities = activities.filter(act => {
    // Type Category Filter
    if (selectedFilter === 'inquiries' && act.type !== 'inquiry_received') return false;
    if (selectedFilter === 'lots' && act.type !== 'lot_added') return false;
    if (selectedFilter === 'account' && !['profile_updated', 'license_uploaded', 'plan_upgraded', 'verification_status'].includes(act.type)) return false;

    // Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = act.title.toLowerCase().includes(q);
      const matchDesc = act.description.toLowerCase().includes(q);
      const matchType = act.type.toLowerCase().includes(q);
      return matchTitle || matchDesc || matchType;
    }

    return true;
  });

  const displayedActivities = maxItems ? filteredActivities.slice(0, maxItems) : filteredActivities;

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-5 sm:p-6 space-y-5 shadow-lg">
      {/* Widget Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-950/80 border border-emerald-800/50 text-emerald-400 shadow-xs">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-stone-100 font-serif">Recent Activity Log</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 font-mono text-[11px] font-bold border border-emerald-800/60">
                {activities.length} Events
              </span>
            </div>
            <p className="text-xs text-stone-400">
              Live audit trail of exporter inquiries, coffee lot updates, and account events.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        {!compact && (
          <div className="flex flex-wrap items-center gap-1.5 bg-stone-950 p-1.5 rounded-xl border border-stone-800 text-xs shrink-0">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-emerald-900 text-emerald-200 shadow-sm border border-emerald-700/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              All ({activities.length})
            </button>
            <button
              onClick={() => setSelectedFilter('inquiries')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                selectedFilter === 'inquiries'
                  ? 'bg-emerald-900 text-emerald-200 shadow-sm border border-emerald-700/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Inquiries ({activities.filter(a => a.type === 'inquiry_received').length})
            </button>
            <button
              onClick={() => setSelectedFilter('lots')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                selectedFilter === 'lots'
                  ? 'bg-emerald-900 text-emerald-200 shadow-sm border border-emerald-700/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Lots ({activities.filter(a => a.type === 'lot_added').length})
            </button>
            <button
              onClick={() => setSelectedFilter('account')}
              className={`px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                selectedFilter === 'account'
                  ? 'bg-emerald-900 text-emerald-200 shadow-sm border border-emerald-700/40'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Account ({activities.filter(a => ['profile_updated', 'license_uploaded', 'plan_upgraded', 'verification_status'].includes(a.type)).length})
            </button>
          </div>
        )}
      </div>

      {/* Quick Search Bar (when not compact) */}
      {!compact && (
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search activity events..."
            className="w-full bg-stone-950 border border-stone-800 focus:border-emerald-600 rounded-xl pl-9 pr-3 py-1.5 text-xs text-stone-200 placeholder:text-stone-500 outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 text-[10px]"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {/* Activity Timeline List */}
      {displayedActivities.length === 0 ? (
        <div className="p-8 text-center text-xs text-stone-400 bg-stone-950/50 rounded-2xl border border-stone-800/80 space-y-1.5">
          <Clock className="w-6 h-6 text-stone-600 mx-auto" />
          <p className="font-semibold text-stone-300">No activity events found.</p>
          <p className="text-[11px] text-stone-500">
            {searchQuery ? 'Try clearing your search query filter.' : 'Actions performed on your dashboard will appear here in real time.'}
          </p>
        </div>
      ) : (
        <div className="relative pl-3 space-y-4 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-800">
          {displayedActivities.map((act) => {
            const config = getEventTypeConfig(act.type);
            const relativeTimeStr = formatRelativeTime(act.timestamp);

            return (
              <div key={act.id} className="relative flex items-start gap-3 group">
                {/* Timeline Node Bullet */}
                <div className={`relative z-10 w-7 h-7 rounded-full border ${config.nodeBorder} flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110`}>
                  {config.icon}
                </div>

                {/* Activity Details Card */}
                <div className="flex-1 bg-stone-950/80 border border-stone-800/90 hover:border-stone-700 p-3.5 rounded-2xl space-y-2 transition-all shadow-2xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-stone-100 text-xs">{act.title}</span>
                      
                      {/* Color-Coded Event Type Badge */}
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${config.badgeClass}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass} shrink-0`} />
                        <span>{config.label}</span>
                      </span>
                    </div>

                    {/* Human-Readable Relative Timestamp Badge */}
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-stone-900 border border-stone-800 text-[10px] font-mono text-emerald-400 shrink-0">
                      <Clock className="w-3 h-3 text-emerald-400/80" />
                      <span className="font-bold">{relativeTimeStr}</span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-300 leading-relaxed font-normal">
                    {act.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer Info Notice */}
      <div className="pt-3 border-t border-stone-800/60 flex items-center justify-between text-[11px] text-stone-500">
        <span className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Audit Log Synchronized & Read-Only</span>
        </span>
        <span className="font-mono text-[10px]">Real-time feed</span>
      </div>
    </div>
  );
};
