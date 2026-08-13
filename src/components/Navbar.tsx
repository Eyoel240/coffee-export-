import React, { useState, useEffect } from 'react';
import { 
  Coffee, Globe, Menu, X, PlusCircle, LayoutDashboard, 
  ShieldCheck, ChevronDown, UserCheck, Sparkles
} from 'lucide-react';
import { AuthUser, UserRole } from '../types';

interface NavbarProps {
  currentRoute: string;
  navigate: (route: string) => void;
  darkMode?: boolean;
  setDarkMode?: (val: boolean) => void;
  currentUser?: AuthUser;
  onSwitchUserRole?: (role: UserRole) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  navigate,
  currentUser,
  onSwitchUserRole
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: 'Home', route: '/' },
    { label: 'Exporters', route: '/exporters' },
    { label: 'Regions', route: '/regions/yirgacheffe' },
    { label: 'Buyer Reviews', route: '/testimonials' },
    { label: 'Content Hub', route: '/learn' },
    { label: 'Bulk RFQ', route: '/rfq' },
    { label: 'For Exporters', route: '/for-exporters' },
  ];

  const rolesList: { role: UserRole; label: string; badge: string; desc: string }[] = [
    { role: 'super_admin', label: 'Super Admin', badge: 'Admin', desc: 'Full ECTA Platform Management' },
    { role: 'author_exporter', label: 'Exporter Admin', badge: 'Exporter', desc: 'Manage Listings & RFQs' },
    { role: 'content_editor', label: 'Content Editor', badge: 'Editor', desc: 'Manage Articles & Media' }
  ];

  return (
    <header className="sticky top-0 z-50 pt-2 sm:pt-3 pb-2 px-3 sm:px-6 transition-all">
      {/* Main Glassmorphic Pill Header */}
      <div 
        className={`max-w-7xl mx-auto transition-all duration-300 rounded-2xl md:rounded-full px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between shadow-md border ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md border-[#C5D8B8] shadow-lg' 
            : 'bg-white/90 backdrop-blur-sm border-[#DCE6D2]'
        }`}
      >
        {/* Brand Logo & Emblem */}
        <button
          onClick={() => {
            navigate('/');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer focus:outline-none shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#38622B] text-white flex items-center justify-center font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
            <Coffee className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base sm:text-lg lg:text-xl tracking-tight text-[#1E3A16] font-serif leading-none flex items-center gap-1">
              Ethiopian<span className="text-[#38622B]">Coffee</span>
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-wider text-[#6E8765] uppercase leading-tight hidden xs:inline-block">
              ECTA Verified Directory
            </span>
          </div>
        </button>

        {/* Desktop Nav Links (Visible LG+) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {navItems.map(item => {
            const isActive = item.route === '/' 
              ? currentRoute === '/' 
              : currentRoute === item.route || currentRoute.startsWith(item.route + '/');
            return (
              <button
                key={item.route}
                onClick={() => navigate(item.route)}
                className={`px-3 xl:px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#E5EDE0] text-[#2B4F21] shadow-xs'
                    : 'text-[#3B5433] hover:text-[#1E3A16] hover:bg-[#F2F6EF]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions & Role Switcher */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Amharic Guide Switcher */}
          <button
            onClick={() => navigate('/for-exporters/am')}
            title="Amharic version (አማርኛ)"
            className="px-2.5 py-1.5 rounded-full text-[11px] font-bold text-[#38622B] bg-[#E8EFE5] hover:bg-[#DCFAF2] transition-colors flex items-center gap-1 cursor-pointer border border-[#D0E0C7]"
          >
            <Globe className="w-3.5 h-3.5 text-[#38622B]" />
            <span>አማርኛ</span>
          </button>

          {/* Role Switcher Pill Dropdown */}
          {currentUser && onSwitchUserRole && (
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#F2F6EF] border border-[#DCE6D2] hover:bg-[#E5EDE0] text-[#1B3316] transition-all flex items-center gap-1.5 cursor-pointer"
                title="Switch Active Testing Role"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#38622B]" />
                <span className="capitalize">{currentUser.role.replace('_', ' ')}</span>
                <ChevronDown className="w-3 h-3 text-stone-500" />
              </button>

              {roleDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-60 bg-white rounded-2xl border border-[#DCE6D2] shadow-2xl p-2 z-50 space-y-1 animate-in fade-in zoom-in-95 duration-150"
                  onMouseLeave={() => setRoleDropdownOpen(false)}
                >
                  <div className="px-3 py-1.5 border-b border-[#E0E8D7] flex items-center justify-between text-[10px] font-bold text-[#6E8765] uppercase">
                    <span>Active User Role</span>
                    <Sparkles className="w-3 h-3 text-amber-500" />
                  </div>
                  {rolesList.map(r => (
                    <button
                      key={r.role}
                      onClick={() => {
                        onSwitchUserRole(r.role);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        currentUser.role === r.role
                          ? 'bg-[#E5EDE0] font-extrabold text-[#1B3316]'
                          : 'hover:bg-[#F2F6EF] text-stone-700'
                      }`}
                    >
                      <div>
                        <div className="font-bold">{r.label}</div>
                        <div className="text-[10px] text-stone-500 font-normal">{r.desc}</div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded-md bg-[#38622B]/10 text-[#38622B] text-[10px] font-bold">
                        {r.badge}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Exporter Portal Link */}
          <button
            onClick={() => navigate('/dashboard')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              currentRoute === '/dashboard'
                ? 'bg-[#38622B] text-white shadow-xs'
                : 'bg-[#F2F6EF] text-[#38622B] hover:bg-[#E5EDE0]'
            }`}
            title="Exporter Portal"
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Exporter</span>
          </button>

          {/* Admin Control Portal Link */}
          <button
            onClick={() => navigate('/admin')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              currentRoute === '/admin'
                ? 'bg-[#1B3316] text-white shadow-xs'
                : 'bg-[#E5EDE0] text-[#1B3316] hover:bg-[#D4E2CC]'
            }`}
            title="Admin Portal"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Admin</span>
          </button>

          {/* Primary Action Button */}
          <button
            onClick={() => navigate('/onboarding')}
            className="px-4 py-2 rounded-full text-xs font-bold bg-[#38622B] hover:bg-[#2B4F21] text-white shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>List Company</span>
          </button>
        </div>

        {/* Mobile & Tablet Right Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => navigate('/for-exporters/am')}
            className="p-2 rounded-full bg-[#E8EFE5] text-[#38622B] text-xs font-bold flex items-center gap-1"
            title="Amharic version"
          >
            <Globe className="w-4 h-4 text-[#38622B]" />
            <span className="text-[11px] hidden xs:inline">አማርኛ</span>
          </button>

          <button
            onClick={() => navigate('/onboarding')}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#38622B] text-white flex items-center gap-1 shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">List Company</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#2B4F21] hover:bg-[#E5EDE0] rounded-full transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 lg:hidden animate-in fade-in duration-200"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed top-16 inset-x-3 sm:inset-x-6 z-50 lg:hidden max-h-[85vh] overflow-y-auto bg-white rounded-3xl border border-[#DCE6D2] p-5 shadow-2xl space-y-4 animate-in slide-in-from-top-4 duration-200">
          
          {/* Main Route Navigation Links */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider px-3 block mb-1">
              Directory Navigation
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {navItems.map(item => (
                <button
                  key={item.route}
                  onClick={() => {
                    navigate(item.route);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-2xl font-bold text-xs transition-colors flex items-center justify-between cursor-pointer min-h-[44px] ${
                    currentRoute === item.route
                      ? 'bg-[#E5EDE0] text-[#2B4F21] shadow-xs'
                      : 'text-[#3B5433] hover:bg-[#F2F6EF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {currentRoute === item.route && (
                    <span className="w-2 h-2 rounded-full bg-[#38622B]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Portals Section */}
          <div className="pt-3 border-t border-[#E0E8D7] space-y-2">
            <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider px-1 block">
              Access Portals
            </span>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  navigate('/dashboard');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-3 rounded-2xl text-xs font-bold bg-[#F2F6EF] text-[#2B4F21] border border-[#DCE6D2] flex items-center justify-center gap-2 min-h-[44px]"
              >
                <LayoutDashboard className="w-4 h-4 text-[#38622B]" />
                <span>Exporter Portal</span>
              </button>

              <button
                onClick={() => {
                  navigate('/admin');
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-3 rounded-2xl text-xs font-bold bg-[#E5EDE0] text-[#1B3316] border border-[#C2D8B4] flex items-center justify-center gap-2 min-h-[44px]"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Admin Portal</span>
              </button>
            </div>
          </div>

          {/* Role Switcher in Mobile Drawer */}
          {currentUser && onSwitchUserRole && (
            <div className="pt-3 border-t border-[#E0E8D7] space-y-2">
              <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider px-1 block">
                Testing User Role
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {rolesList.map(r => (
                  <button
                    key={r.role}
                    onClick={() => {
                      onSwitchUserRole(r.role);
                    }}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition-all text-center border cursor-pointer ${
                      currentUser.role === r.role
                        ? 'bg-[#38622B] text-white border-[#38622B] shadow-xs'
                        : 'bg-[#F2F6EF] text-[#1B3316] border-[#DCE6D2]'
                    }`}
                  >
                    {r.badge}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary Call to Action */}
          <div className="pt-2">
            <button
              onClick={() => {
                navigate('/onboarding');
                setMobileMenuOpen(false);
              }}
              className="w-full py-3.5 rounded-2xl text-xs font-bold bg-[#38622B] text-white flex items-center justify-center gap-2 shadow-md min-h-[48px]"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List Your Coffee Export Company (Free)</span>
            </button>
          </div>

        </div>
      )}
    </header>
  );
};
