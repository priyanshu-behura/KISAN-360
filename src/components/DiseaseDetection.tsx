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
  UserCheck
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations, type Language } from '../i18n/translations';
import {
  requestDiseaseAnalysis,
  type DiseaseDiagnosisData,
  type DiseaseValidationData,
  type SampleLeafType
} from '../services/aiClient';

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
      ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#1e293b"/><circle cx="160" cy="100" r="45" fill="#64748b"/><text x="160" y="175" text-anchor="middle" fill="#cbd5e1" font-size="13" font-family="sans-serif">Non-Crop Test Sample</text></svg>`
      : kind === 'low_confidence'
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#0f172a"/><path d="M80 140 Q160 40 245 75 Q195 145 80 140 Z" fill="#3f6212" opacity="0.45"/><text x="160" y="180" text-anchor="middle" fill="#fcd34d" font-size="12" font-family="sans-serif">Blurry Low-Light Leaf Sample (&lt;70%)</text></svg>`
        : kind === 'healthy'
          ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#052e16"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#16a34a" stroke="#4ade80" stroke-width="2"/><line x1="65" y1="145" x2="245" y2="68" stroke="#86efac" stroke-width="2"/><text x="160" y="185" text-anchor="middle" fill="#bbf7d0" font-size="12" font-family="sans-serif">Healthy Paddy Leaf Sample</text></svg>`
          : kind === 'rice_blast'
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#1c0d10"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#4d7c0f" stroke="#84cc16" stroke-width="2"/><ellipse cx="145" cy="95" rx="16" ry="7" fill="#9ca3af" stroke="#7f1d1d" stroke-width="2.5"/><ellipse cx="195" cy="78" rx="14" ry="6" fill="#9ca3af" stroke="#7f1d1d" stroke-width="2.5"/><text x="160" y="185" text-anchor="middle" fill="#fca5a5" font-size="12" font-family="sans-serif">Paddy Leaf Blast Sample (High Risk)</text></svg>`
            : kind === 'bacterial_blight'
              ? `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#1a1608"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#65a30d" stroke="#facc15" stroke-width="3"/><path d="M100 120 Q160 65 245 72" fill="none" stroke="#fef08a" stroke-width="5"/><text x="160" y="185" text-anchor="middle" fill="#fde047" font-size="12" font-family="sans-serif">Bacterial Leaf Blight Sample</text></svg>`
              : `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" fill="#0c1a12"/><path d="M60 150 Q160 20 260 60 Q200 160 60 150 Z" fill="#4d7c0f" stroke="#84cc16" stroke-width="2"/><circle cx="145" cy="95" r="8" fill="#78350f" stroke="#facc15" stroke-width="2"/><circle cx="185" cy="82" r="10" fill="#78350f" stroke="#facc15" stroke-width="2"/><circle cx="125" cy="115" r="6" fill="#78350f" stroke="#facc15" stroke-width="1.5"/><text x="160" y="185" text-anchor="middle" fill="#fde68a" font-size="12" font-family="sans-serif">Paddy Brown Spot Leaf Sample</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const DiseaseDetection: React.FC = () => {
  const { user, sensors, addDiseaseRecord, triggerNotification } = useApp();
  const activeLang: Language = user?.language || 'English';
  const t = useTranslations(activeLang);

  const [state, setState] = useState<AnalysisState>({ status: 'idle' });
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [kvkEscalated, setKvkEscalated] = useState(false);

  const resetState = () => {
    setState({ status: 'idle' });
    setFilePreview(null);
    setFileName(null);
    setKvkEscalated(false);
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
    setState({ status: 'analyzing', stage: 'validating' });

    const farmContext = {
      cropType: user?.cropType,
      district: user?.district,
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

    const stage1 = stage1Res.data;
    const isValid =
      stage1.isPlant === true &&
      stage1.isCropLeaf === true &&
      stage1.isClearlyVisible === true &&
      stage1.singleLeaf !== false;

    if (!isValid) {
      const reasons: string[] = [];
      if (!stage1.isPlant) reasons.push('No plant detected in this image.');
      else if (!stage1.isCropLeaf) reasons.push('No crop leaf detected (a plant was found, but not a crop leaf).');
      if (!stage1.isClearlyVisible) reasons.push('Image is too blurry, dark, or overexposed for reliable analysis.');
      if (stage1.singleLeaf === false) reasons.push('Multiple leaves detected. Please photograph a single leaf in close-up.');
      if (stage1.rejectionReasons?.length) {
        stage1.rejectionReasons.forEach((r) => {
          if (!reasons.includes(r)) reasons.push(r);
        });
      }
      if (!reasons.length) reasons.push('The image does not contain a valid, clearly visible crop leaf.');

      setState({
        status: 'rejected',
        rejection: {
          title: 'Invalid Image Detected',
          reasons,
          detectedObject: stage1.detectedObject || 'Unknown object'
        }
      });
      triggerNotification('Image Rejected', `Detected: ${stage1.detectedObject || 'non-plant object'}`, 'warning');
      return;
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

    const stage2 = stage2Res.data;
    if ((stage2.confidence ?? 0) < 70) {
      setState({
        status: 'uncertain',
        message: stage2.explanation || 'Unable to confidently identify this disease. Please upload a clearer image or escalate to a KVK officer.'
      });
      return;
    }

    const result: DiseaseResult = {
      isValid: true,
      crop: stage2.crop || 'Rice (Basmati)',
      diseaseName: stage2.diseaseName || 'Unknown Disease',
      confidence: stage2.confidence,
      severity: stage2.severity || 'Low',
      explanation: stage2.explanation || '',
      treatment: stage2.treatment || '',
      recommendation: stage2.recommendation || '',
      prevention: stage2.prevention || '',
      weatherImpact: stage2.weatherImpact || ''
    };

    setState({ status: 'success', result, mode: stage2Res.mode });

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

    triggerNotification(
      'Analysis Complete',
      `Diagnosed ${result.diseaseName} in ${result.crop} (${result.confidence}% confidence).`,
      'success'
    );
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
          title: 'Unsupported File Format',
          reasons: ['Only JPG, PNG and WebP images are accepted.'],
          detectedObject: 'Non-image file'
        }
      });
      return;
    }

    if (file.size > MAX_SIZE) {
      setState({
        status: 'rejected',
        rejection: {
          title: 'File Too Large',
          reasons: ['Image must be smaller than 8 MB.'],
          detectedObject: 'Oversized file'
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
      setState({ status: 'error', message: 'Failed to process the uploaded image. Please try again.' });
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
    e.currentTarget.classList.remove('border-emerald-500');
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileUpload({ target: { files: [file] } } as any);
    }
  };

  const handleVoiceExplain = (result: DiseaseResult) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const text =
      activeLang === 'Hindi'
        ? `जांच पूरी हुई। फसल: ${result.crop}। रोग: ${result.diseaseName}। सटीकता: ${result.confidence} प्रतिशत। ${result.explanation}`
        : activeLang === 'Odia'
          ? `ଯାଞ୍ଚ ସମ୍ପୂର୍ଣ୍ଣ ହେଲା। ଫସଲ: ${result.crop}। ରୋଗ: ${result.diseaseName}। ସଠିକତା: ${result.confidence} ପ୍ରତିଶତ। ${result.explanation}`
          : `Diagnosis complete. Crop: ${result.crop}. Disease: ${result.diseaseName}. Confidence: ${result.confidence} percent. Severity: ${result.severity}. ${result.explanation}`;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = activeLang === 'Hindi' ? 'hi-IN' : activeLang === 'Odia' ? 'or-IN' : 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  const handleEscalateKvk = (summaryLabel: string) => {
    setKvkEscalated(true);
    triggerNotification(
      'Escalated to KVK Officer',
      `Sent ${summaryLabel} from ${user?.district || 'Bhadrak'} to Krishi Vigyan Kendra (KVK) specialist for verified review.`,
      'info'
    );
  };

  const handleDownloadReport = (result: DiseaseResult) => {
    const content = `
