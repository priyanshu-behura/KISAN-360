import React, { useState } from 'react';
import { Database, Cpu, Sparkles, Radio, Network, BellRing } from 'lucide-react';

interface Node {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  service: string;
  icon: React.ComponentType<any>;
  badgeColor: string;
}

const architectureNodes: Node[] = [
  {
    id: '1',
    title: 'Farmer Inputs & Sensors',
    subtitle: 'Voice (EN/HI/OD), Leaf Photos & Simulated Telemetry',
    description: 'Collects farmer voice/text queries, crop leaf images, district weather, and simulated soil moisture/NPK telemetry.',
    service: 'React + TypeScript',
    icon: Radio,
    badgeColor: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
  },
  {
    id: '2',
    title: 'Farm Digital Twin',
    subtitle: 'Crop Stage, Soil State & Outcome Feedback',
    description: 'Maintains a live model of each farm plot (crop, growth stage, water balance) and updates as the farmer logs outcomes.',
    service: 'Digital Twin Engine',
    icon: Network,
    badgeColor: 'bg-teal-500/15 text-teal-800 dark:text-teal-300'
  },
  {
    id: '3',
    title: 'Backend API Gateway',
    subtitle: 'Serverless Proxy & Fallback Layer',
    description: 'Secures API keys server-side via Node.js / Vercel Serverless endpoints (/api/voice-assistant, /api/disease-detect) with demo fallback.',
    service: 'Node.js / Vercel API',
    icon: Cpu,
    badgeColor: 'bg-sky-500/15 text-sky-800 dark:text-sky-300'
  },
  {
    id: '4',
    title: 'Farm Profile & History',
    subtitle: 'Consent-Based Data Layer (DPDP Act 2023)',
    description: 'Stores farmer profiles, plot details, diagnosis records, and community reports (Firebase Auth + Firestore ready).',
    service: 'Firebase / Local Sync',
    icon: Database,
    badgeColor: 'bg-amber-500/15 text-amber-800 dark:text-amber-300'
  },
  {
    id: '5',
    title: 'Gemini & Gemini Vision AI',
    subtitle: 'Multilingual Advisory & 2-Stage Leaf Diagnosis',
    description: 'Validates crop leaf photos, diagnoses pathogens with confidence scores, and generates concise Odia, Hindi, and English guidance.',
    service: 'Gemini 2.5 Flash',
    icon: Sparkles,
    badgeColor: 'bg-purple-500/15 text-purple-800 dark:text-purple-300'
  },
  {
    id: '6',
    title: 'Alerts, Schemes & KVK Escalation',
    subtitle: 'Community Warnings & Official Portal Bridge',
    description: 'Broadcasts neighborhood outbreak alerts, routes low-confidence/high-risk cases to KVK officers, and links to official scheme portals.',
    service: 'Community + KVK',
    icon: BellRing,
    badgeColor: 'bg-red-500/15 text-red-800 dark:text-red-300'
  }
];

export const ArchitectureDiagram: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<Node>(architectureNodes[0]);

  return (
    <div className="space-y-6 animate-soft-rise">
      <div className="agri-card p-6">
        <span
          className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-block mb-2"
          style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
        >
          System Guide
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
          How Kisan Alert 360° Works
        </h1>
        <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
          Simple step-by-step view of how your farm details, photos, and village alerts turn into helpful advice.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 agri-card p-5 sm:p-6 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--brand-primary)' }}>
            Data Pipeline Flow
          </span>

          <div className="space-y-3">
            {architectureNodes.map((node, index) => {
              const Icon = node.icon;
              const isSelected = selectedNode.id === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNode(node)}
                  className="w-full flex items-center gap-4 text-left p-4 rounded-2xl border transition-all cursor-pointer"
                  style={{
                    background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-base)',
                    borderColor: isSelected ? 'var(--brand-primary)' : 'var(--border-subtle)',
                    boxShadow: isSelected ? '0 0 0 2px rgba(45,106,79,0.16)' : undefined
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={
                      isSelected
                        ? { background: 'var(--bg-hero)', color: '#ffffff' }
                        : { background: 'var(--bg-surface)', color: 'var(--brand-primary)' }
                    }
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <h2 className="text-sm font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                        {index + 1}. {node.title}
                      </h2>
                      <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold ${node.badgeColor}`}>
                        {node.service}
                      </span>
                    </div>
                    <p className="text-xs mt-1 truncate" style={{ color: 'var(--text-secondary)' }}>
                      {node.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-5">
          <div className="agri-card p-6 space-y-5 sticky top-24">
            <span className="text-xs font-extrabold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
              Step Details
            </span>

            <div className="flex items-center gap-3.5">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                style={{ background: 'var(--bg-hero)', color: '#ffffff' }}
              >
                {React.createElement(selectedNode.icon, { className: 'w-6 h-6' })}
              </div>
              <div>
                <h2 className="text-base font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
                  {selectedNode.title}
                </h2>
                <span className="text-xs font-bold" style={{ color: 'var(--brand-primary)' }}>
                  {selectedNode.service}
                </span>
              </div>
            </div>

            <div className="agri-clay p-4 space-y-1">
              <span className="text-xs font-extrabold uppercase" style={{ color: 'var(--brand-primary)' }}>
                What This Does
              </span>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                {selectedNode.description}
              </p>
            </div>

            <div className="p-4 rounded-2xl text-emerald-50 text-xs space-y-2" style={{ background: 'var(--bg-hero)' }}>
              <span className="text-[10px] text-amber-300 font-bold block uppercase">Sample Data Structure</span>
              <pre className="font-mono overflow-x-auto leading-relaxed text-[11px]">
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
  );
};
