import React, { useState, useMemo, useRef } from 'react';
import * as d3 from 'd3';
import { 
  Flame, Globe, Filter, MapPin, Coffee, TrendingUp, 
  ArrowUpRight, Layers, BarChart3, Info, Eye, Compass, Download, Shield
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, Treemap 
} from 'recharts';

export interface CountryHeatData {
  id: string;
  country: string;
  flag: string;
  region: 'North America' | 'Middle East' | 'Europe' | 'Asia Pacific' | 'Latin America';
  lat: number;
  lng: number;
  inquiries: number;
  intensityScore: number; // 0 to 100 heat intensity
  containerVolume: number;
  contractValueUsd: number;
  topGradeRequested: string;
  cuppingPreference: string;
  growthYoY: string;
  status: 'Hotspot' | 'High Demand' | 'Emerging' | 'Moderate';
}

export const TOP_INQUIRY_COUNTRY_HEATMAP_DATA: CountryHeatData[] = [
  {
    id: 'usa',
    country: 'United States',
    flag: '🇺🇸',
    region: 'North America',
    lat: 38.0,
    lng: -97.0,
    inquiries: 552,
    intensityScore: 98,
    containerVolume: 112,
    contractValueUsd: 2420000,
    topGradeRequested: 'Grade 1 Yirgacheffe Washed',
    cuppingPreference: 'Floral, Bergamot, Citrus (88+ Cupping)',
    growthYoY: '+32%',
    status: 'Hotspot'
  },
  {
    id: 'ksa',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    region: 'Middle East',
    lat: 23.88,
    lng: 45.08,
    inquiries: 348,
    intensityScore: 88,
    containerVolume: 78,
    contractValueUsd: 1850000,
    topGradeRequested: 'Grade 4 Harrar & Grade 1 Guji Natural',
    cuppingPreference: 'Blueberry, Dark Chocolate, Winey',
    growthYoY: '+45%',
    status: 'Hotspot'
  },
  {
    id: 'can',
    country: 'Canada',
    flag: '🇨🇦',
    region: 'North America',
    lat: 56.13,
    lng: -106.34,
    inquiries: 203,
    intensityScore: 72,
    containerVolume: 42,
    contractValueUsd: 890000,
    topGradeRequested: 'Grade 2 Limu Washed & Sidama G1',
    cuppingPreference: 'Sweet Lemon, Jasmine, Honey',
    growthYoY: '+18%',
    status: 'High Demand'
  },
  {
    id: 'deu',
    country: 'Germany / EU',
    flag: '🇩🇪',
    region: 'Europe',
    lat: 51.16,
    lng: 10.45,
    inquiries: 174,
    intensityScore: 68,
    containerVolume: 38,
    contractValueUsd: 1120000,
    topGradeRequested: 'Grade 2 Kaffa Organic & Sidama Washed',
    cuppingPreference: 'Clean Organic, Stone Fruit, Almond',
    growthYoY: '+15%',
    status: 'High Demand'
  },
  {
    id: 'jpn',
    country: 'Japan',
    flag: '🇯🇵',
    region: 'Asia Pacific',
    lat: 36.2,
    lng: 138.25,
    inquiries: 116,
    intensityScore: 58,
    containerVolume: 24,
    contractValueUsd: 620000,
    topGradeRequested: 'Grade 1 Bench Maji Anaerobic & Yirgacheffe',
    cuppingPreference: 'Complex Fermentation, Tropical Fruit, Silk Body',
    growthYoY: '+28%',
    status: 'High Demand'
  },
  {
    id: 'gbr',
    country: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    lat: 55.37,
    lng: -3.43,
    inquiries: 84,
    intensityScore: 48,
    containerVolume: 18,
    contractValueUsd: 480000,
    topGradeRequested: 'Grade 1 Yirgacheffe & Sidama Micro-lots',
    cuppingPreference: 'Peach, Black Tea, Jasmine',
    growthYoY: '+22%',
    status: 'Emerging'
  },
  {
    id: 'uae',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    region: 'Middle East',
    lat: 23.42,
    lng: 53.84,
    inquiries: 58,
    intensityScore: 42,
    containerVolume: 14,
    contractValueUsd: 310000,
    topGradeRequested: 'Grade 1 Guji Natural & Special Experimental',
    cuppingPreference: 'Strawberry Jam, Milk Chocolate, Juicy Body',
    growthYoY: '+52%',
    status: 'Emerging'
  },
  {
    id: 'aus',
    country: 'Australia',
    flag: '🇦🇺',
    region: 'Asia Pacific',
    lat: -25.27,
    lng: 133.77,
    inquiries: 42,
    intensityScore: 36,
    containerVolume: 10,
    contractValueUsd: 250000,
    topGradeRequested: 'Specialty Micro-lots (88+ Cupping)',
    cuppingPreference: 'Bright Phosphoric Acidity, Floral Nectar',
    growthYoY: '+38%',
    status: 'Emerging'
  },
  {
    id: 'kor',
    country: 'South Korea',
    flag: '🇰🇷',
    region: 'Asia Pacific',
    lat: 35.9,
    lng: 127.76,
    inquiries: 38,
    intensityScore: 32,
    containerVolume: 8,
    contractValueUsd: 210000,
    topGradeRequested: 'Grade 1 Yirgacheffe & Guji Anaerobic',
    cuppingPreference: 'Lavender, Honey, Apricot',
    growthYoY: '+41%',
    status: 'Emerging'
  },
  {
    id: 'nld',
    country: 'Netherlands',
    flag: '🇳🇱',
    region: 'Europe',
    lat: 52.13,
    lng: 5.29,
    inquiries: 35,
    intensityScore: 28,
    containerVolume: 8,
    contractValueUsd: 230000,
    topGradeRequested: 'Grade 2 Sidama & Limu Organic',
    cuppingPreference: 'Balanced Cocoa, Lime Zest',
    growthYoY: '+12%',
    status: 'Moderate'
  }
];

