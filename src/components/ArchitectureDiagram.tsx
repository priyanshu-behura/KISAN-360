import React, { useState } from 'react';
import { Database, Cpu, Sparkles, Radio, Network, BellRing } from 'lucide-react';

interface Node {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  service: string;
  icon: React.ComponentType<any>;
  color: string;
}

const architectureNodes: Node[] = [
  {
    id: '1',
    title: 'Farmer Inputs & Sensors',
    subtitle: 'Voice (EN/HI/OD), Leaf Photos & Simulated Telemetry',
    description: 'Collects farmer voice/text queries, crop leaf images, district weather, and simulated soil moisture/NPK telemetry.',
    service: 'React + TypeScript',
    icon: Radio,
    color: 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
  },
  {
    id: '2',
    title: 'Farm Digital Twin',
    subtitle: 'Crop Stage, Soil State & Outcome Feedback',
    description: 'Maintains a live model of each farm plot (crop, growth stage, water balance) and updates as the farmer logs outcomes.',
    service: 'Digital Twin Engine',
    icon: Network,
    color: 'border-sky-500 text-sky-400 bg-sky-500/5'
  },
  {
    id: '3',
    title: 'Backend API Gateway',
    subtitle: 'Serverless Proxy & Fallback Layer',
    description: 'Secures API keys server-side via Node.js / Vercel Serverless endpoints (/api/voice-assistant, /api/disease-detect) with demo fallback.',
    service: 'Node.js / Vercel API',
    icon: Cpu,
    color: 'border-teal-500 text-teal-400 bg-teal-500/5'
  },
  {
    id: '4',
    title: 'Farm Profile & History',
    subtitle: 'Consent-Based Data Layer (DPDP Act 2023)',
    description: 'Stores farmer profiles, plot details, diagnosis records, and community reports (Firebase Auth + Firestore ready).',
    service: 'Firebase / Local Sync',
    icon: Database,
    color: 'border-amber-500 text-amber-400 bg-amber-500/5'
  },
  {
    id: '5',
    title: 'Gemini & Gemini Vision AI',
    subtitle: 'Multilingual Advisory & 2-Stage Leaf Diagnosis',
    description: 'Validates crop leaf photos, diagnoses pathogens with confidence scores, and generates concise Odia, Hindi, and English guidance.',
    service: 'Gemini 2.5 Flash',
    icon: Sparkles,
    color: 'border-purple-500 text-purple-400 bg-purple-500/5'
  },
  {
    id: '6',
    title: 'Alerts, Schemes & KVK Escalation',
    subtitle: 'Community Warnings & Official Portal Bridge',
    description: 'Broadcasts neighborhood outbreak alerts, routes low-confidence/high-risk cases to KVK officers, and links to official scheme portals.',
    service: 'Community + KVK + SMS (Planned)',
    icon: BellRing,
    color: 'border-red-500 text-red-400 bg-red-500/5'
  }
];

export const ArchitectureDiagram: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<Node>(architectureNodes[0]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 lg:space-y-8 overflow-y-auto max-h-[calc(100vh-80px)]">
      <div>
        <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
          Kisan Alert 360° System Architecture
        </h2>
        <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
          End-to-end data flow aligned with our technical stack: Inputs → Farm Digital Twin → Gemini AI → Alerts & Routine Plan.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 lg:gap-8">
        <div className="xl:col-span-3 glass rounded-2xl p-6 flex flex-col justify-between min-h-[420px] bg-slate-950/20">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-6">Data Pipeline Flow</span>

          <div className="flex flex-col gap-5 relative">
            <div className="absolute left-[27px] top-6 bottom-6 w-0.5 border-l border-dashed border-slate-800 -z-10" />

            {architectureNodes.map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNode.id === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`w-full flex items-center gap-4 text-left p-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-emerald-500/40 bg-emerald-500/[0.06] shadow-[0_0_20px_rgba(16,185,129,0.06)]'
                      : 'border-slate-800 bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10' : 'border-slate-800 text-slate-400 bg-slate-950'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>{node.title}</h4>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 font-semibold shrink-0">
                        {node.service}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 truncate">{node.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-2 space-y-6">
          <div className="glass rounded-2xl p-6 space-y-6 bg-slate-900/20 sticky top-6">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Service Inspector</span>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${selectedNode.color}`}>
                  {React.createElement(selectedNode.icon, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <h3 className="text-sm font-extrabold" style={{ color: 'var(--text-primary)' }}>{selectedNode.title}</h3>
                  <span className="text-[10px] text-emerald-400 font-semibold">{selectedNode.service}</span>
                </div>
              </div>

              <div className="h-px bg-slate-800" />

              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block mb-1">Functional Description</span>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedNode.description}</p>
              </div>

              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs space-y-2">
                <span className="text-[10px] text-slate-500 font-bold block uppercase">Payload Schema</span>
                <pre className="text-[10px] text-emerald-400 font-mono overflow-x-auto leading-relaxed">
{selectedNode.id === '1' && `{
  "district": "Bhadrak, Odisha",
  "crop": "Rice (Basmati)",
  "soil_moisture": 38,
  "temp_c": 31,
  "sensor_mode": "simulated"
}`}
{selectedNode.id === '2' && `{
  "twin_id": "FARM-IND-OD-092",
  "stage": "Vegetative",
  "health_score": 82,
  "outcome_feedback_enabled": true
}`}
{selectedNode.id === '3' && `POST /api/voice-assistant
POST /api/disease-detect
- Server-side GEMINI_API_KEY
- Automatic demo fallback`}
{selectedNode.id === '4' && `{
  "farmer": "Ramesh Patel",
  "consent_dpdp_2023": true,
  "water_saved_liters": 34200
}`}
{selectedNode.id === '5' && `{
  "model": "gemini-2.5-flash",
  "languages": ["EN", "HI", "OD"],
  "min_confidence_threshold": 70
}`}
{selectedNode.id === '6' && `{
  "community_radius_km": 10,
  "kvk_escalation": true,
  "official_portals": ["pmkisan.gov.in", "cmkisan.odisha.gov.in"]
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
