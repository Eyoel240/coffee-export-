import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { INITIAL_EXPORTERS, INITIAL_LOTS, INITIAL_ARTICLES, INITIAL_INQUIRIES, INITIAL_AUDIT_LOGS, INITIAL_SITE_CONFIG, INITIAL_USERS, PRESET_IMAGES } from './src/data/mockData.js';
import { generateProfileDraft, qualifyInquiry, generateContentDraft } from './src/lib/gemini.js';
import { Exporter, CoffeeLot, Inquiry, Article, AdminAuditLog, SiteConfig, AuthUser, UserRole } from './src/types.js';

// Derived root directory safely compatible across CJS bundle and TS dev execution
const rootDir = process.cwd();

// Server-side persistent state (in-memory initialized with rich seed data)
let exporters: Exporter[] = [...INITIAL_EXPORTERS];
let coffeeLots: CoffeeLot[] = [...INITIAL_LOTS];
let articles: Article[] = [...INITIAL_ARTICLES];
let inquiries: Inquiry[] = [...INITIAL_INQUIRIES];
let auditLogs: AdminAuditLog[] = [...INITIAL_AUDIT_LOGS];
let siteConfig: SiteConfig = JSON.parse(JSON.stringify(INITIAL_SITE_CONFIG));
let users: AuthUser[] = [...INITIAL_USERS];
let uploadedMedia: Array<{ id: string; name: string; url: string; timestamp: string }> = [
  {
    id: 'up_seed_1',
    name: 'ECTA_Cupping_Lab_Yirgacheffe.jpg',
    url: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=800&auto=format&fit=crop&q=80',
    timestamp: '10:15 AM'
  },
  {
    id: 'up_seed_2',
    name: 'Sidama_Highland_Washing_Station.jpg',
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80',
    timestamp: '11:42 AM'
  }
];

// Backend Middleware for Admin Role Authorization
const ADMIN_ROLES: string[] = ['super_admin', 'admin', 'content_editor'];

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const role = (req.headers['x-user-role'] as string) || 'buyer';
  if (!ADMIN_ROLES.includes(role as UserRole)) {
    return res.status(403).json({
      error: {
        code: 'FORBIDDEN',
        message: 'Admin or Content Editor privileges required to perform this backend action.'
      }
    });
  }
  next();
}

function requireSuperAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const role = (req.headers['x-user-role'] as string) || 'buyer';
  if (role !== 'super_admin') {
    return res.status(403).json({
      error: {
        code: 'FORBIDDEN',
        message: 'Super Admin privileges required to manage roles and RBAC settings.'
      }
    });
  }
  next();
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Direct ZIP package download endpoint for developers
  app.get('/api/download-zip', (req, res) => {
    const zipPath = path.join(rootDir, 'public', 'project-source.zip');
    res.download(zipPath, 'ethiopian-coffee-export-directory.zip', (err) => {
      if (err && !res.headersSent) {
        res.status(500).send('ZIP package file not found');
      }
    });
  });

  // API Routes

  // 1. GET /api/exporters - Filterable & Search list
  // Ordering logic: Verified plan -> Standard plan -> Free plan
  app.get('/api/exporters', (req, res) => {
    const { region, format, process, grade, certification, verified, search } = req.query;

    let result = exporters.filter(e => e.profile_approved);

    if (region && typeof region === 'string') {
      const regionList = region.split(',').map(r => r.trim().toLowerCase());
      result = result.filter(e => e.regions.some(r => regionList.includes(r.toLowerCase())));
    }

    if (format && typeof format === 'string') {
      const formatList = format.split(',').map(f => f.trim().toLowerCase());
      result = result.filter(e => e.formats.some(f => formatList.includes(f.toLowerCase())));
    }

    if (certification && typeof certification === 'string') {
      const certList = certification.split(',').map(c => c.trim().toLowerCase());
      result = result.filter(e => e.certifications.some(c => certList.includes(c.toLowerCase())));
    }

    if (verified === 'true') {
      result = result.filter(e => e.verification === 'verified');
    }

    if (search && typeof search === 'string') {
      const q = search.toLowerCase();
      result = result.filter(
        e =>
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.tagline?.toLowerCase().includes(q) ||
          e.regions.some(r => r.toLowerCase().includes(q))
      );
    }

    // Sort: Verified plan first, then Standard, then Free
    const planRank: Record<string, number> = { verified: 3, standard: 2, free: 1 };
    result.sort((a, b) => {
      const rankA = planRank[a.plan] || 1;
      const rankB = planRank[b.plan] || 1;
      if (rankB !== rankA) return rankB - rankA;
      // Secondary: verified status
      if (a.verification === 'verified' && b.verification !== 'verified') return -1;
      if (b.verification === 'verified' && a.verification !== 'verified') return 1;
      return a.name.localeCompare(b.name);
    });

    res.json(result);
  });

  // 2. GET /api/exporters/:slug - Single Exporter details + Lots
  app.get('/api/exporters/:slug', (req, res) => {
    const exporter = exporters.find(e => e.slug === req.params.slug);
    if (!exporter) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Exporter not found' } });
    }
    const lots = coffeeLots.filter(l => l.exporter_id === exporter.id);
    res.json({ exporter, lots });
  });

  // 3. POST /api/exporters - Create or update exporter
  app.post('/api/exporters', (req, res) => {
    const data = req.body;
    const existingIndex = exporters.findIndex(e => e.id === data.id || e.slug === data.slug);

    if (existingIndex >= 0) {
      exporters[existingIndex] = {
        ...exporters[existingIndex],
        ...data,
        updated_at: new Date().toISOString()
      };
      return res.json(exporters[existingIndex]);
    } else {
      const newExporter: Exporter = {
        id: data.id || `exp-${Date.now()}`,
        owner_user_id: data.owner_user_id || 'usr-current',
        slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        name: data.name || 'New Exporter',
        tagline: data.tagline,
        description: data.description || '',
        regions: data.regions || ['Yirgacheffe'],
        year_founded: data.year_founded || new Date().getFullYear(),
        capacity_tons_yr: data.capacity_tons_yr || 100,
        formats: data.formats || ['green'],
        certifications: data.certifications || [],
        logo_url: data.logo_url || 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80',
        photo_urls: data.photo_urls || ['https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80'],
        contact_email: data.contact_email || 'contact@exporter.com',
        phone: data.phone,
        website: data.website,
        license_no: data.license_no,
        license_doc_path: data.license_doc_path,
        verification: 'pending',
        plan: data.plan || 'free',
        profile_approved: false, // requires admin approval
        ai_draft: data.ai_draft,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      exporters.push(newExporter);
      return res.status(201).json(newExporter);
    }
  });

  // 4. POST /api/exporters/:id/lots - Create or Update Coffee Lot
  app.post('/api/exporters/:id/lots', (req, res) => {
    const exporterId = req.params.id;
    const lotData = req.body;

    const newLot: CoffeeLot = {
      id: lotData.id || `lot-${Date.now()}`,
      exporter_id: exporterId,
      name: lotData.name || 'Specialty Green Coffee',
      region: lotData.region || 'Yirgacheffe',
      process: lotData.process || 'washed',
      grade: lotData.grade || 'G1',
      variety: lotData.variety || 'Heirloom Arabica',
      altitude_m: lotData.altitude_m || 2000,
      format: lotData.format || 'green',
      min_order: lotData.min_order || '10 bags (600 kg)',
      availability: lotData.availability || 'in stock',
      description: lotData.description || '',
      created_at: new Date().toISOString()
    };

    const existingIdx = coffeeLots.findIndex(l => l.id === newLot.id);
    if (existingIdx >= 0) {
      coffeeLots[existingIdx] = newLot;
    } else {
      coffeeLots.push(newLot);
    }

    res.json(newLot);
  });

  // 5. DELETE /api/exporters/:id/lots/:lotId
  app.delete('/api/exporters/:id/lots/:lotId', (req, res) => {
    coffeeLots = coffeeLots.filter(l => l.id !== req.params.lotId);
    res.json({ success: true });
  });

  // 6. POST /api/inquiries - Submit B2B lead, qualify via AI, route or hold
  app.post('/api/inquiries', async (req, res) => {
    const { exporter_id, buyer_name, buyer_email, buyer_company, buyer_country, product_interest, volume, message } = req.body;

    if (!buyer_name || !buyer_email || !buyer_country || !message) {
      return res.status(400).json({ error: { code: 'INVALID_INPUT', message: 'Missing required inquiry fields' } });
    }

    const exporter = exporters.find(e => e.id === exporter_id || e.slug === exporter_id);
    const exporterName = exporter ? exporter.name : 'Ethiopian Exporter';

    // AI Qualification
    const qual = await qualifyInquiry({
      buyer_name,
      buyer_email,
      buyer_company,
      buyer_country,
      product_interest,
      volume,
      message
    }, exporterName);

    const newInquiry: Inquiry = {
      id: `inq-${Date.now()}`,
      exporter_id: exporter ? exporter.id : exporter_id,
      exporter_name: exporterName,
      buyer_name,
      buyer_email,
      buyer_company,
      buyer_country,
      product_interest,
      volume,
      message,
      ai_score: qual.score,
      ai_extract: qual.extract,
      status: qual.score >= 4 ? 'routed' : 'spam',
      created_at: new Date().toISOString()
    };

    inquiries.push(newInquiry);

    res.status(201).json({
      success: true,
      inquiry: newInquiry,
      routed: newInquiry.status === 'routed',
      isHighValueLead: qual.score >= 7,
      message: 'Inquiry submitted successfully. The exporter will review and reply directly.'
    });
  });

  // 7. GET /api/inquiries - Exporter or Admin view
  app.get('/api/inquiries', (req, res) => {
    const { exporter_id, status } = req.query;
    let result = [...inquiries];

    if (exporter_id && typeof exporter_id === 'string') {
      result = result.filter(i => i.exporter_id === exporter_id);
    }
    if (status && typeof status === 'string') {
      result = result.filter(i => i.status === status);
    }

    res.json(result);
  });

  // 8. POST /api/ai/profile - AI Listing Agent
  app.post('/api/ai/profile', async (req, res) => {
    const { answers, language } = req.body;
    try {
      const draft = await generateProfileDraft(answers || {}, language || 'en');
      res.json(draft);
    } catch (err: any) {
      res.status(500).json({ error: { code: 'AI_ERROR', message: err.message } });
    }
  });

  // 9. POST /api/ai/qualify - AI Lead Qualifier internal endpoint
  app.post('/api/ai/qualify', async (req, res) => {
    const { inquiry, exporterName } = req.body;
    try {
      const qual = await qualifyInquiry(inquiry, exporterName || 'Exporter');
      res.json(qual);
    } catch (err: any) {
      res.status(500).json({ error: { code: 'AI_ERROR', message: err.message } });
    }
  });

  // 10. POST /api/ai/content - AI Content Engine generator for Admin
  app.post('/api/ai/content', async (req, res) => {
    const { type, topic } = req.body;
    try {
      const content = await generateContentDraft(type || 'article', topic || 'Ethiopian Specialty Coffee');
      res.json(content);
    } catch (err: any) {
      res.status(500).json({ error: { code: 'AI_ERROR', message: err.message } });
    }
  });

  // 11. GET & POST /api/site-config - Manage dynamic site image content, hero, showcase & regions
  app.get('/api/site-config', (req, res) => {
    res.json(siteConfig);
  });

  app.post('/api/site-config', requireAdmin, (req, res) => {
    const updated = req.body;
    if (updated.hero) siteConfig.hero = { ...siteConfig.hero, ...updated.hero };
    if (updated.showcase) siteConfig.showcase = { ...siteConfig.showcase, ...updated.showcase };
    if (updated.regions) siteConfig.regions = { ...siteConfig.regions, ...updated.regions };
    if (updated.branding) siteConfig.branding = { ...siteConfig.branding, ...updated.branding };

    const adminEmail = (req.headers['x-user-email'] as string) || 'admin@ethiopiancoffeeexport.com';

    // Record in audit log
    auditLogs.unshift({
      id: auditLogs.length + 1,
      admin_email: adminEmail,
      action: 'UPDATE_SITE_CONFIG',
      detail: { message: 'Updated site image assets and banner content' },
      created_at: new Date().toISOString()
    });

    res.json({ success: true, siteConfig });
  });

  // 12. GET /api/media/presets - Preset image library
  app.get('/api/media/presets', (req, res) => {
    res.json(PRESET_IMAGES);
  });

  // 13. Admin Server-Side Uploaded Media Library Endpoints
  app.get('/api/admin/media', requireAdmin, (req, res) => {
    res.json(uploadedMedia);
  });

  app.post('/api/admin/media/upload', requireAdmin, (req, res) => {
    const { name, url } = req.body;
    if (!name || !url) {
      return res.status(400).json({ error: { code: 'INVALID_INPUT', message: 'Name and image URL are required' } });
    }

    const newMedia = {
      id: `up_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name,
      url,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    uploadedMedia.unshift(newMedia);

    auditLogs.unshift({
      id: auditLogs.length + 1,
      admin_email: (req.headers['x-user-email'] as string) || 'admin@ethiopiancoffeeexport.com',
      action: 'UPLOAD_MEDIA_ASSET',
      target_id: newMedia.id,
      detail: { name: newMedia.name },
      created_at: new Date().toISOString()
    });

    res.status(201).json(newMedia);
  });

  app.delete('/api/admin/media/:id', requireAdmin, (req, res) => {
    const mediaId = req.params.id;
    uploadedMedia = uploadedMedia.filter(m => m.id !== mediaId);
    res.json({ success: true, message: 'Media asset deleted successfully' });
  });

  // 14. GET & POST /api/auth/users - Role-Based Auth User Management
  app.get('/api/auth/users', (req, res) => {
    res.json(users);
  });

  app.post('/api/auth/users', (req, res) => {
    const { id, name, email, role, bio } = req.body;
    const existing = users.find(u => u.id === id || u.email === email);
    if (existing) {
      existing.name = name || existing.name;
      existing.role = role || existing.role;
      existing.bio = bio ?? existing.bio;
      res.json(existing);
    } else {
      const newUser: AuthUser = {
        id: id || `usr-${Date.now()}`,
        name: name || 'New User',
        email: email || 'user@ethiopiancoffeeexport.com',
        role: role || 'content_editor',
        bio: bio || ''
      };
      users.push(newUser);
      res.status(201).json(newUser);
    }
  });

  // Super Admin backend endpoint to update user roles with RBAC check
  app.post('/api/admin/users/role', requireSuperAdmin, (req, res) => {
    const { userId, newRole } = req.body;
    const targetUser = users.find(u => u.id === userId);
    if (!targetUser) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Target user not found' } });
    }

    const oldRole = targetUser.role;
    targetUser.role = newRole;

    const adminEmail = (req.headers['x-user-email'] as string) || 'superadmin@ethiopiancoffeeexport.com';

    auditLogs.unshift({
      id: auditLogs.length + 1,
      admin_email: adminEmail,
      action: 'UPDATE_USER_ROLE',
      target_id: userId,
      detail: { user_name: targetUser.name, oldRole, newRole },
      created_at: new Date().toISOString()
    });

    res.json({ success: true, user: targetUser });
  });

  // 15. GET, POST, DELETE /api/articles - Articles & Blog CMS
  app.get('/api/articles', (req, res) => {
    res.json(articles);
  });

  app.post('/api/articles', (req, res) => {
    const articleData = req.body;
    const userRole = (req.headers['x-user-role'] as string) || articleData.author_role || 'super_admin';
    const userName = (req.headers['x-user-name'] as string) || articleData.author_name || 'Abebe Bikila';

    // Exporter authors create drafts by default unless approved by editor/admin
    const isPublished = userRole === 'author_exporter' ? false : (articleData.published ?? true);

    const newArticle: Article = {
      id: articleData.id || `art-${Date.now()}`,
      slug: articleData.slug || articleData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      title: articleData.title || 'Untitled Article',
      category: articleData.category || 'Sourcing Guide',
      body_mdx: articleData.body_mdx || '',
      seo_title: articleData.seo_title,
      seo_description: articleData.seo_description,
      hero_image: articleData.hero_image || 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&auto=format&fit=crop&q=80',
      published: isPublished,
      published_at: articleData.published_at || new Date().toISOString(),
      read_time_min: articleData.read_time_min || 5,
      author_name: userName,
      author_role: userRole as UserRole
    };

    const existingIdx = articles.findIndex(a => a.id === newArticle.id || a.slug === newArticle.slug);
    if (existingIdx >= 0) {
      articles[existingIdx] = newArticle;
    } else {
      articles.unshift(newArticle);
    }

    auditLogs.unshift({
      id: auditLogs.length + 1,
      admin_email: userName,
      action: existingIdx >= 0 ? 'UPDATE_ARTICLE' : 'CREATE_ARTICLE',
      target_id: newArticle.id,
      detail: { title: newArticle.title, published: newArticle.published, category: newArticle.category },
      created_at: new Date().toISOString()
    });

    res.json(newArticle);
  });

  app.delete('/api/articles/:id', requireAdmin, (req, res) => {
    const articleId = req.params.id;
    const initialLen = articles.length;
    articles = articles.filter(a => a.id !== articleId && a.slug !== articleId);

    if (articles.length < initialLen) {
      auditLogs.unshift({
        id: auditLogs.length + 1,
        admin_email: (req.headers['x-user-email'] as string) || 'admin@ethiopiancoffeeexport.com',
        action: 'DELETE_ARTICLE',
        target_id: articleId,
        detail: { articleId },
        created_at: new Date().toISOString()
      });
      return res.json({ success: true, message: 'Article deleted successfully' });
    } else {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Article not found' } });
    }
  });

  // 16. Admin Endpoint: GET /api/admin/exporters - Fetch all exporters (including unapproved)
  app.get('/api/admin/exporters', requireAdmin, (req, res) => {
    res.json(exporters);
  });

  // 17. POST /api/admin/verify - Admin Verification & Profile Approval
  app.post('/api/admin/verify', requireAdmin, (req, res) => {
    const { exporter_id, action, reason, admin_email } = req.body; 
    // action: 'verify' | 'reject' | 'approve_profile' | 'suspend' | 'toggle_badge' | 'update_plan'

    const exporter = exporters.find(e => e.id === exporter_id);
    if (!exporter) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Exporter not found' } });
    }

    if (action === 'verify') {
      exporter.verification = 'verified';
      exporter.profile_approved = true;
      exporter.plan = 'verified';
    } else if (action === 'reject') {
      exporter.verification = 'rejected';
    } else if (action === 'approve_profile') {
      exporter.profile_approved = true;
      exporter.verification = 'verified';
    } else if (action === 'suspend') {
      exporter.profile_approved = false;
    } else if (action === 'toggle_badge') {
      exporter.verification = exporter.verification === 'verified' ? 'unverified' : 'verified';
    } else if (action === 'update_plan' && req.body.plan) {
      exporter.plan = req.body.plan;
    }

    const performerEmail = admin_email || (req.headers['x-user-email'] as string) || 'admin@ethiopiancoffeeexport.com';

    const log: AdminAuditLog = {
      id: auditLogs.length + 1,
      admin_email: performerEmail,
      action: action.toUpperCase(),
      target_id: exporter_id,
      detail: { name: exporter.name, verification: exporter.verification, profile_approved: exporter.profile_approved, reason: reason || 'Admin action executed' },
      created_at: new Date().toISOString()
    };
    auditLogs.unshift(log);

    res.json({ success: true, exporter, log });
  });

  // 18. GET /api/admin/analytics - Server-calculated platform metrics
  app.get('/api/admin/analytics', requireAdmin, (req, res) => {
    const totalExporters = exporters.length;
    const verifiedExporters = exporters.filter(e => e.verification === 'verified').length;
    const pendingExporters = exporters.filter(e => e.verification === 'pending' || !e.profile_approved).length;
    const totalLots = coffeeLots.length;
    const totalInquiries = inquiries.length;
    const routedInquiries = inquiries.filter(i => i.status === 'routed').length;
    const highValueLeads = inquiries.filter(i => i.ai_score >= 7).length;

    res.json({
      overview: {
        totalExporters,
        verifiedExporters,
        pendingExporters,
        totalLots,
        totalInquiries,
        routedInquiries,
        highValueLeads,
        publishedArticles: articles.filter(a => a.published).length
      },
      recentAuditLogs: auditLogs.slice(0, 10),
      timestamp: new Date().toISOString()
    });
  });

  // 19. GET /api/admin/audit-logs
  app.get('/api/admin/audit-logs', requireAdmin, (req, res) => {
    res.json(auditLogs);
  });

  // 14. POST /api/webhooks/paddle - Subscription payment webhook
  app.post('/api/webhooks/paddle', (req, res) => {
    const { exporter_id, plan_tier, event_type } = req.body;
    const exporter = exporters.find(e => e.id === exporter_id);
    if (exporter) {
      if (plan_tier) {
        exporter.plan = plan_tier;
      }
      auditLogs.unshift({
        id: auditLogs.length + 1,
        admin_email: 'paddle_webhook',
        action: 'PADDLE_SUBSCRIPTION_UPDATE',
        target_id: exporter_id,
        detail: { event_type, plan_tier },
        created_at: new Date().toISOString()
      });
    }
    res.json({ received: true });
  });

  // 15. GET /api/sitemap.xml
  app.get('/api/sitemap.xml', (req, res) => {
    const baseUrl = process.env.APP_URL || 'https://ethiopiancoffeeexport.com';
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    const staticRoutes = ['', '/exporters', '/learn', '/rfq', '/for-exporters', '/for-exporters/am'];
    staticRoutes.forEach(r => {
      xml += `  <url><loc>${baseUrl}${r}</loc><changefreq>daily</changefreq><priority>0.9</priority></url>\n`;
    });

    const regions = ['yirgacheffe', 'sidama', 'guji', 'limu', 'harrar', 'jimma', 'kaffa', 'bench-maji'];
    regions.forEach(reg => {
      xml += `  <url><loc>${baseUrl}/regions/${reg}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
    });

    exporters.filter(e => e.profile_approved).forEach(e => {
      xml += `  <url><loc>${baseUrl}/exporters/${e.slug}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
    });

    articles.filter(a => a.published).forEach(a => {
      xml += `  <url><loc>${baseUrl}/learn/${a.slug}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n`;
    });

    xml += `</urlset>`;
    res.setHeader('Content-Type', 'text/xml');
    res.send(xml);
  });

  // Vite Middleware for Dev or Static Serving for Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
