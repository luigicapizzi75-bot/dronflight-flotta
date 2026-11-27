import React, { useState, useMemo } from 'react';

/**
 * ============================================================================
 * DRON FLIGHT - PORTALE GESTIONE FLOTTA DRONI, MISSIONI E NORMATIVA UAS
 * Ideatori Progetto: Capizzi Luigi, Martuccio Piero, Fanchini Antonella
 * Zero dipendenze esterne / Zero CDN - Caricamento istantaneo e PDF nativo puro
 * ============================================================================
 */

// --- PALETTE COLORI ESTRATTA DAL LOGO DRON FLIGHT ---
const COLORS = {
  blueDark: '#1E4E79',
  bluePrimary: '#3A86C8',
  skyBlue: '#58B4E5',
  grassGreen: '#6EB43F',
  grassGreenDark: '#58962E',
  earthBrown: '#8C5A2B',
  anthracite: '#1F2421',
  bgLight: '#F2F5F8',
};

// --- LOGO VETTORIALE SVG DRON FLIGHT (PULITO SENZA SCRITTA BY LUIGI CAPIZZI) ---
function DronFlightLogo({ size = 56, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo Dron Flight"
    >
      {/* Sfondo bianco circolare */}
      <circle cx="110" cy="110" r="106" fill="#FFFFFF" />
      {/* Cornice esterna Blu Ceruleo */}
      <circle cx="110" cy="110" r="97" stroke="#3A86C8" strokeWidth="7.5" fill="#FFFFFF" />

      {/* Scia azzurra orizzontale dietro al drone */}
      <defs>
        <linearGradient id="droneTrail" x1="58" y1="88" x2="178" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3A86C8" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#58B4E5" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <path d="M58 83 L178 83 L172 95 L58 93 Z" fill="url(#droneTrail)" />

      {/* Scritta corsiva/calligrafica "Dron Flight" */}
      <text
        x="112"
        y="76"
        textAnchor="middle"
        fill="#3A86C8"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="bold"
        fontSize="28"
        letterSpacing="0.4"
      >
        Dron Flight
      </text>
      {/* Svolazzo sotto la scritta Dron Flight */}
      <path
        d="M114 82 C138 82, 165 80, 179 84 C184 85, 182 90, 175 89"
        stroke="#3A86C8"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Drone stilizzato nero a sinistra */}
      <g transform="translate(36, 78)">
        {/* Bracci */}
        <path d="M12 11 L26 15 L40 11" stroke="#1F2421" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M10 19 L26 16 L42 19" stroke="#1F2421" strokeWidth="2.8" strokeLinecap="round" />
        {/* Corpo centrale e camera */}
        <ellipse cx="26" cy="15" rx="7" ry="4" fill="#1F2421" />
        <circle cx="26" cy="19.5" r="2.6" fill="#3A86C8" stroke="#1F2421" strokeWidth="1.2" />
        {/* Rotori con dischi azzurri */}
        <ellipse cx="11" cy="10" rx="8.5" ry="2.5" fill="#58B4E5" fillOpacity="0.45" stroke="#1F2421" strokeWidth="1.4" />
        <ellipse cx="41" cy="10" rx="8.5" ry="2.5" fill="#58B4E5" fillOpacity="0.45" stroke="#1F2421" strokeWidth="1.4" />
        <ellipse cx="9" cy="19" rx="7.5" ry="2.2" fill="#58B4E5" fillOpacity="0.45" stroke="#1F2421" strokeWidth="1.3" />
        <ellipse cx="43" cy="19" rx="7.5" ry="2.2" fill="#58B4E5" fillOpacity="0.45" stroke="#1F2421" strokeWidth="1.3" />
      </g>

      {/* Alberelli stilizzati verde prato a sinistra del borgo */}
      <polygon points="56,125 60,111 64,125" fill="#6EB43F" />
      <polygon points="63,124 68,107 73,124" fill="#6EB43F" />
      <polygon points="71,123 75,112 79,123" fill="#6EB43F" />

      {/* Paesaggio borgo / chiesetta e casette stilizzate */}
      <g fill="#1F2421">
        {/* Casetta principale sinistra */}
        <polygon points="84,125 84,109 94,99 104,109 104,125" />
        <rect x="91" y="112" width="5" height="7" fill="#FFFFFF" />
        {/* Campanile / Chiesetta centrale */}
        <rect x="106" y="102" width="9" height="25" />
        <polygon points="105,102 110.5,89 116,102" />
        <rect x="109" y="105" width="3" height="6" fill="#FFFFFF" />
        {/* Casetta destra */}
        <polygon points="122,126 122,113 131,105 140,113 140,126" />
        <rect x="128" y="115" width="4.5" height="6" fill="#FFFFFF" />
        {/* Piccola casetta estrema destra */}
        <polygon points="142,126 142,117 148,111 154,117 154,126" />
      </g>

      {/* Onda Verde Prato */}
      <path
        d="M35 137 C68 117, 102 121, 134 127 C154 130, 168 128, 178 126 C163 133, 142 134, 122 131 C94 126, 66 123, 35 137 Z"
        fill="#6EB43F"
      />

      {/* Onda Azzurro Cielo */}
      <path
        d="M32 143 C70 124, 108 128, 144 135 C162 138, 176 137, 186 135 C170 142, 148 142, 126 138 C95 132, 65 131, 32 143 Z"
        fill="#58B4E5"
      />

      {/* Onda Marrone Terra */}
      <path
        d="M52 148 C86 133, 122 137, 156 144 C170 147, 180 147, 188 146 C173 152, 152 151, 132 147 C104 142, 78 140, 52 148 Z"
        fill="#8C5A2B"
      />

      {/* Dominio in basso */}
      <text
        x="110"
        y="172"
        textAnchor="middle"
        fill="#1F2421"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="bold"
        fontSize="13.5"
        letterSpacing="0.8"
      >
        www.dronflight.org
      </text>
    </svg>
  );
}

// --- ICONE VETTORIALI LEGGERE INTEGRATE (ZERO LIBRERIE ESTERNE) ---
function Icon({ name, className = 'w-4 h-4' }) {
  const icons = {
    dashboard: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="9" rx="1" />
        <rect x="14" y="3" width="7" height="5" rx="1" />
        <rect x="14" y="12" width="7" height="9" rx="1" />
        <rect x="3" y="16" width="7" height="5" rx="1" />
      </svg>
    ),
    plus: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
    map: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
        <circle cx="12" cy="11" r="2.5" />
      </svg>
    ),
    drone: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 7h4M16 7h4M4 17h4M16 17h4" />
        <path d="M6 7l4 4M18 7l-4 4M6 17l4-4M18 17l-4-4" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      </svg>
    ),
    users: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 19c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14c2.8 0 5 2.2 5 5" />
      </svg>
    ),
    book: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    shield: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l7 4v6c0 5-3.5 9.5-7 10-3.5-.5-7-5-7-10V6l7-4z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
    pdf: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M12 18v-6M9 15l3 3 3-3" />
      </svg>
    ),
    external: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    ),
    folder: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
      </svg>
    ),
    check: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
    alert: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
    trash: (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6M14 11v6" />
      </svg>
    ),
  };
  return icons[name] || null;
}

