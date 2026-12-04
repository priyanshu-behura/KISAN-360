import React, { useState } from 'react';
import { Sparkles, FileText, Download, Search, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslations } from '../i18n/translations';
import { downloadStructuredPdfDocument } from '../utils/pdfReport';

export const FarmReports: React.FC = () => {
  const { user, language, locationDetails, waterSaved, electricitySaved, yieldImprovement, triggerNotification } = useApp();
  const t = useTranslations(language);
  const [generating, setGenerating] = useState(false);
  const [reports, setReports] = useState([
    { id: 'R-9081', date: '01-Jul-2026', type: 'Monthly Farm Summary', size: '14 KB' },
    { id: 'R-8124', date: '15-Jun-2026', type: 'Water Plan Summary', size: '10 KB' }
  ]);
  const [searchVal, setSearchVal] = useState('');

  const handleGenerateReport = () => {
    setGenerating(true);
    setTimeout(() => {
      const newId = `R-${Math.floor(Math.random() * 9000) + 1000}`;
      setReports([
        {
          id: newId,
          date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
          type: 'Farm Care Summary',
          size: '12 KB'
        },
        ...reports
      ]);
      setGenerating(false);
      triggerNotification('Report Ready', `Report ${newId} is ready to download.`, 'success');
    }, 800);
  };

  const handleDownload = (id: string) => {
    const item = reports.find((r) => r.id === id);
    downloadStructuredPdfDocument({
      fileName: `Farm_Report_${id}.pdf`,
      title: item?.type ? item.type.toUpperCase() : 'FARM REPORT SUMMARY',
      subtitle: `Report ID: ${id}  ·  Date: ${item?.date || new Date().toLocaleDateString('en-IN')}`,
      badge: {
        text: `Verified Farm Record  ·  +${yieldImprovement}% Yield Target`,
        tone: 'green'
      },
      meta: [
        { label: 'Farmer Name', value: user?.name || 'Farmer' },
        { label: 'Location', value: locationDetails?.display || user?.location || 'India' },
        { label: 'Crop', value: user?.cropType || 'Paddy' },
        { label: 'Field Size', value: user?.farmSize || '2.5 Acres' }
      ],
      sections: [
        {
          heading: '1. Season Water & Energy Savings',
          body: `Water Saved: ${waterSaved.toLocaleString()} Liters\nElectricity Saved: ${electricitySaved} kWh`,
          tone: 'green'
        },
        {
          heading: '2. Harvest & Crop Goal',
          body: `Estimated crop health improvement: +${yieldImprovement}% with timely moisture and disease alerts.`
        },
        {
          heading: '3. How To Use This Document',
          body: 'Share this PDF report during Krishi Vigyan Kendra (KVK) consultations, FPO meetings, or crop advisory reviews.',
          tone: 'amber'
        }
      ]
    });
    triggerNotification('Downloaded PDF', `Saved Farm_Report_${id}.pdf`, 'success');
  };

  const filteredReports = reports.filter(
    (r) => r.id.toLowerCase().includes(searchVal.toLowerCase()) || r.type.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-soft-rise">
      {/* Header Banner */}
      <div className="agri-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span
            className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full inline-flex items-center gap-1.5 mb-2"
            style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
          >
            <FileText className="w-3.5 h-3.5" />
            Downloadable KVK Summaries
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            {t.reports_title}
          </h1>
          <p className="text-sm sm:text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
            {t.reports_subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleGenerateReport}
          disabled={generating}
          className="agri-pill-btn px-5 py-3 text-white font-bold text-sm shrink-0"
          style={{ background: 'var(--bg-hero)' }}
        >
          <Sparkles className="w-4 h-4" />
          {generating ? 'Making Report...' : t.reports_generate}
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-4">
          <div className="agri-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Saved Reports ({filteredReports.length})
            </span>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-3 w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                placeholder="Search reports..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full border rounded-2xl py-2.5 pl-10 pr-4 text-sm"
                style={{ background: 'var(--input-bg)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredReports.map((r) => (
              <div key={r.id} className="agri-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--bg-elevated)', color: 'var(--brand-primary)' }}
                  >
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-base font-extrabold font-display block" style={{ color: 'var(--text-primary)' }}>
                      {r.type} ({r.id})
                    </span>
                    <span className="text-xs font-medium block mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {r.date} · {r.size}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(r.id)}
                  className="agri-pill-btn px-4 py-2.5 border text-xs sm:text-sm font-bold self-start sm:self-center"
                  style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-muted)', color: 'var(--text-primary)' }}
                >
                  <Download className="w-4 h-4" style={{ color: 'var(--brand-primary)' }} />
                  {t.reports_download}
                </button>
              </div>
            ))}
          </div>
        </div>

        <aside className="xl:col-span-4 agri-card p-6 space-y-5">
          <h2 className="text-lg font-extrabold font-display" style={{ color: 'var(--text-primary)' }}>
            Quick Totals
          </h2>
          <div className="space-y-3 text-sm">
            <div className="p-3.5 rounded-2xl border flex justify-between items-center" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>Water Saved</span>
              <span className="font-extrabold" style={{ color: 'var(--brand-primary)' }}>{waterSaved.toLocaleString()} L</span>
            </div>
            <div className="p-3.5 rounded-2xl border flex justify-between items-center" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>Electricity Saved</span>
              <span className="font-extrabold" style={{ color: 'var(--brand-primary)' }}>{electricitySaved} kWh</span>
            </div>
            <div className="p-3.5 rounded-2xl border flex justify-between items-center" style={{ background: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}>
              <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>Crop Growth Target</span>
              <span className="font-extrabold" style={{ color: 'var(--brand-primary)' }}>+{yieldImprovement}%</span>
            </div>
          </div>

          <div className="agri-clay p-4 flex gap-2.5 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--brand-primary)' }} />
            <p>You can download these summaries to share with your KVK officer or local FPO.</p>
          </div>
        </aside>
      </div>
    </div>
  );
};
