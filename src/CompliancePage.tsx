import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
  FileText,
  Scale,
  Landmark,
  ShieldCheck,
  Building2,
  Zap,
  Droplets,
  MapPin,
  Mail,
  ExternalLink,
} from 'lucide-react';

interface ComplianceDoc {
  id: string;
  title: string;
  category: 'Title & Land' | 'Classification & Setback' | 'Taxation' | 'Building & Occupancy' | 'Electrical & Sanitary';
  sectionId: string;
  src: string;
  documentNumber: string;
  issuedDate: string;
  statute: string;
  summary: string;
}

const COMPLIANCE_DOCS: ComplianceDoc[] = [
  {
    id: 'oct-front',
    title: 'Original Certificate of Title (Front) — Residential Free Patent',
    category: 'Title & Land',
    sectionId: 'title-registration',
    src: './assets/aistudio/TitleFront-Edit_e4391f6c.png',
    documentNumber: 'OCT No. 064-2017000092 (Judicial Form 10023-D · SN 00316670-76)',
    issuedDate: 'Feb 28, 2017 · Transcribed Apr 6, 2017',
    statute: 'R.A. No. 10023 & P.D. No. 1529, Sec. 103',
    summary: 'Owner copy of OCT No. 064-2017000092 registered in the name of Margie R. Tablate covering 309 sq.m. in Dulangan, Puerto Galera, signed by OIC-PENRO Mary June F. Maypa and Register of Deeds IV Atty. Edmund Dante E. Janda.',
  },
  {
    id: 'oct-back',
    title: 'Original Certificate of Title (Reverse) — Technical Description',
    category: 'Title & Land',
    sectionId: 'title-registration',
    src: './assets/aistudio/TitleBack-Edit_745c2e55.png',
    documentNumber: 'Lot 10026-C, Csd-04-025358-D (Lot 12645, Cad-533-D)',
    issuedDate: 'Surveyed Apr 28, 2004 · Approved Mar 14, 2006',
    statute: 'P.D. No. 1529 & Cadastral Survey Standards',
    summary: 'Certified metes-and-bounds bearings and distances (309 sq.m.), RFPA No. 045211-138 annotation, Provincial Road SW frontage, and pre-delineated 20.00-meter Salvage Zone along NE boundary Line 3–4.',
  },
  {
    id: 'land-class-1',
    title: 'Land Classification & Shoreline Setback Summary (Page 1)',
    category: 'Classification & Setback',
    sectionId: 'land-setback',
    src: './assets/aistudio/LandClassification1_0725a516.png',
    documentNumber: 'Lot 10026-C Regulatory Brief',
    issuedDate: 'Current Statutory Summary',
    statute: 'R.A. No. 10023, P.D. No. 1067 Art. 51 & DENR DAO 2021-07',
    summary: 'Synthesizes DENR Alienable & Disposable (A&D) Urban/Residential classification, municipal CLUP authority, and the 3m urban vs. 20m rural Water Code easement confirming zero encroachment inside Lot 10026-C.',
  },
  {
    id: 'land-class-2',
    title: 'Technical Boundaries & Official GIS Portals (Page 2)',
    category: 'Classification & Setback',
    sectionId: 'land-setback',
    src: './assets/aistudio/LandClassification2_304e5ed5.png',
    documentNumber: 'Lot 10026-C GIS Verification Index',
    issuedDate: 'Current Verification Directory',
    statute: 'P.D. No. 1067 & DENR Geospatial Verification Protocols',
    summary: 'Lists boundary lines 1–2 through 4–1 and official national, provincial, and municipal GIS portals and certifying offices (CENRO Socorro, PENRO Calapan, MPDO Puerto Galera).',
  },
  {
    id: 'tax-declaration',
    title: 'Tax Declaration of Real Property',
    category: 'Taxation',
    sectionId: 'taxation',
    src: './assets/aistudio/LandTaxDeclaration_44473e77.jpg',
    documentNumber: 'TD No. 2015-110095-01094 · PIN 029-11-0005-011-45',
    issuedDate: 'Approved Apr 5, 2017 · Effectivity 1st Qtr 2017',
    statute: 'R.A. No. 7160 (Secs. 202–218) & Prov. Ord. No. 35-2014',
    summary: 'Assessed as Residential (R) for 309 sq.m. (Market Value ₱65,508.00, 20% assessment level, Assessed Value ₱13,100.00), noting paid realty and transfer taxes (O.R. Nos. 1216917 & 7956165).',
  },
  {
    id: 'cert-occupancy',
    title: 'Certificate of Occupancy',
    category: 'Building & Occupancy',
    sectionId: 'building-occupancy',
    src: './assets/aistudio/CertificateOfOccupancy2015_e277d482.jpg',
    documentNumber: 'Certificate No. 000011 (under Building Permit 04-06-065)',
    issuedDate: 'Jan 20, 2015',
    statute: 'P.D. No. 1096, Chapter 3, Section 309',
    summary: 'Certifies Aldanmar Apartment (Margie R. Tablate) passed inspection in architectural well-being, structural stability, sanitation, and fire-protective properties for lawful residential occupancy.',
  },
  {
    id: 'building-permit-1',
    title: 'Building Permit — Permit Conditions & Approvals (Page 1)',
    category: 'Building & Occupancy',
    sectionId: 'building-occupancy',
    src: './assets/aistudio/BuildingPermit1_ddcec454.jpg',
    documentNumber: 'Permit No. 04-06-065',
    issuedDate: 'Jun 18, 2004',
    statute: 'P.D. No. 1096 (Secs. 305 & 306) & Mun. Res. No. 243-99',
    summary: 'Original permit for 3-storey split-type residential structure with Barangay, Zoning, and Fire Clearances, green roofing compliance under Res. No. 243-99, and approvals by Building Official Rodrigo D. Manongsong & Mayor Aristeo E. Atienza.',
  },
  {
    id: 'building-permit-2',
    title: 'Building Permit — Cost, Fees & Registered Professionals (Page 2)',
    category: 'Building & Occupancy',
    sectionId: 'building-occupancy',
    src: './assets/aistudio/BuildingPermit2_af9332f6.jpg',
    documentNumber: 'Permit No. 04-06-065 · Total Fees ₱15,591.55',
    issuedDate: 'Jun 8 & Jun 18, 2004',
    statute: 'P.D. No. 1096 & IRR Fee Assessment Schedule',
    summary: 'Documents 3 storeys / 415.03 sq.m. total floor area, ₱1,330,840.00 estimated cost, itemized official receipts (0731904, 0732828, 0732829), and Architect/CE Rodel B. Rubio (PRC 47557, PTR 0550248).',
  },
  {
    id: 'electrical-permit-1',
    title: 'Electrical Permit — Load Schedule & PEE Seal (Page 1)',
    category: 'Electrical & Sanitary',
    sectionId: 'utilities-permits',
    src: './assets/aistudio/ElectricalPermit1_3b23c111.jpg',
    documentNumber: 'Permit No. 04-06-00498',
    issuedDate: 'Jun 18, 2004',
    statute: 'P.D. No. 1096, R.A. No. 7920 & Philippine Electrical Code',
    summary: 'Approves residential electrical installation (24 lights, 14 switches, 16 convenience outlets, 3 AC units, 3 refrigerators) sealed by Professional Electrical Engineer Dante G. Tolentino (PRC No. 2300).',
  },
  {
    id: 'electrical-permit-2',
    title: 'Electrical Permit — Fee Receipt & Official Sign-Off (Page 2)',
    category: 'Electrical & Sanitary',
    sectionId: 'utilities-permits',
    src: './assets/aistudio/ElectricalPermit2_df99305d.jpg',
    documentNumber: 'Permit No. 04-06-00498 · O.R. No. 0732829',
    issuedDate: 'Jun 18, 2004',
    statute: 'P.D. No. 1096, Sections 305 & 306',
    summary: 'Records ₱1,271.50 assessed fee (O.R. No. 0732829) and final sign-offs by Building Official Rodrigo D. Manongsong and Municipal Mayor Aristeo E. Atienza under P.D. 1096.',
  },
  {
    id: 'sanitary-permit-1',
    title: 'Sanitary / Plumbing Permit — Fixtures & Septic System (Page 1)',
    category: 'Electrical & Sanitary',
    sectionId: 'utilities-permits',
    src: './assets/aistudio/SanitaryPermit1_a9112fb0.jpg',
    documentNumber: 'Permit No. 04-06-00478',
    issuedDate: 'Jun 18, 2004',
    statute: 'P.D. No. 1096, R.A. No. 1378 (Plumbing Code) & P.D. No. 856',
    summary: 'Approves 25 sanitary/plumbing fixtures across 3 storeys (415.03 sq.m.), municipal water distribution, storm drainage, and Septic Vault/Imhoff Tank wastewater disposal (est. cost ₱35,000.00).',
  },
  {
    id: 'sanitary-permit-2',
    title: 'Sanitary / Plumbing Permit — Fee Receipt & Certifications (Page 2)',
    category: 'Electrical & Sanitary',
    sectionId: 'utilities-permits',
    src: './assets/aistudio/SanitaryPermit2_f688bd65.jpg',
    documentNumber: 'Permit No. 04-06-00478 · O.R. No. 0732828',
    issuedDate: 'Jun 18, 2004',
    statute: 'P.D. No. 1096, R.A. No. 1378 & P.D. No. 856',
    summary: 'Records ₱797.50 plumbing fee paid under O.R. No. 0732828 (6/18/04), barangay/zoning/fire clearance checkboxes, and supervising sanitary/applicant signatures.',
  },
];