// ============================================================================
// GENERATORE PDF 1.4 NATIVO PURO IN JAVASCRIPT (ZERO LIBRERIE ESTERNE)
// Genera un vero file binario %PDF-1.4 con font Helvetica / Helvetica-Bold
// ============================================================================
function sanitizePdfText(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/[àáâãäå]/g, 'a')
    .replace(/[ÀÁÂÃÄÅ]/g, 'A')
    .replace(/[èéêë]/g, 'e')
    .replace(/[ÈÉÊË]/g, 'E')
    .replace(/[ìíîï]/g, 'i')
    .replace(/[ÌÍÎÏ]/g, 'I')
    .replace(/[òóôõö]/g, 'o')
    .replace(/[ÒÓÔÕÖ]/g, 'O')
    .replace(/[ùúûü]/g, 'u')
    .replace(/[ÙÚÛÜ]/g, 'U')
    .replace(/[°]/g, ' deg ')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—•]/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLines(text, maxChars = 88) {
  const clean = String(text || '').trim();
  if (!clean) return [''];
  const words = clean.split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxChars) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w.length > maxChars ? w.slice(0, maxChars) : w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadNativePdf({ filename, docTitle, docSubtitle, sections, footerNote }) {
  // Costruzione pagine A4 (595.28 x 841.89 pt)
  const pagesOps = [];
  let ops = [];

  const drawHeader = (targetOps, pageNum) => {
    // Banner superiore Blu Istituzionale (#1E4E79 -> 0.118 0.306 0.475)
    targetOps.push('0.118 0.306 0.475 rg');
    targetOps.push('36 742 523 64 re f');
    // Banda Verde Prato (#6EB43F -> 0.431 0.706 0.247)
    targetOps.push('0.431 0.706 0.247 rg');
    targetOps.push('36 737 523 5 re f');

    // Testi Header in bianco
    targetOps.push('1 1 1 rg');
    targetOps.push('BT /F2 14.5 Tf 48 787 Td (DRON FLIGHT - PORTALE GESTIONE FLOTTA DRONI & UAS) Tj ET');
    targetOps.push(`BT /F1 9.5 Tf 48 772 Td (${sanitizePdfText(docTitle)}) Tj ET`);
    targetOps.push(`BT /F1 8.2 Tf 48 759 Td (${sanitizePdfText(docSubtitle)} - Pag. ${pageNum}) Tj ET`);
    targetOps.push(
      'BT /F2 7.8 Tf 48 747 Td (Ideatori Progetto: Capizzi Luigi, Martuccio Piero, Fanchini Antonella) Tj ET'
    );
  };

  const drawFooter = (targetOps) => {
    targetOps.push('0.80 0.85 0.90 RG');
    targetOps.push('36 62 m 559 62 l S');
    targetOps.push('0.35 0.40 0.45 rg');
    targetOps.push(`BT /F1 7.5 Tf 36 49 Td (${sanitizePdfText(footerNote)}) Tj ET`);
    targetOps.push(
      'BT /F2 7.5 Tf 36 37 Td (Ideatori Progetto Dron Flight: Capizzi Luigi, Martuccio Piero, Fanchini Antonella) Tj ET'
    );
    targetOps.push('BT /F2 8 Tf 462 49 Td (www.dronflight.org) Tj ET');
  };

  let pageNumber = 1;
  drawHeader(ops, pageNumber);
  let y = 716;

  const ensureSpace = (neededHeight) => {
    if (y - neededHeight < 78) {
      drawFooter(ops);
      pagesOps.push(ops.join('\n'));
      ops = [];
      pageNumber += 1;
      drawHeader(ops, pageNumber);
      y = 716;
    }
  };

  for (const section of sections) {
    ensureSpace(34);
    // Intestazione sezione azzurro tenue
    ops.push('0.91 0.95 0.98 rg');
    ops.push(`36 ${y - 14} 523 18 re f`);
    ops.push('0.227 0.525 0.784 rg');
    ops.push(`36 ${y - 14} 4 18 re f`);

    ops.push('0.118 0.306 0.475 rg');
    ops.push(`BT /F2 9.5 Tf 46 ${y - 8} Td (${sanitizePdfText(section.heading)}) Tj ET`);
    y -= 24;

    for (const row of section.rows) {
      if (row.paragraph) {
        const lines = wrapLines(row.paragraph, 92);
        ensureSpace(lines.length * 12 + 8);
        ops.push('0.15 0.18 0.20 rg');
        for (const ln of lines) {
          ops.push(`BT /F1 8.8 Tf 42 ${y} Td (${sanitizePdfText(ln)}) Tj ET`);
          y -= 12;
        }
        y -= 4;
      } else {
        const valLines = wrapLines(row.value || '-', 66);
        const rowHeight = Math.max(15, valLines.length * 11.5 + 4);
        ensureSpace(rowHeight + 4);

        // Linea separatrice leggera
        ops.push('0.91 0.93 0.95 RG');
        ops.push(`36 ${y - rowHeight + 5} m 559 ${y - rowHeight + 5} l S`);

        // Etichetta in grassetto
        ops.push('0.25 0.30 0.36 rg');
        ops.push(`BT /F2 8.5 Tf 42 ${y - 6} Td (${sanitizePdfText(row.label)}:) Tj ET`);

        // Valore su una o piu righe
        ops.push('0.10 0.12 0.14 rg');
        valLines.forEach((vLine, i) => {
          ops.push(`BT /F1 8.6 Tf 198 ${y - 6 - i * 11.5} Td (${sanitizePdfText(vLine)}) Tj ET`);
        });

        y -= rowHeight;
      }
    }
    y -= 8;
  }

  drawFooter(ops);
  pagesOps.push(ops.join('\n'));

  // Assemblaggio struttura oggetti PDF 1.4
  // Obj 1: Catalog
  // Obj 2: Pages
  // Obj 3: Font Helvetica
  // Obj 4: Font Helvetica-Bold
  // Poi per ogni pagina i: PageObj (5 + i*2), ContentObj (6 + i*2)
  const objects = [];
  const pageObjIds = [];

  pagesOps.forEach((_, idx) => {
    pageObjIds.push(5 + idx * 2);
  });

  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${pageObjIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';

  pagesOps.forEach((streamContent, idx) => {
    const pageId = 5 + idx * 2;
    const contentId = 6 + idx * 2;
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] ` +
      `/Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId] = `<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`;
  });

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  for (let id = 1; id < objects.length; id++) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += '0000000000 65535 f \n';
  for (let id = 1; id < objects.length; id++) {
    pdf += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  // Conversione binaria sicura e download immediato
  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

// --- CALCOLO STATO ASSICURAZIONE DRONE ---
function getInsuranceStatus(expiryDateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(expiryDateStr);
  exp.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((exp - today) / (1000 * 60 * 60 * 24));

  if (isNaN(diffDays)) {
    return { status: 'Sconosciuta', days: 0, badgeClass: 'bg-slate-200 text-slate-700', color: 'gray' };
  }
  if (diffDays < 0) {
    return {
      status: `SCADUTA (${Math.abs(diffDays)} gg fa)`,
      days: diffDays,
      badgeClass: 'bg-red-100 text-red-800 border border-red-300',
      color: 'red',
    };
  }
  if (diffDays <= 30) {
    return {
      status: `IN SCADENZA (${diffDays} gg)`,
      days: diffDays,
      badgeClass: 'bg-amber-100 text-amber-800 border border-amber-300',
      color: 'amber',
    };
  }
  return {
    status: `ATTIVA (${diffDays} gg)`,
    days: diffDays,
    badgeClass: 'bg-[#6EB43F]/20 text-[#2E5C14] border border-[#6EB43F]/40',
    color: 'green',
  };
}

// --- DATI INIZIALI FLOTTA DRONI ---
const INITIAL_DRONES = [
  {
    id: 'DR-01',
    model: 'DJI Mavic 3 Enterprise Thermal (M3T)',
    plateId: 'ITA-DF-001',
    easaClass: 'C2',
    serialNumber: '1581F5FJD239001A',
    weightGrams: 920,
    insurer: 'Assicurazioni Generali - Polizza UAS Pro',
    policyNumber: 'POL-UAS-8849201',
    insuranceExpiry: '2027-06-30',
    status: 'Operativo',
  },
  {
    id: 'DR-02',
    model: 'DJI Matrice 350 RTK + Zenmuse H20T',
    plateId: 'ITA-DF-002',
    easaClass: 'C3 / STS',
    serialNumber: '1581F67KD241008B',
    weightGrams: 6470,
    insurer: 'Allianz Global Corporate UAS',
    policyNumber: 'ALZ-9930142-IT',
    insuranceExpiry: '2026-12-18',
    status: 'Operativo',
  },
  {
    id: 'DR-03',
    model: 'DJI Mini 4 Pro (Sub-250g)',
    plateId: 'ITA-DF-003',
    easaClass: 'C0',
    serialNumber: '1581F71MD248812C',
    weightGrams: 249,
    insurer: 'Coverdrone Europe',
    policyNumber: 'CVD-2026-44109',
    insuranceExpiry: '2027-03-15',
    status: 'Operativo',
  },
  {
    id: 'DR-04',
    model: 'DJI Inspire 3 Full-Frame 8K',
    plateId: 'ITA-DF-004',
    easaClass: 'C3',
    serialNumber: '1581F44XD229104D',
    weightGrams: 3995,
    insurer: 'UnipolSai Aeronautica UAS',
    policyNumber: 'UNI-551209-DR',
    insuranceExpiry: '2026-10-15',
    status: 'Sospeso (Rinnovo Polizza)',
  },
];

// --- DATI INIZIALI MISSIONI DI VOLO ---
const INITIAL_MISSIONS = [
  {
    id: 'DF-26-002',
    rdsCode: '261114-DF-002',
    missionType: 'Monitoraggio Ambientale & Termografia',
    category: 'Open A2',
    flightMode: 'Operazione Standard',
    dateOrder: '2026-11-14',
    dateService: '2026-11-14',
    startTime: '08:30',
    endTime: '12:00',
    totalHours: '03:30',
    droneId: 'DR-01',
    crew: [
      { name: 'Capizzi Luigi', role: 'Pilota in Comando (PIC)', certCode: 'ITA-RP-994812' },
      { name: 'Martuccio Piero', role: 'Osservatore (VO)', certCode: 'Open A1-A3 / VO' },
    ],
    instructorName: '',
    studentName: '',
    trainingProgram: '',
    locationName: 'Inverno e Monteleone (PV) - Area Argini Nord',
    lat: '45.1972',
    lng: '9.3831',
    radiusMeters: 350,
    maxAltitude: '70',
    notes: 'Sorvolo preventivo su segnalazione territorio, acquisizione ortomosaico RGB e termico.',
    checklist: {
      airspaceChecked: true,
      weatherChecked: true,
      batteriesChecked: true,
      insuranceVerified: true,
      briefingCompleted: true,
    },
    status: 'Completata',
  },
  {
    id: 'DF-26-001',
    rdsCode: '261110-DF-001',
    missionType: 'Addestramento Pratico Scenari Standard',
    category: 'Specific STS-01',
    flightMode: 'Modalità Addestramento',
    dateOrder: '2026-11-10',
    dateService: '2026-11-10',
    startTime: '09:30',
    endTime: '11:30',
    totalHours: '02:00',
    droneId: 'DR-02',
    crew: [
      { name: 'Capizzi Luigi', role: 'Istruttore UAS (FI)', certCode: 'FI-UAS-IT' },
      { name: 'Fanchini Antonella', role: 'Allievo Pilota', certCode: 'Open A1-A3' },
    ],
    instructorName: 'Capizzi Luigi',
    studentName: 'Fanchini Antonella',
    trainingProgram: 'Procedure RTH, perdita link C2, volo ATTI mode e gestione buffer di rischio a terra.',
    locationName: 'Campo Volo Dron Flight - Settore Addestramento',
    lat: '45.2045',
    lng: '9.3910',
    radiusMeters: 200,
    maxAltitude: '50',
    notes: 'Sessione pratica superata con esito positivo in sicurezza VLOS.',
    checklist: {
      airspaceChecked: true,
      weatherChecked: true,
      batteriesChecked: true,
      insuranceVerified: true,
      briefingCompleted: true,
    },
    status: 'Completata',
  },
];

// --- PRESET COORDINATE AREA OPERATIVA ---
const LOCATION_PRESETS = [
  { name: 'Inverno e Monteleone (PV) - Sede Operativa', lat: '45.1972', lng: '9.3831', radius: 350 },
  { name: 'Zerbo (PV) - Area Monitoraggio Agricolo', lat: '45.1118', lng: '9.3964', radius: 450 },
  { name: "San Cipriano Po' (PV) - Rilievo Fluviale", lat: '45.1079', lng: '9.2814', radius: 500 },
  { name: 'Belgioioso (PV) - Ispezione Infrastrutture', lat: '45.1604', lng: '9.3138', radius: 300 },
];

// --- STRUTTURA NORMATIVA DRONI A-Z (CARTELLE OPEN & SPECIFIC) ---
const REGULATIONS_TREE = {
  open: {
    id: 'open',
    title: 'CATEGORIA OPEN (Basso Rischio)',
    badge: 'Reg. UE 2019/947 - Art. 4',
    color: '#6EB43F',
    description:
      'Operazioni UAS a basso rischio che non richiedono autorizzazione preventiva ENAC né dichiarazione, purché rispettino quota max 120m AGL, volo a vista VLOS, MTOM < 25 kg e divieto di trasporto merci pericolose o sgancio materiali.',
    subfolders: [
      {
        id: 'open-a1',
        code: 'A1',
        title: 'Sottocategoria A1 — Volo vicino alle persone',
        summary: 'Consente il sorvolo di persone non coinvolte solo con droni ultraleggeri C0 (<250g) o autocostruiti <250g. Vietato il sorvolo di assembramenti di persone.',
        details: [
          'Droni ammessi: Classe C0 (<250g, max 19 m/s), autocostruiti <250g e Classe C1 (<900g con Remote ID diretto e geo-consapevolezza).',
          'Con drone C1: il pilota deve evitare il sorvolo di persone non coinvolte; in caso di sorvolo involontario ridurlo al minimo.',
          'Attestato richiesto: Nessuno per C0 (solo lettura manuale); Attestato Online Open A1-A3 per C1.',
          'Registrazione Operatore su portale D-Flight obbligatoria se il drone ha sensori/fotocamera o pesa >= 250g.',
        ],
      },
      {
        id: 'open-a2',
        code: 'A2',
        title: 'Sottocategoria A2 — Volo a distanza di sicurezza dalle persone',
        summary: 'Operazioni con droni di Classe C2 (<4 kg) in aree urbane o vicino a persone mantenendo distanza orizzontale di sicurezza.',
        details: [
          'Distanza minima dalle persone non coinvolte: 30 metri in modalità standard, riducibile fino a 5 metri attivando la funzione Low-Speed Mode (max 3 m/s).',
          'Regola 1:1 consigliata: mantenere una distanza orizzontale almeno pari alla quota di volo.',
          'Attestato richiesto: Attestato A1-A3 + auto-addestramento pratico + Esame teorico supervisonato Open A2.',
          'Obbligo di attivazione sistema Remote ID diretto e aggiornamento zone geografiche D-Flight.',
        ],
      },
      {
        id: 'open-a3',
        code: 'A3',
        title: 'Sottocategoria A3 — Volo lontano dalle persone',
        summary: 'Operazioni con droni fino a 25 kg (C2, C3, C4 o Legacy >250g) in aree completamente libere da persone non coinvolte.',
        details: [
          'Distanza minima di sicurezza: almeno 150 metri da zone residenziali, commerciali, industriali o ricreative.',
          'Assenza totale di persone non coinvolte all’interno dell’intera area in cui il drone viene fatto volare.',
          'Droni ammessi: Classe C2, C3 (<25 kg), C4 (aeromodelli senza volo autonomo) e droni immesse sul mercato prima del 2024 senza classe CE (>250g).',
          'Attestato richiesto: Attestato Online Open A1-A3 e Codice Operatore QR-Code applicato sul drone.',
        ],
      },
      {
        id: 'open-ce',
        code: 'CE C0-C4',
        title: 'Classi di Marcatura CE (C0, C1, C2, C3, C4)',
        summary: 'Classificazione tecnica europea dei droni secondo il Regolamento Delegato (UE) 2019/945.',
        details: [
          'Classe C0: MTOM < 250g, velocità max 19 m/s, quota max limitata a 120m.',
          'Classe C1: MTOM < 900g (o energia impatto < 80J), Remote ID diretto obbligatorio, luci di navigazione.',
          'Classe C2: MTOM < 4 kg, modalità Low-Speed selezionabile (3 m/s), Remote ID diretto, fail-safe link.',
          'Classe C3: MTOM < 25 kg, apertura max < 3m, Remote ID diretto e geo-consapevolezza.',
          'Classe C4: MTOM < 25 kg, nessuna modalità di volo automatico (escluso stabilizzazione), ideale per aeromodellismo.',
        ],
      },
    ],
  },
  specific: {
    id: 'specific',
    title: 'CATEGORIA SPECIFIC (Medio Rischio)',
    badge: 'Reg. UE 2019/947 - Art. 5',
    color: '#1E4E79',
    description:
      'Operazioni UAS che superano anche uno solo dei limiti della categoria Open (es. volo BVLOS, quota >120m, droni >25 kg, sorvolo aree urbane con droni >4 kg o sgancio/irrorazione). Richiede Dichiarazione STS, Autorizzazione Operativa o Certificato LUC.',
    subfolders: [
      {
        id: 'spec-sts',
        code: 'STS-01 / 02',
        title: 'Scenari Standard Europei (STS-01 & STS-02)',
        summary: 'Operazioni predefinite a rischio medio eseguibili tramite presentazione di Dichiarazione Operativa ad ENAC.',
        details: [
          'STS-01: Operazioni VLOS su area controllata a terra in ambiente popolato con droni di Classe C5 (MTOM < 25 kg, terminazione di volo FTS).',
          'STS-02: Operazioni BVLOS fino a 1 km (o 2 km con Osservatori Spazio Aereo VO) su area controllata a terra in ambiente scarsamente popolato con droni di Classe C6.',
          'Requisiti Pilota: Attestato teorico specifico STS + completamento addestramento pratico accreditato presso Entità Riconosciuta (RE).',
          'Obbligo di Manuale delle Operazioni (OM) e copertura assicurativa specifica per operazioni dichiarate.',
        ],
      },
      {
        id: 'spec-pdra',
        code: 'PDRA',
        title: 'PDRA — Predefined Risk Assessment',
        summary: 'Valutazioni del rischio predefinite da EASA per operazioni ricorrenti che non rientrano negli STS.',
        details: [
          'PDRA-G01 / G02 / G03: Operazioni BVLOS in aree rurali / ispezione linee elettriche / agricoltura di precisione.',
          'PDRA-S01 / S02: Speculari agli STS ma utilizzabili con droni privi di marcatura di classe C5/C6 (es. droni adattati con terminatore di volo).',
          'Richiede domanda di Autorizzazione Operativa all’Autorità Competente (ENAC) allegando evidenza di conformità alla tabella PDRA.',
        ],
      },
      {
        id: 'spec-sora',
        code: 'SORA',
        title: 'Metodologia SORA (Specific Operations Risk Assessment)',
        summary: 'Analisi completa del rischio a terra (GRC) e del rischio in aria (ARC) per operazioni complesse su misura.',
        details: [
          'Determinazione del Ground Risk Class (GRC) intrinseco e finale tramite mitigazioni M1 (buffer/area controllata), M2 (paracadute/riduzione impatto) ed M3 (ERP - Emergency Response Plan).',
          'Determinazione dell’Air Risk Class (ARC) iniziale e residuo mediante mitigazioni strategiche e tattiche (TMPR).',
          'Definizione del livello SAIL (Specific Assurance and Integrity Level da I a VI) e soddisfacimento dei 24 OSO (Operational Safety Objectives).',
        ],
      },
      {
        id: 'spec-luc',
        code: 'LUC',
        title: 'LUC — Light UAS Operator Certificate',
        summary: 'Certificazione organizzativa avanzata che conferisce all’operatore il privilegio di auto-autorizzare le proprie operazioni.',
        details: [
          'Rilasciato da ENAC agli operatori dotati di un Safety Management System (SMS) maturo e verificato.',
          'Permette di approvare internamente operazioni rientranti negli STS, PDRA o SORA nei limiti dei privilegi concessi senza attendere ogni volta l’autorizzazione ENAC.',
          'Richiede figure chiave nominate: Accountable Manager, Safety Manager, Compliance Monitoring Manager e Responsabile Operazioni Volo.',
        ],
      },
    ],
  },
};

const GLOSSARY_AZ = [
  { letter: 'A', term: 'AGL (Above Ground Level)', desc: 'Quota misurata verticalmente rispetto al punto del terreno sottostante.' },
  { letter: 'B', term: 'BVLOS (Beyond Visual Line of Sight)', desc: 'Operazione condotta oltre la linea di vista diretta del pilota remoto.' },
  { letter: 'C', term: 'C2 Link (Command and Control)', desc: 'Collegamento radio bidirezionale tra stazione di controllo a terra (GCS) e aeromobile.' },
  { letter: 'D', term: 'D-Flight', desc: 'Portale nazionale italiano per registrazione operatori, QR-Code UAS e consultazione zone geografiche.' },
  { letter: 'E', term: 'ERP (Emergency Response Plan)', desc: 'Piano di risposta alle emergenze obbligatorio in categoria Specific.' },
  { letter: 'F', term: 'FTS (Flight Termination System)', desc: 'Sistema indipendente di terminazione immediata del volo (es. taglia-motori / paracadute).' },
  { letter: 'G', term: 'Geo-Consapevolezza', desc: 'Funzione che rileva potenziali violazioni dello spazio aereo e avvisa il pilota.' },
  { letter: 'M', term: 'MTOM (Maximum Take-Off Mass)', desc: 'Massa massima al decollo certificata dal costruttore comprensiva di batteria e payload.' },
  { letter: 'N', term: 'NOTAM', desc: 'Avviso ai naviganti che comunica restrizioni temporanee o pericoli nello spazio aereo.' },
  { letter: 'P', term: 'PIC (Pilot in Command)', desc: 'Pilota remoto responsabile della condotta e della sicurezza del volo.' },
  { letter: 'R', term: 'Remote ID Diretto', desc: 'Trasmissione locale via Wi-Fi/Bluetooth del codice operatore, posizione drone e posizione pilota.' },
  { letter: 'V', term: 'VO (Visual Observer)', desc: 'Osservatore dello spazio aereo che assiste il pilota nel mantenere il volo in sicurezza.' },
];

// ============================================================================
// COMPONENTE PRINCIPALE APP
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Stato Flotta Droni
  const [drones, setDrones] = useState(INITIAL_DRONES);
  const [newDrone, setNewDrone] = useState({
    model: '',
    plateId: '',
    easaClass: 'C1',
    serialNumber: '',
    weightGrams: '895',
    insurer: '',
    policyNumber: '',
    insuranceExpiry: '2027-05-31',
    status: 'Operativo',
  });

  // Stato Missioni
  const [missions, setMissions] = useState(INITIAL_MISSIONS);
  const [selectedMission, setSelectedMission] = useState(null);

  // Filtri Dashboard
  const [filterCode, setFilterCode] = useState('');
  const [filterType, setFilterType] = useState('Tutte');
  const [filterOperator, setFilterOperator] = useState('');
  const [filterStatus, setFilterStatus] = useState('Tutti');

  // Form Nuova Missione (Operatori esclusivamente a mano libera)
  const [missionForm, setMissionForm] = useState({
    missionType: 'Monitoraggio Ambientale & Termografia',
    category: 'Open A2',
    flightMode: 'Operazione Standard',
    dateOrder: '2026-11-27',
    dateService: '2026-11-27',
    startTime: '09:00',
    endTime: '12:00',
    droneId: 'DR-01',
    crewInputs: [
      { name: '', role: 'Pilota in Comando (PIC)', certCode: '' },
      { name: '', role: 'Osservatore (VO)', certCode: '' },
    ],
    instructorName: '',
    studentName: '',
    trainingProgram: '',
    locationName: 'Inverno e Monteleone (PV) - Area Operativa Nord',
    lat: '45.1972',
    lng: '9.3831',
    radiusMeters: '350',
    maxAltitude: '70',
    notes: '',
    checklist: {
      airspaceChecked: true,
      weatherChecked: true,
      batteriesChecked: true,
      insuranceVerified: true,
      briefingCompleted: true,
    },
  });

  // Stato Mappa di Volo & Google Maps
  const [mapState, setMapState] = useState({
    locationName: 'Inverno e Monteleone (PV) - Sede Operativa',
    lat: '45.1972',
    lng: '9.3831',
    radius: 350,
    altitude: 70,
    zoneInfo: 'Zona D-Flight: Verde / Libera fino a 120m AGL (verificare NOTAM locali)',
  });

  // Stato Registro Piloti & Osservatori (a mano libera)
  const [pilots, setPilots] = useState([]);
  const [pilotForm, setPilotForm] = useState({
    name: '',
    defaultRole: 'Pilota in Comando (PIC)',
    easaCode: '',
    medicalExpiry: '2028-06-30',
    flightHours: '25',
    certificates: ['Open A1-A3'],
  });

  // Stato Registro Sessioni Addestramento (Istruttore + Allievo a mano libera)
  const [trainingLogs, setTrainingLogs] = useState([]);
  const [trainingForm, setTrainingForm] = useState({
    date: '2026-11-27',
    instructorName: '',
    studentName: '',
    droneId: 'DR-01',
    hours: '01:30',
    topic: '',
    outcome: 'Idoneo - Modulo Superato',
  });

  // Stato Guida Normativa A-Z
  const [selectedFolder, setSelectedFolder] = useState('open');
  const [selectedSubfolderId, setSelectedSubfolderId] = useState('open-a1');
  const [glossarySearch, setGlossarySearch] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4200);
  };

  // Calcolo ore tra inizio e fine
  const computeDuration = (start, end) => {
    if (!start || !end) return '02:00';
    const [sh, sm] = start.split(':').map(Number);
    const [eh, em] = end.split(':').map(Number);
    const diff = eh * 60 + em - (sh * 60 + sm);
    if (diff <= 0) return '01:00';
    const h = String(Math.floor(diff / 60)).padStart(2, '0');
    const m = String(diff % 60).padStart(2, '0');
    return `${h}:${m}`;
  };

  // --- FUNZIONI ESPORTAZIONE PDF NATIVO ---
  const exportMissionPdf = (mission) => {
    const drone = drones.find((d) => d.id === mission.droneId);
    const ins = drone ? getInsuranceStatus(drone.insuranceExpiry) : null;

    const crewRows = mission.crew.map((c, idx) => ({
      label: `Operatore ${idx + 1}`,
      value: `${c.name}${c.certCode ? ` [ID/Attestato: ${c.certCode}]` : ''} - Ruolo: ${c.role}`,
    }));

    if (mission.flightMode === 'Modalità Addestramento') {
      crewRows.push({ label: 'Istruttore UAS', value: mission.instructorName || '-' });
      crewRows.push({ label: 'Allievo Pilota', value: mission.studentName || '-' });
      if (mission.trainingProgram) {
        crewRows.push({ label: 'Programma Addestramento', value: mission.trainingProgram });
      }
    }

    const sections = [
      {
        heading: '1. DATI IDENTIFICATIVI ORDINE E PIANIFICAZIONE MISSIONE',
        rows: [
          { label: 'Codice Missione / RdS', value: `${mission.id} (Relazione: ${mission.rdsCode})` },
          { label: 'Tipologia Attivita', value: mission.missionType },
          { label: 'Categoria EASA / Modalita', value: `${mission.category} - ${mission.flightMode}` },
          { label: 'Data Emissione / Data Volo', value: `Emesso il ${mission.dateOrder} | Volo programmato il ${mission.dateService}` },
          { label: 'Finestra Oraria / Durata', value: `Dalle ${mission.startTime} alle ${mission.endTime} (Totale: ${mission.totalHours} ore)` },
          { label: 'Stato Missione', value: mission.status },
        ],
      },
      {
        heading: '2. AEROMOBILE IMPIEGATO E COPERTURA ASSICURATIVA',
        rows: drone
          ? [
              { label: 'Modello Aeromobile', value: `${drone.model} (Classe ${drone.easaClass} - ${drone.weightGrams}g)` },
              { label: 'ID Dedicato / Targa UAS', value: `${drone.plateId} | Seriale: ${drone.serialNumber}` },
              { label: 'Compagnia & N. Polizza', value: `${drone.insurer} - Polizza n. ${drone.policyNumber}` },
              { label: 'Scadenza Assicurazione', value: `${drone.insuranceExpiry} (${ins.status})` },
            ]
          : [{ label: 'Aeromobile', value: mission.droneId }],
      },
      {
        heading: '3. EQUIPAGGIO ASSEGNATO, RUOLI E ADDESTRAMENTO',
        rows: crewRows,
      },
      {
        heading: '4. AREA OPERATIVA, COORDINATE GOOGLE MAPS E LIMITI VOLO',
        rows: [
          { label: 'Localita Operazione', value: mission.locationName },
          { label: 'Coordinate GPS (Lat, Lng)', value: `${mission.lat}, ${mission.lng}` },
          { label: 'Link Diretto Google Maps', value: `https://www.google.com/maps/search/?api=1&query=${mission.lat},${mission.lng}` },
          { label: 'Raggio & Quota Massima', value: `Raggio operativo: ${mission.radiusMeters} m | Quota Max: ${mission.maxAltitude} m AGL` },
          { label: 'Note Pianificazione', value: mission.notes || 'Operazione standard conforme D-Flight e Reg. UE 2019/947.' },
        ],
      },
      {
        heading: '5. CHECKLIST PRE-VOLO E SOTTOSCRIZIONE',
        rows: [
          {
            label: 'Verifiche Effettuate',
            value: [
              mission.checklist.airspaceChecked ? '[OK] Spazio Aereo D-Flight' : '[NO] Spazio Aereo',
              mission.checklist.weatherChecked ? '[OK] Meteo & Vento' : '[NO] Meteo',
              mission.checklist.batteriesChecked ? '[OK] Batterie & Link C2' : '[NO] Batterie',
              mission.checklist.insuranceVerified ? '[OK] Polizza Attiva' : '[NO] Polizza',
              mission.checklist.briefingCompleted ? '[OK] Briefing Equipaggio' : '[NO] Briefing',
            ].join(' | '),
          },
          {
            paragraph:
              'Il Pilota in Comando dichiara di aver verificato la validita dell assicurazione, le condizioni meteorologiche, le limitazioni dello spazio aereo e l idoneita tecnica del sistema UAS prima del decollo.',
          },
          {
            label: 'Firme Operatori',
            value: 'Pilota in Comando (PIC): ______________________   Osservatore / Allievo: ______________________',
          },
        ],
      },
    ];

    downloadNativePdf({
      filename: `Relazione_Missione_${mission.id}.pdf`,
      docTitle: `RELAZIONE E PIANIFICAZIONE MISSIONE DI VOLO - CODICE ${mission.id}`,
      docSubtitle: `Generato il ${new Date().toLocaleDateString('it-IT')} - Flotta Dron Flight`,
      sections,
      footerNote: `Dron Flight - Registro Operazioni UAS - Missione ${mission.id}`,
    });
    showToast(`PDF scaricato: Relazione_Missione_${mission.id}.pdf`);
  };

  const exportDronePdf = (drone) => {
    const ins = getInsuranceStatus(drone.insuranceExpiry);
    const sections = [
      {
        heading: '1. IDENTIFICAZIONE TECNICA AEROMOBILE UAS',
        rows: [
          { label: 'Modello Drone', value: drone.model },
          { label: 'ID Dedicato / Targa UAS', value: drone.plateId },
          { label: 'Classe Marcatura EASA', value: drone.easaClass },
          { label: 'Numero Seriale (S/N)', value: drone.serialNumber },
          { label: 'Massa al Decollo (MTOM)', value: `${drone.weightGrams} grammi` },
          { label: 'Stato Operativo Flotta', value: drone.status },
        ],
      },
      {
        heading: '2. COPERTURA ASSICURATIVA OBBLIGATORIA (REG. CE 785/2004)',
        rows: [
          { label: 'Compagnia Assicurativa', value: drone.insurer },
          { label: 'Numero Polizza', value: drone.policyNumber },
          { label: 'Data di Scadenza', value: drone.insuranceExpiry },
          { label: 'Stato Verifica Polizza', value: ins.status },
        ],
      },
      {
        heading: '3. CONVALIDA REGISTRO FLOTTA DRON FLIGHT',
        rows: [
          {
            paragraph:
              'Scheda tecnica ufficiale estratta dal Registro Flotta Dron Flight. La presente scheda deve accompagnare la documentazione di bordo unitamente al certificato assicurativo.',
          },
          {
            label: 'Validazione Registro',
            value: 'Flotta Dron Flight - Portale Gestione Operazioni UAS',
          },
        ],
      },
    ];

    downloadNativePdf({
      filename: `Scheda_Drone_${drone.plateId}.pdf`,
      docTitle: `SCHEDA TECNICA AEROMOBILE E ASSICURAZIONE - ${drone.plateId}`,
      docSubtitle: `Flotta Dron Flight - Registro Ufficiale Aeromobili`,
      sections,
      footerNote: `Dron Flight - Scheda Tecnica Flotta UAS - ${drone.plateId}`,
    });
    showToast(`PDF scaricato: Scheda_Drone_${drone.plateId}.pdf`);
  };

  const exportPilotPdf = (pilot) => {
    const sections = [
      {
        heading: '1. ANAGRAFICA E QUALIFICHE OPERATORE UAS',
        rows: [
          { label: 'Cognome e Nome', value: pilot.name },
          { label: 'Ruolo Operativo', value: pilot.defaultRole },
          { label: 'Codice Operatore / Pilota', value: pilot.easaCode || 'Non specificato' },
          { label: 'Attestati e Abilitazioni', value: pilot.certificates.join(', ') || 'Base' },
          { label: 'Scadenza Idoneita / Requisiti', value: pilot.medicalExpiry },
          { label: 'Ore di Volo Registrate', value: `${pilot.flightHours} ore` },
        ],
      },
      {
        heading: '2. SOTTOSCRIZIONE ALBO EQUIPAGGI DRON FLIGHT',
        rows: [
          {
            label: 'Firma Operatore',
            value: `${pilot.name}: ____________________________________`,
          },
        ],
      },
    ];

    const safe = pilot.name.replace(/\s+/g, '_');
    downloadNativePdf({
      filename: `Scheda_Operatore_${safe}.pdf`,
      docTitle: `SCHEDA REQUISITI PILOTA / OSSERVATORE UAS`,
      docSubtitle: `Albo Equipaggi Dron Flight - ${pilot.name}`,
      sections,
      footerNote: `Dron Flight - Albo Piloti & Osservatori - ${pilot.name}`,
    });
    showToast(`PDF scaricato: Scheda_Operatore_${safe}.pdf`);
  };

  const exportTrainingPdf = (tr) => {
    const drone = drones.find((d) => d.id === tr.droneId);
    const sections = [
      {
        heading: '1. VERBALE SESSIONE DI ADDESTRAMENTO PRATICO UAS',
        rows: [
          { label: 'Codice Verbale', value: tr.id },
          { label: 'Data & Durata', value: `${tr.date} - Durata: ${tr.hours} ore` },
          { label: 'Istruttore UAS', value: tr.instructorName },
          { label: 'Allievo Pilota', value: tr.studentName },
          { label: 'Drone Utilizzato', value: drone ? `${drone.model} [${drone.plateId}]` : tr.droneId },
        ],
      },
      {
        heading: '2. PROGRAMMA ADDESTRATIVO ED ESITO',
        rows: [
          { label: 'Programma / Manovre', value: tr.topic },
          { label: 'Esito Valutazione', value: tr.outcome },
          {
            label: 'Firme Verbale',
            value: `Istruttore (${tr.instructorName}): ________________   Allievo (${tr.studentName}): ________________`,
          },
        ],
      },
    ];

    downloadNativePdf({
      filename: `Verbale_Addestramento_${tr.id}.pdf`,
      docTitle: `ATTESTAZIONE ADDESTRAMENTO PRATICO UAS - ${tr.id}`,
      docSubtitle: `Flotta & Formazione Dron Flight`,
      sections,
      footerNote: `Dron Flight - Registro Addestramento UAS - ${tr.id}`,
    });
    showToast(`PDF scaricato: Verbale_Addestramento_${tr.id}.pdf`);
  };

  // --- SALVATAGGIO NUOVA MISSIONE ---
  const handleCreateMission = (e, autoDownloadPdf = false) => {
    if (e) e.preventDefault();

    const nextNum = String(missions.length + 1).padStart(3, '0');
    const code = `DF-26-${nextNum}`;
    const rds = `${missionForm.dateService.replace(/-/g, '').slice(2)}-${code}`;

    let builtCrew = [];
    if (missionForm.flightMode === 'Modalità Addestramento') {
      if (!missionForm.instructorName.trim() || !missionForm.studentName.trim()) {
        showToast('Inserisci a mano libera sia il Nome Istruttore che il Nome Allievo.');
        return;
      }
      builtCrew = [
        { name: missionForm.instructorName.trim(), role: 'Istruttore UAS (FI)', certCode: 'FI-UAS' },
        { name: missionForm.studentName.trim(), role: 'Allievo Pilota', certCode: 'Allievo' },
      ];
    } else {
      builtCrew = missionForm.crewInputs
        .filter((c) => c.name.trim() !== '')
        .map((c) => ({
          name: c.name.trim(),
          role: c.role,
          certCode: c.certCode.trim(),
        }));
      if (builtCrew.length === 0) {
        showToast('Inserisci almeno un operatore a mano libera (Pilota o Osservatore).');
        return;
      }
    }

    const newMission = {
      id: code,
      rdsCode: rds,
      missionType: missionForm.missionType,
      category: missionForm.category,
      flightMode: missionForm.flightMode,
      dateOrder: missionForm.dateOrder,
      dateService: missionForm.dateService,
      startTime: missionForm.startTime,
      endTime: missionForm.endTime,
      totalHours: computeDuration(missionForm.startTime, missionForm.endTime),
      droneId: missionForm.droneId,
      crew: builtCrew,
      instructorName: missionForm.flightMode === 'Modalità Addestramento' ? missionForm.instructorName.trim() : '',
      studentName: missionForm.flightMode === 'Modalità Addestramento' ? missionForm.studentName.trim() : '',
      trainingProgram: missionForm.flightMode === 'Modalità Addestramento' ? missionForm.trainingProgram.trim() : '',
      locationName: missionForm.locationName,
      lat: missionForm.lat,
      lng: missionForm.lng,
      radiusMeters: Number(missionForm.radiusMeters) || 300,
      maxAltitude: missionForm.maxAltitude || '70',
      notes:
        missionForm.notes.trim() ||
        'Operazione pianificata secondo procedure standard Dron Flight e verifica spazio aereo D-Flight.',
      checklist: missionForm.checklist,
      status: 'Assegnata',
    };

    setMissions([newMission, ...missions]);
    setSelectedMission(newMission);
    setActiveTab('dashboard');

    if (autoDownloadPdf) {
      exportMissionPdf(newMission);
    } else {
      showToast(`Missione ${code} salvata con successo!`);
    }
  };

  // --- SALVATAGGIO NUOVO DRONE ---
  const handleAddDrone = (e, autoPdf = false) => {
    if (e) e.preventDefault();
    if (!newDrone.model.trim() || !newDrone.plateId.trim()) {
      showToast('Inserisci Modello Drone e ID Dedicato / Targa UAS.');
      return;
    }
    const created = {
      id: `DR-0${drones.length + 1}`,
      ...newDrone,
      model: newDrone.model.trim(),
      plateId: newDrone.plateId.trim().toUpperCase(),
      serialNumber: newDrone.serialNumber.trim() || 'N/D',
      insurer: newDrone.insurer.trim() || 'Polizza UAS Standard',
      policyNumber: newDrone.policyNumber.trim() || 'POL-2026-NEW',
    };
    setDrones([created, ...drones]);
    setNewDrone({
      model: '',
      plateId: '',
      easaClass: 'C1',
      serialNumber: '',
      weightGrams: '895',
      insurer: '',
      policyNumber: '',
      insuranceExpiry: '2027-05-31',
      status: 'Operativo',
    });
    if (autoPdf) {
      exportDronePdf(created);
    } else {
      showToast(`Aeromobile ${created.plateId} registrato in flotta!`);
    }
  };

  // --- SALVATAGGIO NUOVO PILOTA / OSSERVATORE ---
  const handleAddPilot = (e, autoPdf = false) => {
    if (e) e.preventDefault();
    if (!pilotForm.name.trim()) {
      showToast('Inserisci il nominativo del Pilota / Osservatore a mano libera.');
      return;
    }
    const created = {
      id: `PL-${Date.now()}`,
      ...pilotForm,
      name: pilotForm.name.trim(),
      easaCode: pilotForm.easaCode.trim() || 'ITA-RP-PENDING',
    };
    setPilots([created, ...pilots]);
    setPilotForm({
      name: '',
      defaultRole: 'Pilota in Comando (PIC)',
      easaCode: '',
      medicalExpiry: '2028-06-30',
      flightHours: '25',
      certificates: ['Open A1-A3'],
    });
    if (autoPdf) {
      exportPilotPdf(created);
    } else {
      showToast(`Scheda operatore ${created.name} registrata!`);
    }
  };

  // --- SALVATAGGIO SESSIONE ADDESTRAMENTO ---
  const handleAddTraining = (e, autoPdf = false) => {
    if (e) e.preventDefault();
    if (!trainingForm.instructorName.trim() || !trainingForm.studentName.trim() || !trainingForm.topic.trim()) {
      showToast('Compila Istruttore, Allievo e Programma Addestrativo.');
      return;
    }
    const created = {
      id: `TR-26-0${trainingLogs.length + 1}`,
      ...trainingForm,
      instructorName: trainingForm.instructorName.trim(),
      studentName: trainingForm.studentName.trim(),
      topic: trainingForm.topic.trim(),
    };
    setTrainingLogs([created, ...trainingLogs]);
    setTrainingForm({
      date: '2026-11-27',
      instructorName: '',
      studentName: '',
      droneId: 'DR-01',
      hours: '01:30',
      topic: '',
      outcome: 'Idoneo - Modulo Superato',
    });
    if (autoPdf) {
      exportTrainingPdf(created);
    } else {
      showToast(`Verbale addestramento ${created.id} salvato!`);
    }
  };

  // --- FILTRO MISSIONI ---
  const filteredMissions = useMemo(() => {
    return missions.filter((m) => {
      const byCode =
        !filterCode.trim() ||
        m.id.toLowerCase().includes(filterCode.toLowerCase()) ||
        m.rdsCode.toLowerCase().includes(filterCode.toLowerCase());
      const byType = filterType === 'Tutte' || m.missionType === filterType;
      const byOp =
        !filterOperator.trim() ||
        m.crew.some((c) => c.name.toLowerCase().includes(filterOperator.trim().toLowerCase()));
      const byStatus = filterStatus === 'Tutti' || m.status === filterStatus;
      return byCode && byType && byOp && byStatus;
    });
  }, [missions, filterCode, filterType, filterOperator, filterStatus]);

  // --- CONTATORI KPI ---
  const activePoliciesCount = drones.filter((d) => getInsuranceStatus(d.insuranceExpiry).color === 'green').length;
  const warningPoliciesCount = drones.filter((d) => getInsuranceStatus(d.insuranceExpiry).color !== 'green').length;

  // --- DRONE SELEZIONATO NEL FORM MISSIONE ---
  const selectedFormDrone = drones.find((d) => d.id === missionForm.droneId);
  const selectedFormDroneIns = selectedFormDrone ? getInsuranceStatus(selectedFormDrone.insuranceExpiry) : null;

  // --- CARTELLA & SOTTOCARTELLA NORMATIVA ATTIVA ---
  const currentFolderObj = REGULATIONS_TREE[selectedFolder];
  const currentSubfolderObj =
    currentFolderObj.subfolders.find((sf) => sf.id === selectedSubfolderId) || currentFolderObj.subfolders[0];

  const filteredGlossary = useMemo(() => {
    if (!glossarySearch.trim()) return GLOSSARY_AZ;
    const q = glossarySearch.toLowerCase();
    return GLOSSARY_AZ.filter(
      (g) => g.term.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q)
    );
  }, [glossarySearch]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Missioni', icon: 'dashboard' },
    { id: 'new-mission', label: 'Nuova Missione di Volo', icon: 'plus' },
    { id: 'flight-map', label: 'Mappa di Volo & Google Maps', icon: 'map' },
    { id: 'fleet', label: 'Flotta Droni & Assicurazioni', icon: 'drone' },
    { id: 'pilots', label: 'Piloti & Addestramento', icon: 'users' },
    { id: 'regulations', label: 'Guida Normativa A–Z', icon: 'book' },
    { id: 'creators', label: 'Progetto & Ideatori', icon: 'shield' },
  ];

  return (
    <div className="min-h-screen flex bg-[#F2F5F8] text-[#1F2421] font-sans">
      {/* NOTIFICA TOAST FLUTTUANTE */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1E4E79] text-white px-4 py-3 rounded-xl shadow-xl border-l-4 border-[#6EB43F] flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
          <Icon name="check" className="w-4 h-4 text-[#6EB43F] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* OVERLAY MOBILE SIDEBAR */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* SIDEBAR ISTITUZIONALE BLU DRON FLIGHT */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-72 bg-[#1E4E79] text-white flex flex-col justify-between transition-transform duration-200 shrink-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Blocco Logo Dron Flight */}
          <div className="p-5 border-b border-white/15 flex flex-col items-center text-center bg-[#173D60]">
            <div className="bg-white rounded-full p-1 shadow-md mb-2.5">
              <DronFlightLogo size={76} />
            </div>
            <h2 className="text-base font-extrabold tracking-wide text-white">DRON FLIGHT</h2>
            <p className="text-[11px] text-[#58B4E5] font-semibold">
              Portale Gestione Flotta &amp; Operazioni UAS
            </p>
            <span className="mt-1.5 inline-block px-2.5 py-0.5 rounded-full bg-[#6EB43F]/25 border border-[#6EB43F]/50 text-[#B7F28D] text-[10px] font-bold">
              www.dronflight.org
            </span>
          </div>

          {/* Voci di Navigazione */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id === 'dashboard') setSelectedMission(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#6EB43F] text-white shadow-sm'
                      : 'text-slate-100 hover:bg-white/10'
                  }`}
                >
                  <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Riquadro Ideatori Progetto in basso */}
        <div className="p-4 m-3 rounded-xl bg-[#133350] border border-white/15 space-y-1.5">
          <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#6EB43F]">
            Ideatori Progetto
          </p>
          <p className="text-xs font-bold text-white leading-snug">Capizzi Luigi</p>
          <p className="text-xs font-bold text-white leading-snug">Martuccio Piero</p>
          <p className="text-xs font-bold text-white leading-snug">Fanchini Antonella</p>
        </div>
      </aside>

      {/* CONTENUTO PRINCIPALE DESTRO */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* HEADER SUPERIORE */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 shadow-2xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden px-3 py-2 rounded-lg bg-[#1E4E79] text-white text-xs font-bold"
            >
              Menu
            </button>
            <div>
              <h1 className="text-base sm:text-xl font-extrabold text-[#1E4E79]">
                {activeTab === 'dashboard' &&
                  (selectedMission
                    ? `Dettaglio Missione & Relazione PDF · ${selectedMission.id}`
                    : 'DASHBOARD — Ordini di Volo & Flotta Dron Flight')}
                {activeTab === 'new-mission' && 'Nuova Missione di Volo · Pianificazione UAS'}
                {activeTab === 'flight-map' && 'Mappa di Volo & Integrazione Google Maps'}
                {activeTab === 'fleet' && 'Flotta Droni, ID / Targhe & Assicurazioni'}
                {activeTab === 'pilots' && 'Registro Piloti, Osservatori & Addestramento'}
                {activeTab === 'regulations' && 'Guida Normativa Droni A–Z (Open & Specific)'}
                {activeTab === 'creators' && 'Progetto Dron Flight & Ideatori'}
              </h1>
              <p className="text-[11px] text-slate-500">
                Ideatori Progetto:{' '}
                <strong className="text-[#1E4E79]">
                  Capizzi Luigi • Martuccio Piero • Fanchini Antonella
                </strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('new-mission')}
              className="px-3.5 py-2 rounded-lg bg-[#6EB43F] hover:bg-[#58962E] text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs cursor-pointer"
            >
              <Icon name="plus" className="w-4 h-4" />
              Nuova Missione
            </button>
          </div>
        </header>

        {/* CORPO CENTRALE DELLE SEZIONI */}
        <main className="flex-1 p-4 sm:p-7 max-w-7xl w-full mx-auto space-y-6">
          {/* ============================================================== */}
          {/* 1. DASHBOARD MISSIONI & DETTAGLIO RELAZIONE PDF                */}
          {/* ============================================================== */}
          {activeTab === 'dashboard' && !selectedMission && (
            <div className="space-y-6">
              {/* KPI CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs border-l-4 border-l-[#3A86C8]">
                  <p className="text-xs font-semibold text-slate-500">Missioni Registrate</p>
                  <p className="text-2xl font-extrabold text-[#1E4E79] mt-1">{missions.length}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Ordini di volo &amp; relazioni PDF</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs border-l-4 border-l-[#58B4E5]">
                  <p className="text-xs font-semibold text-slate-500">Droni in Flotta</p>
                  <p className="text-2xl font-extrabold text-[#1F2421] mt-1">{drones.length} UAS</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Con ID dedicato / Targa EASA</p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs border-l-4 border-l-[#6EB43F]">
                  <p className="text-xs font-semibold text-slate-500">Polizze Assicurative</p>
                  <p className="text-2xl font-extrabold text-[#58962E] mt-1">
                    {activePoliciesCount} Attive
                  </p>
                  <p className="text-[11px] text-amber-700 font-semibold mt-0.5">
                    {warningPoliciesCount > 0
                      ? `${warningPoliciesCount} in scadenza o scadute`
                      : 'Tutte le polizze regolari'}
                  </p>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs border-l-4 border-l-[#8C5A2B]">
                  <p className="text-xs font-semibold text-slate-500">Sessioni Addestramento</p>
                  <p className="text-2xl font-extrabold text-[#8C5A2B] mt-1">
                    {trainingLogs.length +
                      missions.filter((m) => m.flightMode === 'Modalità Addestramento').length}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Istruttore + Allievo registrati</p>
                </div>
              </div>

              {/* BARRA FILTRI RICERCA */}
              <div className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
                <h2 className="text-sm font-bold text-[#1E4E79]">
                  Filtro Elenco Missioni e Relazioni di Volo
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Codice Missione / RdS
                    </label>
                    <input
                      type="text"
                      value={filterCode}
                      onChange={(e) => setFilterCode(e.target.value)}
                      placeholder="Es. DF-26-001"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A86C8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Tipologia Operazione
                    </label>
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Tutte">Tutte le tipologie</option>
                      <option value="Monitoraggio Ambientale & Termografia">
                        Monitoraggio Ambientale &amp; Termografia
                      </option>
                      <option value="Rilievo Fotogrammetrico & Topografia">
                        Rilievo Fotogrammetrico &amp; Topografia
                      </option>
                      <option value="Ispezione Infrastrutture & Tetti">
                        Ispezione Infrastrutture &amp; Tetti
                      </option>
                      <option value="Addestramento Pratico Scenari Standard">
                        Addestramento Pratico Scenari Standard
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Operatore (Ricerca a mano libera)
                    </label>
                    <input
                      type="text"
                      value={filterOperator}
                      onChange={(e) => setFilterOperator(e.target.value)}
                      placeholder="Digita nome operatore..."
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3A86C8]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">Stato</label>
                    <div className="flex gap-2">
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Tutti">Tutti</option>
                        <option value="Assegnata">Assegnata</option>
                        <option value="Completata">Completata</option>
                      </select>
                      <button
                        onClick={() => {
                          setFilterCode('');
                          setFilterType('Tutte');
                          setFilterOperator('');
                          setFilterStatus('Tutti');
                        }}
                        className="px-3 py-2 rounded-lg bg-[#1F2421] text-white text-xs font-bold cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* TABELLA MISSIONI */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#1E4E79] text-white uppercase tracking-wider">
                        <th className="py-3 px-4">Codice Missione</th>
                        <th className="py-3 px-4">Data &amp; Orario</th>
                        <th className="py-3 px-4">Tipologia &amp; Categoria</th>
                        <th className="py-3 px-4">Drone / Targa</th>
                        <th className="py-3 px-4">Equipaggio &amp; Ruoli</th>
                        <th className="py-3 px-4">Stato</th>
                        <th className="py-3 px-4 text-right">Azioni &amp; PDF</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredMissions.map((m) => {
                        const drone = drones.find((d) => d.id === m.droneId);
                        return (
                          <tr key={m.id} className="hover:bg-[#F2F5F8]/80">
                            <td className="py-3.5 px-4">
                              <span className="font-extrabold text-[#1E4E79] block">{m.id}</span>
                              <span className="text-[11px] text-slate-400 font-mono">{m.rdsCode}</span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold block">{m.dateService}</span>
                              <span className="text-[11px] text-slate-500">
                                {m.startTime} - {m.endTime} ({m.totalHours}h)
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-bold text-[#1F2421] block">{m.missionType}</span>
                              <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#58B4E5]/20 text-[#1E4E79] font-bold text-[10px]">
                                {m.category} • {m.flightMode}
                              </span>
                            </td>
                            <td className="py-3.5 px-4">
                              {drone ? (
                                <>
                                  <span className="font-bold text-slate-800 block">{drone.plateId}</span>
                                  <span className="text-[11px] text-slate-500">{drone.model}</span>
                                </>
                              ) : (
                                m.droneId
                              )}
                            </td>
                            <td className="py-3.5 px-4 space-y-0.5">
                              {m.crew.map((c, idx) => (
                                <div key={idx}>
                                  <span className="font-bold text-slate-800">{c.name}</span>{' '}
                                  <span className="text-slate-500">({c.role})</span>
                                </div>
                              ))}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                                  m.status === 'Completata'
                                    ? 'bg-[#6EB43F]/20 text-[#2E5C14]'
                                    : 'bg-[#3A86C8]/15 text-[#1E4E79]'
                                }`}
                              >
                                {m.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                onClick={() => setSelectedMission(m)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#1E4E79] hover:bg-[#163B5C] text-white font-bold cursor-pointer"
                              >
                                Dettaglio
                              </button>
                              <button
                                onClick={() => exportMissionPdf(m)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#6EB43F] hover:bg-[#58962E] text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Icon name="pdf" className="w-3.5 h-3.5" />
                                PDF
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* VISTA DETTAGLIO MISSIONE + ANTEPRIMA RELAZIONE & DOWNLOAD PDF */}
          {activeTab === 'dashboard' && selectedMission && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
                <button
                  onClick={() => setSelectedMission(null)}
                  className="px-3.5 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-[#1F2421] text-xs font-bold cursor-pointer"
                >
                  ← Torna alla Dashboard
                </button>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedMission.lat},${selectedMission.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-lg bg-[#58B4E5] hover:bg-[#3A86C8] text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Icon name="external" className="w-3.5 h-3.5" />
                    Apri su Google Maps
                  </a>
                  <button
                    onClick={() => exportMissionPdf(selectedMission)}
                    className="px-4 py-2 rounded-lg bg-[#6EB43F] hover:bg-[#58962E] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
                  >
                    <Icon name="pdf" className="w-4 h-4" />
                    Scarica Relazione PDF ({selectedMission.id})
                  </button>
                </div>
              </div>

              {/* Foglio Relazione Ufficiale */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-6">
                <div className="border-b-2 border-[#1E4E79] pb-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <DronFlightLogo size={64} />
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-[#1E4E79]">
                        RELAZIONE DI VOLO &amp; ORDINE DI MISSIONE UAS
                      </h2>
                      <p className="text-xs text-slate-600">
                        Codice Ordine: <strong>{selectedMission.id}</strong> • Relazione:{' '}
                        <strong>{selectedMission.rdsCode}</strong>
                      </p>
                      <p className="text-[11px] font-bold text-[#3A86C8] mt-0.5">
                        Ideatori Progetto: Capizzi Luigi, Martuccio Piero, Fanchini Antonella
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#6EB43F]/20 text-[#2E5C14] text-xs font-extrabold">
                    {selectedMission.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-[#F2F5F8] space-y-1.5">
                    <h3 className="font-extrabold text-[#1E4E79] uppercase">Dati Operazione</h3>
                    <p>
                      <strong>Tipologia:</strong> {selectedMission.missionType}
                    </p>
                    <p>
                      <strong>Categoria / Modalità:</strong> {selectedMission.category} —{' '}
                      {selectedMission.flightMode}
                    </p>
                    <p>
                      <strong>Data &amp; Orario:</strong> {selectedMission.dateService} ({selectedMission.startTime}{' '}
                      - {selectedMission.endTime} • {selectedMission.totalHours}h)
                    </p>
                    <p>
                      <strong>Località:</strong> {selectedMission.locationName}
                    </p>
                    <p>
                      <strong>Coordinate GPS:</strong> {selectedMission.lat}, {selectedMission.lng} (Raggio:{' '}
                      {selectedMission.radiusMeters}m • Quota Max: {selectedMission.maxAltitude}m AGL)
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F2F5F8] space-y-1.5">
                    <h3 className="font-extrabold text-[#1E4E79] uppercase">Equipaggio &amp; Drone</h3>
                    {selectedMission.crew.map((c, idx) => (
                      <p key={idx}>
                        <strong>{c.role}:</strong> {c.name} {c.certCode ? `(${c.certCode})` : ''}
                      </p>
                    ))}
                    {selectedMission.trainingProgram && (
                      <p>
                        <strong>Programma Addestramento:</strong> {selectedMission.trainingProgram}
                      </p>
                    )}
                    <p className="pt-1">
                      <strong>Aeromobile:</strong>{' '}
                      {(() => {
                        const d = drones.find((item) => item.id === selectedMission.droneId);
                        return d ? `${d.model} [Targa: ${d.plateId}]` : selectedMission.droneId;
                      })()}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 text-xs space-y-2">
                  <h3 className="font-extrabold text-[#1E4E79] uppercase">Note &amp; Specifiche di Volo</h3>
                  <p className="text-slate-700 leading-relaxed">{selectedMission.notes}</p>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 2. NUOVA MISSIONE DI VOLO & PIANIFICAZIONE                     */}
          {/* ============================================================== */}
          {activeTab === 'new-mission' && (
            <form
              onSubmit={(e) => handleCreateMission(e, false)}
              className="bg-white rounded-xl border border-slate-200 p-5 sm:p-7 shadow-2xs space-y-6"
            >
              <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#1E4E79]">
                    Compilazione Nuova Missione di Volo (Codice: DF-26-{String(missions.length + 1).padStart(3, '0')})
                  </h2>
                  <p className="text-xs text-slate-500">
                    Al termine della compilazione puoi salvare e scaricare subito il PDF ufficiale della missione.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-[#3A86C8]/12 text-[#1E4E79] text-xs font-bold">
                  Operatori a mano libera
                </span>
              </div>

              {/* A. Tipologia, Categoria e Orari */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Tipologia Missione *</label>
                  <select
                    value={missionForm.missionType}
                    onChange={(e) => setMissionForm({ ...missionForm, missionType: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Monitoraggio Ambientale & Termografia">
                      Monitoraggio Ambientale &amp; Termografia
                    </option>
                    <option value="Rilievo Fotogrammetrico & Topografia">
                      Rilievo Fotogrammetrico &amp; Topografia
                    </option>
                    <option value="Ispezione Infrastrutture & Tetti">
                      Ispezione Infrastrutture &amp; Tetti
                    </option>
                    <option value="Addestramento Pratico Scenari Standard">
                      Addestramento Pratico Scenari Standard
                    </option>
                    <option value="Sorvolo Ricerca & Soccorso / Protezione Civile">
                      Sorvolo Ricerca &amp; Soccorso / Protezione Civile
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Categoria EASA *</label>
                  <select
                    value={missionForm.category}
                    onChange={(e) => setMissionForm({ ...missionForm, category: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Open A1">Open A1</option>
                    <option value="Open A2">Open A2</option>
                    <option value="Open A3">Open A3</option>
                    <option value="Specific STS-01">Specific STS-01 (VLOS)</option>
                    <option value="Specific STS-02">Specific STS-02 (BVLOS)</option>
                    <option value="Specific PDRA / SORA">Specific PDRA / SORA</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Modalità Operativa *</label>
                  <select
                    value={missionForm.flightMode}
                    onChange={(e) => setMissionForm({ ...missionForm, flightMode: e.target.value })}
                    className="w-full px-3 py-2 border border-[#3A86C8] rounded-lg bg-[#EBF4FB] font-bold text-[#1E4E79]"
                  >
                    <option value="Operazione Standard">Operazione Standard</option>
                    <option value="Modalità Addestramento">Modalità Addestramento</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Data Emissione *</label>
                  <input
                    type="date"
                    required
                    value={missionForm.dateOrder}
                    onChange={(e) => setMissionForm({ ...missionForm, dateOrder: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Data Volo *</label>
                  <input
                    type="date"
                    required
                    value={missionForm.dateService}
                    onChange={(e) => setMissionForm({ ...missionForm, dateService: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ora Inizio *</label>
                  <input
                    type="time"
                    required
                    value={missionForm.startTime}
                    onChange={(e) => setMissionForm({ ...missionForm, startTime: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ora Fine *</label>
                  <input
                    type="time"
                    required
                    value={missionForm.endTime}
                    onChange={(e) => setMissionForm({ ...missionForm, endTime: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* B. Selezione Drone + Alert Assicurazione */}
              <div className="p-4 rounded-xl bg-[#F2F5F8] border border-slate-200 space-y-3 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                  <div className="md:col-span-2">
                    <label className="block font-bold text-[#1E4E79] mb-1">
                      Seleziona Aeromobile dalla Flotta (ID / Targa UAS) *
                    </label>
                    <select
                      value={missionForm.droneId}
                      onChange={(e) => setMissionForm({ ...missionForm, droneId: e.target.value })}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-lg bg-white font-semibold"
                    >
                      {drones.map((d) => (
                        <option key={d.id} value={d.id}>
                          [{d.plateId}] {d.model} — Classe {d.easaClass} (Polizza: {d.policyNumber})
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedFormDrone && selectedFormDroneIns && (
                    <div className={`p-2.5 rounded-lg font-bold ${selectedFormDroneIns.badgeClass}`}>
                      Assicurazione: {selectedFormDroneIns.status}
                      <span className="block text-[10px] font-normal">
                        Scadenza: {selectedFormDrone.insuranceExpiry}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* C. Equipaggio a MANO LIBERA oppure Modalità Addestramento */}
              {missionForm.flightMode === 'Modalità Addestramento' ? (
                <div className="p-4 rounded-xl bg-[#8C5A2B]/10 border border-[#8C5A2B]/35 space-y-4 text-xs">
                  <h3 className="font-extrabold text-[#8C5A2B] text-sm">
                    Modalità Addestramento — Inserimento Istruttore &amp; Allievo a Mano Libera
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-bold text-[#1F2421] mb-1">
                        Nome e Cognome Istruttore *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Digita nome istruttore..."
                        value={missionForm.instructorName}
                        onChange={(e) =>
                          setMissionForm({ ...missionForm, instructorName: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-[#8C5A2B]/40 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#1F2421] mb-1">
                        Nome e Cognome Allievo *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Digita nome allievo..."
                        value={missionForm.studentName}
                        onChange={(e) =>
                          setMissionForm({ ...missionForm, studentName: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-[#8C5A2B]/40 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#1F2421] mb-1">
                        Programma / Esercizi Addestrativi
                      </label>
                      <input
                        type="text"
                        placeholder="Es. Manovre emergenza, RTH, volo ATTI..."
                        value={missionForm.trainingProgram}
                        onChange={(e) =>
                          setMissionForm({ ...missionForm, trainingProgram: e.target.value })
                        }
                        className="w-full px-3 py-2 border border-[#8C5A2B]/40 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#EBF4FB] border border-[#3A86C8]/30 space-y-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-extrabold text-[#1E4E79] text-sm">
                      Equipaggio Operativo (Inserimento Operatori a Mano Libera &amp; Ruolo)
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setMissionForm({
                          ...missionForm,
                          crewInputs: [
                            ...missionForm.crewInputs,
                            { name: '', role: 'Osservatore (VO)', certCode: '' },
                          ],
                        })
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#3A86C8] hover:bg-[#1E4E79] text-white font-bold cursor-pointer"
                    >
                      + Aggiungi Operatore
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {missionForm.crewInputs.map((member, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-700">
                            Operatore {idx + 1} {idx === 0 ? '*' : ''}
                          </span>
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setMissionForm({
                                  ...missionForm,
                                  crewInputs: missionForm.crewInputs.filter((_, i) => i !== idx),
                                })
                              }
                              className="text-red-600 font-bold hover:underline cursor-pointer"
                            >
                              Rimuovi
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          required={idx === 0}
                          placeholder="Inserisci Cognome e Nome a mano libera..."
                          value={member.name}
                          onChange={(e) => {
                            const next = [...missionForm.crewInputs];
                            next[idx].name = e.target.value;
                            setMissionForm({ ...missionForm, crewInputs: next });
                          }}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            value={member.role}
                            onChange={(e) => {
                              const next = [...missionForm.crewInputs];
                              next[idx].role = e.target.value;
                              setMissionForm({ ...missionForm, crewInputs: next });
                            }}
                            className="px-2.5 py-1.5 border border-slate-300 rounded-lg font-bold text-[#1E4E79] bg-[#F2F5F8]"
                          >
                            <option value="Pilota in Comando (PIC)">Pilota in Comando (PIC)</option>
                            <option value="Osservatore (VO)">Osservatore (VO)</option>
                            <option value="Co-Pilota">Co-Pilota</option>
                          </select>
                          <input
                            type="text"
                            placeholder="Attestato / ID (opz.)"
                            value={member.certCode}
                            onChange={(e) => {
                              const next = [...missionForm.crewInputs];
                              next[idx].certCode = e.target.value;
                              setMissionForm({ ...missionForm, crewInputs: next });
                            }}
                            className="px-2.5 py-1.5 border border-slate-300 rounded-lg"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* D. Pianificazione Area & Google Maps */}
              <div className="p-4 rounded-xl bg-[#F2F5F8] border border-slate-200 space-y-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-extrabold text-[#1E4E79] text-sm">
                    Pianificazione Area di Volo &amp; Google Maps
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMissionForm({
                          ...missionForm,
                          locationName: mapState.locationName,
                          lat: mapState.lat,
                          lng: mapState.lng,
                          radiusMeters: String(mapState.radius),
                          maxAltitude: String(mapState.altitude),
                        });
                        showToast('Coordinate importate dalla scheda Mappa di Volo!');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#1E4E79] text-white font-bold cursor-pointer"
                    >
                      Usa Coordinate da Mappa
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${missionForm.lat},${missionForm.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-[#58B4E5] hover:bg-[#3A86C8] text-white font-bold inline-flex items-center gap-1"
                    >
                      <Icon name="external" className="w-3.5 h-3.5" />
                      Apri e Pianifica su Google Maps
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div className="lg:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">Località / Area *</label>
                    <input
                      type="text"
                      required
                      value={missionForm.locationName}
                      onChange={(e) =>
                        setMissionForm({ ...missionForm, locationName: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Latitudine *</label>
                    <input
                      type="text"
                      required
                      value={missionForm.lat}
                      onChange={(e) => setMissionForm({ ...missionForm, lat: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Longitudine *</label>
                    <input
                      type="text"
                      required
                      value={missionForm.lng}
                      onChange={(e) => setMissionForm({ ...missionForm, lng: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Raggio (m)</label>
                      <input
                        type="number"
                        value={missionForm.radiusMeters}
                        onChange={(e) =>
                          setMissionForm({ ...missionForm, radiusMeters: e.target.value })
                        }
                        className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Quota (m)</label>
                      <input
                        type="number"
                        value={missionForm.maxAltitude}
                        onChange={(e) =>
                          setMissionForm({ ...missionForm, maxAltitude: e.target.value })
                        }
                        className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Note Operative &amp; Specifiche di Pianificazione
                  </label>
                  <textarea
                    rows="2"
                    placeholder="Descrivi obiettivo della missione, punti di decollo/atterraggio, ostacoli..."
                    value={missionForm.notes}
                    onChange={(e) => setMissionForm({ ...missionForm, notes: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              </div>

              {/* E. Checklist Pre-Volo Interattiva */}
              <div className="p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
                <h3 className="font-extrabold text-[#1E4E79] text-sm">Checklist Pre-Volo Obbligatoria</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {[
                    { key: 'airspaceChecked', label: 'Verifica Spazio Aereo & NOTAM su D-Flight' },
                    { key: 'weatherChecked', label: 'Controllo Condizioni Meteo, Vento e Kp' },
                    { key: 'batteriesChecked', label: 'Ispezione Eliche, Batterie e Link C2' },
                    { key: 'insuranceVerified', label: 'Verifica Copertura Assicurativa Valida' },
                    { key: 'briefingCompleted', label: 'Briefing Equipaggio & Area Emergenza' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F2F5F8] cursor-pointer font-semibold"
                    >
                      <input
                        type="checkbox"
                        checked={missionForm.checklist[item.key]}
                        onChange={(e) =>
                          setMissionForm({
                            ...missionForm,
                            checklist: {
                              ...missionForm.checklist,
                              [item.key]: e.target.checked,
                            },
                          })
                        }
                        className="accent-[#6EB43F] w-4 h-4"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* PULSANTI FINALI SALVA & SCARICA PDF */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-slate-200">
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#1E4E79] hover:bg-[#163B5C] text-white text-xs font-bold cursor-pointer"
                >
                  Salva Missione
                </button>
                <button
                  type="button"
                  onClick={() => handleCreateMission(null, true)}
                  className="px-5 py-2.5 rounded-xl bg-[#6EB43F] hover:bg-[#58962E] text-white text-xs font-extrabold inline-flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Icon name="pdf" className="w-4 h-4" />
                  Salva e Scarica PDF Missione
                </button>
              </div>
            </form>
          )}

          {/* ============================================================== */}
          {/* 3. MAPPA DI VOLO & GOOGLE MAPS                                 */}
          {/* ============================================================== */}
          {activeTab === 'flight-map' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Pannello Controllo Coordinate */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4 text-xs">
                <h2 className="text-base font-extrabold text-[#1E4E79]">
                  Pianificazione Area su Google Maps
                </h2>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Preset Rapidi Area Operativa
                  </label>
                  <div className="space-y-1.5">
                    {LOCATION_PRESETS.map((p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setMapState({
                            ...mapState,
                            locationName: p.name,
                            lat: p.lat,
                            lng: p.lng,
                            radius: p.radius,
                          })
                        }
                        className="w-full text-left px-3 py-2 rounded-lg bg-[#F2F5F8] hover:bg-[#EBF4FB] border border-slate-200 font-semibold text-[#1E4E79] cursor-pointer"
                      >
                        {p.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nome Località</label>
                  <input
                    type="text"
                    value={mapState.locationName}
                    onChange={(e) => setMapState({ ...mapState, locationName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Latitudine</label>
                    <input
                      type="text"
                      value={mapState.lat}
                      onChange={(e) => setMapState({ ...mapState, lat: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Longitudine</label>
                    <input
                      type="text"
                      value={mapState.lng}
                      onChange={(e) => setMapState({ ...mapState, lng: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Raggio Operativo ({mapState.radius} m)
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="1500"
                      step="50"
                      value={mapState.radius}
                      onChange={(e) => setMapState({ ...mapState, radius: Number(e.target.value) })}
                      className="w-full accent-[#3A86C8]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Quota Max ({mapState.altitude} m AGL)
                    </label>
                    <input
                      type="range"
                      min="20"
                      max="120"
                      step="5"
                      value={mapState.altitude}
                      onChange={(e) =>
                        setMapState({ ...mapState, altitude: Number(e.target.value) })
                      }
                      className="w-full accent-[#6EB43F]"
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${mapState.lat},${mapState.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 px-4 rounded-xl bg-[#58B4E5] hover:bg-[#3A86C8] text-white font-extrabold flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Icon name="external" className="w-4 h-4" />
                    Apri Punto Esatto su Google Maps
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setMissionForm({
                        ...missionForm,
                        locationName: mapState.locationName,
                        lat: mapState.lat,
                        lng: mapState.lng,
                        radiusMeters: String(mapState.radius),
                        maxAltitude: String(mapState.altitude),
                      });
                      setActiveTab('new-mission');
                      showToast('Coordinate trasferite nella Nuova Missione!');
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#6EB43F] hover:bg-[#58962E] text-white font-extrabold cursor-pointer"
                  >
                    Trasferisci in Nuova Missione →
                  </button>
                </div>
              </div>

              {/* Visualizzatore Radar / Cartografico Interattivo */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-[#1E4E79]">{mapState.locationName}</h3>
                    <p className="text-xs text-slate-500">{mapState.zoneInfo}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#6EB43F]/20 text-[#2E5C14] text-xs font-bold font-mono">
                    {mapState.lat}, {mapState.lng}
                  </span>
                </div>

                {/* Griglia Satellitare Vettoriale Interattiva */}
                <div className="relative rounded-xl overflow-hidden border-2 border-[#1E4E79]/30 bg-[#0F2942] h-80 flex items-center justify-center">
                  <svg viewBox="0 0 600 320" className="w-full h-full">
                    {/* Griglia cartografica */}
                    <defs>
                      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="#58B4E5"
                          strokeOpacity="0.18"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="600" height="320" fill="#0F2942" />
                    <rect width="600" height="320" fill="url(#grid)" />

                    {/* Fiume / Elementi topografici stilizzati */}
                    <path
                      d="M 0 230 Q 180 190, 340 245 T 600 210"
                      stroke="#58B4E5"
                      strokeOpacity="0.35"
                      strokeWidth="14"
                      fill="none"
                    />
                    <path
                      d="M 80 0 L 240 320"
                      stroke="#6EB43F"
                      strokeOpacity="0.22"
                      strokeWidth="6"
                      fill="none"
                    />

                    {/* Cerchio Buffer Esterno */}
                    <circle
                      cx="300"
                      cy="160"
                      r={Math.min(135, 35 + mapState.radius / 14)}
                      fill="#6EB43F"
                      fillOpacity="0.14"
                      stroke="#6EB43F"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />

                    {/* Cerchio Area Operativa */}
                    <circle
                      cx="300"
                      cy="160"
                      r={Math.min(105, 22 + mapState.radius / 18)}
                      fill="#58B4E5"
                      fillOpacity="0.22"
                      stroke="#58B4E5"
                      strokeWidth="2.5"
                    />

                    {/* Assi Mirino */}
                    <line x1="300" y1="20" x2="300" y2="300" stroke="#FFFFFF" strokeOpacity="0.2" />
                    <line x1="60" y1="160" x2="540" y2="160" stroke="#FFFFFF" strokeOpacity="0.2" />

                    {/* Punto Home / Decollo */}
                    <circle cx="300" cy="160" r="8" fill="#6EB43F" stroke="#FFFFFF" strokeWidth="2.5" />
                    <text
                      x="300"
                      y="144"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="bold"
                    >
                      HOME POINT (H) • R={mapState.radius}m • Hmax={mapState.altitude}m
                    </text>
                  </svg>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#F2F5F8]">
                    <span className="text-slate-500 block">Raggio Geofence</span>
                    <strong className="text-[#1E4E79] text-sm">{mapState.radius} metri</strong>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F2F5F8]">
                    <span className="text-slate-500 block">Quota Massima Volo</span>
                    <strong className="text-[#58962E] text-sm">{mapState.altitude} metri AGL</strong>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F2F5F8]">
                    <span className="text-slate-500 block">Link Navigazione</span>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${mapState.lat},${mapState.lng}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#3A86C8] font-bold hover:underline"
                    >
                      Calcola Percorso Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 4. FLOTTA DRONI, ID / TARGHE & ASSICURAZIONI                   */}
          {/* ============================================================== */}
          {activeTab === 'fleet' && (
            <div className="space-y-6">
              {/* Modulo Registrazione Nuovo Drone */}
              <form
                onSubmit={(e) => handleAddDrone(e, false)}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4 text-xs"
              >
                <h2 className="text-base font-extrabold text-[#1E4E79]">
                  Registra Nuovo Aeromobile in Flotta (con ID / Targa &amp; Polizza)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Modello Drone *</label>
                    <input
                      type="text"
                      required
                      placeholder="Es. DJI Mavic 3 Pro"
                      value={newDrone.model}
                      onChange={(e) => setNewDrone({ ...newDrone, model: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      ID Dedicato / Targa UAS *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Es. ITA-DF-005"
                      value={newDrone.plateId}
                      onChange={(e) => setNewDrone({ ...newDrone, plateId: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Classe EASA</label>
                    <select
                      value={newDrone.easaClass}
                      onChange={(e) => setNewDrone({ ...newDrone, easaClass: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="C0">C0 (&lt;250g)</option>
                      <option value="C1">C1 (&lt;900g)</option>
                      <option value="C2">C2 (&lt;4kg)</option>
                      <option value="C3">C3 (&lt;25kg)</option>
                      <option value="C5 / STS-01">C5 / STS-01</option>
                      <option value="C6 / STS-02">C6 / STS-02</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Numero Seriale (S/N)</label>
                    <input
                      type="text"
                      placeholder="S/N costruttore"
                      value={newDrone.serialNumber}
                      onChange={(e) => setNewDrone({ ...newDrone, serialNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Compagnia Assicurativa</label>
                    <input
                      type="text"
                      placeholder="Es. Generali / Allianz"
                      value={newDrone.insurer}
                      onChange={(e) => setNewDrone({ ...newDrone, insurer: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Numero Polizza</label>
                    <input
                      type="text"
                      placeholder="Es. POL-UAS-2026"
                      value={newDrone.policyNumber}
                      onChange={(e) => setNewDrone({ ...newDrone, policyNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Scadenza Assicurazione *
                    </label>
                    <input
                      type="date"
                      required
                      value={newDrone.insuranceExpiry}
                      onChange={(e) =>
                        setNewDrone({ ...newDrone, insuranceExpiry: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Peso MTOM (g)</label>
                    <input
                      type="number"
                      value={newDrone.weightGrams}
                      onChange={(e) => setNewDrone({ ...newDrone, weightGrams: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#1E4E79] hover:bg-[#163B5C] text-white font-bold cursor-pointer"
                  >
                    + Aggiungi Drone
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddDrone(null, true)}
                    className="px-4 py-2 rounded-lg bg-[#6EB43F] hover:bg-[#58962E] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Icon name="pdf" className="w-4 h-4" />
                    Registra Drone e Scarica Scheda PDF
                  </button>
                </div>
              </form>

              {/* Card Droni in Flotta */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {drones.map((d) => {
                  const ins = getInsuranceStatus(d.insuranceExpiry);
                  return (
                    <div
                      key={d.id}
                      className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block px-2.5 py-0.5 rounded bg-[#1E4E79] text-white font-mono font-bold text-[11px]">
                            Targa / ID: {d.plateId}
                          </span>
                          <h3 className="text-base font-extrabold text-[#1F2421] mt-1.5">{d.model}</h3>
                          <p className="text-slate-500 font-mono text-[11px]">
                            S/N: {d.serialNumber} • Classe {d.easaClass} • {d.weightGrams}g
                          </p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${ins.badgeClass}`}>
                          {ins.status}
                        </span>
                      </div>

                      <div className="p-3 rounded-lg bg-[#F2F5F8] space-y-1">
                        <p>
                          <strong>Assicurazione:</strong> {d.insurer}
                        </p>
                        <p>
                          <strong>N. Polizza:</strong> {d.policyNumber} • <strong>Scadenza:</strong>{' '}
                          {d.insuranceExpiry}
                        </p>
                      </div>

                      <div className="flex justify-end">
                        <button
                          onClick={() => exportDronePdf(d)}
                          className="px-3.5 py-1.5 rounded-lg bg-[#EBF4FB] hover:bg-[#DCEBFA] text-[#1E4E79] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Icon name="pdf" className="w-3.5 h-3.5 text-[#3A86C8]" />
                          Scarica Scheda Drone (.pdf)
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 5. PILOTI, OSSERVATORI & ADDESTRAMENTO (MANO LIBERA)           */}
          {/* ============================================================== */}
          {activeTab === 'pilots' && (
            <div className="space-y-6">
              {/* Form Inserimento Pilota / Osservatore a mano libera */}
              <form
                onSubmit={(e) => handleAddPilot(e, false)}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4 text-xs"
              >
                <h2 className="text-base font-extrabold text-[#1E4E79]">
                  Inserimento Dati Pilota / Osservatore e Requisiti (a Mano Libera)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Cognome e Nome Operatore *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Inserisci a mano libera..."
                      value={pilotForm.name}
                      onChange={(e) => setPilotForm({ ...pilotForm, name: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Ruolo Principale</label>
                    <select
                      value={pilotForm.defaultRole}
                      onChange={(e) => setPilotForm({ ...pilotForm, defaultRole: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="Pilota in Comando (PIC)">Pilota in Comando (PIC)</option>
                      <option value="Osservatore (VO)">Osservatore (VO)</option>
                      <option value="Istruttore UAS (FI)">Istruttore UAS (FI)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      Codice Operatore / Pilota D-Flight
                    </label>
                    <input
                      type="text"
                      placeholder="Es. ITA-RP-123456"
                      value={pilotForm.easaCode}
                      onChange={(e) => setPilotForm({ ...pilotForm, easaCode: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Ore di Volo Totali</label>
                    <input
                      type="number"
                      value={pilotForm.flightHours}
                      onChange={(e) => setPilotForm({ ...pilotForm, flightHours: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">
                    Requisiti &amp; Attestati Conseguiti
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Open A1-A3', 'Open A2', 'Specific STS-01', 'Specific STS-02', 'CRM', 'COM', 'Termografia'].map(
                      (cert) => {
                        const checked = pilotForm.certificates.includes(cert);
                        return (
                          <button
                            key={cert}
                            type="button"
                            onClick={() => {
                              const next = checked
                                ? pilotForm.certificates.filter((c) => c !== cert)
                                : [...pilotForm.certificates, cert];
                              setPilotForm({ ...pilotForm, certificates: next });
                            }}
                            className={`px-3 py-1 rounded-lg font-bold border cursor-pointer ${
                              checked
                                ? 'bg-[#3A86C8] text-white border-[#3A86C8]'
                                : 'bg-[#F2F5F8] text-slate-700 border-slate-300'
                            }`}
                          >
                            {checked ? '✓ ' : '+ '}
                            {cert}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#1E4E79] hover:bg-[#163B5C] text-white font-bold cursor-pointer"
                  >
                    + Salva Scheda Operatore
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAddPilot(null, true)}
                    className="px-4 py-2 rounded-lg bg-[#6EB43F] hover:bg-[#58962E] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Icon name="pdf" className="w-4 h-4" />
                    Salva e Scarica Scheda PDF
                  </button>
                </div>
              </form>

              {/* Elenco Schede Piloti Registrate */}
              {pilots.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pilots.map((p) => (
                    <div
                      key={p.id}
                      className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <h3 className="font-extrabold text-sm text-[#1F2421]">{p.name}</h3>
                        <p className="text-[#3A86C8] font-bold">
                          {p.defaultRole} • {p.easaCode}
                        </p>
                        <p className="text-slate-500 mt-1">
                          Attestati: {p.certificates.join(', ')} ({p.flightHours}h volo)
                        </p>
                      </div>
                      <button
                        onClick={() => exportPilotPdf(p)}
                        className="px-3 py-2 rounded-lg bg-[#EBF4FB] hover:bg-[#DCEBFA] text-[#1E4E79] font-bold shrink-0 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Icon name="pdf" className="w-3.5 h-3.5" />
                        PDF
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Sezione Modalità Addestramento (Istruttore + Allievo a mano libera) */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4 text-xs">
                <h2 className="text-base font-extrabold text-[#8C5A2B]">
                  Registro Sessioni di Addestramento (Istruttore &amp; Allievo a Mano Libera)
                </h2>
                <form
                  onSubmit={(e) => handleAddTraining(e, false)}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-[#8C5A2B]/8 p-4 rounded-xl border border-[#8C5A2B]/25"
                >
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Data</label>
                    <input
                      type="date"
                      value={trainingForm.date}
                      onChange={(e) => setTrainingForm({ ...trainingForm, date: e.target.value })}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome Istruttore *</label>
                    <input
                      type="text"
                      required
                      placeholder="Scrivi nome istruttore..."
                      value={trainingForm.instructorName}
                      onChange={(e) =>
                        setTrainingForm({ ...trainingForm, instructorName: e.target.value })
                      }
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Nome Allievo *</label>
                    <input
                      type="text"
                      required
                      placeholder="Scrivi nome allievo..."
                      value={trainingForm.studentName}
                      onChange={(e) =>
                        setTrainingForm({ ...trainingForm, studentName: e.target.value })
                      }
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <label className="block font-bold text-slate-700 mb-1">
                      Programma &amp; Esercizi Svolti *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Es. Decollo/Atterraggio manuale, RTH, volo in modalità ATTI..."
                      value={trainingForm.topic}
                      onChange={(e) => setTrainingForm({ ...trainingForm, topic: e.target.value })}
                      className="w-full px-2.5 py-2 border border-slate-300 rounded-lg bg-white"
                    />
                  </div>
                  <div className="sm:col-span-2 lg:col-span-5 flex flex-wrap justify-end gap-2">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#8C5A2B] hover:bg-[#704620] text-white font-bold cursor-pointer"
                    >
                      + Registra Sessione
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddTraining(null, true)}
                      className="px-4 py-2 rounded-lg bg-[#6EB43F] hover:bg-[#58962E] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Icon name="pdf" className="w-3.5 h-3.5" />
                      Registra e Scarica Verbale PDF
                    </button>
                  </div>
                </form>

                {trainingLogs.length > 0 && (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 uppercase">
                          <th className="py-2 px-3">Codice</th>
                          <th className="py-2 px-3">Data</th>
                          <th className="py-2 px-3">Istruttore</th>
                          <th className="py-2 px-3">Allievo</th>
                          <th className="py-2 px-3">Programma</th>
                          <th className="py-2 px-3 text-right">Verbale PDF</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {trainingLogs.map((t) => (
                          <tr key={t.id}>
                            <td className="py-2.5 px-3 font-bold text-[#1E4E79]">{t.id}</td>
                            <td className="py-2.5 px-3">{t.date}</td>
                            <td className="py-2.5 px-3 font-bold">{t.instructorName}</td>
                            <td className="py-2.5 px-3 font-bold text-[#8C5A2B]">{t.studentName}</td>
                            <td className="py-2.5 px-3">{t.topic}</td>
                            <td className="py-2.5 px-3 text-right">
                              <button
                                onClick={() => exportTrainingPdf(t)}
                                className="px-2.5 py-1 rounded bg-[#EBF4FB] text-[#1E4E79] font-bold cursor-pointer"
                              >
                                Scarica PDF
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 6. GUIDA NORMATIVA DRONI A-Z (CARTELLE OPEN & SPECIFIC)         */}
          {/* ============================================================== */}
          {activeTab === 'regulations' && (
            <div className="space-y-6">
              {/* Selettore Cartelle Principali: OPEN vs SPECIFIC */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.values(REGULATIONS_TREE).map((folder) => {
                  const isSelected = selectedFolder === folder.id;
                  return (
                    <button
                      key={folder.id}
                      onClick={() => {
                        setSelectedFolder(folder.id);
                        setSelectedSubfolderId(folder.subfolders[0].id);
                      }}
                      className={`p-5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white border-[#3A86C8] shadow-md'
                          : 'bg-white/75 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-white text-xs font-extrabold"
                          style={{ backgroundColor: folder.color }}
                        >
                          <Icon name="folder" className="w-4 h-4" />
                          {folder.title}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500">{folder.badge}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{folder.description}</p>
                    </button>
                  );
                })}
              </div>

              {/* Esploratore Sottocartelle + Dettaglio Normativo */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Colonna Sottocartelle */}
                <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-2 pb-1">
                    Sottocartelle {currentFolderObj.title}
                  </h3>
                  {currentFolderObj.subfolders.map((sf) => {
                    const activeSf = currentSubfolderObj.id === sf.id;
                    return (
                      <button
                        key={sf.id}
                        onClick={() => setSelectedSubfolderId(sf.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                          activeSf
                            ? 'bg-[#EBF4FB] border-[#3A86C8] text-[#1E4E79]'
                            : 'bg-[#F2F5F8] border-transparent hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-[#1E4E79] text-white text-[10px] font-extrabold">
                            {sf.code}
                          </span>
                          <span className="text-xs font-extrabold">{sf.title}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Colonna Contenuto Dettagliato Sottocartella */}
                <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
                  <div className="border-b border-slate-200 pb-3">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded text-white text-[11px] font-extrabold mb-1"
                      style={{ backgroundColor: currentFolderObj.color }}
                    >
                      {currentFolderObj.title} • {currentSubfolderObj.code}
                    </span>
                    <h3 className="text-lg font-extrabold text-[#1E4E79]">
                      {currentSubfolderObj.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">{currentSubfolderObj.summary}</p>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-700">
                    {currentSubfolderObj.details.map((pt, i) => (
                      <li
                        key={i}
                        className="p-3 rounded-lg bg-[#F2F5F8] border-l-4 border-[#6EB43F] leading-relaxed"
                      >
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Glossario Tecnico Droni dalla A alla Z */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-base font-extrabold text-[#1E4E79]">
                    Glossario Operativo Droni &amp; Aviazione UAS (Dalla A alla Z)
                  </h3>
                  <input
                    type="text"
                    placeholder="Cerca acronimo o termine (es. VLOS, BVLOS, SORA, D-Flight)..."
                    value={glossarySearch}
                    onChange={(e) => setGlossarySearch(e.target.value)}
                    className="w-full sm:w-80 px-3 py-2 text-xs border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  {filteredGlossary.map((g, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#F2F5F8] border border-slate-200">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="w-6 h-6 rounded-md bg-[#3A86C8] text-white font-extrabold flex items-center justify-center text-[11px]">
                          {g.letter}
                        </span>
                        <strong className="text-[#1E4E79]">{g.term}</strong>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{g.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 7. PROGETTO & IDEATORI DRON FLIGHT                             */}
          {/* ============================================================== */}
          {activeTab === 'creators' && (
            <div className="max-w-4xl mx-auto bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
              <div className="bg-gradient-to-r from-[#1E4E79] via-[#3A86C8] to-[#58B4E5] p-6 sm:p-8 text-white flex flex-wrap items-center gap-5">
                <div className="bg-white rounded-full p-1 shadow-md">
                  <DronFlightLogo size={78} />
                </div>
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#6EB43F] text-white text-[11px] font-extrabold uppercase tracking-wider mb-1">
                    Ideatori Progetto Dron Flight
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold">
                    Capizzi Luigi • Martuccio Piero • Fanchini Antonella
                  </h2>
                  <p className="text-xs text-[#EBF4FB] mt-1">
                    Sistema integrato per gestione flotta UAS, pianificazione missioni su Google Maps,
                    controllo scadenze assicurative, registro addestramenti e consultazione normativa
                    EASA / ENAC (www.dronflight.org).
                  </p>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {['Capizzi Luigi', 'Martuccio Piero', 'Fanchini Antonella'].map((person, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#F2F5F8] border border-slate-200 flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#1E4E79] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                      {person
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-[#1F2421]">{person}</p>
                      <p className="text-[11px] font-bold text-[#3A86C8]">
                        Ideatore Progetto Dron Flight
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FOOTER ISTITUZIONALE FISSO */}
          <footer className="pt-4 pb-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              <strong>Dron Flight</strong> — www.dronflight.org • Gestione Flotta Droni &amp; Operazioni UAS
            </span>
            <span>
              Ideatori Progetto:{' '}
              <strong className="text-[#1E4E79]">
                Capizzi Luigi, Martuccio Piero, Fanchini Antonella
              </strong>
            </span>
          </footer>
        </main>
      </div>
    </div>
  );
}
