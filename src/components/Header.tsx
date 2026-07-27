import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { INSURANCE_SIMPLIFIED_INFO } from '../data/medicareData';
import { 
  GraduationCap, 
  Menu, 
  X, 
  ExternalLink, 
  Phone, 
  BookOpen, 
  Search, 
  Calendar, 
  ShieldCheck, 
  Smartphone, 
  Monitor,
  Sparkles,
  QrCode
} from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenInsuranceModal: () => void;
  onOpenAdvisorModal: () => void;
  onOpenQRCodeModal: () => void;
  isMobilePreviewMode: boolean;
  setIsMobilePreviewMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenInsuranceModal,
  onOpenAdvisorModal,
  onOpenQRCodeModal,
  isMobilePreviewMode,
  setIsMobilePreviewMode,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm transition-all">
      {/* Top Cross-Network Banner */}
      <div className="bg-slate-900 text-slate-100 text-xs sm:text-sm py-2 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="bg-emerald-500/20 text-emerald-300 font-semibold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider border border-emerald-500/30">
              Beyond Medicare
            </span>
            <span className="text-slate-300">
              We also cover you with Life and Retirement products at{' '}
              <a 
                href={INSURANCE_SIMPLIFIED_INFO.url} 
                target="_blank" 
                rel="noreferrer"
                className="text-amber-300 font-medium underline underline-offset-2 hover:text-amber-200 transition-colors inline-flex items-center gap-1"
              >
                www.insurancesimplified.info
                <ExternalLink className="w-3 h-3" />
              </a>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenInsuranceModal()}
              className="text-xs bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-2.5 py-1 rounded-md transition-all shadow-sm flex items-center gap-1 min-h-[28px]"
              title="Quick view Insurance Simplified details"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Insurance Simplified Info
            </button>

            <button
              onClick={() => setIsMobilePreviewMode(prev => !prev)}
              className="hidden lg:flex items-center gap-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded transition-colors"
              title="Toggle Mobile View Simulation for Testing"
            >
              {isMobilePreviewMode ? (
                <>
                  <Monitor className="w-3.5 h-3.5 text-blue-400" />
                  <span>Desktop View</span>
                </>
              ) : (
                <>
                  <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Simulate Mobile</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-900 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <GraduationCap className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg sm:text-xl text-slate-900 tracking-tight">
                  Medicare<span className="text-blue-700">Professor</span>
                </span>
                <span className="hidden xs:inline-block text-[10px] bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded uppercase">
                  2026 Edition
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Clear, Unbiased Medicare Guidance & Resource Hub
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === 'home' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('plans')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'plans' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Search className="w-4 h-4 text-blue-600" />
              Compare Plans
            </button>

            {/* Prominent Mobile/Desktop Resource Tab */}
            <button
              onClick={() => handleNavClick('resources')}
              className={`px-3.5 py-2 rounded-lg text-sm font-bold transition-all relative flex items-center gap-1.5 ${
                activeTab === 'resources' 
                  ? 'bg-emerald-600 text-white shadow-sm' 
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Resource Hub
              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 ml-0.5">
                Free Guides
              </span>
            </button>

            <button
              onClick={() => handleNavClick('timeline')}
              className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'timeline' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-4 h-4 text-indigo-600" />
              Turning 65 Roadmap
            </button>
          </nav>

          {/* Desktop Right Side CTA Actions */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={onOpenQRCodeModal}
              className="px-3 py-2 text-xs lg:text-sm font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all flex items-center gap-1.5 border border-slate-200 cursor-pointer"
              title="View & Download Site QR Code"
            >
              <QrCode className="w-4 h-4 text-blue-700" />
              <span className="hidden lg:inline">QR Code</span>
            </button>

            {/* Prominent Insurance Simplified Link Button */}
            <a
              href={INSURANCE_SIMPLIFIED_INFO.url}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 text-xs lg:text-sm font-bold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-all flex items-center gap-1.5 border border-amber-500/30"
              title="Jump to Insurance Simplified"
            >
              <span>Insurance Simplified</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onOpenAdvisorModal}
              className="px-3.5 py-2 text-xs lg:text-sm font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>(561) 770-7957</span>
            </button>
          </div>

          {/* Mobile Right Bar Action & Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            {/* Mobile Prominent Direct Link to Insurance Simplified */}
            <a
              href={INSURANCE_SIMPLIFIED_INFO.url}
              target="_blank"
              rel="noreferrer"
              className="px-2.5 py-1.5 text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg shadow-xs flex items-center gap-1 min-h-[38px]"
            >
              <span>Insurance Simplified</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {/* Hamburger Button (44px min touch target) */}
            <button
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label="Toggle navigation menu"
              className="w-11 h-11 flex items-center justify-center rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-red-600" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Touch-Friendly Slide Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-1.5">
            {/* Spotlight Resource Tab for Mobile */}
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl mb-3 shadow-md">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-100 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> Mobile Quick Access
                </span>
                <span className="bg-amber-300 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                  Updated 2026
                </span>
              </div>
              <h4 className="font-bold text-sm mb-1">Medicare Resource Hub</h4>
              <p className="text-xs text-emerald-100 mb-2.5">
                Instant access to Part A/B/C/D Cheatsheets, Comparison Guides & FAQs.
              </p>
              <button
                onClick={() => handleNavClick('resources')}
                className="w-full py-2 bg-white text-emerald-800 font-extrabold text-xs rounded-lg shadow-sm active:scale-98 transition-transform flex items-center justify-center gap-1.5"
              >
                Open Resource Hub Now
              </button>
            </div>

            {/* Standard Nav Items */}
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-colors ${
                activeTab === 'home' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <ShieldCheck className="w-5 h-5 text-blue-600" />
              <span>Medicare Professor Home</span>
            </button>

            <button
              onClick={() => handleNavClick('plans')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-colors ${
                activeTab === 'plans' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Search className="w-5 h-5 text-indigo-600" />
              <span>Compare Medicare Plans</span>
            </button>

            <button
              onClick={() => handleNavClick('resources')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-colors ${
                activeTab === 'resources' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <BookOpen className="w-5 h-5 text-emerald-600" />
              <span>All Resources & Guides</span>
            </button>

            <button
              onClick={() => handleNavClick('timeline')}
              className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 transition-colors ${
                activeTab === 'timeline' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Calendar className="w-5 h-5 text-purple-600" />
              <span>Turning 65 IEP Roadmap</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQRCodeModal();
              }}
              className="w-full text-left px-4 py-3 rounded-xl font-semibold text-sm flex items-center gap-3 bg-indigo-50 text-indigo-900 border border-indigo-100 hover:bg-indigo-100 transition-colors"
            >
              <QrCode className="w-5 h-5 text-indigo-600" />
              <span>Mobile QR Code Scanner</span>
            </button>

            {/* Insurance Simplified Prominent Section inside Mobile Drawer */}
            <div className="pt-3 border-t border-slate-100 mt-2 space-y-2">
              <div className="px-3 py-2 bg-amber-50 rounded-xl border border-amber-200 text-slate-800">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-xs text-amber-900">
                    www.insurancesimplified.info
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-700" />
                </div>
                <p className="text-xs text-amber-800/90 mb-2">
                  Final Expense, IULs, Life & Retirement products without the confusion.
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href={INSURANCE_SIMPLIFIED_INFO.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 text-center text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg shadow-xs"
                  >
                    Open Insurance Simplified ↗
                  </a>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenInsuranceModal();
                    }}
                    className="py-2 px-3 text-xs font-semibold bg-white border border-slate-300 text-slate-700 rounded-lg"
                  >
                    Details
                  </button>
                </div>
              </div>

              {/* Call Advisor CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdvisorModal();
                }}
                className="w-full py-3 bg-blue-700 text-white font-bold text-sm rounded-xl shadow-sm flex items-center justify-center gap-2 active:bg-blue-800"
              >
                <Phone className="w-4 h-4" />
                <span>Speak with Advisor (561) 770-7957</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
