export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';
export type PlanTier = 'free' | 'standard' | 'verified';
export type InquiryStatus = 'new' | 'routed' | 'responded' | 'spam' | 'closed';
export type CoffeeFormat = 'green' | 'roasted' | 'ground';
export type ProcessType = 'washed' | 'natural' | 'honey' | 'other';

export type UserRole = 'super_admin' | 'content_editor' | 'author_exporter';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar_url?: string;
  bio?: string;
}

export interface RegionConfig {
  name: string;
  slug: string;
  flavor: string;
  altitude: string;
  photo: string;
  description?: string;
}

export interface SiteConfig {
  hero: {
    title: string;
    subtitle: string;
    badgeText: string;
    backgroundImage: string;
    buttonText: string;
  };
  showcase: {
    badgeText: string;
    heading: string;
    description: string;
    image: string;
  };
  regions: Record<string, RegionConfig>;
  branding: {
    siteName: string;
    logoSubtext: string;
    contactEmail: string;
    footerNotice: string;
  };
}

export interface PresetImage {
  id: string;
  title: string;
  category: 'origin' | 'washing_station' | 'green_beans' | 'cupping' | 'roasting' | 'hero';
  url: string;
}

export interface Exporter {
  id: string;
  owner_user_id: string;
  slug: string;
  name: string;
  tagline?: string;
  description: string;
  regions: string[];
  year_founded?: number;
  capacity_tons_yr?: number;
  formats: CoffeeFormat[];
  certifications: string[]; // e.g. 'organic', 'fairtrade', 'ra', 'utz'
  logo_url: string;
  photo_urls: string[];
  contact_email: string; // PRIVATE
  phone?: string;
  website?: string;
  license_no?: string;
  license_doc_path?: string;
  verification: VerificationStatus;
  plan: PlanTier;
  profile_approved: boolean;
  ai_draft?: AIDraftProfile | null;
  created_at: string;
  updated_at: string;
}

export interface CoffeeLot {
  id: string;
  exporter_id: string;
  name: string;
  region: string;
  process: ProcessType;
  grade: string; // 'G1'..'G5'
  variety?: string;
  altitude_m?: number;
  format: CoffeeFormat;
  min_order?: string;
  availability?: string; // 'in stock', 'next harvest', etc.
  description?: string;
  created_at: string;
}

export interface Inquiry {
  id: string;
  exporter_id: string;
  exporter_name?: string;
  buyer_name: string;
  buyer_email: string;
  buyer_company?: string;
  buyer_country: string;
  product_interest?: string;
  volume?: string; // e.g. 'sample', '<1 pallet', '1+ pallet', '1+ container'
  message: string;
  ai_score?: number; // 1..10
  ai_extract?: {
    volume_class?: string;
    format?: string;
    destination?: string;
    timeline?: string;
    category?: 'importer' | 'roaster' | 'distributor' | 'individual' | 'spam' | 'other';
  };
  status: InquiryStatus;
  created_at: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'Sourcing Guide' | 'Region Spotlight' | 'Market Insights' | 'Certifications';
  body_mdx: string;
  seo_title?: string;
  seo_description?: string;
  hero_image: string;
  published: boolean;
  published_at: string;
  read_time_min: number;
  author_name?: string;
  author_role?: UserRole;
}

export interface AdminAuditLog {
  id: number;
  admin_email: string;
  action: string;
  target_id?: string;
  detail?: any;
  created_at: string;
}

export interface AIDraftProfile {
  description: string;
  tagline: string;
  lots: Array<{
    name: string;
    region: string;
    process: ProcessType;
    grade: string;
    format: CoffeeFormat;
    description: string;
  }>;
  seo_title: string;
  seo_description: string;
}

export interface IntakeAnswers {
  companyName: string;
  yearFounded: string;
  regions: string[];
  formats: CoffeeFormat[];
  capacityTons: string;
  certifications: string[];
  specialtyStrengths: string;
  exportMarkets: string;
  keyDifferentiators: string;
  contactEmail: string;
}

export interface ExporterActivity {
  id: string;
  type: 'profile_updated' | 'inquiry_received' | 'lot_added' | 'license_uploaded' | 'plan_upgraded' | 'verification_status';
  title: string;
  description: string;
  timestamp: string;
  badgeColor?: 'emerald' | 'amber' | 'cyan' | 'rose' | 'stone';
}

