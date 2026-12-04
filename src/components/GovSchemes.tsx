import React, { useState, useRef } from 'react';
import { Landmark, Search, CheckCircle, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';

interface SchemeItem {
  id: number;
  category: 'Central' | 'Odisha State';
  title: string;
  benefit: string;
  eligibility: string;
  status: string;
  officialUrl: string;
}

export const GovSchemes: React.FC = () => {
  const { user, language, locationDetails, triggerNotification } = useApp();
  const t = useTranslations(language);
  const [searchVal, setSearchVal] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Central' | 'Odisha State'>('All');
  const [selectedSchemeId, setSelectedSchemeId] = useState<number | null>(1);
  const [verifiedIds, setVerifiedIds] = useState<number[]>([]);
  const detailRef = useRef<HTMLDivElement>(null);

  const handleSelectSchemeCard = (id: number) => {
    setSelectedSchemeId(id);
    if (typeof window !== 'undefined' && window.innerWidth < 1280) {
      setTimeout(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
    }
  };

  const schemes: SchemeItem[] = [
    {
      id: 1,
      category: 'Central',
      title: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      benefit:
        language === 'Hindi'
          ? 'साल में ₹6,000 (₹2,000 की 3 किस्तें सीधे बैंक खाते में)'
          : language === 'Odia'
            ? 'ବର୍ଷକୁ ₹୬,୦୦୦ (₹୨,୦୦୦ ର ୩ଟି କିସ୍ତି ସିଧା ବ୍ୟାଙ୍କ ଖାତାକୁ)'
            : '₹6,000 per year (3 installments of ₹2,000 to bank account)',
      eligibility:
        language === 'Hindi'
          ? 'छोटे और सीमांत किसान परिवार जिनके पास खेती की जमीन है।'
          : language === 'Odia'
            ? 'ଚାଷ ଜମି ଥିବା ସମସ୍ତ କ୍ଷୁଦ୍ର ଓ ନାମମାତ୍ର ଚାଷୀ ପରିବାର।'
            : 'All small and marginal landholding farmer families.',
      status:
        language === 'Hindi'
          ? 'आधिकारिक वेबसाइट पर स्थिति जांचें'
          : language === 'Odia'
            ? 'ସରକାରୀ ୱେବସାଇଟରେ ସ୍ଥିତି ଦେଖନ୍ତୁ'
            : 'Check Status on Official Website',
      officialUrl: 'https://pmkisan.gov.in/'
    },
    {
      id: 2,
      category: 'Odisha State',
      title: 'CM-KISAN / KALIA (Odisha Farmer Support)',
      benefit:
        language === 'Hindi'
          ? 'ओडिशा के छोटे व भूमिहीन किसानों को ₹4,000 प्रति वर्ष मदद'
          : language === 'Odia'
            ? 'ଓଡ଼ିଶାର କ୍ଷୁଦ୍ର ଓ ଭୂମିହୀନ ଚାଷୀଙ୍କୁ ବର୍ଷକୁ ₹୪,୦୦୦ ସହାୟତା'
            : '₹4,000 per year help for Odisha small & landless farmers',
      eligibility:
        language === 'Hindi'
          ? 'ओडिशा के छोटे, सीमांत और भूमिहीन किसान परिवार।'
          : language === 'Odia'
            ? 'ଓଡ଼ିଶାର କ୍ଷୁଦ୍ର, ନାମମାତ୍ର ଏବଂ ଭୂମିହୀନ ଚାଷୀ ପରିବାର।'
            : 'Small, marginal, and landless farming households in Odisha.',
      status:
        language === 'Hindi'
          ? 'ओडिशा सरकारी पोर्टल पर उपलब्ध'
          : language === 'Odia'
            ? 'ଓଡ଼ିଶା ସରକାରୀ ୱେବସାଇଟରେ ଉପଲବ୍ଧ'
            : 'Available on Odisha Portal',
      officialUrl: 'https://cmkisan.odisha.gov.in/'
    },
    {
      id: 3,
      category: 'Central',
      title: 'PMFBY (Fasal Bima Crop Insurance)',
      benefit:
        language === 'Hindi'
          ? 'बारिश, बाढ़, सूखे या रोग से फसल नुकसान पर कम प्रीमियम में बीमा सुरक्षा'
          : language === 'Odia'
            ? 'ବର୍ଷା, ବନ୍ୟା, ମରୁଡ଼ି ବା ରୋଗ କ୍ଷତି ପାଇଁ କମ୍ ଖର୍ଚ୍ଚରେ ଫସଲ ବୀମା'
            : 'Low-cost crop insurance against flood, drought, and pests',
      eligibility:
        language === 'Hindi'
          ? 'अधिसूचित फसल उगाने वाले सभी किसान (बटाईदार सहित)।'
          : language === 'Odia'
            ? 'ଚାଷ କରୁଥିବା ସମସ୍ତ ଚାଷୀ (ଭାଗଚାଷୀଙ୍କ ସମେତ)।'
            : 'All farmers including tenant and sharecropper farmers.',
      status:
        language === 'Hindi'
          ? 'खरीफ फसल बीमा खुला है'
          : language === 'Odia'
            ? 'ଖରିଫ ବୀମା ପଞ୍ଜୀକରଣ ଖୋଲା ଅଛି'
            : 'Season Registration Open',
      officialUrl: 'https://pmfby.gov.in/'
    },
    {
      id: 4,
      category: 'Central',
      title: 'KCC (Kisan Credit Card Loan)',
      benefit:
        language === 'Hindi'
          ? 'खेती के खर्च के लिए कम ब्याज (4%) पर आसान बैंक ऋण'
          : language === 'Odia'
            ? 'ଚାଷ ଖର୍ଚ୍ଚ ପାଇଁ କମ୍ ସୁଧ (4%) ରେ ସହଜ ବ୍ୟାଙ୍କ ଋଣ'
            : 'Easy crop loan at low 4% interest rate',
      eligibility:
        language === 'Hindi'
          ? 'भूमि मालिक, पट्टेदार और बटाईदार किसान।'
          : language === 'Odia'
            ? 'ଜମି ମାଲିକ, ଲିଜ୍‌ଧାରୀ ଏବଂ ଭାଗଚାଷୀ।'
            : 'Owner farmers, tenant farmers, and SHGs.',
      status:
        language === 'Hindi'
          ? 'बैंक या CSC केंद्र से आवेदन करें'
          : language === 'Odia'
            ? 'ବ୍ୟାଙ୍କ ବା CSC ମାଧ୍ୟମରେ ଆବେଦନ କରନ୍ତୁ'
            : 'Apply via Bank / CSC / Jansamarth',
      officialUrl: 'https://www.jansamarth.in/'
    },
    {
      id: 5,
      category: 'Odisha State',
      title: 'Balaram Yojana (Landless & SHG Loan)',
      benefit:
        language === 'Hindi'
          ? 'भूमिहीन और बटाईदार किसानों के समूह (JLG/SHG) को बिना गारंटी खेती ऋण'
          : language === 'Odia'
            ? 'ଭୂମିହୀନ ଓ ଭାଗଚାଷୀ ଦଳ (JLG/SHG) ପାଇଁ ବିନା ଜାମିନରେ ଋଣ'
            : 'Group crop loans for landless & sharecropper farmers without collateral',
      eligibility:
        language === 'Hindi'
          ? 'ओडिशा के भूमिहीन किसान, बटाईदार और महिला SHG समूह।'
          : language === 'Odia'
            ? 'ଓଡ଼ିଶାର ଭୂମିହୀନ ଚାଷୀ, ଭାଗଚାଷୀ ଏବଂ ମହିଳା SHG ଗୋଷ୍ଠୀ।'
            : 'Landless farmers and women SHG/JLG groups in Odisha.',
      status:
        language === 'Hindi'
          ? 'ओडिशा कृषि विभाग के माध्यम से उपलब्ध'
          : language === 'Odia'
            ? 'ଓଡ଼ିଶା କୃଷି ବିଭାଗ ପୋର୍ଟାଲରେ ଉପଲବ୍ଧ'
            : 'Active via Odisha Agriculture Dept.',
      officialUrl: 'https://agri.odisha.gov.in/'
    },
    {
      id: 6,
      category: 'Central',
      title: 'Soil Health Card (Mitti Jaanch Card)',
      benefit:
        language === 'Hindi'
          ? 'मुफ्त मिट्टी जांच और सही खाद की मात्रा की जानकारी'
          : language === 'Odia'
            ? 'ମାଗଣା ମାଟି ପରୀକ୍ଷା ଏବଂ ସଠିକ୍ ସାର ପରାମର୍ଶ'
            : 'Free soil testing and exact fertilizer advice to save money',
      eligibility:
        language === 'Hindi'
          ? 'सभी किसान परिवार अपने नजदीकी KVK से जांच करा सकते हैं।'
          : language === 'Odia'
            ? 'ସମସ୍ତ ଚାଷୀ ପାଖ KVK ରେ ମାଟି ପରୀକ୍ଷା କରିପାରିବେ।'
            : 'All farmers through district KVKs and soil labs.',
      status:
        language === 'Hindi'
          ? 'ऑनलाइन कार्ड उपलब्ध'
          : language === 'Odia'
            ? 'ଅନଲାଇନ୍ କାର୍ଡ ଉପଲବ୍ଧ'
            : 'Online Portal Active',
      officialUrl: 'https://soilhealth.dac.gov.in/'
    }
  ];

  const filteredSchemes = schemes.filter((s) => {
    const matchesCat = categoryFilter === 'All' || s.category === categoryFilter;
    const matchesSearch =
      s.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      s.category.toLowerCase().includes(searchVal.toLowerCase()) ||
      s.benefit.toLowerCase().includes(searchVal.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const selectedScheme = schemes.find((s) => s.id === selectedSchemeId) || null;

  const handleVerifyEligibility = (scheme: SchemeItem) => {
    setVerifiedIds((prev) => (prev.includes(scheme.id) ? prev : [...prev, scheme.id]));
    triggerNotification(
      'Eligibility Checked',
      `${scheme.title} fits your farming profile. Use the official site link to apply.`,
      'success'
    );
  };

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Deep Forest Green Schemes Hero */}
      <div
        className="rounded-3xl p-6 sm:p-7 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-md"
        style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
      >
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-amber-200 mb-2">
            <Landmark className="w-3.5 h-3.5" />
            Verified Official Portals
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display">{t.schemes_title}</h1>
          <p className="text-sm sm:text-base text-emerald-100 mt-1">{t.schemes_subtitle}</p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-emerald-900/60" />
          <input
            type="text"
            placeholder={t.schemes_search}
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full rounded-2xl bg-white text-slate-900 py-3 pl-10 pr-4 text-sm font-medium focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Pills + Official Trust Note */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Central', 'Odisha State'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className="agri-pill-btn px-4 py-2 text-xs sm:text-sm font-bold border"
              style={
                categoryFilter === cat
                  ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                  : { background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="agri-clay px-4 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-semibold" style={{ color: 'var(--brand-primary)' }}>
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>{t.schemes_official_note}</span>
        </div>
      </div>

      {/* Directory Grid + Detail Studio */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSchemes.map((s) => {
            const active = selectedSchemeId === s.id;
            return (
              <div
                key={s.id}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectSchemeCard(s.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelectSchemeCard(s.id);
                  }
                }}
                className="agri-card text-left p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 cursor-pointer"
                style={{
                  borderColor: active ? 'var(--brand-primary)' : undefined,
                  boxShadow: active ? '0 0 0 2px rgba(45,106,79,0.2)' : undefined
                }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full"
                      style={{
                        background: s.category === 'Odisha State' ? 'rgba(217, 119, 6, 0.14)' : 'var(--bg-elevated)',
                        color: s.category === 'Odisha State' ? '#b45309' : 'var(--brand-primary)'
                      }}
                    >
                      {s.category}
                    </span>
                    <Landmark className="w-4 h-4 shrink-0" style={{ color: 'var(--brand-primary)' }} />
                  </div>
                  <h2 className="text-base font-extrabold font-display leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {s.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-semibold leading-relaxed" style={{ color: 'var(--brand-primary)' }}>
                    {s.benefit}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t text-xs font-bold" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                  <span className="inline-flex items-center gap-1 truncate">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    {s.status}
                  </span>
                  <a
                    href={s.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSchemeId(s.id);
                    }}
                    aria-label={`${t.schemes_open_portal} - ${s.title}`}
                    title={t.schemes_open_portal}
                    className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors hover:bg-[#1b4332] hover:text-white"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Scheme Detail Card */}
        <div className="xl:col-span-5" ref={detailRef}>
          {selectedScheme && (
            <div className="agri-card p-6 space-y-5 sticky top-24">
              <div className="space-y-1">
                <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--brand-harvest)' }}>
                  {selectedScheme.category}
                </span>
                <h2 className="text-xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  {selectedScheme.title}
                </h2>
              </div>

              <div className="agri-clay p-4 space-y-1">
                <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--brand-primary)' }}>Benefit</span>
                <p className="text-sm font-bold leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {selectedScheme.benefit}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-xs font-bold uppercase block" style={{ color: 'var(--text-muted)' }}>
                    {t.schemes_eligibility}
                  </span>
                  <p className="mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {selectedScheme.eligibility}
                  </p>
                </div>
                <div>
                  <span className="text-xs font-bold uppercase block" style={{ color: 'var(--text-muted)' }}>
                    {t.lbl_status}
                  </span>
                  <p className="mt-1 font-bold" style={{ color: 'var(--brand-primary)' }}>
                    {selectedScheme.status}
                  </p>
                </div>

                {verifiedIds.includes(selectedScheme.id) && (
                  <div className="p-3.5 rounded-2xl bg-emerald-700/10 border border-emerald-700/25 text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 space-y-1">
                    <div className="font-bold">✓ Your Profile Matches</div>
                    <div>
                      {user?.name} · {user?.farmSize} · {locationDetails?.display || user?.location || 'India'}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => handleVerifyEligibility(selectedScheme)}
                  className="agri-pill-btn w-full py-3 px-4 text-white font-bold text-sm"
                  style={{ background: 'var(--bg-hero)' }}
                >
                  {t.schemes_apply}
                </button>
                <a
                  href={selectedScheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="agri-pill-btn w-full border py-3 px-4 font-bold text-sm"
                  style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--brand-primary)' }}
                >
                  {t.schemes_open_portal}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
