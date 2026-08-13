import React, { useState, useMemo, useRef, useEffect } from 'react';
import * as d3 from 'd3';
import { 
  Globe, Compass, Eye, Filter, ArrowUpRight, TrendingUp, 
  MapPin, Coffee, DollarSign, Layers, Navigation, ChevronRight, 
  RefreshCw, Sparkles, AlertCircle
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell 
} from 'recharts';

export interface BuyerCountryData {
  id: string;
  name: string;
  flag: string;
  region: 'North America' | 'Middle East' | 'Europe' | 'Asia Pacific';
  lat: number;
  lng: number;
  inquiries: number;
  sharePercent: number;
  containers: number;
  contractValue: number;
  topCoffeePreference: string;
  topProcess: string;
  growthRate: string;
  destinationPort: string;
  color: string;
}

// Origin coordinates: Addis Ababa, Ethiopia 🇪🇹
const ETHIOPIA_ORIGIN = {
  name: 'Addis Ababa (Origin Hub) 🇪🇹',
  lat: 9.0107,
  lng: 38.7612,
};

// Global Buyer Hub Data
export const GLOBAL_BUYER_COUNTRIES: BuyerCountryData[] = [
  {
    id: 'usa',
    name: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    lat: 38.0,
    lng: -97.0,
    inquiries: 552,
    sharePercent: 38.0,
    containers: 112,
    contractValue: 2420000,
    topCoffeePreference: 'Yirgacheffe G1 Washed',
    topProcess: 'Washed (62%), Natural (38%)',
    growthRate: '+32% YoY',
    destinationPort: 'Port of New York / Seattle',
    color: '#38622B'
  },
  {
    id: 'ksa',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    region: 'Middle East',
    lat: 23.88,
    lng: 45.08,
    inquiries: 348,
    sharePercent: 24.0,
    containers: 78,
    contractValue: 1850000,
    topCoffeePreference: 'Harrar G4 & Guji G1 Natural',
    topProcess: 'Natural (82%), Washed (18%)',
    growthRate: '+45% YoY',
    destinationPort: 'Jeddah Islamic Port',
    color: '#059669'
  },
  {
    id: 'can',
    name: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    lat: 56.13,
    lng: -106.34,
    inquiries: 203,
    sharePercent: 14.0,
    containers: 42,
    contractValue: 890000,
    topCoffeePreference: 'Limu G2 & Sidama G1 Washed',
    topProcess: 'Washed (70%), Natural (30%)',
    growthRate: '+18% YoY',
    destinationPort: 'Port of Vancouver / Montreal',
    color: '#0284c7'
  },
  {
    id: 'deu',
    name: 'Germany / Western EU',
    flag: '🇩🇪',
    region: 'Europe',
    lat: 51.16,
    lng: 10.45,
    inquiries: 174,
    sharePercent: 12.0,
    containers: 38,
    contractValue: 1120000,
    topCoffeePreference: 'Kaffa Organic & Sidama G2',
    topProcess: 'Washed (65%), Honey (20%), Natural (15%)',
    growthRate: '+15% YoY',
    destinationPort: 'Port of Hamburg / Rotterdam',
    color: '#d97706'
  },
  {
    id: 'jpn',
    name: 'Japan',
    flag: '🇯🇵',
    region: 'Asia Pacific',
    lat: 36.2,
    lng: 138.25,
    inquiries: 116,
    sharePercent: 8.0,
    containers: 24,
    contractValue: 620000,
    topCoffeePreference: 'Bench Maji Anaerobic & Yirgacheffe G1',
    topProcess: 'Anaerobic (40%), Washed (35%), Natural (25%)',
    growthRate: '+28% YoY',
    destinationPort: 'Port of Yokohama / Kobe',
    color: '#8b5cf6'
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Middle East',
    lat: 23.42,
    lng: 53.84,
    inquiries: 58,
    sharePercent: 4.0,
    containers: 14,
    contractValue: 310000,
    topCoffeePreference: 'Guji G1 Natural & Specialty Micro-lots',
    topProcess: 'Natural (75%), Anaerobic (25%)',
    growthRate: '+52% YoY',
    destinationPort: 'Jebel Ali Port, Dubai',
    color: '#ec4899'
  },
  {
    id: 'gbr',
    name: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    lat: 55.37,
    lng: -3.43,
    inquiries: 84,
    sharePercent: 5.8,
    containers: 18,
    contractValue: 480000,
    topCoffeePreference: 'Yirgacheffe G1 & Sidama Micro-lots',
    topProcess: 'Washed (55%), Natural (45%)',
    growthRate: '+22% YoY',
    destinationPort: 'Port of Felixstowe / London Gateway',
    color: '#0284c7'
  },
  {
    id: 'aus',
    name: 'Australia',
    flag: '🇦🇺',
    region: 'Asia Pacific',
    lat: -25.27,
    lng: 133.77,
    inquiries: 42,
    sharePercent: 2.9,
    containers: 10,
    contractValue: 250000,
    topCoffeePreference: 'Specialty Micro-lots 88+ Cupping',
    topProcess: 'Anaerobic (50%), Natural (30%), Washed (20%)',
    growthRate: '+38% YoY',
    destinationPort: 'Port of Melbourne / Sydney',
    color: '#10b981'
  }
];

