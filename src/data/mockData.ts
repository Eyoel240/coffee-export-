import { Exporter, CoffeeLot, Article, Inquiry, AdminAuditLog, AuthUser, SiteConfig, PresetImage } from '../types';

export const INITIAL_EXPORTERS: Exporter[] = [
  {
    id: 'exp-1',
    owner_user_id: 'usr-1',
    slug: 'primrose-coffee-export',
    name: 'Primrose Coffee Export PLC',
    tagline: 'Precision Grade 1 Specialty Coffee Exporter from Yirgacheffe & Guji',
    description: 'Primrose Coffee Export PLC is a leading Ethiopian specialty coffee exporter operating state-of-the-art washing stations in Gedeb, Yirgacheffe, and Hambela, Guji. Founded in 2010 by coffee legacy families, Primrose exports over 3,500 metric tons annually to premium specialty roasters in Europe, North America, and East Asia.',
    regions: ['Yirgacheffe', 'Guji', 'Sidama'],
    year_founded: 2010,
    capacity_tons_yr: 3500,
    formats: ['green', 'roasted'],
    certifications: ['organic', 'fairtrade', 'ra'],
    logo_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'export@primrosecoffee.com',
    phone: '+251 11 662 8890',
    website: 'https://primrosecoffee.com',
    license_no: 'ECTA/EXP/2024/091',
    license_doc_path: 'licenses/primrose_ecta_2024.pdf',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2026-08-01T10:00:00Z'
  },
  {
    id: 'exp-2',
    owner_user_id: 'usr-2',
    slug: 'kerchanshe-trading',
    name: 'Kerchanshe Trading PLC',
    tagline: 'Ethiopia’s Largest Producer & Exporter of Traceable Specialty & Grade Coffees',
    description: 'Kerchanshe Trading is Ethiopia’s top coffee exporter with over 45 washing stations and dry mills across Yirgacheffe, Sidama, Guji, Limu, and Jimma. Operating direct-trade models with over 20,000 smallholder farming partners, Kerchanshe delivers high-volume consistency with single-origin micro-lot precision.',
    regions: ['Yirgacheffe', 'Sidama', 'Guji', 'Limu', 'Jimma'],
    year_founded: 2004,
    capacity_tons_yr: 18000,
    formats: ['green', 'roasted', 'ground'],
    certifications: ['organic', 'fairtrade', 'ra', 'utz'],
    logo_url: 'https://images.unsplash.com/photo-1559525839-b18514d33500?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'info@kerchanshe.com',
    phone: '+251 11 551 2234',
    website: 'https://kerchanshe.com',
    license_no: 'ECTA/EXP/2024/002',
    license_doc_path: 'licenses/kerchanshe_ecta_2024.pdf',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-02-01T08:00:00Z',
    updated_at: '2026-08-05T12:00:00Z'
  },
  {
    id: 'exp-3',
    owner_user_id: 'usr-3',
    slug: 'yirgacheffe-farmers-union',
    name: 'Yirgacheffe Coffee Farmers Cooperative Union (YCFCU)',
    tagline: 'Official Cooperative Union Representing 300,000 Smallholder Coffee Farmers',
    description: 'Representing over 28 primary cooperative societies in Yirgacheffe, Dilla, Gedeb, and Kochere, YCFCU exports 100% Fairtrade and Organic certified green coffee beans directly to international buyers worldwide, preserving ancestral garden-coffee traditions.',
    regions: ['Yirgacheffe'],
    year_founded: 2002,
    capacity_tons_yr: 12000,
    formats: ['green'],
    certifications: ['organic', 'fairtrade'],
    logo_url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'yirgaunion@ethionet.et',
    phone: '+251 11 442 6600',
    website: 'https://yirgacheffeunion.com',
    license_no: 'ECTA/EXP/2024/015',
    license_doc_path: 'licenses/ycfcu_ecta_2024.pdf',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2026-07-28T09:00:00Z'
  },
  {
    id: 'exp-4',
    owner_user_id: 'usr-4',
    slug: 'legese-sherefa',
    name: 'Legese Sherefa Coffee Exporter',
    tagline: 'Historic Family Exporter Specializing in Harrar, Sidama & Guji Green Coffee',
    description: 'Legese Sherefa Coffee is one of Ethiopia’s pioneering private coffee export houses established in 1988. Known for traditional sundried Harrar Longberry as well as modern washed Guji specialty lots.',
    regions: ['Harrar', 'Sidama', 'Guji'],
    year_founded: 1988,
    capacity_tons_yr: 4200,
    formats: ['green'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'sales@legesesherefa.com',
    phone: '+251 11 552 1109',
    website: 'https://legesesherefa.com',
    license_no: 'ECTA/EXP/2024/044',
    license_doc_path: 'licenses/legese_sherefa.pdf',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-03-01T08:00:00Z',
    updated_at: '2026-07-20T11:00:00Z'
  },
  {
    id: 'exp-5',
    owner_user_id: 'usr-5',
    slug: 'alo-coffee-estate',
    name: 'Alo Coffee Estate & Processing',
    tagline: 'Ultra-High Altitude Bensa Sidama Micro-Lot Specialist (Cup of Excellence Winner)',
    description: 'Located at 2,400+ meters in Bensa, Sidama, Alo Coffee produces competition-grade natural and honey process micro-lots with vibrant floral notes, raspberry sweetness, and winey complexity. Multiple Cup of Excellence finalist.',
    regions: ['Sidama'],
    year_founded: 2018,
    capacity_tons_yr: 450,
    formats: ['green', 'roasted'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'tamiru@alocoffee.com',
    phone: '+251 91 123 4567',
    website: 'https://alocoffee.com',
    license_no: 'ECTA/EXP/2024/112',
    license_doc_path: 'licenses/alo_coffee_ecta.pdf',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-03-15T08:00:00Z',
    updated_at: '2026-08-02T14:00:00Z'
  },
  {
    id: 'exp-6',
    owner_user_id: 'usr-6',
    slug: 'snap-specialty-coffee',
    name: 'SNAP Specialty Coffee PLC',
    tagline: 'Eco-Friendly Washing Stations & Traceable Micro-Lots across Guji & Gedeb',
    description: 'SNAP Specialty Coffee owns and operates eco-conscious processing sites in Nensebo, Hambela, Gedeb, and Chelbesa. Dedicated to water recycled washing and African raised bed drying.',
    regions: ['Guji', 'Yirgacheffe'],
    year_founded: 2017,
    capacity_tons_yr: 2100,
    formats: ['green'],
    certifications: ['organic', 'ra'],
    logo_url: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'trade@snapcoffee.com',
    phone: '+251 11 661 7722',
    website: 'https://snapcoffee.com',
    license_no: 'ECTA/EXP/2024/078',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-04-01T08:00:00Z',
    updated_at: '2026-07-25T16:00:00Z'
  },
  {
    id: 'exp-7',
    owner_user_id: 'usr-7',
    slug: 'metad-agricultural',
    name: 'METAD Agricultural Development PLC',
    tagline: 'Pioneering Organic & Women-Led Specialty Coffee Farms in Hambela, Guji',
    description: 'METAD operates the famous Hambela Coffee Estate in Guji, featuring Africa’s first SCAA-certified quality control laboratory. Recognized for gender equity and sustainable agroforestry.',
    regions: ['Guji', 'Yirgacheffe'],
    year_founded: 2012,
    capacity_tons_yr: 1600,
    formats: ['green', 'roasted'],
    certifications: ['organic', 'fairtrade', 'ra'],
    logo_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'aman@metad.com',
    phone: '+251 11 618 9090',
    website: 'https://metad.com',
    license_no: 'ECTA/EXP/2024/023',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-02-10T08:00:00Z',
    updated_at: '2026-08-04T10:00:00Z'
  },
  {
    id: 'exp-8',
    owner_user_id: 'usr-8',
    slug: 'testi-coffee',
    name: 'Testi Coffee Trading PLC',
    tagline: 'Direct-Trade Washing Stations in West Arsi, Guji & Yirgacheffe',
    description: 'Testi Coffee operates washing stations in Nensebo, Guji, and Gedeb. Specializing in high-scoring Anaerobic, Honey, and Natural process lots.',
    regions: ['Guji', 'Sidama', 'Yirgacheffe'],
    year_founded: 2009,
    capacity_tons_yr: 2800,
    formats: ['green'],
    certifications: ['organic', 'fairtrade'],
    logo_url: 'https://images.unsplash.com/photo-1559525839-b18514d33500?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'yonis@testicoffee.com',
    phone: '+251 11 663 3311',
    website: 'https://testicoffee.com',
    license_no: 'ECTA/EXP/2024/055',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-04-10T08:00:00Z',
    updated_at: '2026-07-29T15:00:00Z'
  },
  {
    id: 'exp-9',
    owner_user_id: 'usr-9',
    slug: 'limu-kossa-farm',
    name: 'Limu Kossa Specialty Agro-Farm',
    tagline: 'Shade-Grown Forest Organic Green Coffee Exporter from Limu, Jimma',
    description: 'Limu Kossa is an organic agro-forestry farm spanning 200+ hectares in Limu Seka. Producing high-altitude washed and natural G1 coffees under native tree canopies.',
    regions: ['Limu', 'Jimma'],
    year_founded: 2000,
    capacity_tons_yr: 800,
    formats: ['green', 'roasted'],
    certifications: ['organic', 'fairtrade', 'ra'],
    logo_url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'girma@limukossa.com',
    phone: '+251 11 550 4455',
    website: 'https://limukossa.com',
    license_no: 'ECTA/EXP/2024/067',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-03-20T08:00:00Z',
    updated_at: '2026-07-15T12:00:00Z'
  },
  {
    id: 'exp-10',
    owner_user_id: 'usr-10',
    slug: 'bench-maji-forest-union',
    name: 'Bench Maji Forest Coffee Farmers Union',
    tagline: 'Ancestral Gesha & Forest Wild Coffee Exporter from Bench Maji Southwest Ethiopia',
    description: 'Bench Maji Union exports rare native Gesha wild coffee harvested directly from the natural forest biosphere reserve in Southwest Ethiopia.',
    regions: ['Bench Maji'],
    year_founded: 2005,
    capacity_tons_yr: 1500,
    formats: ['green'],
    certifications: ['organic', 'fairtrade'],
    logo_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'info@benchmajicoffee.org',
    phone: '+251 47 111 8899',
    website: 'https://benchmajicoffee.org',
    license_no: 'ECTA/EXP/2024/082',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-01-25T08:00:00Z',
    updated_at: '2026-08-03T11:00:00Z'
  },
  {
    id: 'exp-11',
    owner_user_id: 'usr-11',
    slug: 'kaffa-forest-coffee',
    name: 'Kaffa Wild Forest Coffee Producers PLC',
    tagline: 'Birthplace of Arabica — Wild Harvested & Shade Forest Organic Specialty Coffee',
    description: 'Rooted in the ancient Kaffa province where Arabica coffee originated, Kaffa Wild Forest Producers export single-origin shade-grown coffees rich in spice and dark chocolate undertones.',
    regions: ['Kaffa'],
    year_founded: 2011,
    capacity_tons_yr: 950,
    formats: ['green', 'ground'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'kaffaforest@ethionet.et',
    phone: '+251 47 331 0022',
    website: 'https://kaffaforestcoffee.com',
    license_no: 'ECTA/EXP/2024/104',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-05-01T08:00:00Z',
    updated_at: '2026-07-18T10:00:00Z'
  },
  {
    id: 'exp-12',
    owner_user_id: 'usr-12',
    slug: 'hambela-estate-exporters',
    name: 'Hambela Valley Specialty Exporters',
    tagline: 'Grade 1 Micro-Lots from High-Altitude Guji Ecosystems',
    description: 'Hambela Valley Specialty Exporters produces high-altitude washed and natural Arabica micro-lots featuring intense floral aromas and complex acidity.',
    regions: ['Guji'],
    year_founded: 2016,
    capacity_tons_yr: 1100,
    formats: ['green'],
    certifications: ['organic', 'ra'],
    logo_url: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'export@hambelavalley.com',
    phone: '+251 11 662 4400',
    website: 'https://hambelavalley.com',
    license_no: 'ECTA/EXP/2024/133',
    verification: 'pending',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-05-15T08:00:00Z',
    updated_at: '2026-08-08T09:00:00Z'
  },
  {
    id: 'exp-13',
    owner_user_id: 'usr-13',
    slug: 'taramesa-specialty-coffee',
    name: 'Taramesa Sidama Specialty Exporter',
    tagline: 'Direct-Trade Washed & Honey Process Green Coffee Beans from Arbegona & Dale',
    description: 'Taramesa Specialty Coffee connects micro-growers in Sidama Zone (Arbegona, Bensa, Dale) with specialty buyers across North America and Australia.',
    regions: ['Sidama'],
    year_founded: 2019,
    capacity_tons_yr: 650,
    formats: ['green'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'info@taramesacoffee.com',
    phone: '+251 91 223 9988',
    website: 'https://taramesacoffee.com',
    license_no: 'ECTA/EXP/2024/145',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-06-01T08:00:00Z',
    updated_at: '2026-07-22T14:00:00Z'
  },
  {
    id: 'exp-14',
    owner_user_id: 'usr-14',
    slug: 'birhanu-coffee-trade',
    name: 'Birhanu Family Coffee Export',
    tagline: 'Premium Grade 2 & Grade 4 Commercial & Specialty Green Beans',
    description: 'Birhanu Family Coffee Export supplies bulk volume green Arabica coffee beans from Jimma, Limu, and Sidama for high-capacity global roasters.',
    regions: ['Jimma', 'Limu', 'Sidama'],
    year_founded: 1995,
    capacity_tons_yr: 6000,
    formats: ['green', 'ground'],
    certifications: ['fairtrade'],
    logo_url: 'https://images.unsplash.com/photo-1559525839-b18514d33500?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'birhanu@birhanu-coffee.et',
    phone: '+251 11 440 1200',
    website: 'https://birhanu-coffee.et',
    license_no: 'ECTA/EXP/2024/030',
    verification: 'unverified',
    plan: 'free',
    profile_approved: true,
    created_at: '2024-02-20T08:00:00Z',
    updated_at: '2026-06-10T11:00:00Z'
  },
  {
    id: 'exp-15',
    owner_user_id: 'usr-15',
    slug: 'gedeb-royal-specialty',
    name: 'Gedeb Royal Specialty Coffee',
    tagline: 'High Altitude Yirgacheffe Gedeb Washed & Anaerobic Fermentation Lots',
    description: 'Specialist exporter located in Gedeb, southern Yirgacheffe zone. Famous for producing jasmine-scented Grade 1 washed coffees and experimental yeast fermentation lots.',
    regions: ['Yirgacheffe'],
    year_founded: 2021,
    capacity_tons_yr: 500,
    formats: ['green', 'roasted'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'gedebroyal@gmail.com',
    phone: '+251 91 334 5566',
    website: 'https://gedebroyalcoffee.com',
    license_no: 'ECTA/EXP/2024/189',
    verification: 'verified',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-06-15T08:00:00Z',
    updated_at: '2026-08-01T15:00:00Z'
  },
  {
    id: 'exp-16',
    owner_user_id: 'usr-16',
    slug: 'harrar-sun-dried-coffee',
    name: 'Harrar Sun-Dried Heritage Exporters',
    tagline: 'Traditional Sundried Natural Harrar Longberry & Shortberry Exporters',
    description: 'Exporting classic sun-dried Harrar beans with signature blueberry jam, dark cocoa, and spice aromatics directly from Eastern Ethiopia.',
    regions: ['Harrar'],
    year_founded: 1999,
    capacity_tons_yr: 2400,
    formats: ['green', 'roasted', 'ground'],
    certifications: ['fairtrade'],
    logo_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'orders@harrarheritage.com',
    phone: '+251 25 666 0199',
    website: 'https://harrarheritage.com',
    license_no: 'ECTA/EXP/2024/019',
    verification: 'unverified',
    plan: 'free',
    profile_approved: true,
    created_at: '2024-03-10T08:00:00Z',
    updated_at: '2026-05-18T12:00:00Z'
  },
  {
    id: 'exp-17',
    owner_user_id: 'usr-17',
    slug: 'jimma-zone-cooperative',
    name: 'Jimma Zone Farmers Union PLC',
    tagline: 'Washed Limu & Natural Jimma Green Beans for Wholesale Importers',
    description: 'Regional producer union exporting washed Limu Grade 2 and natural Jimma Grade 4 and Grade 5 for commercial blending and single-origin offerings.',
    regions: ['Jimma', 'Limu'],
    year_founded: 2007,
    capacity_tons_yr: 8500,
    formats: ['green'],
    certifications: ['fairtrade', 'utz'],
    logo_url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'jimmaunion@ethionet.et',
    phone: '+251 47 111 2233',
    website: 'https://jimmaunion.com',
    license_no: 'ECTA/EXP/2024/052',
    verification: 'unverified',
    plan: 'free',
    profile_approved: true,
    created_at: '2024-04-05T08:00:00Z',
    updated_at: '2026-06-20T09:00:00Z'
  },
  {
    id: 'exp-18',
    owner_user_id: 'usr-18',
    slug: 'nensebo-guji-valley',
    name: 'Nensebo Guji Valley Specialty',
    tagline: 'Micro-Lot Natural & Washed Coffee Beans from High-Elevation Nensebo',
    description: 'Specialty coffee producer based in Nensebo, Guji. Elevation up to 2,200m delivers vibrant citric brightness and peach tea sweetness.',
    regions: ['Guji'],
    year_founded: 2020,
    capacity_tons_yr: 700,
    formats: ['green'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'contact@nenseboguji.com',
    phone: '+251 91 556 7788',
    website: 'https://nenseboguji.com',
    license_no: 'ECTA/EXP/2024/201',
    verification: 'pending',
    plan: 'standard',
    profile_approved: true,
    created_at: '2024-07-01T08:00:00Z',
    updated_at: '2026-08-07T10:00:00Z'
  },
  {
    id: 'exp-19',
    owner_user_id: 'usr-19',
    slug: 'arbegona-crown-coffee',
    name: 'Arbegona Crown Specialty Coffee',
    tagline: 'Cup of Excellence Winning Sidama Arbegona Micro-Lots',
    description: 'High-altitude processing station located in Arbegona, Sidama. Known for anaerobic naturals with intense passionfruit, mango, and floral cup profiles.',
    regions: ['Sidama'],
    year_founded: 2022,
    capacity_tons_yr: 380,
    formats: ['green', 'roasted'],
    certifications: ['organic'],
    logo_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'arbegonacrown@gmail.com',
    phone: '+251 92 888 1122',
    website: 'https://arbegonacrown.com',
    license_no: 'ECTA/EXP/2024/210',
    verification: 'verified',
    plan: 'verified',
    profile_approved: true,
    created_at: '2024-07-15T08:00:00Z',
    updated_at: '2026-08-04T16:00:00Z'
  },
  {
    id: 'exp-20',
    owner_user_id: 'usr-20',
    slug: 'teklu-estate-coffee',
    name: 'Teklu Estate & Washing Station PLC',
    tagline: 'Family Agro-Forestry & Specialty Washing Station in Kaffa & Limu',
    description: 'Teklu Estate produces eco-certified washed and natural Arabica beans harvested under natural shade forests in Kaffa biosphere reserve.',
    regions: ['Kaffa', 'Limu'],
    year_founded: 2013,
    capacity_tons_yr: 1100,
    formats: ['green'],
    certifications: ['organic', 'ra'],
    logo_url: 'https://images.unsplash.com/photo-1559525839-b18514d33500?w=300&auto=format&fit=crop&q=80',
    photo_urls: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'
    ],
    contact_email: 'info@tekluestate.com',
    phone: '+251 11 611 9900',
    website: 'https://tekluestate.com',
    license_no: 'ECTA/EXP/2024/099',
    verification: 'unverified',
    plan: 'free',
    profile_approved: true,
    created_at: '2024-05-10T08:00:00Z',
    updated_at: '2026-06-01T08:00:00Z'
  }
];

export const INITIAL_LOTS: CoffeeLot[] = [
  {
    id: 'lot-1',
    exporter_id: 'exp-1',
    name: 'Yirgacheffe Gedeb Grade 1 Washed',
    region: 'Yirgacheffe',
    process: 'washed',
    grade: 'G1',
    variety: 'Heirloom Arabica (Kurume & 74110)',
    altitude_m: 2150,
    format: 'green',
    min_order: '10 bags (600 kg)',
    availability: 'in stock',
    description: 'Ethereal floral jasmine aromatics, bergamot citrus acidity, silky honey sweetness.',
    created_at: '2026-01-10T08:00:00Z'
  },
  {
    id: 'lot-2',
    exporter_id: 'exp-1',
    name: 'Guji Hambela Grade 1 Natural',
    region: 'Guji',
    process: 'natural',
    grade: 'G1',
    variety: '74112 & Heirloom',
    altitude_m: 2200,
    format: 'green',
    min_order: '1 FCL (19.2 Metric Tons)',
    availability: 'in stock',
    description: 'Intense strawberry jam, peach blossom, milk chocolate finish.',
    created_at: '2026-01-12T08:00:00Z'
  },
  {
    id: 'lot-3',
    exporter_id: 'exp-2',
    name: 'Sidama Bensa Grade 1 Natural Micro-lot',
    region: 'Sidama',
    process: 'natural',
    grade: 'G1',
    variety: '74158',
    altitude_m: 2350,
    format: 'green',
    min_order: '5 bags (300 kg)',
    availability: 'in stock',
    description: 'Juicy blueberry, blueberry wine, lavender fragrance, vibrant juicy acidity.',
    created_at: '2026-02-01T08:00:00Z'
  },
  {
    id: 'lot-4',
    exporter_id: 'exp-3',
    name: 'YCFCU Fairtrade Organic Yirgacheffe Washed G1',
    region: 'Yirgacheffe',
    process: 'washed',
    grade: 'G1',
    variety: 'Heirloom',
    altitude_m: 2000,
    format: 'green',
    min_order: '1 FCL container',
    availability: 'in stock',
    description: 'Classic Yirgacheffe profile with lemony brightness, lemongrass, and sweet black tea note.',
    created_at: '2026-02-15T08:00:00Z'
  },
  {
    id: 'lot-5',
    exporter_id: 'exp-4',
    name: 'Harrar Longberry Grade 3 Sundried Natural',
    region: 'Harrar',
    process: 'natural',
    grade: 'G3',
    variety: 'Harrar Longberry',
    altitude_m: 1850,
    format: 'green',
    min_order: '1 FCL container',
    availability: 'in stock',
    description: 'Heavy body, sun-dried blueberry, dark cocoa powder, and subtle cardamom spice.',
    created_at: '2026-03-01T08:00:00Z'
  },
  {
    id: 'lot-6',
    exporter_id: 'exp-5',
    name: 'Alo Bensa Anaerobic Honey G1 (Specialty)',
    region: 'Sidama',
    process: 'honey',
    grade: 'G1',
    variety: '74110',
    altitude_m: 2420,
    format: 'green',
    min_order: '2 bags (120 kg)',
    availability: 'next harvest',
    description: 'Complex anaerobic honey fermentation: tropical papaya, passionfruit, elderflower nectar.',
    created_at: '2026-03-10T08:00:00Z'
  },
  {
    id: 'lot-7',
    exporter_id: 'exp-10',
    name: 'Bench Maji Wild Gesha Natural G1',
    region: 'Bench Maji',
    process: 'natural',
    grade: 'G1',
    variety: 'Native Gesha Forest Heirloom',
    altitude_m: 1950,
    format: 'green',
    min_order: '5 bags (300 kg)',
    availability: 'in stock',
    description: 'Exotic wild forest Gesha with jasmine perfume, apricot nectar, and lemongrass body.',
    created_at: '2026-03-20T08:00:00Z'
  },
  {
    id: 'lot-8',
    exporter_id: 'exp-9',
    name: 'Limu Kossa Shade Organic Washed G2',
    region: 'Limu',
    process: 'washed',
    grade: 'G2',
    variety: 'Limu Heirloom',
    altitude_m: 1900,
    format: 'green',
    min_order: '1 FCL container',
    availability: 'in stock',
    description: 'Clean citrus acidity, stonefruit, toasted almond finish, organic certified.',
    created_at: '2026-04-01T08:00:00Z'
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'complete-guide-sourcing-ethiopian-green-coffee',
    title: 'The Ultimate Guide to Sourcing Green Coffee Beans from Ethiopia (2026 Edition)',
    category: 'Sourcing Guide',
    body_mdx: `
### Understanding Ethiopian Coffee Origins and Market Dynamics

Ethiopia is the birthplace of Arabica coffee, boasting over 10,000 native heirloom varieties that exist nowhere else on Earth. For international coffee roasters, importers, and green buyers, sourcing directly from Ethiopian exporters requires understanding regional flavor profiles, ECTA export regulations, grading scales (G1 to G5), and processing methodologies.

#### Key Ethiopian Coffee Growing Regions:
1. **Yirgacheffe**: Famous for floral jasmine, bergamot, and tea-like delicate body.
2. **Sidama (Sidamo)**: Known for bright citric acidity, berry sweetness, and rich floral aromas.
3. **Guji**: Producing high-scoring micro-lots with intense stonefruit, peach nectar, and red berry notes.
4. **Limu**: Well-balanced washed coffees with winey acidity and sweet chocolate finish.
5. **Harrar**: Traditional sun-dried natural coffees with signature blueberry jam and spice profile.
6. **Kaffa & Bench Maji**: Ancestral forest coffee ecosystems producing wild Gesha and shade-grown heirlooms.

#### Understanding Grades (G1 to G5):
* **Grade 1 (G1) & Grade 2 (G2)**: Specialty grade green coffees (< 3 defect points per 300g). G1washed/naturals fetch premium prices for micro-lot roasters.
* **Grade 3 (G3) & Grade 4 (G4)**: High quality commercial grade green coffee suitable for high-volume espresso blends and premium supermarket packs.
* **Grade 5 (G5)**: Standard commercial grade green coffee.

#### Direct Sourcing vs Cooperative Unions:
Working directly with verified exporters allows buyers to establish transparent, long-term relationships, secure direct container shipments, and customize green coffee specifications (humidity levels, screen sizes, grainpro packaging).
`,
    seo_title: 'Sourcing Ethiopian Green Coffee Beans: Importer & Roaster Guide 2026',
    seo_description: 'Comprehensive guide for international coffee roasters and buyers sourcing green coffee directly from Ethiopian exporters.',
    hero_image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&auto=format&fit=crop&q=80',
    published: true,
    published_at: '2026-05-10T10:00:00Z',
    read_time_min: 7
  },
  {
    id: 'art-2',
    slug: 'demystifying-ethiopian-coffee-grades-g1-to-g5',
    title: 'Demystifying Ethiopian Coffee Grading: Difference Between G1, G2, G3, G4 & G5',
    category: 'Market Insights',
    body_mdx: `
### How the Ethiopian Coffee and Tea Authority (ECTA) Grades Green Beans

The Ethiopian coffee grading system combines physical defect counts with cup quality scoring evaluated at official ECTA cupping laboratories in Addis Ababa.

#### Physical Defect Scoring Matrix:
- **Grade 1 (Specialty)**: 0 – 3 physical defects per 300g sample. Cup score 86+ points.
- **Grade 2 (Specialty)**: 4 – 12 physical defects per 300g sample. Cup score 80 – 85 points.
- **Grade 3 (Commercial High)**: 13 – 25 physical defects.
- **Grade 4 (Commercial)**: 26 – 45 physical defects.
- **Grade 5 (Commercial Base)**: 46 – 86 physical defects.

#### Processing Variations:
- **Washed Coffee**: Beans are pulped, fermented in clean spring water, and dried on raised African bamboo beds. Delivers clean, tea-like, jasmine-floral profiles.
- **Natural (Sundried) Coffee**: Whole cherries dry in sun on beds for 15-21 days. Imparts intense fruity jam, winey, and chocolate complexity.
- **Honey & Anaerobic**: Experimental fermentations in sealed oxygen-free tanks yielding tropical fruit and ferment complexity.
`,
    seo_title: 'Ethiopian Coffee Grades Explained: G1 vs G2 vs G3 Green Coffee Beans',
    seo_description: 'Learn the exact physical and cupping score differences between Ethiopian G1 specialty and commercial G3/G4 grades.',
    hero_image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&auto=format&fit=crop&q=80',
    published: true,
    published_at: '2026-06-01T11:00:00Z',
    read_time_min: 5
  },
  {
    id: 'art-3',
    slug: 'yirgacheffe-vs-guji-vs-sidama-regional-flavor-profiles',
    title: 'Yirgacheffe vs Guji vs Sidama: Decoding Southern Ethiopian Terroirs',
    category: 'Region Spotlight',
    body_mdx: `
### A Deep Dive into Southern Ethiopia’s Premier Coffee Micro-Climates

Southern Ethiopia produces some of the most sought-after Arabica coffees in the world. While Yirgacheffe, Sidama, and Guji share geographic proximity, their distinct micro-climates, soil compositions, and elevation tiers create unique cup profiles.

#### Yirgacheffe:
- **Elevation**: 1,800m – 2,200m
- **Flavor Profile**: White floral jasmine, bergamot orange, sweet lemon tea, sparkling malic acidity.
- **Best Suited For**: Light roast filter, pour-over, single-origin espresso.

#### Guji:
- **Elevation**: 1,900m – 2,350m
- **Flavor Profile**: Peach blossom, wild strawberry, nectarine, candy-like sweetness, creamy body.
- **Best Suited For**: Filter, espresso, cold brew.

#### Sidama (Sidamo):
- **Elevation**: 1,600m – 2,200m
- **Flavor Profile**: Sweet red berries, cane sugar, floral aromas, smooth balanced body.
- **Best Suited For**: Versatile multi-purpose specialty roasting and espresso blends.
`,
    seo_title: 'Yirgacheffe vs Guji vs Sidama Green Coffee Comparison Guide',
    seo_description: 'Compare flavor profiles, altitude, and processing styles of Yirgacheffe, Guji, and Sidama coffee origins.',
    hero_image: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=1200&auto=format&fit=crop&q=80',
    published: true,
    published_at: '2026-06-20T09:00:00Z',
    read_time_min: 6
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1',
    exporter_id: 'exp-1',
    exporter_name: 'Primrose Coffee Export PLC',
    buyer_name: 'Marcus Vance',
    buyer_email: 'marcus@nordicroasters.co.uk',
    buyer_company: 'Nordic Artisan Roasters',
    buyer_country: 'United Kingdom',
    product_interest: 'Yirgacheffe Gedeb Grade 1 Washed',
    volume: '1+ container',
    message: 'Hello, we are looking to contract 1 Full Container Load (approx 19.2 metric tons in GrainPro) of Yirgacheffe G1 Washed for our Q4 specialty lineup. Please provide FOB Djibouti price quotes and sample availability.',
    ai_score: 9,
    ai_extract: {
      volume_class: '1+ container',
      format: 'green',
      destination: 'United Kingdom',
      timeline: 'Q4 2026',
      category: 'roaster'
    },
    status: 'routed',
    created_at: '2026-08-10T14:30:00Z'
  },
  {
    id: 'inq-2',
    exporter_id: 'exp-1',
    exporter_name: 'Primrose Coffee Export PLC',
    buyer_name: 'Elena Rostova',
    buyer_email: 'elena@coffeeimport.de',
    buyer_company: 'Hanseatic Coffee Importers GmbH',
    buyer_country: 'Germany',
    product_interest: 'Guji Hambela Grade 1 Natural',
    volume: '1+ pallet',
    message: 'Interested in requesting 5 bags sample lot of Guji Hambela G1 Natural to Hamburg port. Could you share cupping reports and crop year confirmation?',
    ai_score: 8,
    ai_extract: {
      volume_class: '1+ pallet',
      format: 'green',
      destination: 'Germany',
      timeline: 'Immediate',
      category: 'importer'
    },
    status: 'routed',
    created_at: '2026-08-11T09:15:00Z'
  },
  {
    id: 'inq-3',
    exporter_id: 'exp-14',
    exporter_name: 'Birhanu Family Coffee Export',
    buyer_name: 'John Smith',
    buyer_email: 'johnsmith99281@yahoo.com',
    buyer_company: 'Personal Buyer',
    buyer_country: 'United States',
    product_interest: 'Commercial Green Coffee',
    volume: 'sample',
    message: 'Can I buy 2kg of green beans for home roasting?',
    ai_score: 3,
    ai_extract: {
      volume_class: 'sample',
      format: 'green',
      destination: 'United States',
      timeline: 'Unknown',
      category: 'individual'
    },
    status: 'spam',
    created_at: '2026-08-05T18:20:00Z'
  }
];

export const INITIAL_AUDIT_LOGS: AdminAuditLog[] = [
  {
    id: 1,
    admin_email: 'admin@ethiopiancoffeeexport.com',
    action: 'VERIFY_EXPORTER',
    target_id: 'exp-1',
    detail: { name: 'Primrose Coffee Export PLC', status: 'verified', ECTA_Checked: true },
    created_at: '2026-08-01T10:00:00Z'
  },
  {
    id: 2,
    admin_email: 'admin@ethiopiancoffeeexport.com',
    action: 'APPROVE_PROFILE',
    target_id: 'exp-5',
    detail: { name: 'Alo Coffee Estate & Processing', action: 'approved_after_review' },
    created_at: '2026-08-02T14:05:00Z'
  }
];

export const INITIAL_USERS: AuthUser[] = [
  {
    id: 'usr-admin',
    name: 'Joel Talargie',
    email: 'joel@digitalconstruct.com',
    role: 'super_admin',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    bio: 'Platform Owner & Super Admin'
  },
  {
    id: 'usr-editor',
    name: 'Abebe Bikila',
    email: 'editor@ethiopiancoffeeexport.com',
    role: 'content_editor',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    bio: 'Lead Sourcing Editor & Market Analyst'
  },
  {
    id: 'usr-exporter',
    name: 'Yirgacheffe Rep',
    email: 'export@yirgacheffe.com',
    role: 'author_exporter',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    bio: 'Exporter Representative'
  }
];

export const INITIAL_SITE_CONFIG: SiteConfig = {
  hero: {
    title: 'Find Eco-Friendly Ethiopian Coffee Easily',
    subtitle: 'Connect directly with ECTA-licensed washing stations, cooperatives, and specialty exporters across Yirgacheffe, Sidama, Guji, and Harrar.',
    badgeText: '100% Traceable Direct Trade Coffee',
    backgroundImage: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1600&auto=format&fit=crop&q=85',
    buttonText: 'Browse Exporters'
  },
  showcase: {
    badgeText: 'Welcome to Ethiopian Coffee Export',
    heading: 'Direct Trade Green Coffee Straight From Ethiopian Origin',
    description: 'We bridge international coffee roasters, importers, and brokers directly with top ECTA-verified Ethiopian export houses. Compare harvest lot specs, cup scores, process varieties, and request official container quotes in one click.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80'
  },
  regions: {
    'yirgacheffe': { name: 'Yirgacheffe', slug: 'yirgacheffe', flavor: 'Jasmine Floral, Bergamot, Sweet Honey', altitude: '1,800 - 2,200m', photo: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=600&auto=format&fit=crop&q=80' },
    'sidama': { name: 'Sidama', slug: 'sidama', flavor: 'Red Berry Jam, Cane Sugar, Citrus Acidity', altitude: '1,600 - 2,400m', photo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80' },
    'guji': { name: 'Guji', slug: 'guji', flavor: 'Peach Nectar, Wild Strawberry, Jasmine', altitude: '1,900 - 2,350m', photo: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&auto=format&fit=crop&q=80' },
    'limu': { name: 'Limu', slug: 'limu', flavor: 'Clean Lime Citric, Stonefruit, Dark Cocoa', altitude: '1,700 - 2,000m', photo: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80' },
    'harrar': { name: 'Harrar', slug: 'harrar', flavor: 'Sun-dried Blueberry, Cardamom Spice, Cocoa', altitude: '1,600 - 1,900m', photo: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80' },
    'jimma': { name: 'Jimma', slug: 'jimma', flavor: 'Full-bodied Nutty, Milk Chocolate, Winey', altitude: '1,400 - 1,800m', photo: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&auto=format&fit=crop&q=80' },
    'kaffa': { name: 'Kaffa', slug: 'kaffa', flavor: 'Ancestral Wild Forest, Spice, Molasses', altitude: '1,500 - 2,100m', photo: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=600&auto=format&fit=crop&q=80' },
    'bench-maji': { name: 'Bench Maji', slug: 'bench-maji', flavor: 'Native Wild Gesha, Apricot, Lemongrass', altitude: '1,500 - 2,000m', photo: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=600&auto=format&fit=crop&q=80' },
  },
  branding: {
    siteName: 'Ethiopian Coffee Export',
    logoSubtext: '100% ECTA Verified Direct Trade Platform',
    contactEmail: 'contact@ethiopiancoffeeexport.com',
    footerNotice: 'Managed by Digital Construct (Owner: Joel Talargie).'
  }
};

export const PRESET_IMAGES: PresetImage[] = [
  {
    id: 'img-1',
    title: 'Highland Coffee Farm Sunrise',
    category: 'hero',
    url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-2',
    title: 'Raised African Drying Beds',
    category: 'washing_station',
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-3',
    title: 'Yirgacheffe Misty Valley',
    category: 'origin',
    url: 'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-4',
    title: 'Green Arabica Beans in Hands',
    category: 'green_beans',
    url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-5',
    title: 'Harrar Sundried Longberry Cherries',
    category: 'origin',
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-6',
    title: 'SCAA Specialty Cupping Session',
    category: 'cupping',
    url: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-7',
    title: 'Kaffa Wild Forest Agroforestry',
    category: 'origin',
    url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-8',
    title: 'Specialty Drum Roaster Flame',
    category: 'roasting',
    url: 'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=1200&auto=format&fit=crop&q=80'
  },
  {
    id: 'img-9',
    title: 'Bench Maji Wild Gesha Branch',
    category: 'origin',
    url: 'https://images.unsplash.com/photo-1509785307050-d4066910ec1e?w=1200&auto=format&fit=crop&q=80'
  }
];

