import React, { useEffect, useState } from 'react';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Database,
  QrCode,
  RefreshCw,
  Server,
  Shield,
  Users,
} from 'lucide-react';
import { StatusBadge } from '@/components/StatusBadge';
import { MainLayout } from '@/layouts/MainLayout';
import { fetchHealthStatus } from '@/services/healthService';
import { HealthStatus } from '@/types';

export const HomePage: React.FC = () => {
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchHealthStatus();
      setHealth(data);
    } catch {
      setError('Unable to reach backend API at /api/v1/health. Ensure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadHealth();
  }, []);

  const dbVariant =
    health?.database === 'connected'
      ? 'success'
      : health?.database === 'unconfigured'
      ? 'warning'
      : 'danger';

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Hero Banner */}
        <section className="rounded-2xl bg-gradient-to-br from-navy-800 via-navy-800 to-navy-900 p-6 sm:p-8 text-white shadow-lg border border-navy-700">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-600/20 border border-teal-400/30 px-3 py-1 text-xs font-semibold text-teal-200">
                <QrCode className="h-3.5 w-3.5" />
                QR-Verified Academic Attendance Platform
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Welcome to SMART ATTENDANCE CHUONI
              </h2>
              <p className="text-sm sm:text-base text-navy-100 leading-relaxed">
                A modular, role-based college attendance management system built with React,
                TypeScript, Node.js, Express, and MongoDB Atlas. Phase 1 initializes the
                full-stack architecture, security middleware, and REST API foundation.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/15 min-w-[260px]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-navy-200">
                  Backend Status
                </span>
                <button
                  type="button"
                  onClick={() => void loadHealth()}
                  disabled={loading}
                  className="inline-flex items-center gap-1 text-xs text-teal-300 hover:text-teal-200 disabled:opacity-50"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>

              {loading ? (
                <p className="text-sm text-navy-100">Checking API health...</p>
              ) : error ? (
                <div className="space-y-2">
                  <StatusBadge label="API Offline" variant="danger" />
                  <p className="text-xs text-rose-200">{error}</p>
                </div>
              ) : health ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-navy-200">Service:</span>
                    <StatusBadge label={health.status.toUpperCase()} variant="success" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-navy-200">Database:</span>
                    <StatusBadge label={health.database} variant={dbVariant} />
                  </div>
                  <div className="flex items-center justify-between text-navy-100">
                    <span>Environment:</span>
                    <span className="font-mono">{health.environment}</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* Role Portals Overview */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-navy-900">System Roles & Modules</h3>
            <span className="text-xs font-medium text-slate-500">
              Auth & Dashboards unlocked in Phases 3–6
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:border-teal-500/50 transition-colors">
              <div className="h-10 w-10 rounded-lg bg-navy-50 text-navy-800 flex items-center justify-center mb-4">
                <Shield className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-navy-900 mb-1">Administrator</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Manage departments, academic years, semesters, courses, assistant lecturers,
                students, and institutional attendance analytics & exports.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:border-teal-500/50 transition-colors">
              <div className="h-10 w-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
                <BookOpen className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-navy-900 mb-1">Assistant Lecturer</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Launch course-specific attendance sessions, generate expiring QR codes,
                monitor real-time check-ins, and manage manual overrides.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:border-teal-500/50 transition-colors">
              <div className="h-10 w-10 rounded-lg bg-navy-50 text-navy-800 flex items-center justify-center mb-4">
                <Users className="h-5 w-5" />
              </div>
              <h4 className="font-semibold text-navy-900 mb-1">Student</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Scan active lecture QR codes via smartphone camera, verify student identity,
                and track personal course attendance percentages.
              </p>
            </div>
          </div>
        </section>

        {/* Architecture Checklist */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="text-base font-bold text-navy-900 mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-teal-600" />
            Phase 1 Architecture Foundation
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            {[
              { icon: Server, title: 'Express + TS API', desc: 'Helmet, CORS, Rate Limiting & Zod env' },
              { icon: Database, title: 'MongoDB Ready', desc: 'Mongoose config scaffolded for Phase 2' },
              { icon: QrCode, title: 'QR Packages Installed', desc: 'qrcode (server) & html5-qrcode (client)' },
              { icon: CheckCircle2, title: 'Navy & Teal UI', desc: 'Responsive Tailwind design system' },
            ].map((item) => (
              <div key={item.title} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                <item.icon className="h-5 w-5 text-teal-600 mb-2" />
                <p className="font-semibold text-navy-900">{item.title}</p>
                <p className="text-xs text-slate-600 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};