========================================
KISAN ALERT 360° - CROP DISEASE REPORT
========================================
Date       : ${new Date().toLocaleDateString()}
Report ID  : KA-${Math.floor(Math.random() * 90000) + 10000}

Crop       : ${result.crop}
Disease    : ${result.diseaseName}
Confidence : ${result.confidence}%
Severity   : ${result.severity}

EXPLANATION
-----------
${result.explanation}

FERTILIZERS & PESTICIDES
------------------------
${result.recommendation}

TREATMENT PLAN
--------------
${result.treatment}

PREVENTION
----------
${result.prevention}

WEATHER IMPACT
--------------
${result.weatherImpact}
========================================
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KisanAlert_Report_${result.crop.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    triggerNotification('Report Downloaded', 'Disease report saved successfully.', 'success');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      <div>
        <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{t.disease_title}</h2>
        <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{t.disease_subtitle}</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 lg:gap-8">
        <div className="xl:col-span-2 space-y-5">
          <div
            onClick={() => document.getElementById('leaf-upload-input')?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              e.currentTarget.classList.add('border-emerald-500');
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              e.currentTarget.classList.remove('border-emerald-500');
            }}
            onDrop={handleDrop}
            className="glass rounded-2xl p-6 flex flex-col items-center justify-center border-dashed border-2 border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer min-h-[200px]"
          >
            <input
              id="leaf-upload-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handleFileUpload}
            />
            {filePreview ? (
              <img src={filePreview} alt="preview" className="max-h-36 rounded-xl mb-3 object-contain" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                <Upload className="w-6 h-6 text-slate-400" />
              </div>
            )}
            <h4 className="text-sm font-semibold text-center mb-1" style={{ color: 'var(--text-primary)' }}>
              {fileName || t.disease_upload}
            </h4>
            <p className="text-xs text-slate-500 mb-4 text-center">JPG, PNG, WebP · Max 8 MB</p>
            <span className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition-colors">
              {t.disease_browse}
            </span>
          </div>

          {/* Rich Demo Sample Leaf Tester */}
          <div className="glass rounded-2xl p-4 space-y-3 border border-slate-800/60">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                {t.disease_presets}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
              <button
                onClick={() => handleRunSample('rice_blast', 'sample_paddy_rice_blast.jpg')}
                className="text-left px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-colors cursor-pointer"
              >
                Paddy — Rice Leaf Blast (High Risk · 93%)
              </button>
              <button
                onClick={() => handleRunSample('brown_spot', 'sample_paddy_brown_spot.jpg')}
                className="text-left px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                Paddy — Brown Spot (Medium · 91%)
              </button>
              <button
                onClick={() => handleRunSample('bacterial_blight', 'sample_paddy_bacterial_blight.jpg')}
                className="text-left px-3 py-2 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-semibold hover:bg-orange-500/20 transition-colors cursor-pointer"
              >
                Paddy — Bacterial Leaf Blight (High · 88%)
              </button>
              <button
                onClick={() => handleRunSample('healthy', 'sample_healthy_rice.jpg')}
                className="text-left px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-colors cursor-pointer"
              >
                Paddy — Healthy Leaf (Low · 95%)
              </button>
              <button
                onClick={() => handleRunSample('low_confidence', 'sample_blurry_leaf.jpg')}
                className="text-left px-3 py-2 rounded-xl bg-amber-500/5 border border-amber-500/20 text-amber-300 text-xs font-semibold hover:bg-amber-500/15 transition-colors cursor-pointer"
              >
                Blurry Leaf (&lt;70% Confidence Safety Guardrail)
              </button>
              <button
                onClick={() => handleRunSample('invalid', 'sample_non_leaf.jpg')}
                className="text-left px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Non-Leaf Photo (Validation Reject Test)
              </button>
            </div>
          </div>

          <div className="glass rounded-2xl p-5 space-y-3 border border-slate-800/50">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                {t.disease_criteria}
              </span>
            </div>
            <ul className="space-y-1.5 text-[11px] text-slate-400 leading-relaxed">
              {[
                'Single crop leaf — clearly visible',
                'In focus and well-lit',
                'No animals, vehicles, or people',
                'JPG, PNG or WebP format, under 8 MB',
                'Confidence ≥ 70% required; low confidence routes to KVK'
              ].map((req, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 mt-0.5">✓</span>
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="xl:col-span-3">
          {state.status === 'idle' && (
            <div className="glass rounded-2xl p-8 min-h-[380px] flex flex-col items-center justify-center text-center border border-slate-800/50">
              <Leaf className="w-14 h-14 text-slate-600 mb-4" />
              <h4 className="text-sm font-semibold text-slate-400 mb-2">{t.disease_awaiting}</h4>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                Upload a clear photo of a single crop leaf or test any of the 6 Odisha paddy leaf samples on the left.
              </p>
            </div>
          )}

          {state.status === 'analyzing' && (
            <div className="glass rounded-2xl p-8 min-h-[380px] flex flex-col items-center justify-center space-y-5 border border-slate-800/50">
              <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              <div className="text-center">
                <span className="font-semibold text-sm block" style={{ color: 'var(--text-primary)' }}>
                  {state.stage === 'validating' ? 'Stage 1 — Image Validation' : 'Stage 2 — Disease Diagnosis'}
                </span>
                <span className="text-xs text-slate-400 mt-1 block">
                  {state.stage === 'validating'
                    ? 'Gemini Vision is checking whether the image contains a valid crop leaf…'
                    : 'Analyzing disease patterns, infection sites, and severity levels…'}
                </span>
              </div>
              <div className="flex gap-1.5">
                {['validation', 'diagnosis'].map((step, i) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-all ${
                      (state.stage === 'validating' && i === 0) || state.stage === 'diagnosing'
                        ? 'bg-emerald-400 w-16'
                        : 'bg-slate-800 w-8'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {state.status === 'rejected' && (
            <div className="glass rounded-2xl p-8 min-h-[380px] flex flex-col items-center text-center space-y-5 border border-red-500/20 bg-red-500/5">
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <XCircle className="w-9 h-9" />
              </div>
              <div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{state.rejection.title}</h3>
                {state.rejection.detectedObject && (
                  <p className="text-xs text-red-400 font-semibold mt-1 uppercase tracking-wider">
                    Detected: {state.rejection.detectedObject}
                  </p>
                )}
              </div>
              <div className="bg-slate-950/40 rounded-xl p-4 text-left space-y-2 w-full max-w-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reasons for Rejection:</p>
                <ul className="space-y-1">
                  {state.rejection.reasons.map((r, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-red-400 shrink-0">•</span> {r}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                onClick={resetState}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Upload Another Image
              </button>
            </div>
          )}

          {state.status === 'uncertain' && (
            <div className="glass rounded-2xl p-8 min-h-[380px] flex flex-col items-center text-center space-y-5 border border-amber-500/20 bg-amber-500/5">
              <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <AlertTriangle className="w-9 h-9" />
              </div>
              <div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Low Confidence — Safety Guardrail</h3>
                <p className="text-xs text-amber-400 font-semibold mt-1 uppercase tracking-wider">Confidence below 70% — Escalate to KVK</p>
              </div>
              <p className="text-sm text-slate-300 max-w-sm leading-relaxed">{state.message}</p>
              <div className="flex flex-wrap gap-2.5 justify-center">
                <button
                  onClick={() => handleEscalateKvk('Low-confidence leaf scan (<70%)')}
                  disabled={kvkEscalated}
                  className="flex items-center gap-1.5 px-4 py-2 bg-amber-500/15 border border-amber-500/30 rounded-xl text-xs font-semibold text-amber-400 hover:bg-amber-500/25 disabled:opacity-60 cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  {kvkEscalated ? 'KVK Officer Notified ✓' : t.disease_escalate_kvk}
                </button>
                <button
                  onClick={resetState}
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-white transition-colors cursor-pointer"
                >
                  Upload Clearer Image
                </button>
              </div>
            </div>
          )}

          {state.status === 'error' && (
            <div className="glass rounded-2xl p-8 min-h-[380px] flex flex-col items-center text-center space-y-4 border border-red-500/20 bg-red-500/5">
              <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                <AlertTriangle className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Error</h3>
              <p className="text-xs text-slate-300 max-w-sm leading-relaxed">{state.message}</p>
              <button
                onClick={resetState}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-xl text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Try Again
              </button>
            </div>
          )}

          {state.status === 'success' && (
            <div className="glass rounded-2xl p-5 sm:p-6 space-y-6 border border-slate-800/50">
              <div className="flex justify-between items-start gap-4 flex-wrap">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] border px-2.5 py-0.5 rounded-full font-bold uppercase ${
                        state.result.severity === 'High'
                          ? 'bg-red-500/10 border-red-500/30 text-red-400'
                          : state.result.severity === 'Medium'
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      }`}
                    >
                      {state.result.severity} Severity
                    </span>
                    <span className="text-[10px] border px-2.5 py-0.5 rounded-full font-semibold bg-slate-900/60 border-slate-700 text-slate-300">
                      {state.mode === 'live' ? 'Gemini Vision Live' : 'Demo Sample Mode'}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mt-2" style={{ color: 'var(--text-primary)' }}>{state.result.diseaseName}</h3>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">
                    Crop: {state.result.crop}
                  </span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative w-14 h-14">
                    <svg viewBox="0 0 36 36" className="w-14 h-14 -rotate-90">
                      <circle cx="18" cy="18" r="14" fill="none" stroke="#1e293b" strokeWidth="3" />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke={state.result.confidence >= 90 ? '#10b981' : state.result.confidence >= 75 ? '#f59e0b' : '#ef4444'}
                        strokeWidth="3"
                        strokeDasharray={`${state.result.confidence * 0.88} 88`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>
                      {state.result.confidence}%
                    </span>
                  </div>
                  <span className="text-[9px] text-slate-500 mt-1 uppercase tracking-wider">{t.dash_confidence}</span>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Explanation</span>
                  <p className="text-slate-300 leading-relaxed">{state.result.explanation}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Fertilizers & Pesticides</span>
                  <p className="text-emerald-400 font-semibold leading-relaxed">{state.result.recommendation}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Treatment Plan</span>
                  <p className="text-slate-300 leading-relaxed">{state.result.treatment}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block mb-1">Preventive Measures</span>
                  <p className="text-slate-300 leading-relaxed">{state.result.prevention}</p>
                </div>
                <div className="p-3 bg-amber-500/5 border border-amber-500/20 rounded-xl flex gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div className="text-[11px] text-slate-300">
                    <strong className="text-amber-400">Weather Impact: </strong>
                    {state.result.weatherImpact}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex gap-2.5 justify-end flex-wrap">
                <button
                  onClick={() => handleVoiceExplain(state.result)}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs font-semibold text-emerald-400 hover:bg-emerald-500/20 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> {t.disease_speak}
                </button>
                <button
                  onClick={() => handleEscalateKvk(`${state.result.diseaseName} (${state.result.confidence}% confidence)`)}
                  disabled={kvkEscalated}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs font-semibold text-amber-400 hover:bg-amber-500/20 disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  {kvkEscalated ? 'KVK Officer Notified ✓' : t.disease_escalate_kvk}
                </button>
                <button
                  onClick={() => handleDownloadReport(state.result)}
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white hover:border-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> {t.disease_download}
                </button>
                <button
                  onClick={resetState}
                  className="px-3.5 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t.disease_new_analysis}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
