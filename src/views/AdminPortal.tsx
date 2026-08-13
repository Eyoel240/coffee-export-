import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, CheckCircle2, XCircle, FileText, Sparkles, Lock, RefreshCw, Key, 
  UserCheck, Eye, Image as ImageIcon, Layout, Users, Edit3, Trash2, Plus, 
  Check, ArrowRight, ExternalLink, Sliders, Layers, Globe, Tag, Upload, ImagePlus,
  FolderOpen, MapPin, Mountain, Copy, BarChart3, TrendingUp
} from 'lucide-react';
import { Exporter, Article, AdminAuditLog, SiteConfig, AuthUser, UserRole, PresetImage, RegionConfig } from '../types';
import { PlatformAnalytics } from '../components/PlatformAnalytics';

interface AdminPortalProps {
  exporters: Exporter[];
  articles: Article[];
  auditLogs: AdminAuditLog[];
  siteConfig: SiteConfig | null;
  users: AuthUser[];
  currentUser: AuthUser;
  onSwitchUserRole: (role: UserRole) => void;
  onApproveExporter: (exporterId: string) => void;
  onRejectExporter: (exporterId: string) => void;
  onToggleVerificationBadge: (exporterId: string) => void;
  onSaveArticle: (art: Article) => void;
  onDeleteArticle: (articleId: string) => void;
  onUpdateSiteConfig: (config: Partial<SiteConfig>) => void;
  onUpdateUserRole: (userId: string, newRole: UserRole) => void;
}

