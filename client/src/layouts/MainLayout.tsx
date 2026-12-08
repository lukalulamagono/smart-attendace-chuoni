import React from 'react';
import { GraduationCap, ShieldCheck } from 'lucide-react';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-navy-800 text-white border-b border-navy-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-teal-600 flex items-center justify-center shadow-inner">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight">
                SMART ATTENDANCE CHUONI
              </h1>
              <p className="text-xs text-navy-200">
                College Smart Attendance Management System
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-teal-200 bg-navy-900/60 px-3 py-1.5 rounded-full border border-navy-700">
            <ShieldCheck className="h-4 w-4 text-teal-400" />
            <span>Phase 1: System Architecture Ready</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>SMART ATTENDANCE CHUONI &copy; {new Date().getFullYear()}</span>
          <span>Computer Engineering Final Year Project</span>
        </div>
      </footer>
    </div>
  );
};
