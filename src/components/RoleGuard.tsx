import React from 'react';
import { ShieldAlert, Key, UserCheck, Lock, ArrowLeft, RefreshCw, Sparkles, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { AuthUser, UserRole } from '../types';

export type AllowedRole = UserRole | 'admin' | 'editor' | 'exporter' | 'all';

export interface RoleGuardProps {
  currentUser?: AuthUser | null;
  allowedRoles: AllowedRole[];
  children?: React.ReactNode;
  fallbackRoute?: string;
  navigate?: (route: string) => void;
  onSwitchUserRole?: (role: UserRole) => void;
  title?: string;
  description?: string;
}

/**
 * Normalizes generic role aliases to system UserRoles
 */
export function isRoleAllowed(userRole?: UserRole, allowedRoles: AllowedRole[] = []): boolean {
  if (!userRole) return false;
  if (allowedRoles.includes('all')) return true;

  return allowedRoles.some(role => {
    if (role === userRole) return true;
    if (role === 'admin' && userRole === 'super_admin') return true;
    if (role === 'editor' && (userRole === 'content_editor' || userRole === 'super_admin')) return true;
    if (role === 'exporter' && (userRole === 'author_exporter' || userRole === 'super_admin')) return true;
    return false;
  });
}

/**
 * RoleGuard Component
 * Wraps sensitive dashboard views and restricts access based on authenticated user session role.
 */
export const RoleGuard: React.FC<RoleGuardProps> = ({
  currentUser,
  allowedRoles,
  children,
  navigate,
  onSwitchUserRole,
  title = "Access Restricted — Role Authorization Required",
  description = "This dashboard section requires elevated role privileges. Switch roles below or navigate back to the main portal."
}) => {
  const userRole = currentUser?.role;
  const hasAccess = isRoleAllowed(userRole, allowedRoles);

  if (hasAccess) {
    return <>{children}</>;
  }

  // Access Denied State UI
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white rounded-[32px] border border-[#DCE6D2] p-8 sm:p-12 shadow-xl space-y-8 text-center relative overflow-hidden">
        {/* Background Decorative Accent */}
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#E5EDE0]/50 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-emerald-100/50 blur-3xl pointer-events-none" />

        {/* Top Icon Badge */}
        <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shadow-inner">
          <ShieldAlert className="w-8 h-8" />
        </div>

        {/* Header Text */}
        <div className="space-y-3 max-w-xl mx-auto">
          <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 border border-rose-200">
            <Lock className="w-3.5 h-3.5" />
            <span>Authorization Guard</span>
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#1B3316] tracking-tight">
            {title}
          </h2>

          <p className="text-xs sm:text-sm text-[#4B6B40] leading-relaxed">
            {description}
          </p>
        </div>

        {/* Current Role vs Required Roles Info Box */}
        <div className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-2xl p-6 max-w-lg mx-auto text-left text-xs space-y-3 shadow-inner">
          <div className="flex items-center justify-between border-b border-[#DCE6D2] pb-3">
            <span className="text-[#527048] font-medium">Your Active Session Role:</span>
            <span className="px-3 py-1 rounded-full bg-[#1B3316] text-white font-bold font-mono text-[11px] uppercase">
              {currentUser?.role ? currentUser.role.replace('_', ' ') : 'Unauthenticated'}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#527048] font-medium">Required Role Privileges:</span>
            <div className="flex flex-wrap gap-1.5 justify-end">
              {allowedRoles.map(r => (
                <span key={r} className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold font-mono text-[10px] uppercase border border-emerald-300">
                  {r.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Role Simulator Action Box for Quick Testing */}
        {onSwitchUserRole && (
          <div className="bg-[#1B3316] text-white rounded-2xl p-6 max-w-lg mx-auto space-y-3 text-left">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Simulate Authorized Role Session:</span>
              </span>
            </div>

            <p className="text-[11px] text-stone-300 leading-normal">
              Click below to switch your active session role to an authorized profile and unlock this view:
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => onSwitchUserRole('super_admin')}
                className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Switch to Super Admin</span>
              </button>

              <button
                onClick={() => onSwitchUserRole('author_exporter')}
                className="px-3.5 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-stone-950 font-extrabold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
              >
                <UserCheck className="w-4 h-4" />
                <span>Switch to Exporter Author</span>
              </button>

              <button
                onClick={() => onSwitchUserRole('content_editor')}
                className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-md"
              >
                <Key className="w-4 h-4" />
                <span>Switch to Content Editor</span>
              </button>
            </div>
          </div>
        )}

        {/* Navigation Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {navigate && (
            <>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs transition-all cursor-pointer flex items-center gap-2 shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Homepage</span>
              </button>

              <button
                onClick={() => navigate('/exporters')}
                className="px-5 py-2.5 rounded-full bg-[#E5EDE0] hover:bg-[#D4E2CC] text-[#1B3316] font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <LayoutDashboard className="w-4 h-4 text-[#38622B]" />
                <span>Browse Exporters</span>
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};

/**
 * Higher-Order Component (HOC) version of RoleGuard
 * Example usage:
 * const ProtectedAdminPortal = withRoleGuard(AdminPortal, ['admin', 'super_admin']);
 */
export function withRoleGuard<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  allowedRoles: AllowedRole[],
  guardOptions?: Partial<Omit<RoleGuardProps, 'allowedRoles' | 'children'>>
) {
  const ComponentWithRoleGuard: React.FC<P & { currentUser?: AuthUser; onSwitchUserRole?: (role: UserRole) => void; navigate?: (route: string) => void }> = (props) => {
    const { currentUser, onSwitchUserRole, navigate, ...componentProps } = props;

    return (
      <RoleGuard
        allowedRoles={allowedRoles}
        currentUser={currentUser}
        onSwitchUserRole={onSwitchUserRole}
        navigate={navigate}
        {...guardOptions}
      >
        <WrappedComponent {...(componentProps as P)} />
      </RoleGuard>
    );
  };

  ComponentWithRoleGuard.displayName = `WithRoleGuard(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;
  return ComponentWithRoleGuard;
}
