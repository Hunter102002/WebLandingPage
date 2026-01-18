import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionWrapper from './ui/SectionWrapper';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    { title: "Fast Turnaround", desc: "We launch most projects in 2-4 weeks, not months." },
    { title: "Mobile First", desc: "Your site will look perfect on every device, guaranteed." },
    { title: "Conversion Focused", desc: "Designed to get phone calls and form fills, not just look pretty." },
    { title: "No Hidden Fees", desc: "Transparent pricing. You own your website 100%." },
  ];

  return (
    <SectionWrapper id="why-us" className="bg-slate-950 border-t border-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
            Why Local Businesses <br />
            <span className="text-gradient">Choose Lumina</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10 leading-relaxed">
            Most agencies overcharge and underdeliver. We believe in high-quality engineering, transparent communication, and tangible results. We aren't happy until your business is growing.
          </p>

          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="text-indigo-500" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">{benefit.title}</h4>
                  <p className="text-slate-500">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-2xl opacity-20"></div>
          <div className="relative rounded-2xl bg-surface border border-slate-800 p-8 md:p-12 overflow-hidden">
             {/* Abstract Grid Visual */}
             <div className="absolute top-0 right-0 p-12 opacity-10">
                <div className="w-32 h-32 border-r-2 border-t-2 border-white rounded-tr-3xl"></div>
             </div>
             
             <div className="space-y-8 relative z-10">
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <span className="text-slate-400">Average Load Time</span>
                  <span className="text-emerald-400 font-bold font-mono">0.8s</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <span className="text-slate-400">SEO Score</span>
                  <span className="text-emerald-400 font-bold font-mono">100/100</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <span className="text-slate-400">Accessibility</span>
                  <span className="text-emerald-400 font-bold font-mono">100/100</span>
                </div>
                <div className="pt-4">
                   <p className="text-white text-2xl font-display font-bold">"The best investment we made this year."</p>
                   <p className="text-indigo-400 mt-2 font-medium">- Sarah J., Apex Legal</p>
                </div>
             </div>
          </div>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default WhyChooseUs;