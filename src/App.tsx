import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { InquiryModal } from './components/InquiryModal';

// Views
import { HomeView } from './views/HomeView';
import { DirectoryView } from './views/DirectoryView';
import { ExporterProfileView } from './views/ExporterProfileView';
import { RegionLandingView } from './views/RegionLandingView';
import { ComboLandingView } from './views/ComboLandingView';
import { LearnView } from './views/LearnView';
import { ArticleDetailView } from './views/ArticleDetailView';
import { TestimonialsView } from './views/TestimonialsView';
import { RfqView } from './views/RfqView';
import { ForExportersView } from './views/ForExportersView';
import { OnboardingWizard } from './views/OnboardingWizard';
import { ExporterDashboard } from './views/ExporterDashboard';
import { AdminPortal } from './views/AdminPortal';
import { RoleGuard, withRoleGuard } from './components/RoleGuard';

// Data & Types
import { Exporter, CoffeeLot, Article, Inquiry, AdminAuditLog, SiteConfig, AuthUser, UserRole } from './types';
import { INITIAL_EXPORTERS, INITIAL_LOTS, INITIAL_ARTICLES, INITIAL_INQUIRIES, INITIAL_AUDIT_LOGS, INITIAL_SITE_CONFIG, INITIAL_USERS } from './data/mockData';