interface CompliancePageProps {
  siteData: any;
  onNavigate: (page: 'home' | 'blue' | 'red' | 'green' | 'compliance') => void;
  renderShareBar: (label: string, alignBetween?: boolean) => React.ReactNode;
}

export default function CompliancePage({ siteData, onNavigate, renderShareBar }: CompliancePageProps) {
  const [activeCat, setActiveCat] = useState<string>('All');
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);

  const cats = useMemo(() => {
    const order = ['Title & Land', 'Classification & Setback', 'Taxation', 'Building & Occupancy', 'Electrical & Sanitary'];
    return [
      { id: 'All', label: 'All Records', count: COMPLIANCE_DOCS.length },
      ...order.map((c) => ({ id: c, label: c, count: COMPLIANCE_DOCS.filter((d) => d.category === c).length })),
    ];
  }, []);

  const filteredDocs = useMemo(() => (activeCat === 'All' ? COMPLIANCE_DOCS : COMPLIANCE_DOCS.filter((d) => d.category === activeCat)), [activeCat]);
  const lbIdx = lightboxId ? COMPLIANCE_DOCS.findIndex((d) => d.id === lightboxId) : -1;
  const activeDoc = lbIdx >= 0 ? COMPLIANCE_DOCS[lbIdx] : null;

  useEffect(() => {
    if (!lightboxId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
        setIsZoomed(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxId(COMPLIANCE_DOCS[(lbIdx + 1) % COMPLIANCE_DOCS.length].id);
        setIsZoomed(false);
      } else if (e.key === 'ArrowLeft') {
        setLightboxId(COMPLIANCE_DOCS[(lbIdx - 1 + COMPLIANCE_DOCS.length) % COMPLIANCE_DOCS.length].id);
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxId, lbIdx]);

  const docsBySection = (sectionId: string) => COMPLIANCE_DOCS.filter((d) => d.sectionId === sectionId);

  const renderGrid = (docs: ComplianceDoc[], cols = 2) => (
    <div className={'mt-8 grid grid-cols-1 gap-6 ' + (cols === 1 ? 'max-w-xl' : cols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
      {docs.map((doc) => (
        <figure
          key={doc.id}
          onClick={() => { setIsZoomed(false); setLightboxId(doc.id); }}
          className="group flex flex-col cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all hover:border-blue-500/60 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
        >
          <div className="relative aspect-3/4 w-full overflow-hidden bg-neutral-100 p-3 dark:bg-neutral-950">
            <img src={doc.src} alt={doc.title} loading="lazy" className="h-full w-full rounded-sm object-contain transition-transform duration-300 group-hover:scale-[1.015]" />
            <div className="absolute top-3 right-3 rounded-lg bg-neutral-900/75 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 className="h-4 w-4" />
            </div>
          </div>
          <figcaption className="flex flex-1 flex-col justify-between border-t border-neutral-200 p-5 dark:border-neutral-800">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                <span className="font-mono text-blue-700 dark:text-blue-400">{doc.documentNumber}</span>
                <span>·</span>
                <span>{doc.issuedDate}</span>
              </div>
              <h4 className="mt-2 text-sm font-bold leading-snug text-neutral-900 dark:text-white">{doc.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{doc.summary}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-[11px] dark:border-neutral-800/80">
              <span className="font-semibold text-neutral-700 dark:text-neutral-300">{doc.statute}</span>
              <span className="font-semibold text-blue-600 group-hover:underline dark:text-blue-400 whitespace-nowrap shrink-0">Inspect Scan</span>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <div className="sticky top-16 z-30 border-b border-neutral-200 bg-white/95 py-3 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6">
          <button onClick={() => onNavigate('home')} className="inline-flex items-center gap-2 text-xs font-bold text-neutral-700 hover:text-blue-600 dark:text-neutral-300 whitespace-nowrap shrink-0">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Property Overview</span>
          </button>
          <nav className="hidden items-center gap-5 text-xs font-semibold text-neutral-600 lg:flex dark:text-neutral-400">
            <a href="#title-registration" className="hover:text-neutral-900 dark:hover:text-white whitespace-nowrap">01. Title</a>
            <a href="#land-setback" className="hover:text-neutral-900 dark:hover:text-white whitespace-nowrap">02. Classification &amp; Setback</a>
            <a href="#taxation" className="hover:text-neutral-900 dark:hover:text-white whitespace-nowrap">03. Taxation</a>
            <a href="#building-occupancy" className="hover:text-neutral-900 dark:hover:text-white whitespace-nowrap">04. Building &amp; Occupancy</a>
            <a href="#utilities-permits" className="hover:text-neutral-900 dark:hover:text-white whitespace-nowrap">05. Electrical &amp; Plumbing</a>
          </nav>
          <a href={'mailto:' + (siteData.ownerEmail || 'aldanmar@deanwestbury.com') + '?subject=' + encodeURIComponent('Due Diligence & Compliance Request — Aldanmar Apartments (OCT 064-2017000092)')} className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 whitespace-nowrap shrink-0">
            <Mail className="h-3.5 w-3.5" />
            <span>Request Originals</span>
          </a>
        </div>
      </div>

      <header className="border-b border-neutral-200 bg-white pt-6 pb-12 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8 border-b border-neutral-100 pb-4 dark:border-neutral-800/80">
            {renderShareBar('Share Compliance Dossier:', true)}
          </div>
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
              <span className="font-mono text-blue-700 dark:text-blue-400">Lot 10026-C, Csd-04-025358-D</span>
              <span>·</span>
              <span>OCT No. 064-2017000092</span>
              <span>·</span>
              <span>Barangay Dulangan, Puerto Galera, Oriental Mindoro</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl dark:text-white leading-[1.12]">
              Property Compliance &amp; Regulatory Dossier
            </h1>
            <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
              Complete statutory compliance archive for {siteData.propertyName} ({siteData.akaName}) at 164 Dulangan Road. All land title grants, shoreline easement determinations, real property tax declarations, municipal building permits, and utility clearances are preserved below alongside the governing Philippine statutes.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-1 divide-y divide-neutral-200 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
            <div className="p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Torrens Title</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-neutral-900 tabular-nums dark:text-white">OCT 064-2017000092</dd>
              <dd className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">309 sq.m. · R.A. 10023</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Land &amp; Easement</dt>
              <dd className="mt-1 text-sm font-bold text-neutral-900 dark:text-white">Urban / Residential A&amp;D</dd>
              <dd className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">3m Urban · 20m Seaward Excluded</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Tax Declaration</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-neutral-900 tabular-nums dark:text-white">2015-110095-01094</dd>
              <dd className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">PIN 029-11-0005-011-45</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Building Permit</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-neutral-900 tabular-nums dark:text-white">No. 04-06-065</dd>
              <dd className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">Jun 18, 2004 · 415.03 sq.m.</dd>
            </div>
            <div className="p-4">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Occupancy Permit</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-neutral-900 tabular-nums dark:text-white">No. 000011</dd>
              <dd className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">Jan 20, 2015 · P.D. 1096 §309</dd>
            </div>
          </dl>
        </div>
      </header>

      <section className="border-b border-neutral-200 bg-neutral-50 py-14 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl dark:text-white">Document Index &amp; Governing Law Matrix</h2>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">Select any record row to jump to its regulatory section or open the enhanced high-resolution scan.</p>
            </div>
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900">
              {cats.map((c) => (
                <button key={c.id} type="button" onClick={() => setActiveCat(c.id)} className={'rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ' + (activeCat === c.id ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400')}>
                  {c.label} ({c.count})
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/80 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                  <th className="py-3.5 px-4">Document</th>
                  <th className="py-3.5 px-4">Reference / Permit No.</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Governing Regulation</th>
                  <th className="py-3.5 px-4 text-right">Scan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {filteredDocs.map((doc) => (
                  <tr key={doc.id} className="transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800/40">
                    <td className="py-3.5 px-4 font-semibold text-neutral-900 dark:text-white">
                      <a href={'#' + doc.sectionId} className="hover:text-blue-600 hover:underline dark:hover:text-blue-400">{doc.title}</a>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-neutral-700 tabular-nums dark:text-neutral-300">{doc.documentNumber}</td>
                    <td className="py-3.5 px-4 text-neutral-600 tabular-nums whitespace-nowrap dark:text-neutral-400">{doc.issuedDate}</td>
                    <td className="py-3.5 px-4 font-medium text-neutral-800 dark:text-neutral-200">{doc.statute}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button type="button" onClick={() => { setIsZoomed(false); setLightboxId(doc.id); }} className="inline-flex items-center gap-1 rounded-md border border-neutral-200 px-2.5 py-1 text-[11px] font-semibold text-blue-700 hover:border-blue-400 hover:bg-blue-50 dark:border-neutral-700 dark:text-blue-400 whitespace-nowrap">
                        <FileText className="h-3 w-3" />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-16 px-6 pt-14">
        <section id="title-registration" className="scroll-mt-32 border-b border-neutral-200 pb-16 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <Scale className="h-4 w-4" />
            <span>01. Land Title &amp; Torrens Registration</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">Original Certificate of Title No. 064-2017000092</h2>
          <blockquote className="mt-6 border-y border-neutral-200 py-5 dark:border-neutral-800">
            <p className="text-sm sm:text-base italic leading-relaxed text-neutral-800 dark:text-neutral-200">
              “Entered in accordance with <strong>Republic Act No. 10023</strong> [An Act Authorizing the Issuance of Free Patents to Residential Lands] and transcribed in the Registration Book in the Province of Oriental Mindoro pursuant to the provisions of <strong>Section 103 of Presidential Decree No. 1529</strong> [Property Registration Decree].”
            </p>
            <footer className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              Citation: OCT No. 064-2017000092 (Judicial Form No. 10023-D) · Issued Feb 28, 2017 · Transcribed Apr 6, 2017 at 11:55 AM
            </footer>
          </blockquote>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">Official Title Particulars</h3>
              <dl className="mt-3 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white text-xs dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
                {[
                  ['Title & Serial No.', 'OCT No. 064-2017000092 (SN 00316670-76)'],
                  ['Registered Owner', 'Margie R. Tablate (Dulangan, Puerto Galera)'],
                  ['Lot & Survey Plan', 'Lot 10026-C, Csd-04-025358-D (Lot 12645, Cad-533-D)'],
                  ['Titled Land Area', '309 square meters'],
                  ['Grant Authority', 'DENR Region IV-B (MIMAROPA) · RFPA No. 045211-138'],
                  ['Patent Date / Signing', 'Feb 28, 2017 · Mary June F. Maypa, OIC-PENRO'],
                  ['Registry Transcription', 'Apr 6, 2017 · Atty. Edmund Dante E. Janda, RD IV'],
                  ['Geodetic Survey', 'Apr 28, 2004 (GE Isidro Gellez) · Appr. Mar 14, 2006'],
                ].map(([label, val]) => (
                  <div key={label} className="grid grid-cols-5 gap-3 px-4 py-3">
                    <dt className="col-span-2 font-semibold text-neutral-500 dark:text-neutral-400">{label}</dt>
                    <dd className="col-span-3 font-medium text-neutral-900 tabular-nums dark:text-white">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-7">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">Technical Description &amp; Boundary Bearings (OCT Reverse)</h3>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                Tie Point: Beginning at Point 1 of Lot 10026-C, Csd-04-025358-D, being <span className="font-mono font-semibold text-neutral-900 dark:text-white">S 29° 40&apos; E, 991.01 m</span> from BLLM No. 1, Cad. 533-D, Puerto Galera Cadastre (OCT original governs). All corners marked by P.S. cylindrical concrete monuments (15 × 60 cm).
              </p>
              <div className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                      <th className="py-3 px-4">Boundary Line</th>
                      <th className="py-3 px-4">True Bearing</th>
                      <th className="py-3 px-4 text-right">Distance</th>
                      <th className="py-3 px-4">Adjoining Feature / Lot</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 tabular-nums dark:divide-neutral-800">
                    <tr><td className="py-3 px-4 font-semibold">Line 1–2 (SW)</td><td className="py-3 px-4 font-mono">N 18° 51&apos; W</td><td className="py-3 px-4 font-mono text-right">11.80 m</td><td className="py-3 px-4">Provincial Road (164 Dulangan Rd)</td></tr>
                    <tr><td className="py-3 px-4 font-semibold">Line 2–3 (NW)</td><td className="py-3 px-4 font-mono">N 62° 03&apos; E</td><td className="py-3 px-4 font-mono text-right">25.60 m</td><td className="py-3 px-4">Lot 10026-B, Csd-04-025358-D</td></tr>
                    <tr><td className="py-3 px-4 font-semibold">Line 3–4 (NE)</td><td className="py-3 px-4 font-mono">S 38° 26&apos; E</td><td className="py-3 px-4 font-mono text-right">11.00 m</td><td className="py-3 px-4 font-medium text-blue-700 dark:text-blue-400">Salvage Zone (20.00 m wide)</td></tr>
                    <tr><td className="py-3 px-4 font-semibold">Line 4–1 (SE)</td><td className="py-3 px-4 font-mono">S 60° 26&apos; W</td><td className="py-3 px-4 font-mono text-right">29.48 m</td><td className="py-3 px-4">Lot 10026-D, Csd-04-025358-D</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {renderGrid(docsBySection('title-registration'), 2)}
        </section>

        <section id="land-setback" className="scroll-mt-32 border-b border-neutral-200 pb-16 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <MapPin className="h-4 w-4" />
            <span>02. Land Classification, Zoning &amp; Shoreline Setback</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">R.A. No. 10023, Water Code Art. 51 &amp; DENR DAO No. 2021-07</h2>
          <blockquote className="mt-6 border-y border-neutral-200 py-5 dark:border-neutral-800">
            <p className="text-sm sm:text-base italic leading-relaxed text-neutral-800 dark:text-neutral-200">
              “The banks of rivers and streams and the shores of the seas and lakes throughout their entire length and within a zone of <strong>three (3) meters in urban areas</strong>, twenty (20) meters in agricultural areas and forty (40) meters in forest areas, along their margins, are subject to the easement of public use in the interest of recreation, navigation, floatage, fishing and salvage.”
            </p>
            <footer className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              Statutory Source: Presidential Decree No. 1067 (Water Code of the Philippines), Article 51 · Implemented by DENR Administrative Order No. 2021-07
            </footer>
          </blockquote>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">Why the 20-Meter Setback Does Not Encroach Inside Lot 10026-C</h3>
              <div className="space-y-3 rounded-xl border border-neutral-200 bg-white p-5 text-xs leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                <p><strong className="text-neutral-900 dark:text-white">1. Urban / Residential A&amp;D Status (R.A. No. 10023):</strong> Under the Residential Free Patent Act, a patent may only be granted over Alienable and Disposable (A&amp;D) public land officially zoned for residential use. Urban coastlines carry a <strong>3-meter legal easement</strong> from mean high water under P.D. 1067 Art. 51 and DENR DAO 2021-07.</p>
                <p><strong className="text-neutral-900 dark:text-white">2. Pre-Delineated Seaward Salvage Zone (Csd-04-025358-D):</strong> Per OCT No. 064-2017000092, the <strong>20.00-meter wide Salvage Zone</strong> was already surveyed and excluded seaward outside the property&apos;s northeast boundary (Line 3–4) in 2006.</p>
                <p><strong className="text-neutral-900 dark:text-white">3. Municipal vs. Provincial Zoning Authority:</strong> Parcel zoning is enacted by Puerto Galera&apos;s approved CLUP (Residential / Tourism Mixed-Use).</p>
              </div>
            </div>
            <div className="lg:col-span-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">Official GIS Portals &amp; Agency Verification Directory</h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-neutral-200 bg-neutral-50 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                      <th className="py-3 px-4">Agency / Portal</th>
                      <th className="py-3 px-4">Endpoint / Office</th>
                      <th className="py-3 px-4">Verification Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                    {[
                      ['Geoportal Philippines (NAMRIA)', 'geoportal.gov.ph', 'National land cover, Lot Plotter & CLUP layers'],
                      ['DENR-MGB Geohazard Portal', 'gdis.mgb.gov.ph/mgbgoogle', 'Official flood, landslide & geologic hazard maps'],
                      ['Oriental Mindoro PPDO GIS', 'ppdo.ormindoro.gov.ph/gis-database', 'Provincial classification, watershed & hazard overlays'],
                      ['DENR-FMB Spatial Portal', 'fmbfsd.denr.gov.ph', 'Forest cover & tenurial boundary verification'],
                      ['DENR-CENRO / PENRO', 'CENRO Socorro / PENRO Calapan', 'Land Classification (LC) A&D Certification'],
                      ['MPDO — Puerto Galera', 'New Municipal Hall, Brgy. Balatero', 'CLUP Urban/Residential Zoning Certification'],
                    ].map(([agency, loc, out]) => (
                      <tr key={agency}>
                        <td className="py-2.5 px-4 font-semibold text-neutral-900 dark:text-white">{agency}</td>
                        <td className="py-2.5 px-4 font-mono text-[11px] text-blue-700 dark:text-blue-400">{loc}</td>
                        <td className="py-2.5 px-4 text-neutral-600 dark:text-neutral-400">{out}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          {renderGrid(docsBySection('land-setback'), 2)}
        </section>

        <section id="taxation" className="scroll-mt-32 border-b border-neutral-200 pb-16 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <Landmark className="h-4 w-4" />
            <span>03. Real Property Taxation &amp; Assessment</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">Tax Declaration No. 2015-110095-01094 · R.A. No. 7160</h2>
          <blockquote className="mt-6 border-y border-neutral-200 py-5 dark:border-neutral-800">
            <p className="text-sm sm:text-base italic leading-relaxed text-neutral-800 dark:text-neutral-200">
              “Real property shall be classified, valued and assessed on the basis of its actual use regardless of where located, whoever owns it, and whoever uses it... Valuation is enacted by Ordinance of the <strong>Sangguniang Panlalawigan under Ordinance No. 35-2014</strong> pursuant to <strong>Sections 202–218 of Republic Act No. 7160</strong> (Local Government Code of 1991).”
            </p>
            <footer className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              Statutory Source: R.A. No. 7160, Title II (Real Property Taxation) &amp; Sangguniang Panlalawigan Ordinance No. 35-2014 (June 25, 2014)
            </footer>
          </blockquote>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-6">
              <dl className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white text-xs dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900">
                {[
                  ['TD & PIN Numbers', 'TD No. 2015-110095-01094 · PIN 029-11-0005-011-45'],
                  ['Cancels Previous TD', 'TD No. 2015-110005-854 w (Prev. Owner: Alejandra Ceniza)'],
                  ['Assessed Classification', 'RESIDENTIAL (R) · Actual Use: RESIDENTIAL'],
                  ['Land Area & Market Value', '309 sq.m. · ₱65,508.00'],
                  ['Assessment Level & AV', '20% Assessment Level · ₱13,100.00 Assessed Value'],
                  ['Effectivity & Approval', '1st Qtr 2017 · Approved 04-05-2017 (LAO Rosalinda F. Baka & Prov. Assessor Onisimo S. Naling)'],
                  ['Tax Payment Receipts', '2016–2017 Realty Tax O.R. 1216917 · Transfer Tax O.R. 7956165 · O.R. 7956604'],
                ].map(([label, val]) => (
                  <div key={label} className="grid grid-cols-5 gap-3 px-4 py-3.5">
                    <dt className="col-span-2 font-semibold text-neutral-500 dark:text-neutral-400">{label}</dt>
                    <dd className="col-span-3 font-medium text-neutral-900 tabular-nums dark:text-white">{val}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="lg:col-span-6">
              {renderGrid(docsBySection('taxation'), 1)}
            </div>
          </div>
        </section>

        <section id="building-occupancy" className="scroll-mt-32 border-b border-neutral-200 pb-16 dark:border-neutral-800">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <Building2 className="h-4 w-4" />
            <span>04. Building Construction &amp; Structural Occupancy</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">National Building Code (P.D. No. 1096) — Permits &amp; Occupancy</h2>
          <blockquote className="mt-6 border-y border-neutral-200 py-5 dark:border-neutral-800">
            <p className="text-sm sm:text-base italic leading-relaxed text-neutral-800 dark:text-neutral-200">
              “No building or structure shall be used or occupied and no change in the existing use or occupancy classification of a building or structure or portion thereof shall be made until the Building Official has issued a <strong>Certificate of Occupancy</strong> therefor as provided in this Code... The owner shall properly maintain this building to enhance its architectural well being, structural stability, sanitation and fire-protective properties.”
            </p>
            <footer className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              Statutory Source: Presidential Decree No. 1096 (National Building Code of the Philippines), Sections 305, 306 &amp; Section 309, Chapter 3 · Puerto Galera Resolution No. 243-99
            </footer>
          </blockquote>

          <div className="mt-8 overflow-x-auto rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-[11px] font-bold uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
                  <th className="py-3 px-4">Instrument</th>
                  <th className="py-3 px-4">Control No. &amp; Date</th>
                  <th className="py-3 px-4">Scope &amp; Technical Parameters</th>
                  <th className="py-3 px-4">Approving Officials / Professionals</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 tabular-nums dark:divide-neutral-800">
                <tr>
                  <td className="py-3.5 px-4 font-bold text-neutral-900 dark:text-white">Building Permit</td>
                  <td className="py-3.5 px-4 font-mono">No. 04-06-065<span className="block text-[11px] text-neutral-500">Issued Jun 18, 2004</span></td>
                  <td className="py-3.5 px-4">New Construction · Residential 3-Storey Split Type · 415.03 sq.m. total area · Est. Cost ₱1,330,840.00 · Green roof per Res. No. 243-99 · Total fees ₱15,591.55</td>
                  <td className="py-3.5 px-4">Arch./CE Rodel B. Rubio (PRC 47557) · Building Official Rodrigo D. Manongsong · Mayor Aristeo E. Atienza</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-bold text-neutral-900 dark:text-white">Certificate of Occupancy</td>
                  <td className="py-3.5 px-4 font-mono">No. 000011<span className="block text-[11px] text-neutral-500">Issued Jan 20, 2015</span></td>
                  <td className="py-3.5 px-4">Issued to Margie R. Tablate — Aldanmar Apartment under Permit No. 04-06-065 upon final inspection pursuant to Section 309, Chapter 3 of P.D. 1096</td>
                  <td className="py-3.5 px-4">Municipal Engineer / Building Official Rodrigo D. Manongsong (Puerto Galera)</td>
                </tr>
              </tbody>
            </table>
          </div>
          {renderGrid(docsBySection('building-occupancy'), 3)}
        </section>

        <section id="utilities-permits" className="scroll-mt-32 pb-6">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400">
            <ShieldCheck className="h-4 w-4" />
            <span>05. Electrical &amp; Sanitary / Plumbing Compliance</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">R.A. No. 7920 (PEC), R.A. No. 1378 (Plumbing Code) &amp; P.D. No. 856</h2>
          <blockquote className="mt-6 border-y border-neutral-200 py-5 dark:border-neutral-800">
            <p className="text-sm sm:text-base italic leading-relaxed text-neutral-800 dark:text-neutral-200">
              “All electrical wiring and sanitary/plumbing installations shall be executed strictly in accordance with approved plans, specifications, and inspections under <strong>P.D. No. 1096 (Sections 305 &amp; 306)</strong>, the <strong>New Electrical Engineering Law (R.A. No. 7920) &amp; Philippine Electrical Code (PEC)</strong>, the <strong>Revised National Plumbing Code (R.A. No. 1378)</strong>, and the <strong>Code on Sanitation of the Philippines (P.D. No. 856)</strong>.”
            </p>
            <footer className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
              Statutory Sources: R.A. No. 7920 (PEC), R.A. No. 1378, P.D. No. 856 &amp; P.D. No. 1096 Secs. 305–306
            </footer>
          </blockquote>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                <Zap className="h-4 w-4 text-amber-500" />
                <span>Electrical Permit No. 04-06-00498</span>
              </div>
              <dl className="mt-4 divide-y divide-neutral-100 text-xs dark:divide-neutral-800">
                {[
                  ['Date Issued', 'June 18, 2004 (Barangay Dulangan, Puerto Galera)'],
                  ['Authorized Load', '24 Lights · 14 Switches · 16 Conv. Outlets · 3 AC Units · 3 Ref.'],
                  ['Licensed PEE', 'Dante G. Tolentino (PRC Reg. No. 2300 · PTR 8530357, Batangas City)'],
                  ['Fee & Sign-Off', '₱1,271.50 (O.R. 0732829, 6/18/04) · Bldg. Official & Mayor'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="font-semibold text-neutral-500 dark:text-neutral-400">{k}</dt>
                    <dd className="text-right font-medium text-neutral-900 tabular-nums dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                <Droplets className="h-4 w-4 text-sky-500" />
                <span>Sanitary / Plumbing Permit No. 04-06-00478</span>
              </div>
              <dl className="mt-4 divide-y divide-neutral-100 text-xs dark:divide-neutral-800">
                {[
                  ['Date Issued', 'June 18, 2004 (3 Storeys · 415.03 sq.m.)'],
                  ['Authorized Fixtures', '25 Fixtures (WC, Floor Drains, Lavatories, Sinks, Faucets, Showers, Meter)'],
                  ['Supply & Disposal', 'Municipal Water · Sanitary Sewer · Storm Drainage · Septic Vault / Imhoff Tank'],
                  ['Cost & Fee Paid', 'Est. Cost ₱35,000.00 · Fee ₱797.50 (O.R. 0732828, 6/18/04)'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-2.5">
                    <dt className="font-semibold text-neutral-500 dark:text-neutral-400">{k}</dt>
                    <dd className="text-right font-medium text-neutral-900 tabular-nums dark:text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          {renderGrid(docsBySection('utilities-permits'), 2)}

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-neutral-200 bg-white p-6 sm:flex-row sm:items-center dark:border-neutral-800 dark:bg-neutral-900">
            <div>
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">Need Certified Copies or Buyer Due-Diligence Verification?</h3>
              <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                Original title, permits, and updated real property tax receipts are available for buyer inspection directly with the owner at{' '}
                <span className="font-mono font-semibold text-neutral-900 dark:text-white">{siteData.ownerEmail || 'aldanmar@deanwestbury.com'}</span>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a href={'mailto:' + (siteData.ownerEmail || 'aldanmar@deanwestbury.com') + '?subject=' + encodeURIComponent('Property Compliance Verification — Aldanmar Apartments (OCT 064-2017000092)')} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-700 whitespace-nowrap">
                <Mail className="h-3.5 w-3.5" />
                <span>Contact Owner</span>
                <ExternalLink className="h-3 w-3 opacity-80" />
              </a>
              <button type="button" onClick={() => onNavigate('home')} className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200 whitespace-nowrap">
                <span>Return to Listing</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md" onClick={() => { setLightboxId(null); setIsZoomed(false); }}>
          <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
            <button type="button" onClick={(e) => { e.stopPropagation(); setIsZoomed((z) => !z); }} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/25">
              {isZoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span>{isZoomed ? 'Fit Screen' : 'Zoom 100%'}</span>
            </button>
            <button type="button" onClick={() => { setLightboxId(null); setIsZoomed(false); }} className="rounded-full bg-white/15 p-2 text-white hover:bg-white/25">
              <X className="h-5 w-5" />
            </button>
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); setLightboxId(COMPLIANCE_DOCS[(lbIdx - 1 + COMPLIANCE_DOCS.length) % COMPLIANCE_DOCS.length].id); setIsZoomed(false); }} className="fixed left-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 hidden sm:flex">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={(e) => { e.stopPropagation(); setLightboxId(COMPLIANCE_DOCS[(lbIdx + 1) % COMPLIANCE_DOCS.length].id); setIsZoomed(false); }} className="fixed right-4 top-1/2 z-50 -translate-y-1/2 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 hidden sm:flex">
            <ChevronRight className="h-5 w-5" />
          </button>
          <div className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950" onClick={(e) => e.stopPropagation()}>
            <div className={'flex-1 overflow-auto bg-neutral-900/60 p-4 ' + (isZoomed ? 'cursor-zoom-out' : 'flex items-center justify-center cursor-zoom-in')} onClick={() => setIsZoomed((z) => !z)}>
              <img src={activeDoc.src} alt={activeDoc.title} className={isZoomed ? 'mx-auto h-auto max-w-none w-[1200px] sm:w-[1500px] rounded-sm' : 'max-h-[72vh] w-auto max-w-full rounded-sm object-contain'} />
            </div>
            <div className="border-t border-neutral-800 bg-neutral-950 px-5 py-4 text-white">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <span className="font-mono text-blue-400">{activeDoc.documentNumber}</span>
                <span>Document {lbIdx + 1} of {COMPLIANCE_DOCS.length} · {activeDoc.statute}</span>
              </div>
              <h3 className="mt-1 text-sm font-bold text-white">{activeDoc.title}</h3>
              <p className="mt-1 text-xs text-neutral-400">{activeDoc.summary}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
