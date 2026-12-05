import React, { useState } from 'react';
import {
  Upload,
  Volume2,
  Download,
  AlertTriangle,
  XCircle,
  Leaf,
  Eye,
  Sparkles,
  UserCheck,
  CheckCircle2,
  Sprout,
  CloudSun
} from 'lucide-react';
import { useApp, type Language } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import {
  requestDiseaseAnalysis,
  type DiseaseDiagnosisData,
  type DiseaseValidationData,
  type SampleLeafType
} from '../services/aiClient';
import { speakText } from '../utils/speech';
import { downloadStructuredPdfDocument } from '../utils/pdfReport';

interface RejectionReason {
  title: string;
  reasons: string[];
  detectedObject?: string;
}

interface DiseaseResult extends DiseaseDiagnosisData {
  isValid: true;
}

type AnalysisState =
  | { status: 'idle' }
  | { status: 'analyzing'; stage: 'validating' | 'diagnosing' }
  | { status: 'rejected'; rejection: RejectionReason }
  | { status: 'uncertain'; message: string }
  | { status: 'success'; result: DiseaseResult; mode: 'live' | 'demo' }
  | { status: 'error'; message: string };

async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const raw = reader.result as string;
      resolve(raw.split(',')[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function generateSampleLeafSvgDataUrl(kind: SampleLeafType): string {
  const svg =
    kind === 'invalid'
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#e2e8f0"/><circle cx="160" cy="100" r="45" fill="#64748b"/><text x="160" y="175" text-anchor="middle" fill="#1e293b" font-size="13" font-family="sans-serif">Non-Crop Test Sample</text></svg>`
      : kind === 'low_confidence'
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#f1f5f9"/><path d="M80 140 Q160 40 245 75 Q195 145 80 140 Z" fill="#65a30d" opacity="0.45"/><text x="160" y="180" text-anchor="middle" fill="#92400e" font-size="12" font-family="sans-serif">Blurry Leaf Sample (&lt;70%)</text></svg>`
        : kind === 'healthy'
          ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#ecfdf5"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#16a34a" stroke="#15803d" stroke-width="2"/><line x1="65" y1="145" x2="245" y2="68" stroke="#bbf7d0" stroke-width="2"/><text x="160" y="185" text-anchor="middle" fill="#14532d" font-size="12" font-family="sans-serif">Healthy Paddy Leaf Sample</text></svg>`
          : kind === 'rice_blast'
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#fef2f2"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#4d7c0f" stroke="#3f6212" stroke-width="2"/><ellipse cx="145" cy="95" rx="16" ry="7" fill="#9ca3af" stroke="#7f1d1d" stroke-width="2.5"/><ellipse cx="195" cy="78" rx="14" ry="6" fill="#9ca3af" stroke="#7f1d1d" stroke-width="2.5"/><text x="160" y="185" text-anchor="middle" fill="#991b1b" font-size="12" font-family="sans-serif">Paddy Leaf Blast Sample</text></svg>`
            : kind === 'bacterial_blight'
              ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#fefce8"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#65a30d" stroke="#ca8a04" stroke-width="3"/><path d="M100 120 Q160 65 245 72" fill="none" stroke="#fef08a" stroke-width="5"/><text x="160" y="185" text-anchor="middle" fill="#854d0e" font-size="12" font-family="sans-serif">Bacterial Leaf Blight Sample</text></svg>`
              : `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#f7fee7"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#4d7c0f" stroke="#3f6212" stroke-width="2"/><circle cx="145" cy="95" r="8" fill="#78350f" stroke="#facc15" stroke-width="2"/><circle cx="185" cy="82" r="10" fill="#78350f" stroke="#facc15" stroke-width="2"/><circle cx="125" cy="115" r="6" fill="#78350f" stroke="#facc15" stroke-width="1.5"/><text x="160" y="185" text-anchor="middle" fill="#365314" font-size="12" font-family="sans-serif">Paddy Brown Spot Leaf Sample</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const SAMPLE_CARDS: Array<{
  type: SampleLeafType;
  label: string;
  tag: string;
  badgeClass: string;
}> = [
  { type: 'rice_blast', label: 'Paddy — Leaf Blast', tag: 'Urgent · 93%', badgeClass: 'bg-red-500/15 text-red-700 dark:text-red-300' },
  { type: 'brown_spot', label: 'Paddy — Brown Spot', tag: 'Medium · 91%', badgeClass: 'bg-amber-500/15 text-amber-800 dark:text-amber-300' },
  { type: 'bacterial_blight', label: 'Paddy — Leaf Blight', tag: 'High · 88%', badgeClass: 'bg-orange-500/15 text-orange-800 dark:text-orange-300' },
  { type: 'healthy', label: 'Paddy — Healthy Leaf', tag: 'Healthy · 95%', badgeClass: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300' },
  { type: 'low_confidence', label: 'Blurry Leaf Test', tag: '<70% -> KVK', badgeClass: 'bg-slate-500/15 text-slate-700 dark:text-slate-300' },
  { type: 'invalid', label: 'Wrong Photo Test', tag: 'Not a Leaf', badgeClass: 'bg-slate-500/15 text-slate-700 dark:text-slate-300' }
];

export const DiseaseDetection: React.FC = () => {
  const { user, language, locationDetails, sensors, addDiseaseRecord, triggerNotification } = useApp();
  const activeLang: Language = language;
  const t = useTranslations(activeLang);

  const [state, setState] = useState<AnalysisState>({ status: 'idle' });
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [focusNote, setFocusNote] = useState<string | null>(null);
  const [kvkEscalated, setKvkEscalated] = useState(false);
  const [odiaVoiceWarning, setOdiaVoiceWarning] = useState(false);

  const activeStep = state.status === 'idle' ? 1 : state.status === 'analyzing' ? 2 : 3;

  const resetState = () => {
    setState({ status: 'idle' });
    setFilePreview(null);
    setFileName(null);
    setFocusNote(null);
    setKvkEscalated(false);
    setOdiaVoiceWarning(false);
    const input = document.getElementById('leaf-upload-input') as HTMLInputElement;
    if (input) input.value = '';
  };

  const runValidationAndDiagnosis = async (params: {
    base64?: string;
    mimeType?: string;
    previewUrl: string;
    sampleType?: SampleLeafType;
  }) => {
    setKvkEscalated(false);
    setOdiaVoiceWarning(false);
    setFocusNote(null);
    setState({ status: 'analyzing', stage: 'validating' });

    const farmContext = {
      cropType: user?.cropType,
      district: locationDetails?.district || user?.district,
      state: locationDetails?.state,
      moisture: sensors.moisture,
      temperature: sensors.temperature,
      humidity: sensors.humidity
    };

    const stage1Res = await requestDiseaseAnalysis<DiseaseValidationData>({
      stage: 'validate',
      imageBase64: params.base64,
      mimeType: params.mimeType,
      language: activeLang,
      farmContext,
      sampleType: params.sampleType
    });

    if (stage1Res.unavailable || !stage1Res.data) {
      setState({
        status: 'error',
        message: stage1Res.reason || 'Live image check is unavailable offline. Please check internet connection or consult your KVK officer.'
      });
      return;
    }

    const stage1 = stage1Res.data;
    // Allow low-end smartphone photos (multiple leaves / mild blur) whenever plant leaf evidence exists
    const isValid =
      stage1.isPlant === true &&
      stage1.isCropLeaf === true &&
      stage1.isClearlyVisible === true;

    if (!isValid) {
      const reasons: string[] = [];
      if (!stage1.isPlant) reasons.push('No plant leaf was found in this photo.');
      else if (!stage1.isCropLeaf) reasons.push('Photo does not look like a crop leaf.');
      if (!stage1.isClearlyVisible) reasons.push('Photo is too dark or blurry to see leaf surface.');
      if (stage1.rejectionReasons?.length) {
        stage1.rejectionReasons.forEach((r) => {
          if (!reasons.includes(r)) reasons.push(r);
        });
      }

      setState({
        status: 'rejected',
        rejection: {
          title: 'Could Not Read Crop Leaf Photo',
          reasons,
          detectedObject: stage1.detectedObject || 'Other photo'
        }
      });
      triggerNotification('Photo Check', 'Please upload a clearer photo of a crop leaf.', 'warning');
      return;
    }

    if (stage1.focusRegion || stage1.singleLeaf === false || stage1.imageQualityNote) {
      const noteParts = [
        stage1.focusRegion ? `Focused on: ${stage1.focusRegion}` : '',
        stage1.singleLeaf === false ? 'Multi-leaf framing detected — analyzed visible leaf region.' : '',
        stage1.imageQualityNote || ''
      ].filter(Boolean);
      if (noteParts.length > 0) setFocusNote(noteParts.join(' · '));
    }

    setState({ status: 'analyzing', stage: 'diagnosing' });

    const stage2Res = await requestDiseaseAnalysis<DiseaseDiagnosisData>({
      stage: 'diagnose',
      imageBase64: params.base64,
      mimeType: params.mimeType,
      language: activeLang,
      farmContext,
      sampleType: params.sampleType
    });

    if (stage2Res.unavailable || !stage2Res.data) {
      setState({
        status: 'error',
        message: stage2Res.reason || 'Could not complete live leaf diagnosis right now. Please try again when online.'
      });
      return;
    }

    const stage2 = stage2Res.data;
    if ((stage2.confidence ?? 0) < 70) {
      setState({
        status: 'uncertain',
        message: stage2.explanation || 'Photo evidence is not strong enough to be sure. Please take a sharper photo or ask a KVK officer.'
      });
      return;
    }

    const result: DiseaseResult = {
      isValid: true,
      crop: stage2.crop || 'Paddy',
      diseaseName: stage2.diseaseName || 'Unknown Issue',
      confidence: stage2.confidence,
      severity: stage2.severity || 'Low',
      explanation: stage2.explanation || '',
      treatment: stage2.treatment || '',
      recommendation: stage2.recommendation || '',
      prevention: stage2.prevention || '',
      weatherImpact: stage2.weatherImpact || ''
    };

    setState({ status: 'success', result, mode: stage2Res.mode === 'live' ? 'live' : 'demo' });

    addDiseaseRecord({
      crop: result.crop,
      diseaseName: result.diseaseName,
      confidence: result.confidence,
      cause: result.explanation,
      treatment: result.treatment,
      prevention: result.prevention,
      weatherImpact: result.weatherImpact,
      imageUrl: params.previewUrl
    });

    triggerNotification('Leaf Check Complete', `${result.diseaseName} (${result.confidence}% sure).`, 'success');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const MAX_SIZE = 8 * 1024 * 1024;
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

    if (!ALLOWED_TYPES.includes(file.type)) {
      setState({
        status: 'rejected',
        rejection: {
          title: 'Unsupported File',
          reasons: ['Please choose a JPG, PNG, or WebP photo.'],
          detectedObject: 'Not a photo'
        }
      });
      return;
    }

    if (file.size > MAX_SIZE) {
      setState({
        status: 'rejected',
        rejection: {
          title: 'Photo Too Large',
          reasons: ['Please pick a photo smaller than 8 MB.'],
          detectedObject: 'Large file'
        }
      });
      return;
    }

    setFileName(file.name);
    const objectUrl = URL.createObjectURL(file);
    setFilePreview(objectUrl);

    try {
      const base64 = await fileToBase64(file);
      await runValidationAndDiagnosis({ base64, mimeType: file.type, previewUrl: objectUrl });
    } catch {
      setState({ status: 'error', message: 'Could not read that photo. Please try again.' });
    }
  };

  const handleRunSample = async (sampleType: SampleLeafType, label: string) => {
    const previewUrl = generateSampleLeafSvgDataUrl(sampleType);
    setFileName(label);
    setFilePreview(previewUrl);
    await runValidationAndDiagnosis({ previewUrl, sampleType });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void handleFileUpload({ target: { files: [file] } } as any);
    }
  };

  const handleVoiceExplain = async (result: DiseaseResult) => {
    const text =
      activeLang === 'Hindi'
        ? `जांच पूरी हुई। फसल: ${result.crop}। समस्या: ${result.diseaseName}। ${result.explanation} उपाय: ${result.treatment}`
        : activeLang === 'Odia'
          ? `ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ ହେଲା। ଫସଲ: ${result.crop}। ରୋଗ: ${result.diseaseName}। ${result.explanation} ଉପଚାର: ${result.treatment}`
          : `Check complete. Crop: ${result.crop}. Issue: ${result.diseaseName}. ${result.explanation} Care: ${result.treatment}`;

    const res = await speakText(text, activeLang);
    if (!res.spoken && res.reason === 'odia_voice_unavailable') {
      setOdiaVoiceWarning(true);
    } else {
      setOdiaVoiceWarning(false);
    }
  };

  const handleEscalateKvk = (summaryLabel: string) => {
    setKvkEscalated(true);
    triggerNotification(
      'Sent to KVK Expert',
      `Sent ${summaryLabel} to your local KVK officer for advice.`,
      'info'
    );
  };

  const handleDownloadReport = (result: DiseaseResult) => {
    const severityTone: 'green' | 'amber' | 'red' =
      result.severity === 'High' ? 'red' : result.severity === 'Medium' ? 'amber' : 'green';

    downloadStructuredPdfDocument({
      fileName: `KisanAlert_Leaf_${result.crop.replace(/[^a-zA-Z0-9]+/g, '_')}.pdf`,
      title: 'CROP LEAF CARE ADVICE',
      subtitle: `Generated on ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}`,
      badge: {
        text: `${result.severity} Risk  ·  ${result.confidence}% Confidence`,
        tone: severityTone
      },
      meta: [
        { label: 'Farmer Name', value: user?.name || 'Farmer' },
        { label: 'Location', value: locationDetails?.display || user?.location || 'India' },
        { label: 'Crop', value: result.crop },
        { label: 'Detected Issue', value: result.diseaseName }
      ],
      sections: [
        { heading: '1. What Was Seen', body: result.explanation },
        { heading: '2. Care & Spray / Treatment', body: result.treatment, tone: 'green' },
        { heading: '3. Fertilizer Advice', body: result.recommendation },
        { heading: '4. How To Prevent Next Time', body: result.prevention },
        { heading: '5. Weather Note', body: result.weatherImpact, tone: 'amber' }
      ],
      footerNote:
        'Advisory prepared by Kisan Alert 360°. Please consult your nearest KVK expert before applying chemical sprays.'
    });
    triggerNotification('PDF Advice Saved', 'Crop leaf advice document downloaded as PDF.', 'success');
  };

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Header + 3-Step Horizontal Diagnostic Stepper */}
      <div className="agri-card p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2"
            style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
          >
            <Leaf className="w-3.5 h-3.5" />
            Leaf Care Studio
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.disease_title}
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.disease_subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {[
            { step: 1, title: '1. Photo / Sample' },
            { step: 2, title: '2. AI Check' },
            { step: 3, title: '3. Care Plan' }
          ].map((item) => {
            const done = activeStep > item.step;
            const current = activeStep === item.step;
            return (
              <div
                key={item.step}
                className="px-3.5 py-2 rounded-2xl border text-xs sm:text-sm font-bold flex items-center gap-1.5"
                style={
                  current
                    ? { background: 'var(--bg-hero)', borderColor: 'var(--bg-hero)', color: '#ffffff' }
                    : done
                      ? { background: 'var(--bg-elevated)', borderColor: 'var(--brand-primary)', color: 'var(--brand-primary)' }
                      : { background: 'var(--bg-base)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }
                }
              >
                {done && <CheckCircle2 className="w-4 h-4" />}
                <span>{item.title}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Split Diagnostic Workbench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Photo Dropzone + Sample Leaf Gallery */}
        <div className="xl:col-span-5 space-y-5">
          <div
            onClick={() => document.getElementById('leaf-upload-input')?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="agri-card p-6 sm:p-8 flex flex-col items-center justify-center border-dashed border-2 transition-all hover:border-emerald-700 cursor-pointer min-h-[240px] text-center"
            style={{ borderColor: 'var(--border-muted)' }}
          >
            <input
              id="leaf-upload-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFileUpload}
            />
            {filePreview ? (
              <img src={filePreview} alt="Selected crop leaf" className="max-h-40 rounded-2xl mb-4 object-contain shadow-sm" />
            ) : (
              <div
                className="w-16 h-16 rounded-3xl flex items-center justify-center mb-4"
                style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
              >
                <Upload className="w-7 h-7" />
              </div>
            )}
            <h3 className="text-base font-extrabold font-display mb-1" style={{ color: 'var(--text-primary)' }}>
              {fileName || t.disease_upload}
            </h3>
            <p className="text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
              JPG, PNG, WebP · Max 8 MB
            </p>
            <span className="agri-pill-btn px-5 py-2.5 text-white text-sm font-bold" style={{ background: 'var(--bg-hero)' }}>
              {t.disease_browse}
            </span>
          </div>

          {/* Photo Quality Tips */}
          <div className="agri-clay p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--brand-primary)' }}>
              <Eye className="w-4 h-4" />
              <span>{t.disease_criteria}</span>
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li>✓ Take a close photo of one single leaf.</li>
              <li>✓ Click in bright daylight so spots are clear.</li>
              <li>✓ If unsure, send the photo to a KVK officer.</li>
            </ul>
          </div>

          {/* Visual Sample Gallery */}
          <div className="agri-card p-5 space-y-3.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--brand-harvest)' }} />
              <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                {t.disease_presets}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {SAMPLE_CARDS.map((card) => (
                <button
                  key={card.type}
                  type="button"
                  onClick={() => void handleRunSample(card.type, card.label)}
                  className="text-left p-2.5 rounded-2xl border transition-all hover:-translate-y-0.5 cursor-pointer flex flex-col gap-2"
                  style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                >
                  <img
                    src={generateSampleLeafSvgDataUrl(card.type)}
                    alt={card.label}
                    className="w-full h-16 object-cover rounded-xl"
                  />
                  <div>
                    <p className="text-xs font-bold leading-tight" style={{ color: 'var(--text-primary)' }}>
                      {card.label}
                    </p>
                    <span className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${card.badgeClass}`}>
                      {card.tag}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: AI Check & Prescription Care Sheet */}
        <div className="xl:col-span-7">
          {state.status === 'idle' && (
            <div className="agri-card p-10 min-h-[440px] flex flex-col items-center justify-center text-center space-y-4">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center"
                style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
              >
                <Leaf className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                {t.disease_awaiting}
              </h3>
              <p className="text-sm sm:text-base max-w-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {t.disease_subtitle}
              </p>
            </div>
          )}

          {state.status === 'analyzing' && (
            <div className="agri-card p-10 min-h-[440px] flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 border-4 border-emerald-700 border-t-transparent rounded-full animate-spin" />
              <h3 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                {state.stage === 'validating' ? 'Checking your leaf photo...' : 'Finding crop issue and care plan...'}
              </h3>
            </div>
          )}

          {state.status === 'rejected' && (
            <div className="agri-card p-8 border-red-500/30 bg-red-500/5 min-h-[420px] flex flex-col items-center justify-center text-center space-y-4">
              <XCircle className="w-14 h-14 text-red-600" />
              <h3 className="text-xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                {state.rejection.title}
              </h3>
              <ul className="space-y-1.5 text-sm text-left max-w-md" style={{ color: 'var(--text-secondary)' }}>
                {state.rejection.reasons.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
              <button
                type="button"
                onClick={resetState}
                className="agri-pill-btn px-6 py-3 text-white text-sm font-bold"
                style={{ background: 'var(--bg-hero)' }}
              >
                {t.disease_new_analysis}
              </button>
            </div>
          )}

          {state.status === 'uncertain' && (
            <div className="agri-card p-8 border-amber-500/30 bg-amber-500/5 min-h-[420px] flex flex-col items-center justify-center text-center space-y-4">
              <AlertTriangle className="w-14 h-14 text-amber-600" />
              <h3 className="text-xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                Photo Not Clear Enough
              </h3>
              <p className="text-sm sm:text-base max-w-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {state.message}
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => handleEscalateKvk('Unclear leaf photo (<70% sure)')}
                  disabled={kvkEscalated}
                  className="agri-pill-btn px-5 py-3 bg-amber-600 hover:bg-amber-700 text-sm font-bold text-white disabled:opacity-60"
                >
                  <UserCheck className="w-4 h-4" />
                  {kvkEscalated ? 'Sent to KVK Expert ✓' : t.disease_escalate_kvk}
                </button>
                <button
                  type="button"
                  onClick={resetState}
                  className="agri-pill-btn px-5 py-3 border text-sm font-bold"
                  style={{ borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  {t.disease_new_analysis}
                </button>
              </div>
            </div>
          )}

          {state.status === 'error' && (
            <div className="agri-card p-8 border-red-500/30 bg-red-500/5 min-h-[420px] flex flex-col items-center justify-center text-center space-y-4">
              <AlertTriangle className="w-12 h-12 text-red-600" />
              <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>{state.message}</p>
              <button
                type="button"
                onClick={resetState}
                className="agri-pill-btn px-6 py-3 text-white text-sm font-bold"
                style={{ background: 'var(--bg-hero)' }}
              >
                {t.disease_new_analysis}
              </button>
            </div>
          )}

          {state.status === 'success' && (
            <div className="agri-card overflow-hidden">
              {/* Top Botanical Banner of Prescription Card */}
              <div
                className="p-6 text-white flex flex-wrap items-center justify-between gap-4"
                style={{ background: 'linear-gradient(135deg, var(--bg-hero) 0%, var(--bg-hero-soft) 100%)' }}
              >
                <div>
                  <span
                    className={`text-xs px-3 py-1 rounded-full font-extrabold uppercase inline-block mb-2 ${
                      state.result.severity === 'High'
                        ? 'bg-red-500 text-white'
                        : state.result.severity === 'Medium'
                          ? 'bg-amber-400 text-slate-900'
                          : 'bg-emerald-300 text-slate-900'
                    }`}
                  >
                    {state.result.severity} Risk
                  </span>
                  <h2 className="text-2xl font-extrabold font-display">{state.result.diseaseName}</h2>
                  <p className="text-xs sm:text-sm text-emerald-100 mt-0.5 flex items-center gap-1.5">
                    <Sprout className="w-4 h-4" /> Crop: {state.result.crop}
                  </p>
                </div>

                <div className="px-5 py-3 rounded-2xl bg-black/25 border border-white/15 text-center">
                  <span className="text-2xl font-extrabold font-display block">{state.result.confidence}%</span>
                  <span className="text-xs text-emerald-100 font-semibold">{t.dash_confidence}</span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {focusNote && (
                  <div className="p-3 rounded-2xl border text-xs font-semibold" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                    {focusNote}
                  </div>
                )}

                {odiaVoiceWarning && (
                  <div className="p-3.5 rounded-2xl border border-amber-300 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200">
                    {t.voice_odia_unavailable}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="agri-clay p-4 space-y-1">
                    <span className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--brand-primary)' }}>
                      What We Found
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {state.result.explanation}
                    </p>
                  </div>

                  <div className="agri-clay p-4 space-y-1">
                    <span className="text-xs font-extrabold uppercase tracking-wide" style={{ color: 'var(--brand-harvest)' }}>
                      What To Spray / Do
                    </span>
                    <p className="text-sm leading-relaxed font-medium" style={{ color: 'var(--text-primary)' }}>
                      {state.result.treatment}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl border" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
                    <span className="text-xs font-extrabold uppercase tracking-wide block mb-1" style={{ color: 'var(--brand-primary)' }}>
                      Fertilizer Care
                    </span>
                    <p className="text-sm font-semibold leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {state.result.recommendation}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl border" style={{ background: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}>
                    <span className="text-xs font-extrabold uppercase tracking-wide block mb-1" style={{ color: 'var(--text-muted)' }}>
                      How To Prevent Next Time
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {state.result.prevention}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-3">
                  <CloudSun className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Weather Note: </strong>
                    {state.result.weatherImpact}
                  </div>
                </div>

                <div className="pt-3 border-t flex gap-2.5 justify-end flex-wrap" style={{ borderColor: 'var(--border-subtle)' }}>
                  <button
                    type="button"
                    onClick={() => void handleVoiceExplain(state.result)}
                    className="agri-pill-btn px-4 py-2.5 text-white text-xs sm:text-sm font-bold"
                    style={{ background: 'var(--bg-hero)' }}
                  >
                    <Volume2 className="w-4 h-4" /> {t.disease_speak}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEscalateKvk(`${state.result.diseaseName} (${state.result.confidence}%)`)}
                    disabled={kvkEscalated}
                    className="agri-pill-btn px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white text-xs sm:text-sm font-bold disabled:opacity-60"
                  >
                    <UserCheck className="w-4 h-4" />
                    {kvkEscalated ? 'Sent to KVK Expert ✓' : t.disease_escalate_kvk}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadReport(state.result)}
                    className="agri-pill-btn px-4 py-2.5 border text-xs sm:text-sm font-bold"
                    style={{ borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                  >
                    <Download className="w-4 h-4" /> {t.disease_download}
                  </button>
                  <button
                    type="button"
                    onClick={resetState}
                    className="agri-pill-btn px-4 py-2.5 border text-xs sm:text-sm font-semibold"
                    style={{ borderColor: 'var(--border-muted)', color: 'var(--text-secondary)' }}
                  >
                    {t.disease_new_analysis}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