// Simplified world continent outlines for SVG background rendering
const CONTINENT_OUTLINES_SVG = [
  // North America
  "M 120 110 L 150 90 L 220 80 L 280 100 L 290 140 L 250 180 L 210 200 L 180 210 L 160 170 L 130 140 Z",
  // South America
  "M 210 220 L 240 230 L 260 270 L 240 330 L 220 370 L 200 310 L 195 250 Z",
  // Europe
  "M 410 90 L 460 80 L 490 100 L 470 140 L 420 150 L 400 120 Z",
  // Africa
  "M 410 160 L 470 160 L 510 210 L 490 270 L 460 330 L 420 280 L 390 220 Z",
  // Asia
  "M 480 80 L 580 70 L 680 90 L 720 140 L 650 190 L 560 180 L 500 130 Z",
  // Australia / Oceania
  "M 660 280 L 730 270 L 750 310 L 700 340 L 650 310 Z"
];

interface GlobalInquiryMapProps {
  onSelectCountry?: (country: BuyerCountryData) => void;
}

export const GlobalInquiryMap: React.FC<GlobalInquiryMapProps> = ({ onSelectCountry }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<BuyerCountryData>(GLOBAL_BUYER_COUNTRIES[0]);
  const [metricMode, setMetricMode] = useState<'inquiries' | 'value' | 'containers'>('inquiries');
  const [showArcs, setShowArcs] = useState<boolean>(true);

  // D3 Projection calculation
  const width = 800;
  const height = 440;

  // D3 Mercator Projection
  const projection = useMemo(() => {
    return d3.geoMercator()
      .scale(110)
      .center([25, 15])
      .translate([width / 2, height / 2]);
  }, [width, height]);

  // Project Ethiopia origin location
  const originXY = useMemo(() => {
    const coords = projection([ETHIOPIA_ORIGIN.lng, ETHIOPIA_ORIGIN.lat]);
    return coords ? { x: coords[0], y: coords[1] } : { x: 480, y: 220 };
  }, [projection]);

  // Filter countries by region
  const filteredCountries = useMemo(() => {
    if (selectedRegion === 'all') return GLOBAL_BUYER_COUNTRIES;
    return GLOBAL_BUYER_COUNTRIES.filter(c => c.region === selectedRegion);
  }, [selectedRegion]);

  // D3 sqrt scale for marker bubble sizes based on selected metric
  const radiusScale = useMemo(() => {
    const maxVal = d3.max(GLOBAL_BUYER_COUNTRIES, c => {
      if (metricMode === 'value') return c.contractValue;
      if (metricMode === 'containers') return c.containers;
      return c.inquiries;
    }) || 500;

    return d3.scaleSqrt()
      .domain([0, maxVal])
      .range([6, 26]);
  }, [metricMode]);

  // Handle country selection
  const handleCountryClick = (country: BuyerCountryData) => {
    setSelectedCountry(country);
    if (onSelectCountry) onSelectCountry(country);
  };

  return (
    <div className="space-y-6">
      {/* MAP CONTROLS & METRIC TOGGLES */}
      <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-[#E5EDE0] text-[#38622B]">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#1B3316] font-serif">Global Buyer Geo-Distribution Map</h3>
            <p className="text-xs text-[#6E8765]">
              Real-time map of international buyer inquiries originating from world roasting hubs to Ethiopia.
            </p>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto text-xs font-bold">
          {/* Region selector */}
          <div className="flex items-center bg-[#F2F6EF] border border-[#DCE6D2] p-1 rounded-2xl">
            <button
              onClick={() => setSelectedRegion('all')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegion === 'all' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              All Global
            </button>
            <button
              onClick={() => setSelectedRegion('North America')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegion === 'North America' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              N. America
            </button>
            <button
              onClick={() => setSelectedRegion('Middle East')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegion === 'Middle East' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              Middle East
            </button>
            <button
              onClick={() => setSelectedRegion('Europe')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegion === 'Europe' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              Europe
            </button>
            <button
              onClick={() => setSelectedRegion('Asia Pacific')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegion === 'Asia Pacific' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              Asia-Pac
            </button>
          </div>

          {/* Metric toggle */}
          <div className="flex items-center bg-[#F2F6EF] border border-[#DCE6D2] p-1 rounded-2xl">
            <button
              onClick={() => setMetricMode('inquiries')}
              className={`px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                metricMode === 'inquiries' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316]'
              }`}
              title="Scale markers by inquiry volume"
            >
              Inquiries
            </button>
            <button
              onClick={() => setMetricMode('value')}
              className={`px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                metricMode === 'value' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316]'
              }`}
              title="Scale markers by dollar value"
            >
              Contract $
            </button>
          </div>

          {/* Toggle Arc Trade Routes */}
          <button
            onClick={() => setShowArcs(!showArcs)}
            className={`px-3 py-2 rounded-2xl border transition-all cursor-pointer flex items-center gap-1.5 ${
              showArcs 
                ? 'bg-[#38622B] text-white border-[#38622B]' 
                : 'bg-white text-[#1B3316] border-[#DCE6D2] hover:bg-[#F2F6EF]'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Arcs</span>
          </button>
        </div>
      </div>

      {/* D3 MAP CANVAS & DETAIL CARD GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* MAP CONTAINER (LG: 8 COLS) */}
        <div className="lg:col-span-8 bg-[#132210] rounded-[28px] border border-[#2B4F21] p-5 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[460px]">
          {/* Map Header Status Overlay */}
          <div className="flex items-center justify-between text-xs z-10 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-mono text-emerald-300 font-bold uppercase tracking-wider text-[10px]">
                D3 Geo Projections • Live Trade Corridors
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#1B3316] text-stone-300 font-mono text-[10px] border border-[#2B4F21]">
              Origin: Addis Ababa, ET (9.0° N, 38.7° E)
            </span>
          </div>

          {/* D3 SVG MAP CANVAS */}
          <div className="w-full h-full flex items-center justify-center relative my-auto">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto max-h-[400px] select-none"
            >
              {/* SVG Gradient & Shadow Definitions */}
              <defs>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* World Grid Lines */}
              <g stroke="#1e3a18" strokeWidth="0.5" strokeDasharray="3 3">
                <line x1="0" y1={height / 2} x2={width} y2={height / 2} />
                <line x1={width / 2} y1="0" x2={width / 2} y2={height} />
                <line x1="0" y1={height * 0.25} x2={width} y2={height * 0.25} />
                <line x1="0" y1={height * 0.75} x2={width} y2={height * 0.75} />
              </g>

              {/* Continent Outline Shapes */}
              <g fill="#1b3316" stroke="#2b4f21" strokeWidth="1" opacity="0.75">
                {CONTINENT_OUTLINES_SVG.map((dPath, i) => (
                  <path key={i} d={dPath} />
                ))}
              </g>

              {/* Trade Route Arc Paths from Addis Ababa to Buyer Countries */}
              {showArcs && filteredCountries.map((country) => {
                const targetPos = projection([country.lng, country.lat]);
                if (!targetPos) return null;

                // Create curved path generator using D3 control point
                const dx = targetPos[0] - originXY.x;
                const dy = targetPos[1] - originXY.y;
                const dr = Math.sqrt(dx * dx + dy * dy) * 0.8;
                
                const isSelected = selectedCountry?.id === country.id;

                return (
                  <g key={`arc-${country.id}`}>
                    <path
                      d={`M ${originXY.x} ${originXY.y} A ${dr} ${dr} 0 0 1 ${targetPos[0]} ${targetPos[1]}`}
                      fill="none"
                      stroke={isSelected ? '#f59e0b' : 'url(#arcGrad)'}
                      strokeWidth={isSelected ? 2.5 : 1.2}
                      strokeDasharray={isSelected ? 'none' : '4 3'}
                      opacity={isSelected ? 1.0 : 0.45}
                    />
                  </g>
                );
              })}

              {/* ETHIOPIA ORIGIN HUB MARKER */}
              <g transform={`translate(${originXY.x}, ${originXY.y})`}>
                <circle r="16" fill="#10b981" opacity="0.2" className="animate-ping" />
                <circle r="10" fill="#10b981" opacity="0.4" />
                <circle r="5" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
                <text
                  x="0"
                  y="-14"
                  textAnchor="middle"
                  fill="#10b981"
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                >
                  Addis Ababa 🇪🇹
                </text>
              </g>

              {/* GLOBAL BUYER COUNTRY MARKER NODES */}
              {filteredCountries.map((country) => {
                const pos = projection([country.lng, country.lat]);
                if (!pos) return null;

                const val = metricMode === 'value' 
                  ? country.contractValue 
                  : metricMode === 'containers' 
                  ? country.containers 
                  : country.inquiries;

                const r = radiusScale(val);
                const isSelected = selectedCountry?.id === country.id;

                return (
                  <g
                    key={`node-${country.id}`}
                    transform={`translate(${pos[0]}, ${pos[1]})`}
                    className="cursor-pointer transition-all duration-300"
                    onClick={() => handleCountryClick(country)}
                  >
                    {/* Pulsing selection outer aura */}
                    {isSelected && (
                      <circle
                        r={r + 8}
                        fill={country.color}
                        opacity="0.3"
                        className="animate-ping"
                      />
                    )}

                    {/* Marker circle */}
                    <circle
                      r={r}
                      fill={country.color}
                      opacity={isSelected ? 0.95 : 0.75}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 2.5 : 1}
                      filter="url(#glow)"
                    />

                    {/* Inquiry Count or Share Label */}
                    <text
                      x="0"
                      y="3.5"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize={r > 12 ? '10' : '8'}
                      fontWeight="bold"
                      fontFamily="sans-serif"
                      pointerEvents="none"
                    >
                      {country.inquiries}
                    </text>

                    {/* Country Name Badge on Hover or Selection */}
                    <g transform={`translate(0, ${-(r + 10)})`}>
                      <rect
                        x="-45"
                        y="-12"
                        width="90"
                        height="16"
                        rx="8"
                        fill="#132210"
                        opacity="0.85"
                        stroke={isSelected ? '#f59e0b' : '#2b4f21'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        fill={isSelected ? '#f59e0b' : '#e5ede0'}
                        fontSize="9"
                        fontWeight="bold"
                        fontFamily="sans-serif"
                      >
                        {country.flag} {country.name}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Map Footer Legend & Help text */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2B4F21] text-[11px] text-stone-300 z-10">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#38622B]" />
                <span>North America</span>
              </span>
              <span className="flex items-center gap-1.5 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#059669]" />
                <span>Middle East</span>
              </span>
              <span className="flex items-center gap-1.5 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#d97706]" />
                <span>Europe</span>
              </span>
              <span className="flex items-center gap-1.5 font-bold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8b5cf6]" />
                <span>Asia Pacific</span>
              </span>
            </div>
            <span className="text-stone-400 font-mono text-[10px]">
              * Click any marker to view market contract metrics
            </span>
          </div>
        </div>

        {/* SELECTED COUNTRY DETAIL CARD (LG: 4 COLS) */}
        <div className="lg:col-span-4 bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedCountry.flag}</span>
                <div>
                  <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                    {selectedCountry.name}
                  </h3>
                  <span className="text-xs text-[#6E8765] font-bold">
                    {selectedCountry.region} Market
                  </span>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                {selectedCountry.growthRate}
              </span>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase">Total Inquiries</span>
                <div className="text-xl font-extrabold font-serif text-[#1B3316]">
                  {selectedCountry.inquiries}
                </div>
                <span className="text-[10px] text-stone-500 font-medium">
                  {selectedCountry.sharePercent}% of global volume
                </span>
              </div>

              <div className="p-3 bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase">Est. Contract $</span>
                <div className="text-xl font-extrabold font-serif text-[#38622B] font-mono">
                  ${(selectedCountry.contractValue / 1000).toFixed(0)}k
                </div>
                <span className="text-[10px] text-stone-500 font-medium">
                  {selectedCountry.containers} x 20ft FCL
                </span>
              </div>
            </div>

            {/* Coffee Preferences */}
            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider block">
                  Top Preferred Coffee Lot
                </span>
                <div className="p-3 bg-amber-50/60 border border-amber-200/80 rounded-2xl text-xs font-bold text-amber-950 flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{selectedCountry.topCoffeePreference}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider block">
                  Process Method Mix
                </span>
                <p className="text-xs font-bold text-[#1B3316] p-3 bg-[#F2F6EF] border border-[#DCE6D2] rounded-2xl">
                  {selectedCountry.topProcess}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider block">
                  Primary Destination Port
                </span>
                <p className="text-xs font-mono font-medium text-stone-700 p-3 bg-[#F2F6EF] border border-[#DCE6D2] rounded-2xl flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#38622B]" />
                  <span>{selectedCountry.destinationPort}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Action Button */}
          <button
            onClick={() => alert(`Filtering exporter inquiries for ${selectedCountry.name} (${selectedCountry.flag})...`)}
            className="w-full py-2.5 rounded-2xl bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span>View {selectedCountry.name} Lead Pipeline</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* COUNTRY LEADERBOARD COMPARISON BAR CHART (RECHARTS) */}
      <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E0E8D7] pb-3">
          <div>
            <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Demographic Ranking</span>
            <h3 className="text-lg font-bold font-serif text-[#1B3316]">
              Country Buyer Volume Leaderboard
            </h3>
          </div>
          <span className="text-xs text-[#6E8765] font-mono font-bold">
            Sorted by Total Inquiry Requests
          </span>
        </div>

        <div className="h-60 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={GLOBAL_BUYER_COUNTRIES} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E8D7" vertical={false} />
              <XAxis dataKey="name" stroke="#1B3316" fontSize={11} fontWeight="bold" tickLine={false} />
              <YAxis stroke="#6E8765" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1B3316', borderRadius: '16px', color: '#fff', border: 'none', fontSize: '12px' }}
                formatter={(val: number) => [`${val} Inquiries`, 'Volume']}
              />
              <Bar dataKey="inquiries" name="Inquiries" radius={[8, 8, 0, 0]}>
                {GLOBAL_BUYER_COUNTRIES.map((entry, idx) => (
                  <Cell 
                    key={`cell-${idx}`} 
                    fill={entry.id === selectedCountry.id ? '#f59e0b' : entry.color} 
                    cursor="pointer"
                    onClick={() => handleCountryClick(entry)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
