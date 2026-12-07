import React, { useState } from 'react';
import { getSubjectPhotoPath } from '../data/subjectOrdering';

interface SubjectVisualBannerProps {
  subjectName: string;
  category: string;
  heightClass?: string;
  bottomLeftText?: string;
  bottomRightText?: string;
}

const renderCustomSubjectSvg = (subjectName: string) => {
  switch (subjectName) {
    case 'Additional Mathematics':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-addmath" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#091533" />
              <stop offset="55%" stopColor="#142B5E" />
              <stop offset="100%" stopColor="#0C1C3D" />
            </linearGradient>
            <linearGradient id="area-addmath" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-addmath)" />
          <g stroke="#38BDF8" strokeOpacity="0.14" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="180" />
            ))}
            {[30, 60, 90, 120, 150].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          <path d="M 95 130 L 95 72 Q 175 18 275 88 L 275 130 Z" fill="url(#area-addmath)" />
          <line x1="32" y1="130" x2="368" y2="130" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="72" y1="16" x2="72" y2="156" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M 45 128 Q 145 10 245 78 T 365 36" fill="none" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <line x1="110" y1="78" x2="255" y2="34" stroke="#38BDF8" strokeWidth="1.6" strokeDasharray="5 4" />
          <circle cx="176" cy="58" r="5" fill="#FBBF24" stroke="#091533" strokeWidth="2" />
          <text x="292" y="54" fill="#FDE68A" fontSize="28" fontFamily="serif" fontStyle="italic" opacity="0.9">
            ∫f(x)dx
          </text>
        </svg>
      );

    case 'Statistics':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-stats" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1F2E" />
              <stop offset="60%" stopColor="#0F3547" />
              <stop offset="100%" stopColor="#0A1B27" />
            </linearGradient>
            <linearGradient id="bell-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-stats)" />
          {[
            { x: 56, h: 24 },
            { x: 92, h: 46 },
            { x: 128, h: 74 },
            { x: 164, h: 98 },
            { x: 200, h: 92 },
            { x: 236, h: 66 },
            { x: 272, h: 38 },
            { x: 308, h: 20 },
          ].map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={134 - bar.h}
              width="28"
              height={bar.h}
              rx="4"
              fill="#38BDF8"
              fillOpacity="0.24"
              stroke="#7DD3FC"
              strokeOpacity="0.5"
            />
          ))}
          <path d="M 35 134 C 110 134 145 28 196 28 C 247 28 282 134 365 134 Z" fill="url(#bell-fill)" />
          <path d="M 35 134 C 110 134 145 28 196 28 C 247 28 282 134 365 134" fill="none" stroke="#FBBF24" strokeWidth="2.8" />
          <line x1="196" y1="24" x2="196" y2="134" stroke="#FDE68A" strokeDasharray="4 4" strokeWidth="1.5" />
          <line x1="30" y1="134" x2="370" y2="134" stroke="#94A3B8" strokeWidth="1.4" />
          <text x="304" y="48" fill="#5EEAD4" fontSize="24" fontFamily="serif" fontStyle="italic">
            μ, σ²
          </text>
        </svg>
      );

    case 'Combined Science':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-combsci" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#08242B" />
              <stop offset="50%" stopColor="#0D3B46" />
              <stop offset="100%" stopColor="#0A1E36" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-combsci)" />
          {/* Physics Atom Orbits */}
          <g transform="translate(98, 86)">
            <ellipse rx="46" ry="18" transform="rotate(28)" fill="none" stroke="#38BDF8" strokeWidth="1.8" opacity="0.85" />
            <ellipse rx="46" ry="18" transform="rotate(-28)" fill="none" stroke="#38BDF8" strokeWidth="1.8" opacity="0.85" />
            <ellipse rx="46" ry="18" transform="rotate(90)" fill="none" stroke="#7DD3FC" strokeWidth="1.6" opacity="0.7" />
            <circle r="6" fill="#FBBF24" />
          </g>
          {/* Chemistry Benzene Ring */}
          <g transform="translate(212, 84)" stroke="#34D399" strokeWidth="2" fill="none">
            <polygon points="0,-32 28,-16 28,16 0,32 -28,16 -28,-16" />
            <circle r="16" strokeDasharray="5 3" stroke="#6EE7B7" />
          </g>
          {/* Biology DNA Helix */}
          <g transform="translate(316, 26)" strokeWidth="2.2" fill="none">
            <path d="M -22 10 Q 22 35 -22 60 T -22 110" stroke="#FBBF24" />
            <path d="M 22 10 Q -22 35 22 60 T 22 110" stroke="#38BDF8" />
            <line x1="-12" y1="22" x2="12" y2="22" stroke="#E2E8F0" strokeOpacity="0.6" />
            <line x1="-12" y1="48" x2="12" y2="48" stroke="#E2E8F0" strokeOpacity="0.6" />
            <line x1="-12" y1="74" x2="12" y2="74" stroke="#E2E8F0" strokeOpacity="0.6" />
            <line x1="-12" y1="98" x2="12" y2="98" stroke="#E2E8F0" strokeOpacity="0.6" />
          </g>
        </svg>
      );

    case 'Environmental Management':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-env" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#082A26" />
              <stop offset="55%" stopColor="#0F473E" />
              <stop offset="100%" stopColor="#0B2E3B" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-env)" />
          <circle cx="318" cy="46" r="24" fill="#FBBF24" fillOpacity="0.22" stroke="#FCD34D" strokeWidth="1.5" />
          <path d="M 0 132 L 75 78 L 138 112 L 218 58 L 296 106 L 400 72 L 400 180 L 0 180 Z" fill="#064E3B" opacity="0.65" />
          <path d="M 0 144 Q 90 120 190 142 T 400 134 L 400 180 L 0 180 Z" fill="#0284C7" opacity="0.45" />
          {/* Wind Turbine Silhouettes */}
          {[116, 178].map((tx, idx) => (
            <g key={tx} transform={`translate(${tx}, ${idx === 0 ? 96 : 84})`}>
              <line x1="0" y1="0" x2="0" y2="48" stroke="#E2E8F0" strokeWidth="2.2" />
              <circle r="3" fill="#FBBF24" />
              <line x1="0" y1="0" x2="0" y2="-24" stroke="#F8FAFC" strokeWidth="2" />
              <line x1="0" y1="0" x2="20" y2="12" stroke="#F8FAFC" strokeWidth="2" />
              <line x1="0" y1="0" x2="-20" y2="12" stroke="#F8FAFC" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case 'Agriculture':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-agri" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1D2B12" />
              <stop offset="55%" stopColor="#2F4A1B" />
              <stop offset="100%" stopColor="#193320" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-agri)" />
          <circle cx="322" cy="44" r="22" fill="#FDE047" fillOpacity="0.28" stroke="#FACC15" strokeWidth="1.6" />
          <path d="M 0 124 Q 120 88 240 116 T 400 98 L 400 180 L 0 180 Z" fill="#3F6212" opacity="0.7" />
          <path d="M 0 142 Q 140 112 270 138 T 400 122 L 400 180 L 0 180 Z" fill="#65A30D" opacity="0.4" />
          {/* Botanical Wheat / Sprout Stalks */}
          {[95, 132, 169].map((wx) => (
            <g key={wx} transform={`translate(${wx}, 136)`} stroke="#FDE68A" strokeWidth="1.8" fill="#FBBF24" fillOpacity="0.75">
              <line x1="0" y1="0" x2="0" y2="-76" />
              <ellipse cx="-8" cy="-42" rx="6" ry="3.2" transform="rotate(-30 -8 -42)" />
              <ellipse cx="8" cy="-50" rx="6" ry="3.2" transform="rotate(30 8 -50)" />
              <ellipse cx="-8" cy="-60" rx="6" ry="3.2" transform="rotate(-30 -8 -60)" />
              <ellipse cx="8" cy="-68" rx="6" ry="3.2" transform="rotate(30 8 -68)" />
            </g>
          ))}
        </svg>
      );

    case 'Marine Science':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-marine" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#072244" />
              <stop offset="55%" stopColor="#0B3B69" />
              <stop offset="100%" stopColor="#04152B" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-marine)" />
          <path d="M 0 58 Q 50 42 100 58 T 200 58 T 300 58 T 400 58" fill="none" stroke="#38BDF8" strokeWidth="2.4" opacity="0.75" />
          <path d="M 0 84 Q 50 68 100 84 T 200 84 T 300 84 T 400 84" fill="none" stroke="#7DD3FC" strokeWidth="1.8" opacity="0.5" />
          <path d="M 0 112 Q 50 96 100 112 T 200 112 T 300 112 T 400 112" fill="none" stroke="#22D3EE" strokeWidth="1.5" opacity="0.4" />
          {/* Sonar Rings & Bathymetric Curve */}
          <g transform="translate(292, 84)" stroke="#2DD4BF" fill="none">
            <circle r="18" strokeOpacity="0.8" strokeWidth="1.6" />
            <circle r="34" strokeOpacity="0.5" strokeDasharray="4 4" />
            <circle r="50" strokeOpacity="0.3" />
            <circle r="4" fill="#FBBF24" stroke="none" />
          </g>
          {/* Coral / Kelp */}
          <path d="M 88 164 C 82 132 102 118 96 92 M 94 134 C 110 122 116 110 118 98" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'ICT':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-ict" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#091124" />
              <stop offset="55%" stopColor="#0E254B" />
              <stop offset="100%" stopColor="#06172E" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-ict)" />
          {/* Network Mesh Connections */}
          <g stroke="#38BDF8" strokeOpacity="0.5" strokeWidth="1.6">
            <line x1="86" y1="54" x2="188" y2="86" />
            <line x1="94" y1="126" x2="188" y2="86" />
            <line x1="188" y1="86" x2="296" y2="52" />
            <line x1="188" y1="86" x2="308" y2="124" />
            <line x1="296" y1="52" x2="308" y2="124" />
          </g>
          {[
            { cx: 86, cy: 54, r: 9, c: '#38BDF8' },
            { cx: 94, cy: 126, r: 9, c: '#2DD4BF' },
            { cx: 188, cy: 86, r: 14, c: '#FBBF24' },
            { cx: 296, cy: 52, r: 10, c: '#38BDF8' },
            { cx: 308, cy: 124, r: 10, c: '#60A5FA' },
          ].map((n, i) => (
            <g key={i}>
              <circle cx={n.cx} cy={n.cy} r={n.r + 6} fill={n.c} fillOpacity="0.16" />
              <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.c} stroke="#091124" strokeWidth="2.5" />
            </g>
          ))}
          {/* Database Stack Icon */}
          <g transform="translate(290, 68)" stroke="#93C5FD" fill="#1E3A8A" fillOpacity="0.55" strokeWidth="1.4">
            <ellipse cx="0" cy="0" rx="22" ry="7" />
            <path d="M -22 0 L -22 14 A 22 7 0 0 0 22 14 L 22 0" />
          </g>
        </svg>
      );

    case 'English Language':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-eng" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#171E36" />
              <stop offset="60%" stopColor="#263358" />
              <stop offset="100%" stopColor="#12182B" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-eng)" />
          {/* Editorial Column Ruled Page */}
          <rect x="64" y="24" width="164" height="126" rx="6" fill="#F8FAFC" fillOpacity="0.1" stroke="#CBD5E1" strokeOpacity="0.28" />
          {[46, 62, 78, 94, 110, 126].map((y, idx) => (
            <line
              key={y}
              x1="82"
              y1={y}
              x2={idx === 0 ? 182 : idx % 2 === 0 ? 208 : 196}
              y2={y}
              stroke={idx === 0 ? '#FBBF24' : '#E2E8F0'}
              strokeOpacity={idx === 0 ? 0.9 : 0.45}
              strokeWidth={idx === 0 ? 3 : 2}
              strokeLinecap="round"
            />
          ))}
          {/* Oversized Editorial Quotation Mark & Fountain Nib */}
          <text x="258" y="96" fill="#FBBF24" fillOpacity="0.88" fontSize="82" fontFamily="Georgia, serif">
            “
          </text>
          <path d="M 318 118 L 336 62 L 352 118 L 336 108 Z" fill="#38BDF8" fillOpacity="0.8" stroke="#E0F2FE" strokeWidth="1.2" />
        </svg>
      );

    case 'English as a Second Language':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-esl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E253D" />
              <stop offset="60%" stopColor="#194269" />
              <stop offset="100%" stopColor="#0F2C4A" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-esl)" />
          {/* Acoustic Audio Waveform Bars */}
          {[32, 54, 86, 64, 98, 72, 46, 84, 58, 36].map((h, i) => (
            <rect
              key={i}
              x={64 + i * 16}
              y={88 - h / 2}
              width="8"
              height={h}
              rx="4"
              fill={i % 3 === 0 ? '#FBBF24' : '#38BDF8'}
              fillOpacity="0.85"
            />
          ))}
          {/* Speech Bubble & Phonetic Arc */}
          <g transform="translate(292, 74)">
            <rect x="-42" y="-26" width="84" height="52" rx="14" fill="#38BDF8" fillOpacity="0.18" stroke="#7DD3FC" strokeWidth="1.8" />
            <text x="-22" y="7" fill="#F8FAFC" fontSize="20" fontFamily="serif" fontWeight="600">
              Aa /ð/
            </text>
          </g>
        </svg>
      );

    case 'Literature in English':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-lit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A1021" />
              <stop offset="55%" stopColor="#4A1A36" />
              <stop offset="100%" stopColor="#220F26" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-lit)" />
          {/* Open Folio Pages */}
          <path d="M 88 124 Q 140 112 198 126 L 198 44 Q 140 30 88 42 Z" fill="#FDF4E7" fillOpacity="0.14" stroke="#FCD34D" strokeOpacity="0.45" />
          <path d="M 308 124 Q 256 112 198 126 L 198 44 Q 256 30 308 42 Z" fill="#FDF4E7" fillOpacity="0.10" stroke="#FCD34D" strokeOpacity="0.45" />
          {/* Feather Quill Silhouette */}
          <path d="M 218 118 C 242 78 278 44 316 26 C 296 64 268 96 226 114 Z" fill="#FBBF24" fillOpacity="0.85" />
          <line x1="202" y1="132" x2="294" y2="42" stroke="#FEF3C7" strokeWidth="1.8" />
          <text x="106" y="78" fill="#FDE68A" fontSize="13" fontFamily="Georgia, serif" fontStyle="italic">
            “Shall I compare...”
          </text>
        </svg>
      );

    case 'Commerce':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-commerce" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0D1F33" />
              <stop offset="60%" stopColor="#1B3C59" />
              <stop offset="100%" stopColor="#0E253A" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-commerce)" />
          {/* Shipping / Trade Arc Routes */}
          <path d="M 60 118 Q 160 22 280 92" fill="none" stroke="#FBBF24" strokeWidth="2.2" strokeDasharray="6 4" />
          <path d="M 108 128 Q 220 48 344 102" fill="none" stroke="#38BDF8" strokeWidth="2" />
          {/* Freight Containers */}
          <rect x="64" y="96" width="52" height="28" rx="3" fill="#0284C7" fillOpacity="0.7" stroke="#BAE6FD" strokeWidth="1.2" />
          <rect x="122" y="96" width="52" height="28" rx="3" fill="#F59E0B" fillOpacity="0.75" stroke="#FEF3C7" strokeWidth="1.2" />
          <rect x="92" y="64" width="52" height="28" rx="3" fill="#10B981" fillOpacity="0.7" stroke="#A7F3D0" strokeWidth="1.2" />
          {/* Trade Port / Crane Silhouette */}
          <path d="M 278 136 L 278 46 L 348 46 M 278 68 L 304 46" stroke="#CBD5E1" strokeWidth="2.4" fill="none" />
          <circle cx="348" cy="72" r="6" fill="#FBBF24" />
        </svg>
      );

    case 'Geography':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-geo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B2922" />
              <stop offset="55%" stopColor="#14493C" />
              <stop offset="100%" stopColor="#0D3542" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-geo)" />
          {/* Topographic Contour Rings */}
          <ellipse cx="148" cy="96" rx="112" ry="62" fill="none" stroke="#34D399" strokeOpacity="0.28" strokeWidth="1.5" />
          <ellipse cx="148" cy="96" rx="82" ry="44" fill="none" stroke="#6EE7B7" strokeOpacity="0.45" strokeWidth="1.5" />
          <ellipse cx="148" cy="96" rx="52" ry="26" fill="none" stroke="#FBBF24" strokeOpacity="0.7" strokeWidth="1.6" />
          <ellipse cx="148" cy="96" rx="22" ry="11" fill="#FBBF24" fillOpacity="0.22" stroke="#FDE68A" strokeWidth="1.5" />
          {/* Compass Rose */}
          <g transform="translate(310, 76)">
            <circle r="34" fill="#06221C" fillOpacity="0.65" stroke="#FCD34D" strokeWidth="1.6" />
            <polygon points="0,-28 6,-6 28,0 6,6 0,28 -6,6 -28,0 -6,-6" fill="#FBBF24" fillOpacity="0.88" />
            <circle r="4" fill="#06221C" />
          </g>
        </svg>
      );

    case 'Sociology':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-soc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#231738" />
              <stop offset="60%" stopColor="#3B245B" />
              <stop offset="100%" stopColor="#1A1A3E" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-soc)" />
          {/* Community Network Web */}
          <g stroke="#C4B5FD" strokeOpacity="0.45" strokeWidth="1.6">
            <line x1="112" y1="54" x2="188" y2="88" />
            <line x1="94" y1="118" x2="188" y2="88" />
            <line x1="188" y1="88" x2="262" y2="50" />
            <line x1="188" y1="88" x2="288" y2="116" />
            <line x1="112" y1="54" x2="262" y2="50" />
          </g>
          {[
            { x: 112, y: 54, r: 10, fill: '#FBBF24' },
            { x: 94, y: 118, r: 11, fill: '#38BDF8' },
            { x: 188, y: 88, r: 15, fill: '#F472B6' },
            { x: 262, y: 50, r: 10, fill: '#34D399' },
            { x: 288, y: 116, r: 12, fill: '#A78BFA' },
          ].map((node, i) => (
            <circle key={i} cx={node.x} cy={node.y} r={node.r} fill={node.fill} fillOpacity="0.9" stroke="#231738" strokeWidth="2.5" />
          ))}
        </svg>
      );

    case 'Global Perspectives':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-gp" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#091B3A" />
              <stop offset="60%" stopColor="#12386B" />
              <stop offset="100%" stopColor="#0A2540" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-gp)" />
          {/* Globe Wireframe Meridians */}
          <g transform="translate(200, 82)" stroke="#38BDF8" fill="none">
            <circle r="54" strokeOpacity="0.7" strokeWidth="2" fill="#0C2A4D" fillOpacity="0.5" />
            <ellipse rx="28" ry="54" strokeOpacity="0.65" strokeWidth="1.5" />
            <ellipse rx="54" ry="20" strokeOpacity="0.6" strokeWidth="1.5" />
            <line x1="-54" y1="0" x2="54" y2="0" strokeOpacity="0.5" />
            <line x1="0" y1="-54" x2="0" y2="54" strokeOpacity="0.5" />
            <circle cx="-18" cy="-16" r="4" fill="#FBBF24" stroke="none" />
            <circle cx="26" cy="10" r="4" fill="#34D399" stroke="none" />
          </g>
          <path d="M 60 82 L 142 82 M 258 82 L 340 82" stroke="#FBBF24" strokeOpacity="0.6" strokeDasharray="4 4" strokeWidth="1.5" />
        </svg>
      );

    case 'Food & Nutrition':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-food" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2E1612" />
              <stop offset="60%" stopColor="#52261D" />
              <stop offset="100%" stopColor="#262F19" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-food)" />
          {/* Balanced Nutrition Wheel Plate */}
          <g transform="translate(178, 84)">
            <circle r="48" fill="#FEF3C7" fillOpacity="0.1" stroke="#FDE68A" strokeWidth="2" />
            <path d="M 0 0 L 0 -42 A 42 42 0 0 1 40 12 Z" fill="#10B981" fillOpacity="0.72" />
            <path d="M 0 0 L 40 12 A 42 42 0 0 1 -28 31 Z" fill="#F59E0B" fillOpacity="0.75" />
            <path d="M 0 0 L -28 31 A 42 42 0 0 1 0 -42 Z" fill="#EF4444" fillOpacity="0.68" />
            <circle r="10" fill="#2E1612" stroke="#FDE68A" strokeWidth="1.5" />
          </g>
          {/* Culinary Fork & Wheat Accent */}
          <path d="M 278 44 L 278 122 M 268 44 L 268 74 Q 278 84 288 74 L 288 44" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'Travel & Tourism':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-travel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E2A47" />
              <stop offset="55%" stopColor="#175273" />
              <stop offset="100%" stopColor="#4D3319" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-travel)" />
          <circle cx="312" cy="54" r="24" fill="#F59E0B" fillOpacity="0.35" stroke="#FCD34D" strokeWidth="1.5" />
          {/* Global Flight Trajectory */}
          <path d="M 52 118 Q 192 14 334 94" fill="none" stroke="#FDE68A" strokeWidth="2.4" strokeDasharray="6 4" />
          <circle cx="52" cy="118" r="5" fill="#38BDF8" />
          <circle cx="334" cy="94" r="5" fill="#FBBF24" />
          {/* Minimalist Jet Silhouette */}
          <polygon points="212,48 232,56 210,64 215,56" fill="#F8FAFC" />
          <path d="M 0 132 Q 110 112 220 134 T 400 124 L 400 180 L 0 180 Z" fill="#082036" opacity="0.7" />
        </svg>
      );

    case 'Design & Technology':
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-dt" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0C192C" />
              <stop offset="60%" stopColor="#143254" />
              <stop offset="100%" stopColor="#0B1F36" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-dt)" />
          <g stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1">
            {[40, 80, 120, 160, 200, 240, 280, 320, 360].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="180" />
            ))}
            {[30, 60, 90, 120, 150].map((y) => (
              <line key={y} x1="0" y1={y} x2="400" y2={y} />
            ))}
          </g>
          {/* Isometric Technical Wireframe Cube */}
          <g transform="translate(154, 84)" stroke="#7DD3FC" strokeWidth="2" fill="none">
            <polygon points="0,-42 38,-20 38,24 0,46 -38,24 -38,-20" fill="#0284C7" fillOpacity="0.2" />
            <polyline points="-38,-20 0,2 38,-20" />
            <line x1="0" y1="2" x2="0" y2="46" />
          </g>
          {/* Precision Mechanical Gear */}
          <g transform="translate(278, 86)" stroke="#FBBF24" strokeWidth="2.4" fill="none">
            <circle r="24" strokeDasharray="8 6" />
            <circle r="13" fill="#FBBF24" fillOpacity="0.2" />
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="bg-default-sub" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1B36" />
              <stop offset="100%" stopColor="#163868" />
            </linearGradient>
          </defs>
          <rect width="400" height="180" fill="url(#bg-default-sub)" />
          <circle cx="300" cy="60" r="46" fill="#38BDF8" fillOpacity="0.16" />
          <circle cx="110" cy="110" r="64" fill="#10B981" fillOpacity="0.12" />
        </svg>
      );
  }
};

export const SubjectVisualBanner: React.FC<SubjectVisualBannerProps> = ({
  subjectName,
  category,
  heightClass = 'h-24',
  bottomLeftText,
  bottomRightText,
}) => {
  const photoPath = getSubjectPhotoPath(subjectName);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative ${heightClass} w-full bg-gradient-to-br from-sky-100 to-slate-200 dark:from-slate-900 dark:to-slate-950 overflow-hidden`}
    >
      {photoPath && !imgFailed ? (
        <img
          src={photoPath}
          alt={`${subjectName} Cambridge Illustration`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full group-hover:scale-105 transition-transform duration-300">
          {renderCustomSubjectSvg(subjectName)}
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/32 to-transparent pointer-events-none" />

      {(bottomLeftText || bottomRightText) && (
        <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2 text-[11px] text-white pointer-events-none">
          {bottomLeftText && (
            <span className="font-mono-tabular font-semibold text-sky-200 truncate">
              {bottomLeftText}
            </span>
          )}
          {bottomRightText && (
            <span className="text-slate-200/95 shrink-0">{bottomRightText || category}</span>
          )}
        </div>
      )}
    </div>
  );
};
