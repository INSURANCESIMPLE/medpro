import React, { useState } from 'react';
import { ActiveTab } from '../types';
import { INSURANCE_SIMPLIFIED_INFO } from '../data/medicareData';
import { TestimonialCarousel } from './TestimonialCarousel';
import { 
  GraduationCap, 
  Search, 
  BookOpen, 
  ExternalLink, 
  MapPin, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Phone, 
  Sparkles,
  FileText,
  Calendar,
  Zap,
  Star
} from 'lucide-react';

interface HeroProps {
  setActiveTab: (tab: ActiveTab) => void;
  onOpenInsuranceModal: () => void;
  onOpenAdvisorModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  setActiveTab,
  onOpenInsuranceModal,
  onOpenAdvisorModal,
}) => {
  const [zipCode, setZipCode] = useState<string>('33101');

  const handleZipSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('plans');
  };

  return (
    <div className="space-y-8 sm:space-y-12 animate-in fade-in duration-300">
      
      {/* Hero Container */}
      <section className="relative rounded-3xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white overflow-hidden shadow-2xl border border-slate-800 p-6 sm:p-12 lg:p-16">
        
        {/* Subtle decorative glow elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-300 shadow-sm backdrop-blur-md">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>2026 Updated Medicare Guidance & Resource Center</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none sm:leading-tight">
            Medicare Made <span className="text-amber-300 drop-shadow-sm">Simple, Clear</span> & Mobile-Friendly
          </h1>

          <p className="text-slate-300 text-sm sm:text-lg max-w-2xl mx-auto font-medium leading-relaxed">
            Unbiased 2026 Medicare Advantage, Supplement (Medigap), and Part D guidance. Access 1-page cheatsheets & comparison guides. We also cover you with Life and Retirement products at{' '}
            <a 
              href={INSURANCE_SIMPLIFIED_INFO.url} 
              target="_blank" 
              rel="noreferrer"
              className="text-amber-300 font-bold underline underline-offset-4 hover:text-amber-200 transition-colors"
            >
              Insurance Simplified
            </a>.
          </p>

          {/* ZIP Code Search Box */}
          <form 
            onSubmit={handleZipSearch}
            className="bg-white/10 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-white/20 max-w-xl mx-auto shadow-2xl flex flex-col sm:flex-row items-center gap-2.5"
          >
            <div className="relative w-full">
              <MapPin className="w-5 h-5 text-amber-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                maxLength={5}
                required
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                placeholder="Enter 5-digit ZIP Code"
                className="w-full h-12 pl-11 pr-4 py-3 bg-white text-slate-900 font-extrabold rounded-xl text-sm sm:text-base leading-normal focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-inner"
              />
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl shadow-lg hover:shadow-xl transition-all whitespace-nowrap flex items-center justify-center gap-2 min-h-[48px]"
            >
              <Search className="w-4 h-4" />
              <span>Compare Plans</span>
            </button>
          </form>

          {/* Quick Trust Signals */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/60">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Free Service
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/60">
              <CheckCircle2 className="w-4 h-4 text-blue-400" /> Licensed Advisors
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/60 px-3 py-1.5 rounded-lg border border-slate-700/60">
              <Sparkles className="w-4 h-4 text-amber-400" /> Mobile Touch Menu
            </span>
          </div>

        </div>
      </section>

      {/* Touch-Friendly Action Grid (Featured Quick Cards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Card 1: Resource Center (Spotlight) */}
        <div 
          onClick={() => setActiveTab('resources')}
          className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden min-h-[200px]"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-amber-300" />
              </div>
              <span className="bg-amber-300 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                Mobile Spotlight
              </span>
            </div>
            <h3 className="text-xl font-black">
              2026 Resource Hub
            </h3>
            <p className="text-xs text-emerald-100 leading-relaxed font-medium">
              Instant access to 1-page printable cheatsheets, enrollment guides, and FAQs.
            </p>
          </div>

          <div className="pt-4 flex items-center gap-1 text-xs font-bold text-amber-300 group-hover:translate-x-1 transition-transform">
            <span>Explore Resources</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Card 2: Insurance Simplified Sister Site */}
        <div 
          onClick={() => onOpenInsuranceModal()}
          className="bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group min-h-[200px]"
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-slate-950/10 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-slate-950" />
              </div>
              <span className="bg-slate-950 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                Beyond Medicare
              </span>
            </div>
            <h3 className="text-xl font-black">
              Life & Retirement Products
            </h3>
            <p className="text-xs text-slate-900 font-semibold leading-relaxed">
              We also cover you with Life and Retirement products at www.insurancesimplified.info.
            </p>
          </div>

          <div className="pt-4 flex items-center gap-1 text-xs font-black text-slate-950 group-hover:translate-x-1 transition-transform">
            <span>Visit Insurance Simplified</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Card 3: Plan Comparison */}
        <div 
          onClick={() => setActiveTab('plans')}
          className="bg-white hover:bg-slate-50 text-slate-900 rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group min-h-[200px]"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Search className="w-5 h-5 text-blue-700" />
            </div>
            <h3 className="text-xl font-bold">
              Compare 2026 Plans
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Filter Medicare Advantage, Medigap Plan G/N, and Part D standalone drug plans.
            </p>
          </div>

          <div className="pt-4 flex items-center gap-1 text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform">
            <span>Compare Plans Now</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Card 4: Turning 65 IEP Roadmap */}
        <div 
          onClick={() => setActiveTab('timeline')}
          className="bg-white hover:bg-slate-50 text-slate-900 rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group min-h-[200px]"
        >
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-indigo-700" />
            </div>
            <h3 className="text-xl font-bold">
              Turning 65 Roadmap
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Calculate your exact 7-month Initial Enrollment Period (IEP) dates and avoid late penalties.
            </p>
          </div>

          <div className="pt-4 flex items-center gap-1 text-xs font-bold text-indigo-700 group-hover:translate-x-1 transition-transform">
            <span>Generate IEP Window</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

      </section>

      {/* Testimonial Carousel (Google Client Reviews) */}
      <TestimonialCarousel onOpenAdvisorModal={onOpenAdvisorModal} />

      {/* Highlight Banner for Insurance Simplified */}
      <section className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            <Sparkles className="w-3.5 h-3.5" />
            Easily Access Both Sites Anywhere
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Seamless Cross-Access to Insurance Simplified
          </h3>
          <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
            Whether you are browsing Medicare Professor on desktop or mobile, our sticky navigation header and bottom touch bar give you 1-tap access to <strong>www.insurancesimplified.info</strong> for Final Expense, IULs, Life, and Retirement products.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href={INSURANCE_SIMPLIFIED_INFO.url}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-6 py-3.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 min-h-[48px]"
          >
            <span>Visit www.insurancesimplified.info</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenAdvisorModal}
            className="w-full sm:w-auto px-5 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm rounded-xl transition-all border border-slate-700 min-h-[48px]"
          >
            Request Joint Advisor Callback
          </button>
        </div>
      </section>

    </div>
  );
};