// Simplified Continent SVG outlines
const CONTINENT_OUTLINES = [
  "M 120 110 L 150 90 L 220 80 L 280 100 L 290 140 L 250 180 L 210 200 L 180 210 L 160 170 L 130 140 Z", // N. America
  "M 210 220 L 240 230 L 260 270 L 240 330 L 220 370 L 200 310 L 195 250 Z", // S. America
  "M 410 90 L 460 80 L 490 100 L 470 140 L 420 150 L 400 120 Z", // Europe
  "M 410 160 L 470 160 L 510 210 L 490 270 L 460 330 L 420 280 L 390 220 Z", // Africa
  "M 480 80 L 580 70 L 680 90 L 720 140 L 650 190 L 560 180 L 500 130 Z", // Asia
  "M 660 280 L 730 270 L 750 310 L 700 340 L 650 310 Z" // Australia
];

export const RegionalExportHeatmap: React.FC = () => {
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('all');
  const [selectedCountry, setSelectedCountry] = useState<CountryHeatData>(TOP_INQUIRY_COUNTRY_HEATMAP_DATA[0]);
  const [heatMetric, setHeatMetric] = useState<'inquiries' | 'contractValueUsd' | 'containerVolume'>('inquiries');
  const [heatColorPalette, setHeatColorPalette] = useState<'fire' | 'emerald'>('fire');

  const width = 800;
  const height = 440;

  // D3 Mercator Projection
  const projection = useMemo(() => {
    return d3.geoMercator()
      .scale(110)
      .center([25, 15])
      .translate([width / 2, height / 2]);
  }, [width, height]);

  // Filtered countries based on region selection
  const filteredCountries = useMemo(() => {
    if (selectedRegionFilter === 'all') return TOP_INQUIRY_COUNTRY_HEATMAP_DATA;
    return TOP_INQUIRY_COUNTRY_HEATMAP_DATA.filter(c => c.region === selectedRegionFilter);
  }, [selectedRegionFilter]);

  // D3 Color Interpolator Scale for Heatmap intensity
  const colorScale = useMemo(() => {
    const maxVal = d3.max(TOP_INQUIRY_COUNTRY_HEATMAP_DATA, c => c[heatMetric]) || 500;
    
    if (heatColorPalette === 'fire') {
      // Fire palette: Amber to Crimson
      return d3.scaleSequential()
        .domain([0, maxVal])
        .interpolator(d3.interpolateYlOrRd);
    } else {
      // Emerald palette: Mint to Deep Forest
      return d3.scaleSequential()
        .domain([0, maxVal])
        .interpolator(d3.interpolateYlGn);
    }
  }, [heatMetric, heatColorPalette]);

  // D3 radius scale for heat aura radii
  const heatRadiusScale = useMemo(() => {
    const maxVal = d3.max(TOP_INQUIRY_COUNTRY_HEATMAP_DATA, c => c[heatMetric]) || 500;
    return d3.scaleSqrt()
      .domain([0, maxVal])
      .range([16, 48]);
  }, [heatMetric]);

  return (
    <div className="space-y-6 text-[#1B3316]">
      {/* HEADER BAR & CONTROLS */}
      <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-900 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-orange-600 animate-pulse" />
              <span>Export Heatmap Intelligence</span>
            </span>
            <span className="text-xs text-[#6E8765] font-mono">
              D3 Geographic Heat Intensity Scale
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold font-serif text-[#1B3316] mt-1.5">
            Regional Export Inquiry Heatmap
          </h2>
          <p className="text-xs text-[#4B6B40] mt-1">
            Visualizing global concentration hotspots for green coffee RFQs, sample requests, and buyer contract inquiries across key international destination markets.
          </p>
        </div>

        {/* Heatmap Filters & Palette Toggles */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* Region selector */}
          <div className="flex items-center bg-[#F2F6EF] border border-[#DCE6D2] p-1 rounded-2xl text-xs font-bold">
            <button
              onClick={() => setSelectedRegionFilter('all')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegionFilter === 'all' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              All Global
            </button>
            <button
              onClick={() => setSelectedRegionFilter('North America')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegionFilter === 'North America' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              N. America
            </button>
            <button
              onClick={() => setSelectedRegionFilter('Middle East')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegionFilter === 'Middle East' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              Middle East
            </button>
            <button
              onClick={() => setSelectedRegionFilter('Europe')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegionFilter === 'Europe' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              Europe
            </button>
            <button
              onClick={() => setSelectedRegionFilter('Asia Pacific')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedRegionFilter === 'Asia Pacific' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316] hover:bg-[#E5EDE0]'
              }`}
            >
              Asia-Pac
            </button>
          </div>

          {/* Heat Palette Selector */}
          <div className="flex items-center bg-[#F2F6EF] border border-[#DCE6D2] p-1 rounded-2xl text-xs font-bold">
            <button
              onClick={() => setHeatColorPalette('fire')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 ${
                heatColorPalette === 'fire' ? 'bg-gradient-to-r from-amber-500 to-red-600 text-white shadow-xs' : 'text-[#1B3316]'
              }`}
            >
              <Flame className="w-3 h-3" />
              <span>Thermal Flame</span>
            </button>
            <button
              onClick={() => setHeatColorPalette('emerald')}
              className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer flex items-center gap-1 ${
                heatColorPalette === 'emerald' ? 'bg-[#38622B] text-white shadow-xs' : 'text-[#1B3316]'
              }`}
            >
              <span>Emerald Scale</span>
            </button>
          </div>
        </div>
      </div>

      {/* HEATMAP KPI SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
          <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">#1 Inquiry Origin Market</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-serif text-[#1B3316]">United States 🇺🇸</span>
            <span className="text-xs font-bold text-red-700 bg-red-100 px-2 py-0.5 rounded-full">552 Inquiries</span>
          </div>
          <p className="text-[11px] text-stone-500 font-medium">38% global share • Critical Hotspot</p>
        </div>

        <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
          <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Fastest Heating Region</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-serif text-[#1B3316]">Middle East 🇸🇦🇦🇪</span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">+48% YoY</span>
          </div>
          <p className="text-[11px] text-stone-500 font-medium">406 combined inquiries (Guji Natural & Harrar)</p>
        </div>

        <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
          <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Average Heat Intensity</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-serif text-[#1B3316]">58.0 / 100</span>
            <span className="text-xs font-bold text-[#38622B] bg-[#E5EDE0] px-2 py-0.5 rounded-full">High Concentration</span>
          </div>
          <p className="text-[11px] text-stone-500 font-medium">Calculated across 10 top buyer destination hubs</p>
        </div>

        <div className="bg-white rounded-[24px] border border-[#DCE6D2] p-5 shadow-xs space-y-2">
          <span className="text-[11px] font-bold text-[#6E8765] uppercase tracking-wider block">Total Heat Value</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold font-serif text-[#38622B] font-mono">$8.61M</span>
            <span className="text-xs font-bold text-cyan-800 bg-cyan-100 px-2 py-0.5 rounded-full">348 Containers</span>
          </div>
          <p className="text-[11px] text-stone-500 font-medium">Cumulative RFQ contract value tracked</p>
        </div>
      </div>

      {/* D3 MAP CANVAS & COUNTRY DETAIL PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* D3 HEATMAP CANVAS (LG: 8 COLS) */}
        <div className="lg:col-span-8 bg-[#0D180B] rounded-[28px] border border-[#23421B] p-5 shadow-lg relative overflow-hidden flex flex-col justify-between min-h-[460px]">
          {/* Header Overlay */}
          <div className="flex items-center justify-between text-xs z-10 mb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="font-mono text-amber-300 font-bold uppercase tracking-wider text-[10px]">
                D3 Geographic Thermal Density Projection
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-stone-300 font-mono">
              <Info className="w-3 h-3 text-amber-400" />
              <span>Glow intensity corresponds to RFQ density</span>
            </div>
          </div>

          {/* D3 SVG Canvas */}
          <div className="w-full h-full flex items-center justify-center relative my-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto max-h-[400px] select-none"
            >
              <defs>
                {/* Radial Glow Gradients for Country Heat Aura */}
                {filteredCountries.map(c => {
                  const heatColor = colorScale(c[heatMetric]);
                  return (
                    <radialGradient key={`grad-${c.id}`} id={`heat-grad-${c.id}`} cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor={heatColor} stopOpacity="0.9" />
                      <stop offset="50%" stopColor={heatColor} stopOpacity="0.45" />
                      <stop offset="100%" stopColor={heatColor} stopOpacity="0.0" />
                    </radialGradient>
                  );
                })}
              </defs>

              {/* Grid Lines */}
              <g stroke="#1a3316" strokeWidth="0.5" strokeDasharray="3 3">
                <line x1="0" y1={height / 2} x2={width} y2={height / 2} />
                <line x1={width / 2} y1="0" x2={width / 2} y2={height} />
              </g>

              {/* Continent Outline Shapes */}
              <g fill="#142812" stroke="#23421B" strokeWidth="1" opacity="0.8">
                {CONTINENT_OUTLINES.map((pathStr, i) => (
                  <path key={i} d={pathStr} />
                ))}
              </g>

              {/* COUNTRY HEAT AURA RAYS & DENSITY NODES */}
              {filteredCountries.map(c => {
                const pos = projection([c.lng, c.lat]);
                if (!pos) return null;

                const auraRadius = heatRadiusScale(c[heatMetric]);
                const heatColor = colorScale(c[heatMetric]);
                const isSelected = selectedCountry?.id === c.id;

                return (
                  <g
                    key={`heat-node-${c.id}`}
                    transform={`translate(${pos[0]}, ${pos[1]})`}
                    className="cursor-pointer transition-all duration-300"
                    onClick={() => setSelectedCountry(c)}
                  >
                    {/* Outer Radial Thermal Heat Aura */}
                    <circle
                      r={auraRadius}
                      fill={`url(#heat-grad-${c.id})`}
                      className={c.status === 'Hotspot' ? 'animate-pulse' : ''}
                    />

                    {/* Selection Highlight Ring */}
                    {isSelected && (
                      <circle
                        r={auraRadius + 6}
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                    )}

                    {/* Core Intensity Node */}
                    <circle
                      r={Math.max(6, auraRadius * 0.35)}
                      fill={heatColor}
                      stroke="#ffffff"
                      strokeWidth={isSelected ? 2 : 1}
                    />

                    {/* Inquiry Count Text */}
                    <text
                      x="0"
                      y="3"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                      pointerEvents="none"
                    >
                      {c.inquiries}
                    </text>

                    {/* Country Badge */}
                    <g transform={`translate(0, ${-(auraRadius * 0.5 + 12)})`}>
                      <rect
                        x="-40"
                        y="-10"
                        width="80"
                        height="14"
                        rx="7"
                        fill="#0D180B"
                        opacity="0.9"
                        stroke={isSelected ? '#f59e0b' : '#23421B'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        fill={isSelected ? '#f59e0b' : '#e5ede0'}
                        fontSize="8.5"
                        fontWeight="bold"
                        fontFamily="sans-serif"
                      >
                        {c.flag} {c.country}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Thermal Scale Bar Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#23421B] text-[11px] text-stone-300 z-10">
            <span className="font-bold text-stone-400 uppercase tracking-wider text-[10px]">
              Heat Spectrum Scale:
            </span>

            <div className="flex items-center gap-2">
              <span className="text-[10px] text-stone-400">Low Volume</span>
              <div className="w-36 h-2.5 rounded-full bg-gradient-to-r from-amber-200 via-amber-500 to-red-600 border border-stone-700" />
              <span className="text-[10px] font-bold text-red-400">Critical Hotspot (400+)</span>
            </div>

            <span className="text-stone-400 font-mono text-[10px]">
              * Click node to inspect cupping & RFQ specs
            </span>
          </div>
        </div>

        {/* SELECTED COUNTRY HEAT DETAILED INSPECTION CARD (LG: 4 COLS) */}
        <div className="lg:col-span-4 bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-[#E0E8D7] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-3xl">{selectedCountry.flag}</span>
                <div>
                  <h3 className="text-lg font-bold font-serif text-[#1B3316]">
                    {selectedCountry.country}
                  </h3>
                  <span className="text-xs text-[#6E8765] font-bold">
                    {selectedCountry.region} Market
                  </span>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                selectedCountry.status === 'Hotspot'
                  ? 'bg-red-100 text-red-900 border border-red-300'
                  : selectedCountry.status === 'High Demand'
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              }`}>
                {selectedCountry.status}
              </span>
            </div>

            {/* Intensity Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#6E8765]">Export Heat Intensity Score</span>
                <span className="text-[#38622B] font-mono">{selectedCountry.intensityScore} / 100</span>
              </div>
              <div className="w-full bg-[#F2F6EF] h-3 rounded-full overflow-hidden border border-[#DCE6D2]">
                <div 
                  className="bg-gradient-to-r from-amber-500 to-red-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${selectedCountry.intensityScore}%` }} 
                />
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase">Inquiry Volume</span>
                <div className="text-xl font-extrabold font-serif text-[#1B3316]">
                  {selectedCountry.inquiries} RFQs
                </div>
                <span className="text-[10px] text-emerald-700 font-bold">
                  {selectedCountry.growthYoY} YoY Growth
                </span>
              </div>

              <div className="p-3 bg-[#F7FAF5] border border-[#DCE6D2] rounded-2xl space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase">Est. Contract $</span>
                <div className="text-xl font-extrabold font-serif text-[#38622B] font-mono">
                  ${(selectedCountry.contractValueUsd / 1000).toFixed(0)}k
                </div>
                <span className="text-[10px] text-stone-500 font-medium">
                  {selectedCountry.containerVolume} x 20ft FCL
                </span>
              </div>
            </div>

            {/* Cupping Profile Preferences */}
            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider block">
                  Most Demanded ECTA Grade
                </span>
                <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs font-bold text-amber-950 flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{selectedCountry.topGradeRequested}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#6E8765] uppercase tracking-wider block">
                  Preferred Cupping Flavour Profile
                </span>
                <p className="text-xs font-bold text-[#1B3316] p-3 bg-[#F2F6EF] border border-[#DCE6D2] rounded-2xl">
                  {selectedCountry.cuppingPreference}
                </p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => alert(`Exporting detailed inquiry report for ${selectedCountry.country}...`)}
            className="w-full py-2.5 rounded-2xl bg-[#38622B] hover:bg-[#2B4F21] text-white font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Download {selectedCountry.country} Market Spec</span>
          </button>
        </div>
      </div>

      {/* RECHARTS HEATMAP COMPARISON MATRIX & LEADERBOARD */}
      <div className="bg-white rounded-[28px] border border-[#DCE6D2] p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E0E8D7] pb-3">
          <div>
            <span className="text-[10px] font-bold text-[#38622B] uppercase tracking-wider">Top Origin Destinations</span>
            <h3 className="text-lg font-bold font-serif text-[#1B3316]">
              Country Export Inquiry Density Ranking
            </h3>
          </div>
          <span className="text-xs text-[#6E8765] font-mono font-bold">
            10 Main International Roasting Markets
          </span>
        </div>

        <div className="h-64 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={TOP_INQUIRY_COUNTRY_HEATMAP_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E8D7" vertical={false} />
              <XAxis dataKey="country" stroke="#1B3316" fontSize={11} fontWeight="bold" tickLine={false} />
              <YAxis stroke="#6E8765" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0D180B', borderRadius: '16px', color: '#fff', border: 'none', fontSize: '12px' }}
                formatter={(val: number) => [`${val} Inquiries`, 'RFQ Volume']}
              />
              <Bar dataKey="inquiries" name="Inquiries" radius={[8, 8, 0, 0]}>
                {TOP_INQUIRY_COUNTRY_HEATMAP_DATA.map((entry, idx) => (
                  <Cell 
                    key={`cell-${idx}`} 
                    fill={colorScale(entry.inquiries)} 
                    cursor="pointer"
                    onClick={() => setSelectedCountry(entry)}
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
