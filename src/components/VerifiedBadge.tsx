import React, { useState } from 'react';
import { ShieldCheck, Sparkles, CheckCircle2, Award } from 'lucide-react';
import { Exporter, VerificationStatus } from '../types';

export interface VerifiedBadgeProps {
  /** Verification status passed directly as verification_status */
  verification_status?: VerificationStatus | string;
  /** Verification status passed as status */
  status?: VerificationStatus | string;
  /** Exporter object to derive verification status and details from */
  exporter?: (Partial<Exporter> & { verification_status?: VerificationStatus | string }) | null;
  /** Size variant */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Visual style archetype */
  variant?: 'emerald' | 'gold' | 'light' | 'dark' | 'pill' | 'compact' | 'official';
  /** Whether to render label text or icon only */
  showLabel?: boolean;
  /** Custom label override */
  label?: string;
  /** Enable interactive hover tooltip popup with license details */
  showTooltip?: boolean;
  /** Custom tooltip text */
  tooltipText?: string;
  /** Whether to render unverified status explicitly instead of hiding */
  showUnverified?: boolean;
  /** Extra CSS classes */
  className?: string;
  /** Click handler */
  onClick?: (e: React.MouseEvent) => void;
}

/**
 * Official Ethiopian Coffee Export Emblem / Checkmark SVG Icon
 * Renders a stylized Ethiopian Coffee bean + leaf shield emblem checkmark badge.
 */