export function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [darkMode, setDarkMode] = useState(false);

  // Core Data State initialized with mockData, updated via API
  const [exporters, setExporters] = useState<Exporter[]>(INITIAL_EXPORTERS);
  const [lots, setLots] = useState<CoffeeLot[]>(INITIAL_LOTS);
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [inquiries, setInquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(INITIAL_AUDIT_LOGS);
  const [siteConfig, setSiteConfig] = useState<SiteConfig | null>(INITIAL_SITE_CONFIG);
  const [users, setUsers] = useState<AuthUser[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<AuthUser>(INITIAL_USERS[0]); // Default Super Admin

  // Inquiry Modal State
  const [inquiryModalExporter, setInquiryModalExporter] = useState<Exporter | null>(null);
  const [prefilledProduct, setPrefilledProduct] = useState<string>('');

  // Sync route changes with window browser history
  const navigate = (route: string) => {
    setCurrentRoute(route);
    window.history.pushState({}, '', route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Fetch initial data from server API
  useEffect(() => {
    async function loadInitialData() {
      try {
        const [expRes, artRes, configRes, userRes] = await Promise.all([
          fetch('/api/exporters'),
          fetch('/api/articles'),
          fetch('/api/site-config'),
          fetch('/api/auth/users')
        ]);

        if (expRes.ok) {
          const data = await expRes.json();
          if (Array.isArray(data) && data.length > 0) setExporters(data);
        }

        if (artRes.ok) {
          const data = await artRes.json();
          if (Array.isArray(data) && data.length > 0) setArticles(data);
        }

        if (configRes.ok) {
          const data = await configRes.json();
          if (data && data.hero) setSiteConfig(data);
        }

        if (userRes.ok) {
          const data = await userRes.json();
          if (Array.isArray(data) && data.length > 0) setUsers(data);
        }
      } catch (err) {
        console.log('Using local state cache for initial load');
      }
    }
    loadInitialData();
  }, []);

  const handleSwitchUserRole = (newRole: UserRole) => {
    const matchedUser = users.find(u => u.role === newRole) || {
      id: `usr_${Date.now()}`,
      email: `${newRole}@ethiopiancoffeeexport.com`,
      name: `Test ${newRole.replace('_', ' ')}`,
      role: newRole
    };
    setCurrentUser(matchedUser);
  };

  const handleUpdateSiteConfig = async (configUpdates: Partial<SiteConfig>) => {
    try {
      const res = await fetch('/api/site-config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentUser.role,
          'x-user-name': currentUser.name,
          'x-user-email': currentUser.email
        },
        body: JSON.stringify(configUpdates)
      });

      if (res.ok) {
        const updated = await res.json();
        setSiteConfig(updated);
      } else {
        setSiteConfig(prev => prev ? { ...prev, ...configUpdates } : null);
      }
    } catch (err) {
      setSiteConfig(prev => prev ? { ...prev, ...configUpdates } : null);
    }
  };

  const handleSaveArticle = async (art: Article) => {
    try {
      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentUser.role,
          'x-user-name': currentUser.name,
          'x-user-email': currentUser.email
        },
        body: JSON.stringify(art)
      });

      if (res.ok) {
        const saved = await res.json();
        setArticles(prev => {
          const existing = prev.findIndex(a => a.id === saved.id);
          if (existing >= 0) {
            const copy = [...prev];
            copy[existing] = saved;
            return copy;
          }
          return [saved, ...prev];
        });
      } else {
        setArticles(prev => {
          const existing = prev.findIndex(a => a.id === art.id);
          if (existing >= 0) {
            const copy = [...prev];
            copy[existing] = art;
            return copy;
          }
          return [art, ...prev];
        });
      }
    } catch (err) {
      setArticles(prev => [art, ...prev]);
    }
  };

  const handleDeleteArticle = async (articleId: string) => {
    try {
      await fetch(`/api/articles?id=${articleId}`, {
        method: 'DELETE',
        headers: {
          'x-user-role': currentUser.role,
          'x-user-name': currentUser.name,
          'x-user-email': currentUser.email
        }
      });
      setArticles(prev => prev.filter(a => a.id !== articleId));
    } catch (err) {
      setArticles(prev => prev.filter(a => a.id !== articleId));
    }
  };

  const handleUpdateUserRole = async (userId: string, newRole: UserRole) => {
    try {
      const res = await fetch('/api/admin/users/role', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentUser.role,
          'x-user-email': currentUser.email,
          'x-user-name': currentUser.name
        },
        body: JSON.stringify({ userId, newRole })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.user) {
          setUsers(prev => prev.map(u => u.id === userId ? data.user : u));
        } else {
          setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
        }
      } else {
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
      }
    } catch (err) {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    }
  };

  const handleOpenInquiry = (exporter: Exporter, product: string = '') => {
    setInquiryModalExporter(exporter);
    setPrefilledProduct(product);
  };

  const handleAddLot = (newLotData: Partial<CoffeeLot>) => {
    const createdLot: CoffeeLot = {
      id: `lot_${Date.now()}`,
      exporter_id: newLotData.exporter_id || exporters[0].id,
      name: newLotData.name || 'New Coffee Lot',
      region: newLotData.region || 'Yirgacheffe',
      process: newLotData.process || 'washed',
      grade: newLotData.grade || '1',
      variety: 'Kurume / 74110 Heirloom',
      altitude_m: 2000,
      format: newLotData.format || 'green',
      min_order: newLotData.min_order || '1 Container',
      availability: newLotData.availability || 'Crop 2026',
      description: newLotData.description || 'Specialty harvest green coffee lot.',
      created_at: new Date().toISOString()
    };
    setLots(prev => [createdLot, ...prev]);
  };

  const handleUpdatePlan = (plan: 'free' | 'standard' | 'verified') => {
    setExporters(prev =>
      prev.map(e => e.id === 'exp_001' || e.id === 'exp-1' ? { ...e, plan, verification: plan === 'verified' ? 'verified' : e.verification } : e)
    );
  };

  const handleApplyVerificationRequest = (exporterId: string, licenseNo: string, docPath: string) => {
    setExporters(prev =>
      prev.map(e => (e.id === exporterId || e.id === 'exp-1' || e.id === 'exp_001') ? {
        ...e,
        verification: 'pending',
        license_no: licenseNo,
        license_doc_path: docPath,
        updated_at: new Date().toISOString()
      } : e)
    );
    const newLog: AdminAuditLog = {
      id: Date.now(),
      admin_email: currentUser.email || 'exporter@ethiopiancoffeeexport.com',
      action: 'request_verification',
      target_id: exporterId,
      detail: `Verification request submitted with license #${licenseNo} (Doc: ${docPath})`,
      created_at: new Date().toISOString()
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleOnboardingComplete = (newExporter: Exporter) => {
    setExporters(prev => [newExporter, ...prev]);
  };

  const handleApproveExporter = async (exporterId: string) => {
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentUser.role,
          'x-user-email': currentUser.email,
          'x-user-name': currentUser.name
        },
        body: JSON.stringify({
          exporter_id: exporterId,
          action: 'approve_profile',
          admin_email: currentUser.email
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.exporter) {
          setExporters(prev => prev.map(e => e.id === exporterId ? data.exporter : e));
        }
        if (data.log) {
          setAuditLogs(prev => [data.log, ...prev]);
        }
      } else {
        setExporters(prev =>
          prev.map(e => e.id === exporterId ? { ...e, profile_approved: true, verification: 'verified', plan: 'verified' } : e)
        );
      }
    } catch (err) {
      setExporters(prev =>
        prev.map(e => e.id === exporterId ? { ...e, profile_approved: true, verification: 'verified', plan: 'verified' } : e)
      );
    }
  };

  const handleRejectExporter = async (exporterId: string) => {
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentUser.role,
          'x-user-email': currentUser.email,
          'x-user-name': currentUser.name
        },
        body: JSON.stringify({
          exporter_id: exporterId,
          action: 'reject',
          admin_email: currentUser.email
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.exporter) {
          setExporters(prev => prev.map(e => e.id === exporterId ? data.exporter : e));
        }
        if (data.log) {
          setAuditLogs(prev => [data.log, ...prev]);
        }
      } else {
        setExporters(prev =>
          prev.map(e => e.id === exporterId ? { ...e, verification: 'rejected' } : e)
        );
      }
    } catch (err) {
      setExporters(prev =>
        prev.map(e => e.id === exporterId ? { ...e, verification: 'rejected' } : e)
      );
    }
  };

  const handleToggleVerificationBadge = async (exporterId: string) => {
    try {
      const res = await fetch('/api/admin/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-role': currentUser.role,
          'x-user-email': currentUser.email,
          'x-user-name': currentUser.name
        },
        body: JSON.stringify({
          exporter_id: exporterId,
          action: 'toggle_badge',
          admin_email: currentUser.email
        })
      });

      if (res.ok) {
        const data = await res.json();
        if (data.exporter) {
          setExporters(prev => prev.map(e => e.id === exporterId ? data.exporter : e));
        }
        if (data.log) {
          setAuditLogs(prev => [data.log, ...prev]);
        }
      } else {
        setExporters(prev =>
          prev.map(e => e.id === exporterId ? {
            ...e,
            verification: e.verification === 'verified' ? 'unverified' : 'verified'
          } : e)
        );
      }
    } catch (err) {
      setExporters(prev =>
        prev.map(e => e.id === exporterId ? {
          ...e,
          verification: e.verification === 'verified' ? 'unverified' : 'verified'
        } : e)
      );
    }
  };

  const handleAddArticle = (newArt: Article) => {
    setArticles(prev => [newArt, ...prev]);
  };

  // Route Resolver logic
  const renderCurrentView = () => {
    // 1. Home
    if (currentRoute === '/') {
      return (
        <HomeView
          exporters={exporters}
          articles={articles}
          siteConfig={siteConfig}
          navigate={navigate}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    // 2. Directory
    if (currentRoute === '/exporters' || currentRoute.startsWith('/exporters?')) {
      const urlParams = new URLSearchParams(window.location.search);
      return (
        <DirectoryView
          exporters={exporters}
          navigate={navigate}
          onOpenInquiry={handleOpenInquiry}
          initialSearch={urlParams.get('search') || ''}
          initialRegion={urlParams.get('region') || ''}
        />
      );
    }

    // 3. Exporter Single Profile
    if (currentRoute.startsWith('/exporters/')) {
      const slug = currentRoute.replace('/exporters/', '').split('?')[0];
      const matchedExporter = exporters.find(e => e.slug === slug) || exporters[0];
      const matchedLots = lots.filter(l => l.exporter_id === matchedExporter.id);
      return (
        <ExporterProfileView
          exporter={matchedExporter}
          lots={matchedLots}
          navigate={navigate}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    // 4. Region Landing
    if (currentRoute.startsWith('/regions/')) {
      const regionSlug = currentRoute.replace('/regions/', '');
      return (
        <RegionLandingView
          regionSlug={regionSlug}
          exporters={exporters}
          navigate={navigate}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    // 5. Specialty Programmatic Combo Page
    if (currentRoute.startsWith('/coffee/')) {
      const comboSlug = currentRoute.replace('/coffee/', '');
      return (
        <ComboLandingView
          comboSlug={comboSlug}
          exporters={exporters}
          navigate={navigate}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    // 6. Learn / Content Hub Index
    if (currentRoute === '/learn') {
      return (
        <LearnView
          articles={articles}
          navigate={navigate}
        />
      );
    }

    // 7. Article Detail Page
    if (currentRoute.startsWith('/learn/')) {
      const articleSlug = currentRoute.replace('/learn/', '');
      const matchedArticle = articles.find(a => a.slug === articleSlug) || articles[0];
      return (
        <ArticleDetailView
          article={matchedArticle}
          navigate={navigate}
        />
      );
    }

    // 8. Testimonials & Buyer Reviews Page
    if (currentRoute === '/testimonials') {
      return (
        <TestimonialsView
          navigate={navigate}
          onOpenInquiry={handleOpenInquiry}
        />
      );
    }

    // 9. RFQ Sourcing
    if (currentRoute === '/rfq') {
      return <RfqView navigate={navigate} />;
    }

    // 9. For Exporters (EN)
    if (currentRoute === '/for-exporters') {
      return <ForExportersView navigate={navigate} isAmharic={false} />;
    }

    // 10. For Exporters (Amharic)
    if (currentRoute === '/for-exporters/am') {
      return <ForExportersView navigate={navigate} isAmharic={true} />;
    }

    // 11. Onboarding Wizard
    if (currentRoute === '/onboarding') {
      return (
        <OnboardingWizard
          navigate={navigate}
          onComplete={handleOnboardingComplete}
        />
      );
    }

    // 12. Exporter Dashboard Portal
    if (currentRoute === '/dashboard') {
      const myExporter = exporters[0]; // Active session exporter
      const myLots = lots.filter(l => l.exporter_id === myExporter.id);
      return (
        <RoleGuard
          allowedRoles={['exporter', 'author_exporter', 'super_admin']}
          currentUser={currentUser}
          onSwitchUserRole={handleSwitchUserRole}
          navigate={navigate}
          title="Exporter Portal Access Restricted"
          description="This dashboard is reserved for ECTA-licensed Ethiopian Exporters and Super Administrators."
        >
          <ExporterDashboard
            exporter={myExporter}
            lots={myLots}
            inquiries={inquiries}
            navigate={navigate}
            onAddLot={handleAddLot}
            onUpdatePlan={handleUpdatePlan}
            onApplyVerificationRequest={handleApplyVerificationRequest}
          />
        </RoleGuard>
      );
    }

    // 13. Admin Control Portal
    if (currentRoute === '/admin') {
      return (
        <RoleGuard
          allowedRoles={['admin', 'super_admin', 'content_editor']}
          currentUser={currentUser}
          onSwitchUserRole={handleSwitchUserRole}
          navigate={navigate}
          title="Admin Control Center Access Restricted"
          description="Access to site media, blog CMS, and platform verifications requires Admin or Content Editor privileges."
        >
          <AdminPortal
            exporters={exporters}
            articles={articles}
            auditLogs={auditLogs}
            siteConfig={siteConfig}
            users={users}
            currentUser={currentUser}
            onSwitchUserRole={handleSwitchUserRole}
            onApproveExporter={handleApproveExporter}
            onRejectExporter={handleRejectExporter}
            onToggleVerificationBadge={handleToggleVerificationBadge}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onUpdateSiteConfig={handleUpdateSiteConfig}
            onUpdateUserRole={handleUpdateUserRole}
          />
        </RoleGuard>
      );
    }

    // Fallback to Home
    return (
      <HomeView
        exporters={exporters}
        articles={articles}
        siteConfig={siteConfig}
        navigate={navigate}
        onOpenInquiry={handleOpenInquiry}
      />
    );
  };

  return (
    <div className={`min-h-screen font-sans antialiased selection:bg-[#38622B] selection:text-white transition-colors duration-200 ${
      darkMode ? 'bg-[#12230F] text-stone-100' : 'bg-[#F2F6EF] text-[#1B3316]'
    }`}>
      <Navbar
        currentRoute={currentRoute}
        navigate={navigate}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentUser={currentUser}
        onSwitchUserRole={handleSwitchUserRole}
      />

      <main className="min-h-[calc(100vh-16rem)]">
        {renderCurrentView()}
      </main>

      <Footer navigate={navigate} />

      {/* Global B2B Inquiry Modal */}
      {inquiryModalExporter && (
        <InquiryModal
          isOpen={Boolean(inquiryModalExporter)}
          onClose={() => setInquiryModalExporter(null)}
          exporter={inquiryModalExporter}
          prefilledProduct={prefilledProduct}
        />
      )}
    </div>
  );
}
export default App;
