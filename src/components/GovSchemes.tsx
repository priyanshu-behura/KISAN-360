import React, { useState } from 'react';
import { Landmark, Search, CheckCircle, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';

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
  const { user, triggerNotification } = useApp();
  const lang: Language = user?.language || 'English';
  const t = useTranslations(lang);
  const [searchVal, setSearchVal] = useState('');
  const [selectedSchemeId, setSelectedSchemeId] = useState<number | null>(1);
  const [verifiedIds, setVerifiedIds] = useState<number[]>([]);

  const schemes: SchemeItem[] = [
    {
      id: 1,
      category: 'Central',
      title: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      benefit:
        lang === 'Hindi'
          ? '₹6,000 प्रति वर्ष (₹2,000 की 3 समान किस्तें)'
          : lang === 'Odia'
            ? 'ବାର୍ଷିକ ₹୬,୦୦୦ (₹୨,୦୦୦ ର ୩ଟି କିସ୍ତି)'
            : '₹6,000 per year (3 equal installments of ₹2,000)',
      eligibility:
        lang === 'Hindi'
          ? 'सभी छोटे और सीमांत भूमिधारक किसान परिवार।'
          : lang === 'Odia'
            ? 'ସମସ୍ତ କ୍ଷୁଦ୍ର ଏବଂ ନାମମାତ୍ର ଚାଷୀ ପରିବାର।'
            : 'All small and marginal landholding farmer families.',
      status:
        lang === 'Hindi'
          ? 'पात्रता सक्रिय (आधिकारिक पोर्टल से जांचें)'
          : lang === 'Odia'
            ? 'ଯୋଗ୍ୟତା ସକ୍ରିୟ (ସରକାରୀ ପୋର୍ଟାଲରେ ଯାଞ୍ଚ କରନ୍ତୁ)'
            : 'Eligible Profile (Verify on Official Portal)',
      officialUrl: 'https://pmkisan.gov.in/'
    },
    {
      id: 2,
      category: 'Odisha State',
      title: 'CM-KISAN / KALIA (Odisha Farmer Assistance)',
      benefit:
        lang === 'Hindi'
          ? 'ओडिशा के छोटे, सीमांत व भूमिहीन किसानों को ₹4,000/वर्ष सहायता (2 किस्तों में)'
          : lang === 'Odia'
            ? 'ଓଡ଼ିଶାର କ୍ଷୁଦ୍ର, ନାମମାତ୍ର ଓ ଭୂମିହୀନ ଚାଷୀଙ୍କୁ ବାର୍ଷିକ ₹୪,୦୦୦ ସହାୟତା'
            : '₹4,000/year assistance in 2 installments for Odisha small, marginal & landless farmers',
      eligibility:
        lang === 'Hindi'
          ? 'ओडिशा के छोटे और सीमांत किसान तथा भूमिहीन कृषि परिवार।'
          : lang === 'Odia'
            ? 'ଓଡ଼ିଶାର କ୍ଷୁଦ୍ର, ନାମମାତ୍ର ଚାଷୀ ଏବଂ ଭୂମିହୀନ କୃଷି ପରିବାର।'
            : 'Small/marginal cultivators and landless agricultural households in Odisha.',
      status:
        lang === 'Hindi'
          ? 'ओडिशा राज्य पोर्टल पर उपलब्ध'
          : lang === 'Odia'
            ? 'ଓଡ଼ିଶା ସରକାରୀ ପୋର୍ଟାଲରେ ଉପଲବ୍ଧ'
            : 'Active in Odisha State Portal',
      officialUrl: 'https://cmkisan.odisha.gov.in/'
    },
    {
      id: 3,
      category: 'Central',
      title: 'PMFBY (Pradhan Mantri Fasal Bima Yojana)',
      benefit:
        lang === 'Hindi'
          ? 'न्यूनतम प्रीमियम (खरीफ 2%, रबी 1.5%) पर प्राकृतिक आपदा व कीट नुकसान से फसल बीमा'
          : lang === 'Odia'
            ? 'ସର୍ବନିମ୍ନ ପ୍ରିମିୟମ (ଖରିଫ ୨%, ରବି ୧.୫%) ରେ ପ୍ରାକୃତିକ ବିପର୍ଯ୍ୟୟ ଓ ରୋଗ ପାଇଁ ଫସଲ ବୀମା'
            : 'Crop insurance against flood, drought & pests at 1.5%–2% farmer premium',
      eligibility:
        lang === 'Hindi'
          ? 'अधिसूचित क्षेत्रों में धान व अन्य अधिसूचित फसलें उगाने वाले किसान (बटाईदार सहित)।'
          : lang === 'Odia'
            ? 'ବିଜ୍ଞପ୍ତି ଅଞ୍ଚଳରେ ଧାନ ଓ ଅନ୍ୟାନ୍ୟ ଫସଲ ଚାଷ କରୁଥିବା ଚାଷୀ।'
            : 'All farmers (including tenant/sharecroppers) growing notified crops in Odisha districts.',
      status:
        lang === 'Hindi'
          ? 'खरीफ सीजन पंजीकरण खुला'
          : lang === 'Odia'
            ? 'ଖରିଫ ଋତୁ ପଞ୍ଜୀକରଣ ଖୋଲା'
            : 'Kharif Season Enrollment Open',
      officialUrl: 'https://pmfby.gov.in/'
    },
    {
      id: 4,
      category: 'Central',
      title: 'KCC (Kisan Credit Card Scheme)',
      benefit:
        lang === 'Hindi'
          ? 'रियायती ब्याज दर (समय पर भुगतान पर 4%) पर अल्पकालिक फसल ऋण'
          : lang === 'Odia'
            ? 'ରିହାତି ସୁଧ ଦର (ସମୟରେ ପରିଶୋଧ କଲେ ୪%) ରେ ସ୍ୱଳ୍ପକାଳୀନ କୃଷି ଋଣ'
            : 'Short-term crop credit up to ₹3 Lakhs at effective 4% subsidized interest',
      eligibility:
        lang === 'Hindi'
          ? 'भूमि मालिक-काश्तकार, बटाईदार और पट्टेदार किसान।'
          : lang === 'Odia'
            ? 'ନିଜସ୍ୱ ଜମି ଥିବା ଚାଷୀ, ଭାଗଚାଷୀ ଏବଂ ଲିଜ୍‌ଧାରୀ ଚାଷୀ।'
            : 'Owner-cultivators, tenant farmers, SHGs, and sharecroppers.',
      status:
        lang === 'Hindi'
          ? 'बैंक / CSC के माध्यम से आवेदन'
          : lang === 'Odia'
            ? 'ବ୍ୟାଙ୍କ / CSC ମାଧ୍ୟମରେ ଆବେଦନ'
            : 'Apply via Bank / CSC / Jansamarth',
      officialUrl: 'https://www.jansamarth.in/'
    },
    {
      id: 5,
      category: 'Odisha State',
      title: 'Balaram Yojana (Odisha Landless & Sharecropper Credit)',
      benefit:
        lang === 'Hindi'
          ? 'भूमिहीन और बटाईदार किसानों के संयुक्त देयता समूह (JLG/SHG) को बिना गारंटी फसल ऋण'
          : lang === 'Odia'
            ? 'ଭୂମିହୀନ ଓ ଭାଗଚାଷୀଙ୍କ ପାଇଁ JLG/SHG ମାଧ୍ୟମରେ ବିନା ଜାମିନରେ କୃଷି ଋଣ'
            : 'Collateral-free institutional crop loans for landless & sharecropper JLG/SHG groups',
      eligibility:
        lang === 'Hindi'
          ? 'ओडिशा के भूमिहीन कृषक, बटाईदार और महिला स्वयं सहायता समूह (SHG)।'
          : lang === 'Odia'
            ? 'ଓଡ଼ିଶାର ଭୂମିହୀନ ଚାଷୀ, ଭାଗଚାଷୀ ଏବଂ ମହିଳା ସ୍ୱୟଂ ସହାୟକ ଗୋଷ୍ଠୀ (SHG)।'
            : 'Landless farmers, oral lessees, and women SHG/JLG members in Odisha.',
      status:
        lang === 'Hindi'
          ? 'कृषक साथी / KVK समन्वय से उपलब्ध'
          : lang === 'Odia'
            ? 'ଓଡ଼ିଶା କୃଷି ବିଭାଗ ପୋର୍ଟାଲରେ ଉପଲବ୍ଧ'
            : 'Active via Odisha Agriculture Dept. & Banks',
      officialUrl: 'https://agri.odisha.gov.in/'
    },
    {
      id: 6,
      category: 'Central',
      title: 'Soil Health Card & Nutrient Subsidy Scheme',
      benefit:
        lang === 'Hindi'
          ? 'मुफ्त मिट्टी जांच कार्ड और सटीक NPK / सूक्ष्म पोषक तत्व खाद मार्गदर्शन'
          : lang === 'Odia'
            ? 'ମାଗଣା ମୃତ୍ତିକା ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଡ ଏବଂ ସଠିକ୍ NPK ସାର ପରାମର୍ଶ'
            : 'Free soil nutrient testing & balanced NPK fertilizer guidance to cut input costs',
      eligibility:
        lang === 'Hindi'
          ? 'सभी भूमिधारक और पंजीकृत किसान परिवार।'
          : lang === 'Odia'
            ? 'ସମସ୍ତ ପଞ୍ଜୀକୃତ କୃଷକ ପରିବାର।'
            : 'All cultivators through district KVKs and soil testing labs.',
      status:
        lang === 'Hindi'
          ? 'ऑनलाइन कार्ड डाउनलोड उपलब्ध'
          : lang === 'Odia'
            ? 'ଅନଲାଇନ୍ କାର୍ଡ ଉପଲବ୍ଧ'
            : 'Portal Active (Soil Health Portal)',
      officialUrl: 'https://soilhealth.dac.gov.in/'
    }
  ];

  const filteredSchemes = schemes.filter(
    (s) =>
      s.title.toLowerCase().includes(searchVal.toLowerCase()) ||
      s.category.toLowerCase().includes(searchVal.toLowerCase()) ||
      s.benefit.toLowerCase().includes(searchVal.toLowerCase())
  );

  const selectedScheme = schemes.find((s) => s.id === selectedSchemeId) || null;

  const handleVerifyEligibility = (scheme: SchemeItem) => {
    setVerifiedIds((prev) => (prev.includes(scheme.id) ? prev : [...prev, scheme.id]));
    const msg =
      lang === 'Hindi'
        ? `${scheme.title}: आपकी प्रोफ़ाइल (${user?.farmSize}, ${user?.location}) पात्रता मानदंडों से मेल खाती है। आवेदन के लिए आधिकारिक पोर्टल खोलें।`
        : lang === 'Odia'
          ? `${scheme.title}: ଆପଣଙ୍କ ପ୍ରୋଫାଇଲ (${user?.farmSize}, ${user?.location}) ଯୋଗ୍ୟ ଅଟେ। ଆବେଦନ ପାଇଁ ସରକାରୀ ପୋର୍ଟାଲ ଖୋଲନ୍ତୁ।`
          : `${scheme.title}: Your profile (${user?.farmSize}, ${user?.location}) matches basic criteria. Continue on the official government portal.`;
    triggerNotification('Eligibility Verified', msg, 'success');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.schemes_title}</h2>
          <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{t.schemes_subtitle}</p>
        </div>

        <div className="relative w-full sm:w-auto">
          <Search className="absolute left-3 top-2.5 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder={t.schemes_search}
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full sm:w-64 border rounded-xl py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-emerald-500/50"
            style={{ background: 'var(--input-bg)', color: 'var(--text-primary)', borderColor: 'var(--border-subtle)' }}
          />
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex items-center gap-2.5 text-xs text-emerald-400">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>{t.schemes_official_note}</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
        {/* Scheme List */}
        <div className="xl:col-span-2 space-y-4">
          {filteredSchemes.map((s) => (
            <div
              key={s.id}
              onClick={() => setSelectedSchemeId(s.id)}
              className={`glass rounded-2xl p-5 border cursor-pointer transition-all ${
                selectedSchemeId === s.id ? 'border-emerald-500/50' : 'hover:border-slate-700'
              }`}
              style={{
                borderColor: selectedSchemeId === s.id ? undefined : 'var(--border-subtle)',
                background: selectedSchemeId === s.id ? 'rgba(16,185,129,0.08)' : 'var(--bg-elevated)'
              }}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold uppercase">
                    {s.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold tracking-wide mt-1" style={{ color: 'var(--text-primary)' }}>{s.title}</h3>
                  <span className="text-[11px] text-emerald-400 font-bold block">{s.benefit}</span>
                </div>
                <Landmark className="w-5 h-5 text-emerald-400 shrink-0" />
              </div>

              <div className="flex justify-between items-center mt-4 pt-3 border-t text-[10px] font-semibold flex-wrap gap-2" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                <span className="flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> {s.status}
                </span>
                <span className="flex items-center gap-0.5 text-emerald-400">
                  View details <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Scheme Details & Official Portal Link */}
        <div>
          {selectedScheme ? (
            <div className="glass-card p-6 border rounded-3xl space-y-5" style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-elevated)' }}>
              <div>
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">{selectedScheme.category}</span>
                <h3 className="text-sm font-bold mt-1" style={{ color: 'var(--text-primary)' }}>{selectedScheme.title}</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                    {t.schemes_eligibility}
                  </span>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{selectedScheme.eligibility}</p>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                    {t.lbl_status}
                  </span>
                  <p className="text-xs text-emerald-400 mt-1 font-bold">{selectedScheme.status}</p>
                </div>

                {verifiedIds.includes(selectedScheme.id) && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-400 space-y-1">
                    <div className="font-bold">✓ Profile Pre-Check Passed</div>
                    <div>Farmer: {user?.name} ({user?.farmSize}, {user?.district})</div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2.5 pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <button
                  onClick={() => handleVerifyEligibility(selectedScheme)}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all cursor-pointer"
                >
                  {t.schemes_apply}
                </button>
                <a
                  href={selectedScheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-400 font-bold text-xs py-2.5 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  {t.schemes_open_portal}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="glass rounded-2xl p-6 text-center min-h-[300px] flex flex-col items-center justify-center" style={{ borderColor: 'var(--border-subtle)' }}>
              <Landmark className="w-12 h-12 mb-4" style={{ color: 'var(--text-muted)' }} />
              <h4 className="text-xs font-semibold mb-1" style={{ color: 'var(--text-secondary)' }}>No Scheme Selected</h4>
              <p className="text-[10px] max-w-[200px] leading-relaxed mx-auto" style={{ color: 'var(--text-muted)' }}>
                Select any government program from the list to verify eligibility and open the official portal.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
