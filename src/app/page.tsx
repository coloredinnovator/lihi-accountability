"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/Navbar";
import { Countdown } from "@/components/Countdown";
import { IntakeForm } from "@/components/IntakeForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function Home() {
  useEffect(() => {
    // ── Intersection Observer for Reveal Animations ──
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
      observer.observe(el);
    });

    // ── Animated Stat Counters ──
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          const target = parseInt(el.getAttribute('data-count') || "0");
          if (isNaN(target) || target === 0) return;
          
          let current = 0;
          const increment = Math.max(1, Math.floor(target / 30));
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              el.textContent = target.toString();
              clearInterval(timer);
            } else {
              el.textContent = current.toString();
            }
          }, 40);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => {
      countObserver.observe(el);
    });

    return () => {
      observer.disconnect();
      countObserver.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen relative selection:bg-brand-500/30 selection:text-brand-200">
      <Navbar />

      {/* ═══════════════════════════════════════════════ */}
      {/* HERO SECTION */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="hero-bg min-h-screen flex items-center pt-20 pb-16 relative">
        <div className="absolute inset-0 dot-pattern opacity-30"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-danger-500 animate-pulse"></span>
            Investigation Deadline
          </div>

          <Countdown />

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 animate-fade-up">
            Demand <span className="text-gradient">Accountability.</span><br />
            Document the <span className="text-gradient">Truth.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            An independent investigation into Low Income Housing Institute (LIHI) property management, safety protocols, and wrongful death negligence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <a href="#intake" className="w-full sm:w-auto cta-btn px-8 py-4 text-base font-bold text-white rounded-xl shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Submit Confidential Report
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#evidence" className="text-gray-500 hover:text-brand-400 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* STATS BAR */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="stat-bar py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 divide-x divide-white/5">
            <div className="text-center px-4 reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="text-3xl sm:text-4xl font-black text-white mb-1" data-count="14">0</div>
              <div className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Properties Investigated</div>
            </div>
            <div className="text-center px-4 reveal" style={{ transitionDelay: '0.2s' }}>
              <div className="text-3xl sm:text-4xl font-black text-white mb-1">Nov 25</div>
              <div className="text-xs font-semibold text-danger-400 uppercase tracking-wider">Filing Deadline</div>
            </div>
            <div className="text-center px-4 reveal" style={{ transitionDelay: '0.3s' }}>
              <div className="text-3xl sm:text-4xl font-black text-white mb-1">100%</div>
              <div className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Confidential</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* WHY IT MATTERS */}
      {/* ═══════════════════════════════════════════════ */}
      <section id="evidence" className="py-20 lg:py-28 bg-slate-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Why This Matters
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
              Housing First <span className="text-gradient-danger">Cannot</span> Mean Safety Last
            </h2>
            <p className="text-gray-400 text-lg">
              Every report strengthens the evidentiary record and helps protect vulnerable residents across all LIHI-operated facilities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center reveal" style={{ transitionDelay: '0.05s' }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Protect Residents</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Your documentation creates pressure for systemic safety improvements across all LIHI housing facilities.</p>
            </div>
            <div className="text-center reveal" style={{ transitionDelay: '0.1s' }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.97zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.97z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Build the Case</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Every documented incident, maintenance failure, and safety violation strengthens the evidentiary foundation for the court filing.</p>
            </div>
            <div className="text-center reveal" style={{ transitionDelay: '0.15s' }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500/20 to-brand-600/10 flex items-center justify-center">
                <svg className="w-8 h-8 text-brand-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Demand Accountability</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Public-funded organizations must be transparent. Community voices make accountability possible and institutional reform real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* INTAKE FORM (Lead Capture / CTA) */}
      {/* ═══════════════════════════════════════════════ */}
      <section id="intake" className="py-20 lg:py-32 bg-slate-925 relative border-y border-white/5">
        <div className="absolute inset-0 dot-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            
            <div className="lg:col-span-2 reveal-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-4">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
                Confidential Intake
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-6">
                Report an <span className="text-gradient">Incident</span> or Unsafe Condition
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                Your report is handled with strict confidentiality under litigation work-product protections. Anonymous submissions are accepted. Every piece of evidence matters.
              </p>

              <div className="space-y-5">
                {[
                  { title: 'End-to-End Confidentiality', desc: 'Work-product privilege protection', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
                  { title: 'Anonymous Option', desc: 'No contact info required', icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z' },
                  { title: 'Legally Protected', desc: 'All communications under privilege', icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z' }
                ].map((trust, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-white/5">
                    <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={trust.icon}/></svg>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{trust.title}</div>
                      <div className="text-xs text-gray-500">{trust.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 reveal-right">
              <div className="glass rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/20">
                <IntakeForm />
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* FAQ */}
      {/* ═══════════════════════════════════════════════ */}
      <section id="faq" className="py-20 lg:py-32 bg-slate-950 relative">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 text-brand-400 text-xs font-semibold uppercase tracking-widest mb-4">
              Common Questions
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* FINAL CTA */}
      {/* ═══════════════════════════════════════════════ */}
      <section className="py-24 lg:py-32 bg-slate-925 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px]"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 reveal">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 tracking-tight">
            Your Voice Is <span className="text-gradient">Evidence</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Every report, every documented incident, every witness account brings us closer to accountability. The November 25 deadline is approaching. Act now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#intake" className="cta-btn px-10 py-4 text-base font-bold text-white rounded-xl animate-pulse-glow flex items-center justify-center gap-2 shadow-xl shadow-brand-500/20">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Submit a Report Now
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════ */}
      {/* FOOTER */}
      {/* ═══════════════════════════════════════════════ */}
      <footer className="bg-slate-950 border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                </div>
                <span className="font-bold text-white tracking-wide">LIHI Accountability</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                Independent investigation and public documentation hub. Completely separate from Maroon Technologies operations.
              </p>
            </div>
            
            <div>
              <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-6">Navigation</h4>
              <ul className="space-y-3">
                <li><a href="#evidence" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">Why It Matters</a></li>
                <li><a href="#intake" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">Submit Report</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-6">Legal Reference</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li>RCW 59.18 — Landlord-Tenant Act</li>
                <li>RCW 4.20.010 — Wrongful Death</li>
                <li>RCW 42.56 — Public Records Act</li>
                <li>42 U.S.C. § 1983 — Civil Rights</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-600 text-center md:text-left">
              © 2026 LIHI Accountability Project. Independent investigation — not affiliated with LIHI or any government entity.
            </p>
            <p className="text-xs text-gray-600 text-center md:text-right font-medium">
              Complaint Filing: <span className="text-danger-400">November 25, 2026</span> — King County Superior Court
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