export const EthiopianCoffeeExportCheckmark: React.FC<{ className?: string; color?: string }> = ({ 
  className = "w-4 h-4", 
  color = "currentColor" 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`shrink-0 ${className}`}
    >
      {/* Outer Starburst/Shield Ring */}
      <circle cx="12" cy="12" r="10" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5" />
      {/* Coffee Bean S-Curve emblem accent */}
      <path 
        d="M 12 4 C 8 4 6 7.5 6 12 C 6 16.5 8 20 12 20 C 16 20 18 16.5 18 12 C 18 7.5 16 4 12 4 Z" 
        stroke={color} 
        strokeWidth="1.2" 
        strokeDasharray="1 1"
        fill="none"
      />
      {/* Official Checkmark */}
      <path 
        d="M 8.5 12.5 L 11 15 L 16 8.5" 
        stroke={color} 
        strokeWidth="2.2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
};

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
  verification_status,
  status,
  exporter,
  size = 'md',
  variant = 'emerald',
  showLabel = true,
  label,
  showTooltip = true,
  tooltipText,
  showUnverified = false,
  className = '',
  onClick
}) => {
  const [tooltipOpen, setTooltipOpen] = useState(false);

  // Derive verification status from explicit props or exporter object
  const currentStatus: VerificationStatus | string =
    verification_status ||
    status ||
    exporter?.verification_status ||
    exporter?.verification ||
    'verified';

  // Conditionally render based on status
  if (!showUnverified && (currentStatus === 'unverified' || currentStatus === 'rejected')) {
    return null;
  }

  const isPending = currentStatus === 'pending';
  const isVerified = currentStatus === 'verified' || currentStatus === 'approved';
  const isUnverified = currentStatus === 'unverified' || currentStatus === 'rejected';

  // Label resolving
  const displayLabel = label || (
    isPending 
      ? 'Verification Pending' 
      : isUnverified 
      ? 'Unverified Exporter' 
      : 'Official ECTA Verified'
  );

  // Size configurations adhering to exact design tokens
  const sizeConfigs = {
    xs: {
      container: 'px-1.5 py-0.5 text-[10px] gap-1',
      icon: 'w-3 h-3',
      text: 'text-[10px]'
    },
    sm: {
      container: 'px-2 py-0.5 text-xs gap-1',
      icon: 'w-3.5 h-3.5',
      text: 'text-xs'
    },
    md: {
      container: 'px-2.5 py-1 text-xs gap-1.5',
      icon: 'w-4 h-4',
      text: 'text-xs'
    },
    lg: {
      container: 'px-3.5 py-1.5 text-sm gap-2',
      icon: 'w-5 h-5',
      text: 'text-sm'
    }
  };

  const cfg = sizeConfigs[size];

  // Variant styling configurations using platform design tokens (#1B3316, #38622B, #DCE6D2, #E5EDE0)
  const variantStyles = {
    emerald: isPending
      ? 'bg-amber-950/80 text-amber-300 border border-amber-500/40 shadow-xs hover:border-amber-400'
      : isUnverified
      ? 'bg-stone-900/80 text-stone-400 border border-stone-700'
      : 'bg-[#1B3316] text-[#E5EDE0] border border-[#38622B] shadow-xs hover:border-emerald-400/60',
    gold: isPending
      ? 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
      : isUnverified
      ? 'bg-stone-900/80 text-stone-400 border border-stone-700'
      : 'bg-gradient-to-r from-amber-950/90 via-amber-900/90 to-amber-950/90 text-amber-200 border border-amber-400/60 shadow-md hover:border-amber-300',
    light: isPending
      ? 'bg-amber-50 text-amber-900 border border-amber-300'
      : isUnverified
      ? 'bg-stone-100 text-stone-600 border border-stone-300'
      : 'bg-[#E5EDE0] text-[#1B3316] border border-[#B8D1A8] hover:border-[#38622B] hover:bg-[#DCE6D2]',
    dark: isPending
      ? 'bg-stone-900 text-amber-300 border border-amber-600/40'
      : isUnverified
      ? 'bg-stone-900 text-stone-500 border border-stone-800'
      : 'bg-stone-900/90 text-emerald-300 border border-emerald-500/40 hover:border-emerald-400',
    pill: isPending
      ? 'bg-amber-100 text-amber-900 border border-amber-300'
      : isUnverified
      ? 'bg-stone-200 text-stone-700 border border-stone-300'
      : 'bg-[#38622B] text-white border border-[#2B4F21] shadow-xs hover:bg-[#2B4F21]',
    compact: isPending
      ? 'p-1 rounded-full bg-amber-950 text-amber-400 border border-amber-500/40'
      : isUnverified
      ? 'p-1 rounded-full bg-stone-800 text-stone-400 border border-stone-700'
      : 'p-1 rounded-full bg-[#1B3316] text-emerald-400 border border-[#38622B] shadow-xs',
    official: isPending
      ? 'bg-amber-950/90 text-amber-200 border border-amber-400/60 shadow-md'
      : isUnverified
      ? 'bg-stone-900 text-stone-400 border border-stone-700'
      : 'bg-gradient-to-r from-[#1B3316] via-[#24421E] to-[#1B3316] text-amber-200 border border-amber-400/60 shadow-md ring-1 ring-amber-400/30'
  };

  const licenseNo = exporter?.license_no;

  const defaultTooltipText =
    tooltipText ||
    (isPending
      ? 'ECTA license document uploaded & enqueued for Ethiopian Coffee & Tea Authority audit review.'
      : isUnverified
      ? 'Exporter profile pending official ECTA documentation & license audit submission.'
      : `Official Ethiopian Coffee & Tea Authority (ECTA) License Verified Exporter ${
          licenseNo ? `(#${licenseNo})` : ''
        }. Authenticated green coffee export license.`);

  return (
    <div className="relative inline-flex items-center group">
      <div
        onClick={onClick}
        onMouseEnter={() => showTooltip && setTooltipOpen(true)}
        onMouseLeave={() => showTooltip && setTooltipOpen(false)}
        className={`inline-flex items-center rounded-full font-bold transition-all duration-200 select-none cursor-default whitespace-nowrap ${
          variant === 'compact' ? 'p-1 rounded-full' : cfg.container
        } ${variantStyles[variant]} ${className}`}
      >
        {variant === 'official' || variant === 'gold' ? (
          <EthiopianCoffeeExportCheckmark 
            className={`${cfg.icon} ${isPending ? 'text-amber-400 animate-pulse' : 'text-amber-300'}`} 
          />
        ) : (
          <ShieldCheck
            className={`${cfg.icon} ${
              isPending ? 'text-amber-400 animate-pulse' : isUnverified ? 'text-stone-400' : 'text-emerald-400 shrink-0'
            }`}
          />
        )}

        {showLabel && variant !== 'compact' && (
          <span className={`tracking-tight font-medium ${cfg.text}`}>
            {displayLabel}
          </span>
        )}
      </div>

      {/* Interactive Floating Micro Tooltip */}
      {showTooltip && tooltipOpen && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 w-64 p-3 bg-stone-950 text-stone-100 border border-emerald-600/40 rounded-2xl shadow-2xl text-xs space-y-1.5 pointer-events-none animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center gap-1.5 text-amber-300 font-bold text-[11px]">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {isPending 
                ? 'ECTA Audit in Progress' 
                : isUnverified 
                ? 'Unverified Exporter' 
                : 'Official Ethiopian Coffee Export Certified'}
            </span>
          </div>
          <p className="text-[11px] text-stone-300 leading-snug">
            {defaultTooltipText}
          </p>
          {licenseNo && (
            <div className="pt-1 border-t border-stone-800 flex items-center justify-between text-[10px] text-stone-400 font-mono">
              <span>ECTA License #:</span>
              <span className="font-bold text-amber-300">{licenseNo}</span>
            </div>
          )}
          {/* Tooltip caret */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-stone-950" />
        </div>
      )}
    </div>
  );
};