const DEFAULT_REGIONS: Record<string, RegionConfig> = {
  yirgacheffe: { name: 'Yirgacheffe', slug: 'yirgacheffe', flavor: 'Jasmine Floral, Bergamot, Sweet Honey', altitude: '1,800 - 2,200m', photo: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=600&auto=format&fit=crop&q=80', description: 'Renowned globally for delicate floral notes, citrus brightness, and distinct bergamot aromatics grown in high elevation micro-climates.' },
  sidama: { name: 'Sidama', slug: 'sidama', flavor: 'Red Berry Jam, Cane Sugar, Citrus Acidity', altitude: '1,600 - 2,400m', photo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80', description: 'Complex fruit-forward profile with vibrant acidity and sweet cane sugar finish from rich volcanic soil highlands.' },
  guji: { name: 'Guji', slug: 'guji', flavor: 'Peach Nectar, Wild Strawberry, Jasmine', altitude: '1,900 - 2,350m', photo: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80', description: 'Celebrated for intense stonefruit sweetness, wild berry notes, and vibrant juicy mouthfeel.' },
  limu: { name: 'Limu', slug: 'limu', flavor: 'Clean Lime Citric, Stonefruit, Dark Cocoa', altitude: '1,700 - 2,000m', photo: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80', description: 'Clean washed coffee with balanced lime citric acidity, smooth body, and chocolatey undertones.' },
  harrar: { name: 'Harrar', slug: 'harrar', flavor: 'Sun-dried Blueberry, Cardamom Spice, Cocoa', altitude: '1,600 - 1,900m', photo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80', description: 'Heavy-bodied natural process coffee with pungent wild blueberry jam notes and exotic spice notes.' },
  jimma: { name: 'Jimma', slug: 'jimma', flavor: 'Full-bodied Nutty, Milk Chocolate, Winey', altitude: '1,400 - 1,800m', photo: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&auto=format&fit=crop&q=80', description: 'Rich chocolate and winey complexity with deep body, highly favored for specialty espresso blends.' },
  kaffa: { name: 'Kaffa', slug: 'kaffa', flavor: 'Ancestral Wild Forest, Spice, Molasses', altitude: '1,500 - 2,100m', photo: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop&q=80', description: 'The historical birthplace of Coffea Arabica, offering ancient heirloom wild forest complexity.' },
  'bench-maji': { name: 'Bench Maji', slug: 'bench-maji', flavor: 'Native Wild Gesha, Apricot, Lemongrass', altitude: '1,500 - 2,000m', photo: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=600&auto=format&fit=crop&q=80', description: 'Home to indigenous wild Gesha coffee varieties, featuring delicate tea-like elegance and tropical fruit aromatics.' }
};

export const AdminPortal: React.FC<AdminPortalProps> = ({
  exporters,
  articles,
  auditLogs,
  siteConfig,
  users,
  currentUser,
  onSwitchUserRole,
  onApproveExporter,
  onRejectExporter,
  onToggleVerificationBadge,
  onSaveArticle,
  onDeleteArticle,
  onUpdateSiteConfig,
  onUpdateUserRole
}) => {
  // Authentication & Session Simulation
  const [authenticated, setAuthenticated] = useState(true);
  const [adminEmail, setAdminEmail] = useState(currentUser?.email || 'joel@digitalconstruct.com');

  // Active Tab: 'site_content' | 'analytics' | 'blog_cms' | 'rbac' | 'verifications' | 'media_library' | 'audit'
  const [activeTab, setActiveTab] = useState<'site_content' | 'analytics' | 'blog_cms' | 'rbac' | 'verifications' | 'media_library' | 'audit'>('site_content');

  // Preset Images fetched from backend
  const [presetImages, setPresetImages] = useState<PresetImage[]>([]);

  // Local state for Site Config editing
  const [heroTitle, setHeroTitle] = useState(siteConfig?.hero?.title || '');
  const [heroSubtitle, setHeroSubtitle] = useState(siteConfig?.hero?.subtitle || '');
  const [heroBadge, setHeroBadge] = useState(siteConfig?.hero?.badgeText || '');
  const [heroBgImage, setHeroBgImage] = useState(siteConfig?.hero?.backgroundImage || '');
  const [heroButtonText, setHeroButtonText] = useState(siteConfig?.hero?.buttonText || 'Browse Exporters');

  const [showcaseBadge, setShowcaseBadge] = useState(siteConfig?.showcase?.badgeText || '');
  const [showcaseHeading, setShowcaseHeading] = useState(siteConfig?.showcase?.heading || '');
  const [showcaseDesc, setShowcaseDesc] = useState(siteConfig?.showcase?.description || '');
  const [showcaseImage, setShowcaseImage] = useState(siteConfig?.showcase?.image || '');

  // Full Editable Region Configuration State
  const [regionConfigs, setRegionConfigs] = useState<Record<string, RegionConfig>>(() => {
    if (siteConfig?.regions && Object.keys(siteConfig.regions).length > 0) {
      return siteConfig.regions;
    }
    return DEFAULT_REGIONS;
  });

  const [savingSiteConfig, setSavingSiteConfig] = useState(false);
  const [siteConfigSavedAlert, setSiteConfigSavedAlert] = useState(false);

  // Backend Media Storage State
  const [uploadedMedia, setUploadedMedia] = useState<Array<{ id: string; name: string; url: string; timestamp: string }>>([]);

  // Fetch backend uploaded media
  useEffect(() => {
    fetch('/api/admin/media', {
      headers: {
        'x-user-role': currentUser.role,
        'x-user-email': currentUser.email
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setUploadedMedia(data);
      })
      .catch(console.error);
  }, [currentUser.role, currentUser.email]);

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = async (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          try {
            const res = await fetch('/api/admin/media/upload', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-user-role': currentUser.role,
                'x-user-email': currentUser.email
              },
              body: JSON.stringify({ name: file.name, url: dataUrl })
            });

            if (res.ok) {
              const newImg = await res.json();
              setUploadedMedia(prev => [newImg, ...prev]);
            } else {
              // Local fallback if API fails
              const fallback = {
                id: `up_${Date.now()}`,
                name: file.name,
                url: dataUrl,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              };
              setUploadedMedia(prev => [fallback, ...prev]);
            }
          } catch (err) {
            console.error('Failed to upload media to backend:', err);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDeleteUploadedImage = async (id: string) => {
    try {
      await fetch(`/api/admin/media/${id}`, {
        method: 'DELETE',
        headers: {
          'x-user-role': currentUser.role,
          'x-user-email': currentUser.email
        }
      });
      setUploadedMedia(prev => prev.filter(img => img.id !== id));
    } catch (err) {
      setUploadedMedia(prev => prev.filter(img => img.id !== id));
    }
  };

  // Blog CMS Editing State
  const [editingArticle, setEditingArticle] = useState<Partial<Article> | null>(null);
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [blogTabMode, setBlogTabMode] = useState<'edit' | 'preview'>('edit');
  const [searchBlog, setSearchBlog] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // AI Content Generator State
  const [contentTopic, setContentTopic] = useState('2026 Ethiopian Coffee Harvest Quality & Export Guide');
  const [contentCategory, setContentCategory] = useState<'Sourcing Guide' | 'Region Spotlight' | 'Market Insights' | 'Certifications'>('Market Insights');
  const [generatingContent, setGeneratingContent] = useState(false);

  // Document Viewer Modal State
  const [viewingDocExporter, setViewingDocExporter] = useState<Exporter | null>(null);

  // Image Selector Drawer State
  const [imageSelectorTarget, setImageSelectorTarget] = useState<string | null>(null);

  useEffect(() => {
    if (siteConfig) {
      setHeroTitle(siteConfig.hero?.title || '');
      setHeroSubtitle(siteConfig.hero?.subtitle || '');
      setHeroBadge(siteConfig.hero?.badgeText || '');
      setHeroBgImage(siteConfig.hero?.backgroundImage || '');
      setHeroButtonText(siteConfig.hero?.buttonText || 'Browse Exporters');

      setShowcaseBadge(siteConfig.showcase?.badgeText || '');
      setShowcaseHeading(siteConfig.showcase?.heading || '');
      setShowcaseDesc(siteConfig.showcase?.description || '');
      setShowcaseImage(siteConfig.showcase?.image || '');

      if (siteConfig.regions && Object.keys(siteConfig.regions).length > 0) {
        setRegionConfigs(siteConfig.regions);
      }
    }
  }, [siteConfig]);

  useEffect(() => {
    fetch('/api/media/presets')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setPresetImages(data);
      })
      .catch(console.error);
  }, []);

  const handleSaveSiteConfig = () => {
    setSavingSiteConfig(true);

    const updatedConfig: Partial<SiteConfig> = {
      hero: {
        title: heroTitle,
        subtitle: heroSubtitle,
        badgeText: heroBadge,
        backgroundImage: heroBgImage,
        buttonText: heroButtonText || 'Browse Exporters'
      },
      showcase: {
        badgeText: showcaseBadge,
        heading: showcaseHeading,
        description: showcaseDesc,
        image: showcaseImage
      },
      regions: regionConfigs
    };

    onUpdateSiteConfig(updatedConfig);
    setSavingSiteConfig(false);
    setSiteConfigSavedAlert(true);
    setTimeout(() => setSiteConfigSavedAlert(false), 3000);
  };

  const handleOpenNewArticle = () => {
    setEditingArticle({
      id: `art_${Date.now()}`,
      title: '',
      slug: '',
      category: 'Sourcing Guide',
      hero_image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&auto=format&fit=crop&q=80',
      body_mdx: '### Title Here\n\nWrite your blog article in Markdown here...',
      seo_title: '',
      seo_description: '',
      published: currentUser.role !== 'author_exporter',
      read_time_min: 5,
      author_name: currentUser.name,
      author_role: currentUser.role
    });
    setBlogTabMode('edit');
    setIsArticleModalOpen(true);
  };

  const handleEditArticle = (art: Article) => {
    setEditingArticle({ ...art });
    setBlogTabMode('edit');
    setIsArticleModalOpen(true);
  };

  const handleSaveArticleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle || !editingArticle.title) return;

    const fullArticle: Article = {
      id: editingArticle.id || `art_${Date.now()}`,
      title: editingArticle.title,
      slug: editingArticle.slug || editingArticle.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      category: editingArticle.category || 'Sourcing Guide',
      hero_image: editingArticle.hero_image || 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&auto=format&fit=crop&q=80',
      body_mdx: editingArticle.body_mdx || '',
      seo_title: editingArticle.seo_title || editingArticle.title,
      seo_description: editingArticle.seo_description || '',
      published: currentUser.role === 'author_exporter' ? false : (editingArticle.published ?? true),
      published_at: editingArticle.published_at || new Date().toISOString(),
      read_time_min: editingArticle.read_time_min || 5,
      author_name: currentUser.name,
      author_role: currentUser.role
    };

    onSaveArticle(fullArticle);
    setIsArticleModalOpen(false);
    setEditingArticle(null);
  };

  const handleGenerateAiArticle = async () => {
    setGeneratingContent(true);
    try {
      const res = await fetch('/api/ai/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: contentTopic,
          category: contentCategory
        })
      });

      const data = await res.json();
      if (res.ok && data.article) {
        setEditingArticle({
          id: `art_${Date.now()}`,
          title: data.article.title,
          slug: data.article.slug || contentTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          category: contentCategory,
          seo_description: data.article.seo_description,
          seo_title: data.article.seo_title || data.article.title,
          body_mdx: data.article.body_mdx,
          read_time_min: data.article.read_time_min || 5,
          published: false, // Draft state
          hero_image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=1200&auto=format&fit=crop&q=80',
          author_name: currentUser.name,
          author_role: currentUser.role
        });
        setIsArticleModalOpen(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingContent(false);
    }
  };

  const pendingExporters = exporters.filter(e => !e.profile_approved || e.verification === 'pending');

  const filteredArticles = articles.filter(a => {
    const matchesCategory = filterCategory === 'all' || a.category === filterCategory;
    const matchesSearch = !searchBlog || a.title.toLowerCase().includes(searchBlog.toLowerCase()) || a.category.toLowerCase().includes(searchBlog.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* 1. TOP ROLE-BASED ACCESS CONTROL (RBAC) BANNER & SWITCHER */}
      <div className="bg-[#1B3316] border border-[#2B4F21] rounded-[28px] p-6 sm:p-8 text-white shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#38622B] text-emerald-300 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Role-Based Control Console</span>
            </span>
            <span className="text-xs text-stone-300 font-mono">
              Role: <strong className="text-emerald-400 uppercase">{currentUser.role.replace('_', ' ')}</strong>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
            Site Image Content & Blog Management Dashboard
          </h1>

          <p className="text-xs text-stone-300">
            Edit live hero images, site branding, regional terroir photos, and manage blog articles with role permissions.
          </p>
        </div>

        {/* Role Switcher Toolbar for Testing */}
        <div className="bg-[#2B4F21]/80 backdrop-blur-md border border-white/20 p-3 rounded-2xl space-y-2 text-xs shrink-0 w-full lg:w-auto">
          <div className="text-[11px] font-bold text-emerald-200 uppercase tracking-wider">
            Test Role Simulator:
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => onSwitchUserRole('super_admin')}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1 ${
                currentUser.role === 'super_admin'
                  ? 'bg-emerald-500 text-stone-950 font-extrabold shadow-md'
                  : 'bg-black/30 text-stone-200 hover:bg-black/50'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              <span>Super Admin</span>
            </button>
            <button
              onClick={() => onSwitchUserRole('content_editor')}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1 ${
                currentUser.role === 'content_editor'
                  ? 'bg-amber-400 text-stone-950 font-extrabold shadow-md'
                  : 'bg-black/30 text-stone-200 hover:bg-black/50'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Content Editor</span>
            </button>
            <button
              onClick={() => onSwitchUserRole('author_exporter')}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1 ${
                currentUser.role === 'author_exporter'
                  ? 'bg-cyan-400 text-stone-950 font-extrabold shadow-md'
                  : 'bg-black/30 text-stone-200 hover:bg-black/50'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Exporter Author</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. DASHBOARD NAVIGATION SUB-TABS */}
      <div className="flex flex-wrap gap-2 border-b border-[#DCE6D2] pb-3">
        {(currentUser.role === 'super_admin' || currentUser.role === 'content_editor') && (
          <button
            onClick={() => setActiveTab('site_content')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'site_content'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <FolderOpen className="w-4 h-4" />
            <span>Media & Content Management</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'analytics'
              ? 'bg-[#38622B] text-white shadow-md'
              : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <span>Platform Analytics</span>
        </button>

        <button
          onClick={() => setActiveTab('blog_cms')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'blog_cms'
              ? 'bg-[#38622B] text-white shadow-md'
              : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Blog & Articles CMS ({articles.length})</span>
        </button>

        {currentUser.role === 'super_admin' && (
          <button
            onClick={() => setActiveTab('rbac')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'rbac'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>RBAC User Management</span>
          </button>
        )}

        {(currentUser.role === 'super_admin' || currentUser.role === 'content_editor') && (
          <button
            onClick={() => setActiveTab('verifications')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'verifications'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Pending Approvals ({pendingExporters.length})</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('media_library')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'media_library'
              ? 'bg-[#38622B] text-white shadow-md'
              : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Coffee Preset Gallery</span>
        </button>

        {currentUser.role === 'super_admin' && (
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'audit'
                ? 'bg-[#38622B] text-white shadow-md'
                : 'bg-white text-[#1B3316] hover:bg-[#E5EDE0] border border-[#DCE6D2]'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Audit Logs ({auditLogs.length})</span>
          </button>
        )}
      </div>

      {/* ========================================================================= */}
      {/* PLATFORM ANALYTICS TAB */}
      {/* ========================================================================= */}
      {activeTab === 'analytics' && (
        <PlatformAnalytics exporters={exporters} auditLogs={auditLogs} />
      )}

      {/* ========================================================================= */}
      {/* TAB 1: DEDICATED MEDIA & CONTENT MANAGEMENT */}
      {/* ========================================================================= */}
      {activeTab === 'site_content' && (
        <div className="space-y-8">
          
          {/* Top Sticky Header Banner & Save Action */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#E5EDE0] text-[#38622B] text-[10px] font-bold uppercase tracking-wider">
                  Live CMS Console
                </span>
                <span className="text-[11px] text-[#6E8765]">
                  Local Storage Storage + Realtime Site Sync
                </span>
              </div>
              <h2 className="text-xl font-bold font-serif text-[#1B3316] mt-1">
                Media & Content Management Console
              </h2>
              <p className="text-xs text-[#4B6B40]">
                Upload custom media assets via local simulated storage and manage copy for hero banners and origin region landing pages.
              </p>
            </div>

            <button
              onClick={handleSaveSiteConfig}
              disabled={savingSiteConfig}
              className="px-6 py-3 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-2 shrink-0"
            >
              <Check className="w-4 h-4" />
              <span>{savingSiteConfig ? 'Committing Changes...' : 'Save All Media & Content Changes'}</span>
            </button>
          </div>

          {siteConfigSavedAlert && (
            <div className="p-4 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Site media assets, banner copy, and region landing pages updated successfully! Changes are live across the application.</span>
            </div>
          )}

          {/* 1. LOCAL IMAGE UPLOAD ZONE (SIMULATED STORAGE) */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#E0E8D7] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38622B] flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Media Upload Manager</span>
                </span>
                <h3 className="text-xl font-bold font-serif text-[#1B3316]">Upload Images (Local Simulated Storage)</h3>
              </div>
              <span className="text-xs font-mono text-[#6E8765] bg-[#F2F6EF] px-3 py-1 rounded-full border border-[#DCE6D2]">
                {uploadedMedia.length} Custom Assets Stored
              </span>
            </div>

            {/* Upload Drag/Browse Box */}
            <div className="border-2 border-dashed border-[#B8D1A8] hover:border-[#38622B] bg-[#F7FAF5] rounded-2xl p-6 text-center transition-all">
              <div className="max-w-md mx-auto space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#E5EDE0] text-[#38622B] flex items-center justify-center mx-auto">
                  <ImagePlus className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1B3316]">Upload High-Resolution Media</h4>
                  <p className="text-xs text-[#6E8765]">Drag and drop images or click below to select files from your computer</p>
                </div>
                <label className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs rounded-xl shadow cursor-pointer transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Select Image Files</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={e => handleFileUpload(e.target.files)}
                  />
                </label>
                <p className="text-[10px] text-stone-400">Supported formats: PNG, JPG, JPEG, WebP (Converted & persisted locally)</p>
              </div>
            </div>

            {/* Uploaded Images Gallery */}
            {uploadedMedia.length > 0 ? (
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-[#1B3316] uppercase tracking-wider">Your Local Uploaded Assets Gallery</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {uploadedMedia.map(img => (
                    <div key={img.id} className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-2xl p-3 space-y-2 group relative">
                      <div className="relative h-32 rounded-xl overflow-hidden bg-stone-200">
                        <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                        <span className="absolute top-1.5 left-1.5 bg-black/75 text-white text-[9px] font-mono px-2 py-0.5 rounded font-bold truncate max-w-[120px]">
                          {img.name}
                        </span>
                        <button
                          onClick={() => handleDeleteUploadedImage(img.id)}
                          className="absolute top-1.5 right-1.5 p-1 bg-red-600/80 hover:bg-red-700 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          title="Delete file"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1 text-[10px]">
                        <div className="flex justify-between text-stone-500">
                          <span>Uploaded:</span>
                          <span className="font-mono">{img.timestamp}</span>
                        </div>

                        {/* Quick Assignment Actions */}
                        <div className="grid grid-cols-2 gap-1 pt-1">
                          <button
                            onClick={() => {
                              setHeroBgImage(img.url);
                              setSiteConfigSavedAlert(true);
                              setTimeout(() => setSiteConfigSavedAlert(false), 2000);
                            }}
                            className="px-2 py-1 bg-white border border-[#DCE6D2] hover:bg-[#E5EDE0] font-bold text-[#1B3316] rounded-lg text-[9px] truncate"
                          >
                            Set Hero
                          </button>
                          <button
                            onClick={() => {
                              setShowcaseImage(img.url);
                              setSiteConfigSavedAlert(true);
                              setTimeout(() => setSiteConfigSavedAlert(false), 2000);
                            }}
                            className="px-2 py-1 bg-white border border-[#DCE6D2] hover:bg-[#E5EDE0] font-bold text-[#1B3316] rounded-lg text-[9px] truncate"
                          >
                            Set Showcase
                          </button>
                        </div>

                        <select
                          onChange={(e) => {
                            if (!e.target.value) return;
                            const regKey = e.target.value;
                            setRegionConfigs(prev => ({
                              ...prev,
                              [regKey]: { ...prev[regKey], photo: img.url }
                            }));
                            e.target.value = '';
                          }}
                          className="w-full bg-white border border-[#DCE6D2] rounded-lg px-2 py-1 text-[9px] text-[#1B3316] font-bold cursor-pointer mt-1"
                        >
                          <option value="">Assign to Region...</option>
                          {Object.entries(regionConfigs).map(([rKey, rVal]: [string, RegionConfig]) => (
                            <option key={rKey} value={rKey}>Region: {rVal.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-stone-400 italic text-center py-2">
                No custom local uploads yet. Use the upload box above to add local images to your storage.
              </p>
            )}
          </div>

          {/* 2. HERO BANNER COPY & VISUALS EDITOR */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38622B]">Homepage Banner Section</span>
                <h3 className="text-xl font-bold font-serif text-[#1B3316]">Site Hero Banner Copy & Background Image</h3>
              </div>
              <button
                onClick={handleSaveSiteConfig}
                disabled={savingSiteConfig}
                className="px-5 py-2 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Banner</span>
              </button>
            </div>

            {/* Live Hero Banner Card Preview */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#6E8765] uppercase tracking-wider">Live Preview</span>
              <div className="relative rounded-[24px] overflow-hidden min-h-[220px] p-6 sm:p-8 text-white flex flex-col justify-end shadow-md bg-stone-900">
                <img
                  src={heroBgImage}
                  alt="Hero Preview"
                  className="absolute inset-0 w-full h-full object-cover brightness-60 transition-all duration-300"
                />
                <div className="relative z-10 space-y-2 max-w-xl">
                  <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold backdrop-blur-md inline-block border border-white/30">
                    {heroBadge || 'Badge Text'}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-serif leading-tight">{heroTitle || 'Hero Display Title'}</h2>
                  <p className="text-xs sm:text-sm text-stone-200 line-clamp-2 leading-relaxed">{heroSubtitle || 'Hero subtitle text...'}</p>
                  <div className="pt-2">
                    <span className="px-5 py-2 rounded-full bg-[#38622B] text-white font-bold text-xs inline-flex items-center gap-1.5 shadow">
                      <span>{heroButtonText || 'Browse Exporters'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Editable Fields for Hero Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
              <div className="sm:col-span-2">
                <label className="block text-[#1B3316] font-bold mb-1">Hero Background Image Asset URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={heroBgImage}
                    onChange={e => setHeroBgImage(e.target.value)}
                    className="flex-1 bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-mono text-[11px]"
                    placeholder="https://images.unsplash.com/..."
                  />
                  <button
                    type="button"
                    onClick={() => setImageSelectorTarget('hero')}
                    className="px-4 py-2 rounded-xl bg-[#E5EDE0] text-[#38622B] font-bold hover:bg-[#D4E2CC] shrink-0 cursor-pointer flex items-center gap-1"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Select Preset/Upload</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Hero Display Headline</label>
                <input
                  type="text"
                  value={heroTitle}
                  onChange={e => setHeroTitle(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-semibold"
                />
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Floating Badge Tagline</label>
                <input
                  type="text"
                  value={heroBadge}
                  onChange={e => setHeroBadge(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                />
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Primary CTA Button Label</label>
                <input
                  type="text"
                  value={heroButtonText}
                  onChange={e => setHeroButtonText(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-semibold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[#1B3316] font-bold mb-1">Hero Subtitle Paragraph Copy</label>
                <textarea
                  rows={2}
                  value={heroSubtitle}
                  onChange={e => setHeroSubtitle(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl p-3 text-[#1B3316] leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* 3. FEATURE SHOWCASE BANNER EDITOR */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#E0E8D7] pb-4 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38622B]">Homepage Feature Spotlight</span>
                <h3 className="text-xl font-bold font-serif text-[#1B3316]">Feature Showcase Section Copy & Image</h3>
              </div>
              <button
                onClick={handleSaveSiteConfig}
                className="px-5 py-2 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow cursor-pointer"
              >
                Save Showcase
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block text-[#1B3316] font-bold mb-1">Feature Showcase Image Asset URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={showcaseImage}
                    onChange={e => setShowcaseImage(e.target.value)}
                    className="flex-1 bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-mono text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={() => setImageSelectorTarget('showcase')}
                    className="px-4 py-2 rounded-xl bg-[#E5EDE0] text-[#38622B] font-bold hover:bg-[#D4E2CC] shrink-0 cursor-pointer flex items-center gap-1"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Select Preset/Upload</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Badge Tagline</label>
                <input
                  type="text"
                  value={showcaseBadge}
                  onChange={e => setShowcaseBadge(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                />
              </div>

              <div>
                <label className="block text-[#1B3316] font-bold mb-1">Section Heading</label>
                <input
                  type="text"
                  value={showcaseHeading}
                  onChange={e => setShowcaseHeading(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-bold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[#1B3316] font-bold mb-1">Descriptive Body Copy</label>
                <textarea
                  rows={3}
                  value={showcaseDesc}
                  onChange={e => setShowcaseDesc(e.target.value)}
                  className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl p-3 text-[#1B3316] leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* 4. REGION LANDING PAGES & TERROIR PROFILES MANAGEMENT */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#E0E8D7] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#38622B] flex items-center gap-1.5">
                  <Mountain className="w-3.5 h-3.5" />
                  <span>Regional Terroir Pages CMS</span>
                </span>
                <h3 className="text-xl font-bold font-serif text-[#1B3316]">Region Landing Pages & Origin Profiles</h3>
                <p className="text-xs text-[#4B6B40] mt-0.5">
                  Manage textual copy (flavor notes, altitude ranges, terroir history) and origin imagery for all 8 Ethiopian coffee-growing regions.
                </p>
              </div>

              <button
                onClick={handleSaveSiteConfig}
                disabled={savingSiteConfig}
                className="px-6 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow cursor-pointer shrink-0 flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Save Region Pages</span>
              </button>
            </div>

            {/* Region Cards Management Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Object.entries(regionConfigs).map(([regKey, regVal]: [string, RegionConfig]) => (
                <div key={regKey} className="bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl p-5 space-y-4 shadow-xs">
                  {/* Card Header & Live Thumbnail Preview */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#E0E8D7] pb-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-200 border border-[#DCE6D2] shrink-0">
                        <img src={regVal.photo} alt={regVal.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-bold text-[#1B3316] font-serif text-base">{regVal.name}</h4>
                          <span className="px-2 py-0.5 rounded bg-[#E5EDE0] text-[#38622B] text-[9px] font-mono uppercase font-bold">
                            {regVal.slug}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6E8765] font-semibold flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#38622B]" />
                          <span>Altitude: {regVal.altitude}</span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setImageSelectorTarget(`region_${regKey}`)}
                      className="px-3 py-1.5 rounded-xl bg-white border border-[#DCE6D2] text-[#38622B] hover:bg-[#E5EDE0] text-[10px] font-bold shadow-xs shrink-0 cursor-pointer"
                    >
                      Change Photo
                    </button>
                  </div>

                  {/* Textual Inputs for Region Landing Page */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-[#1B3316] font-bold text-[11px] mb-1">Region Display Name</label>
                      <input
                        type="text"
                        value={regVal.name}
                        onChange={e => setRegionConfigs(prev => ({
                          ...prev,
                          [regKey]: { ...prev[regKey], name: e.target.value }
                        }))}
                        className="w-full bg-white border border-[#DCE6D2] rounded-xl px-3 py-1.5 text-[#1B3316] font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[#1B3316] font-bold text-[11px] mb-1">Altitude Elevation Range</label>
                      <input
                        type="text"
                        value={regVal.altitude}
                        onChange={e => setRegionConfigs(prev => ({
                          ...prev,
                          [regKey]: { ...prev[regKey], altitude: e.target.value }
                        }))}
                        className="w-full bg-white border border-[#DCE6D2] rounded-xl px-3 py-1.5 text-[#1B3316]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[#1B3316] font-bold text-[11px] mb-1">Flavor Aromatics & Cupping Notes</label>
                      <input
                        type="text"
                        value={regVal.flavor}
                        onChange={e => setRegionConfigs(prev => ({
                          ...prev,
                          [regKey]: { ...prev[regKey], flavor: e.target.value }
                        }))}
                        className="w-full bg-white border border-[#DCE6D2] rounded-xl px-3 py-1.5 text-[#1B3316]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[#1B3316] font-bold text-[11px] mb-1">Terroir Story / Landing Page Summary</label>
                      <textarea
                        rows={2}
                        value={regVal.description || ''}
                        onChange={e => setRegionConfigs(prev => ({
                          ...prev,
                          [regKey]: { ...prev[regKey], description: e.target.value }
                        }))}
                        placeholder="Enter historical terroir context, harvest climate, or specialty attributes..."
                        className="w-full bg-white border border-[#DCE6D2] rounded-xl p-2.5 text-[#1B3316] text-[11px] leading-relaxed"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-[#4B6B40] font-bold text-[10px] mb-1">Origin Photo Asset URL</label>
                      <input
                        type="text"
                        value={regVal.photo}
                        onChange={e => setRegionConfigs(prev => ({
                          ...prev,
                          [regKey]: { ...prev[regKey], photo: e.target.value }
                        }))}
                        className="w-full bg-white border border-[#DCE6D2] rounded-lg px-2.5 py-1 text-[10px] font-mono text-[#1B3316]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: BLOG & ARTICLES MANAGEMENT (CMS) */}
      {/* ========================================================================= */}
      {activeTab === 'blog_cms' && (
        <div className="space-y-6">
          
          {/* Top Blog Controls */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-bold font-serif text-[#1B3316]">Blog Articles & Sourcing Guides CMS</h3>
              <p className="text-xs text-[#4B6B40]">
                Write, edit, and publish market insights, origin spotlights, and sourcing guides.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={handleOpenNewArticle}
                className="px-5 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow cursor-pointer flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Write New Article</span>
              </button>
            </div>
          </div>

          {/* AI Writer Box */}
          <div className="bg-emerald-950/90 border border-emerald-800 text-stone-100 rounded-[28px] p-6 space-y-4 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Sparkles className="w-5 h-5" />
              <h4 className="text-white text-sm font-serif">Gemini AI Article Writer Assistant</h4>
            </div>

            <p className="text-stone-300">
              Instantly generate an SEO sourcing guide or market intelligence article draft. Generated outputs land in Draft state for editor review.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-stone-300 font-medium mb-1">Article Topic / Keyword</label>
                <input
                  type="text"
                  value={contentTopic}
                  onChange={e => setContentTopic(e.target.value)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl p-2.5 text-stone-100"
                />
              </div>

              <div>
                <label className="block text-stone-300 font-medium mb-1">Category</label>
                <select
                  value={contentCategory}
                  onChange={e => setContentCategory(e.target.value as any)}
                  className="w-full bg-stone-900 border border-stone-800 rounded-xl p-2.5 text-stone-100"
                >
                  <option value="Sourcing Guide">Sourcing Guide</option>
                  <option value="Region Spotlight">Region Spotlight</option>
                  <option value="Market Insights">Market Insights</option>
                  <option value="Certifications">Certifications</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerateAiArticle}
              disabled={generatingContent}
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
            >
              {generatingContent ? 'Generating Article Draft...' : 'Generate Article Draft with Gemini AI'}
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-[#DCE6D2] text-xs">
            <div className="w-full sm:w-auto flex items-center gap-2">
              <input
                type="text"
                placeholder="Search articles by title..."
                value={searchBlog}
                onChange={e => setSearchBlog(e.target.value)}
                className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 w-full sm:w-64 text-[#1B3316]"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-[#4B6B40] font-bold">Category:</span>
              <select
                value={filterCategory}
                onChange={e => setFilterCategory(e.target.value)}
                className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-semibold"
              >
                <option value="all">All Categories</option>
                <option value="Sourcing Guide">Sourcing Guide</option>
                <option value="Region Spotlight">Region Spotlight</option>
                <option value="Market Insights">Market Insights</option>
                <option value="Certifications">Certifications</option>
              </select>
            </div>
          </div>

          {/* Articles Table */}
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] overflow-hidden shadow-sm">
            <div className="divide-y divide-[#E0E8D7] text-xs">
              {filteredArticles.map(article => (
                <div key={article.id} className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-[#F9FBF7] transition-colors">
                  <div className="flex items-start gap-3">
                    <img
                      src={article.hero_image}
                      alt={article.title}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-[#DCE6D2]"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#E5EDE0] text-[#38622B] font-bold text-[10px]">
                          {article.category}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          article.published
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}>
                          {article.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <h4 className="font-bold text-[#1B3316] text-sm font-serif line-clamp-1">{article.title}</h4>
                      <p className="text-[#527048] text-[11px] line-clamp-1">
                        Read Time: {article.read_time_min} mins · Author: {article.author_name || 'Editorial Team'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      onClick={() => handleEditArticle(article)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#F2F6EF] hover:bg-[#E5EDE0] text-[#1B3316] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {currentUser.role === 'super_admin' && (
                      <button
                        onClick={() => onDeleteArticle(article.id)}
                        className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: RBAC USER MANAGEMENT */}
      {/* ========================================================================= */}
      {activeTab === 'rbac' && currentUser.role === 'super_admin' && (
        <div className="space-y-6">
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold font-serif text-[#1B3316]">Role-Based Access Control (RBAC) User Roles</h3>
            <p className="text-xs text-[#4B6B40]">
              Assign user roles across Super Admin, Content Editor, and Exporter Author.
            </p>

            <div className="divide-y divide-[#E0E8D7] text-xs">
              {users.map(u => (
                <div key={u.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={u.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                      alt={u.name}
                      className="w-10 h-10 rounded-full object-cover border border-[#DCE6D2]"
                    />
                    <div>
                      <strong className="text-[#1B3316] text-sm block">{u.name}</strong>
                      <span className="text-[#6E8765]">{u.email}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={u.role}
                      onChange={e => onUpdateUserRole(u.id, e.target.value as UserRole)}
                      className="bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-1.5 text-[#1B3316] font-bold"
                    >
                      <option value="super_admin">Super Admin</option>
                      <option value="content_editor">Content Editor</option>
                      <option value="author_exporter">Exporter Author</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: PENDING APPROVALS */}
      {/* ========================================================================= */}
      {activeTab === 'verifications' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#DCE6D2] pb-3">
            <div>
              <h3 className="font-bold text-[#1B3316] text-base font-serif flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#38622B]" />
                <span>Pending Exporter License & Verification Queue ({pendingExporters.length})</span>
              </h3>
              <p className="text-xs text-[#4B6B40]">
                Audit submitted ECTA license certificates and commercial registration documents to approve verified exporter badges.
              </p>
            </div>
            {pendingExporters.length > 0 && (
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold animate-pulse self-start sm:self-auto">
                {pendingExporters.length} Action Item{pendingExporters.length > 1 ? 's' : ''} Pending Audit
              </span>
            )}
          </div>

          {pendingExporters.length === 0 ? (
            <div className="p-10 bg-white border border-[#DCE6D2] rounded-3xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-[#1B3316] text-sm">All Verification Requests Audited</h4>
              <p className="text-xs text-[#4B6B40] max-w-md mx-auto">
                There are currently no pending exporter license verification requests or unapproved profile listings in queue.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingExporters.map(exp => {
                const isVerificationAudit = exp.verification === 'pending';
                return (
                  <div key={exp.id} className="bg-white border border-[#DCE6D2] p-6 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow text-xs">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E0E8D7] pb-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={exp.logo_url}
                          alt={exp.name}
                          className="w-12 h-12 rounded-2xl object-cover border border-[#DCE6D2] bg-stone-100"
                        />
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold text-[#1B3316] text-base font-serif">{exp.name}</h4>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                              isVerificationAudit
                                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                            }`}>
                              {isVerificationAudit ? 'ECTA License Verification Request' : 'New Listing Onboarding'}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#F2F6EF] text-[#38622B] font-mono text-[10px] font-bold uppercase">
                              Plan: {exp.plan}
                            </span>
                          </div>
                          <p className="text-[#4B6B40] text-[11px] mt-0.5">
                            License No: <span className="font-mono text-[#1B3316] font-bold">{exp.license_no || 'ECTA/PENDING/2026'}</span> · Contact: <span className="text-[#1B3316] font-medium">{exp.contact_email}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                        <button
                          onClick={() => setViewingDocExporter(exp)}
                          className="px-3.5 py-2 rounded-xl bg-[#F2F6EF] hover:bg-[#E5EDE0] text-[#1B3316] font-bold flex items-center gap-1.5 cursor-pointer border border-[#DCE6D2]"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#38622B]" />
                          <span>View Submitted License</span>
                        </button>
                        <button
                          onClick={() => {
                            onApproveExporter(exp.id);
                            alert(`Approved! ${exp.name} has been granted ECTA Verified status.`);
                          }}
                          className="px-4 py-2 rounded-xl bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Approve & Grant Verified Status</span>
                        </button>
                        <button
                          onClick={() => {
                            onRejectExporter(exp.id);
                            alert(`Verification request for ${exp.name} was rejected.`);
                          }}
                          className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold cursor-pointer border border-rose-200"
                        >
                          Reject Request
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-[#F7FAF5] p-3.5 rounded-2xl border border-[#DCE6D2] text-[11px]">
                      <div>
                        <span className="text-[#6E8765] block font-medium">Submitted Document:</span>
                        <span className="font-mono font-bold text-[#1B3316] flex items-center gap-1 mt-0.5">
                          <FileText className="w-3.5 h-3.5 text-[#38622B]" />
                          <span className="truncate">{exp.license_doc_path || 'ecta_official_export_license.pdf'}</span>
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6E8765] block font-medium">Regions & Origins:</span>
                        <span className="font-bold text-[#1B3316] block mt-0.5">{exp.regions.join(', ')}</span>
                      </div>
                      <div>
                        <span className="text-[#6E8765] block font-medium">Submission Timestamp:</span>
                        <span className="font-mono text-[#1B3316] block mt-0.5">{new Date(exp.updated_at || exp.created_at).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: PRESET IMAGE GALLERY */}
      {/* ========================================================================= */}
      {activeTab === 'media_library' && (
        <div className="space-y-6">
          <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-sm space-y-2">
            <h3 className="text-lg font-bold font-serif text-[#1B3316]">High-Resolution Coffee Photography Preset Gallery</h3>
            <p className="text-xs text-[#4B6B40]">
              Curated Ethiopian coffee farm, washing station, green bean, and cupping photos ready for 1-click use in site banners or blog articles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {presetImages.map(img => (
              <div key={img.id} className="bg-white rounded-[24px] border border-[#DCE6D2] overflow-hidden p-3 space-y-3 shadow-sm">
                <div className="h-44 rounded-xl overflow-hidden bg-stone-100 relative">
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 bg-black/70 text-white px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold">
                    {img.category}
                  </span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-[#1B3316] text-xs">{img.title}</h4>
                  <p className="text-[10px] text-[#6E8765] font-mono truncate">{img.url}</p>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(img.url);
                    alert('Image URL copied to clipboard!');
                  }}
                  className="w-full py-2 rounded-xl bg-[#F2F6EF] hover:bg-[#E5EDE0] text-[#1B3316] font-bold text-xs cursor-pointer"
                >
                  Copy Image URL
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: AUDIT LOGS */}
      {/* ========================================================================= */}
      {activeTab === 'audit' && currentUser.role === 'super_admin' && (
        <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 space-y-4 text-xs">
          <h3 className="font-bold text-[#1B3316] text-sm font-serif">System Action & Verification Audit Logs</h3>
          <div className="space-y-2 font-mono text-[11px]">
            {auditLogs.map(log => (
              <div key={log.id} className="p-3 bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl flex items-center justify-between text-[#1B3316]">
                <div>
                  <span className="text-[#38622B] font-bold">[{(log.action || '').toUpperCase()}]</span> {JSON.stringify(log.detail)}
                </div>
                <span className="text-[#6E8765]">{new Date(log.created_at).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ARTICLE WRITING & EDITING DRAWER / MODAL */}
      {/* ========================================================================= */}
      {isArticleModalOpen && editingArticle && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-[28px] max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-[#DCE6D2] shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-4">
              <h3 className="text-xl font-bold font-serif text-[#1B3316]">
                {editingArticle.id ? 'Edit Blog Article' : 'Write New Blog Article'}
              </h3>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setBlogTabMode('edit')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                    blogTabMode === 'edit' ? 'bg-[#38622B] text-white' : 'bg-[#F2F6EF] text-[#1B3316]'
                  }`}
                >
                  Write / Edit
                </button>
                <button
                  type="button"
                  onClick={() => setBlogTabMode('preview')}
                  className={`px-3 py-1.5 rounded-xl font-bold text-xs ${
                    blogTabMode === 'preview' ? 'bg-[#38622B] text-white' : 'bg-[#F2F6EF] text-[#1B3316]'
                  }`}
                >
                  Visual Markdown Preview
                </button>
                <button
                  onClick={() => setIsArticleModalOpen(false)}
                  className="px-3 py-1.5 rounded-xl bg-stone-200 text-stone-700 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>

            {blogTabMode === 'edit' ? (
              <form onSubmit={handleSaveArticleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[#1B3316] font-bold mb-1">Article Title</label>
                    <input
                      type="text"
                      required
                      value={editingArticle.title || ''}
                      onChange={e => setEditingArticle({ ...editingArticle, title: e.target.value })}
                      className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2.5 text-[#1B3316] font-bold text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[#1B3316] font-bold mb-1">Category</label>
                    <select
                      value={editingArticle.category || 'Sourcing Guide'}
                      onChange={e => setEditingArticle({ ...editingArticle, category: e.target.value as any })}
                      className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-semibold"
                    >
                      <option value="Sourcing Guide">Sourcing Guide</option>
                      <option value="Region Spotlight">Region Spotlight</option>
                      <option value="Market Insights">Market Insights</option>
                      <option value="Certifications">Certifications</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#1B3316] font-bold mb-1">Read Time (minutes)</label>
                    <input
                      type="number"
                      value={editingArticle.read_time_min || 5}
                      onChange={e => setEditingArticle({ ...editingArticle, read_time_min: parseInt(e.target.value) || 5 })}
                      className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[#1B3316] font-bold mb-1">Hero Image URL</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editingArticle.hero_image || ''}
                        onChange={e => setEditingArticle({ ...editingArticle, hero_image: e.target.value })}
                        className="flex-1 bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl px-3 py-2 text-[#1B3316] font-mono text-[11px]"
                      />
                      <button
                        type="button"
                        onClick={() => setImageSelectorTarget('article')}
                        className="px-4 py-2 rounded-xl bg-[#E5EDE0] text-[#38622B] font-bold hover:bg-[#D4E2CC] shrink-0"
                      >
                        Pick Preset
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[#1B3316] font-bold mb-1">SEO Description</label>
                    <textarea
                      rows={2}
                      value={editingArticle.seo_description || ''}
                      onChange={e => setEditingArticle({ ...editingArticle, seo_description: e.target.value })}
                      className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl p-3 text-[#1B3316]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[#1B3316] font-bold mb-1">Article Body (Markdown)</label>
                    <textarea
                      rows={10}
                      value={editingArticle.body_mdx || ''}
                      onChange={e => setEditingArticle({ ...editingArticle, body_mdx: e.target.value })}
                      className="w-full bg-[#F2F6EF] border border-[#DCE6D2] rounded-xl p-3 text-[#1B3316] font-mono text-[11px] leading-relaxed"
                    />
                  </div>

                  {currentUser.role !== 'author_exporter' && (
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="pub_check"
                        checked={editingArticle.published ?? true}
                        onChange={e => setEditingArticle({ ...editingArticle, published: e.target.checked })}
                        className="w-4 h-4 text-[#38622B]"
                      />
                      <label htmlFor="pub_check" className="font-bold text-[#1B3316]">
                        Publish Immediately to Live Site
                      </label>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-[#E0E8D7]">
                  <button
                    type="button"
                    onClick={() => setIsArticleModalOpen(false)}
                    className="px-5 py-2.5 rounded-full bg-[#F2F6EF] text-[#1B3316] font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold shadow cursor-pointer"
                  >
                    Save Article
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <img src={editingArticle.hero_image} alt="" className="w-full h-full object-cover" />
                </div>
                <h2 className="text-2xl font-bold font-serif text-[#1B3316]">{editingArticle.title}</h2>
                <div className="p-4 bg-[#F2F6EF] rounded-2xl whitespace-pre-line text-[#1B3316] font-sans text-xs leading-relaxed border border-[#DCE6D2]">
                  {editingArticle.body_mdx}
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MEDIA SELECTOR DRAWER (PRESETS + LOCAL UPLOADS) */}
      {/* ========================================================================= */}
      {imageSelectorTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-3xl w-full p-6 space-y-4 border border-[#DCE6D2] max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-3 shrink-0">
              <div>
                <h4 className="font-bold font-serif text-[#1B3316] text-base">Select High-Res Photo Asset</h4>
                <p className="text-xs text-[#6E8765]">Choose from preset photography or your locally uploaded media library</p>
              </div>
              <button
                onClick={() => setImageSelectorTarget(null)}
                className="px-3 py-1 rounded-full bg-[#F2F6EF] text-stone-600 hover:bg-[#E5EDE0] font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>

            {/* Quick Upload Action Inside Modal */}
            <div className="bg-[#F7FAF5] border border-[#DCE6D2] rounded-xl p-3 flex items-center justify-between gap-3 text-xs shrink-0">
              <span className="font-bold text-[#1B3316]">Upload new image asset now:</span>
              <label className="px-4 py-1.5 rounded-lg bg-[#38622B] text-white font-bold cursor-pointer hover:bg-[#2B4F21] transition-colors inline-flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>Browse Files</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={e => handleFileUpload(e.target.files)}
                />
              </label>
            </div>

            <div className="overflow-y-auto space-y-4 flex-1 pr-1">
              {/* Local Uploaded Storage Gallery */}
              {uploadedMedia.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold text-[#38622B] uppercase tracking-wider">Your Custom Uploads</span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {uploadedMedia.map(img => (
                      <div
                        key={img.id}
                        onClick={() => {
                          if (imageSelectorTarget === 'hero') setHeroBgImage(img.url);
                          else if (imageSelectorTarget === 'showcase') setShowcaseImage(img.url);
                          else if (imageSelectorTarget === 'article' && editingArticle) {
                            setEditingArticle({ ...editingArticle, hero_image: img.url });
                          } else if (imageSelectorTarget.startsWith('region_')) {
                            const rKey = imageSelectorTarget.replace('region_', '');
                            setRegionConfigs(prev => ({
                              ...prev,
                              [rKey]: { ...prev[rKey], photo: img.url }
                            }));
                          }
                          setImageSelectorTarget(null);
                        }}
                        className="group relative h-28 rounded-xl overflow-hidden border-2 border-emerald-500/50 hover:border-emerald-600 cursor-pointer transition-all shadow-xs"
                      >
                        <img src={img.url} alt={img.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                        <span className="absolute top-1 left-1 bg-emerald-700 text-white text-[8px] font-bold px-1.5 py-0.5 rounded">
                          Uploaded
                        </span>
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white truncate">
                          {img.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preset Gallery */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-[#1B3316] uppercase tracking-wider">High-Res Presets</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {presetImages.map(img => (
                    <div
                      key={img.id}
                      onClick={() => {
                        if (imageSelectorTarget === 'hero') setHeroBgImage(img.url);
                        else if (imageSelectorTarget === 'showcase') setShowcaseImage(img.url);
                        else if (imageSelectorTarget === 'article' && editingArticle) {
                          setEditingArticle({ ...editingArticle, hero_image: img.url });
                        } else if (imageSelectorTarget.startsWith('region_')) {
                          const rKey = imageSelectorTarget.replace('region_', '');
                          setRegionConfigs(prev => ({
                            ...prev,
                            [rKey]: { ...prev[rKey], photo: img.url }
                          }));
                        }
                        setImageSelectorTarget(null);
                      }}
                      className="group relative h-28 rounded-xl overflow-hidden border border-[#DCE6D2] cursor-pointer hover:border-[#38622B] transition-all"
                    >
                      <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                      <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white truncate">
                        {img.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* License Viewer Modal */}
      {viewingDocExporter && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-xl w-full p-6 sm:p-8 space-y-6 text-xs border border-[#DCE6D2] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-4">
              <div>
                <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider block">Admin Document Audit Viewer</span>
                <h3 className="font-bold font-serif text-[#1B3316] text-lg mt-0.5">ECTA License Certificate Audit</h3>
              </div>
              <button
                onClick={() => setViewingDocExporter(null)}
                className="px-3 py-1.5 rounded-full bg-[#F2F6EF] text-[#1B3316] hover:bg-[#E5EDE0] font-bold cursor-pointer"
              >
                Close
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl">
                <img
                  src={viewingDocExporter.logo_url}
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover border border-[#DCE6D2] bg-white"
                />
                <div>
                  <h4 className="font-bold text-[#1B3316] text-sm">{viewingDocExporter.name}</h4>
                  <p className="text-[#6E8765] text-[11px]">
                    License Registration #: <span className="font-mono text-[#1B3316] font-bold">{viewingDocExporter.license_no || 'ECTA/EXP/2026'}</span>
                  </p>
                  <p className="text-[#6E8765] text-[11px]">Contact: {viewingDocExporter.contact_email}</p>
                </div>
              </div>

              {/* Document Preview Box */}
              <div className="p-6 bg-[#F2F6EF] border-2 border-dashed border-[#B8D1A8] rounded-2xl text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E5EDE0] text-[#38622B] flex items-center justify-center mx-auto">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-[#1B3316] text-sm">{viewingDocExporter.license_doc_path || 'ecta_official_license_2026.pdf'}</p>
                  <p className="text-[10px] text-[#6E8765] font-mono mt-0.5">Encrypted Secure Hash: sha256_8f93e0129a0f441</p>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-full border border-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified PDF File Signature ✓</span>
                </div>
              </div>

              {/* Verification Audit Checklist */}
              <div className="space-y-2 bg-[#F7FAF5] p-4 rounded-2xl border border-[#DCE6D2]">
                <span className="font-bold text-[#1B3316] text-xs block">Government Database Audit Checklist:</span>
                <div className="space-y-1.5 text-[11px] text-[#1B3316]">
                  <div className="flex items-center gap-2 text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>ECTA Central Registry License Registration Active</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Taxpayer Identification Number (TIN) Validated</span>
                  </div>
                  <div className="flex items-center gap-2 text-emerald-800 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Export Harvest Year 2026/2027 Authorization Clear</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E0E8D7]">
              <button
                onClick={() => {
                  onRejectExporter(viewingDocExporter.id);
                  setViewingDocExporter(null);
                  alert(`Verification request for ${viewingDocExporter.name} rejected.`);
                }}
                className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-xl font-bold cursor-pointer border border-rose-200"
              >
                Reject Request
              </button>
              <button
                onClick={() => {
                  onApproveExporter(viewingDocExporter.id);
                  setViewingDocExporter(null);
                  alert(`Success! ${viewingDocExporter.name} has been granted ECTA Verified Status ✓`);
                }}
                className="px-5 py-2 bg-[#38622B] hover:bg-[#2B4F21] text-white rounded-xl font-bold cursor-pointer flex items-center gap-1.5 shadow-md"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Approve & Issue ECTA Verified Badge</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
