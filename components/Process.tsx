import React from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { Search, PenTool, Layout, Rocket } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      icon: <Search className="text-white" size={24} />,
      title: "Discovery",
      desc: "We analyze your competitors and define your target audience."
    },
    {
      icon: <PenTool className="text-white" size={24} />,
      title: "Strategy & Design",
      desc: "We craft a wireframe and visual design tailored to your brand."
    },
    {
      icon: <Layout className="text-white" size={24} />,
      title: "Development",
      desc: "We code your site using React & Tailwind for maximum speed."
    },
    {
      icon: <Rocket className="text-white" size={24} />,
      title: "Launch & Growth",
      desc: "We deploy your site and optimize it for search engines."
    }
  ];

  return (
    <SectionWrapper id="process" className="bg-background">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Simple 4-Step Process</h2>
        <p className="text-slate-400 text-lg">We've refined our workflow to be efficient and transparent, keeping you in the loop at every stage.</p>
      </div>

      <div className="relative">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-900 via-indigo-500 to-indigo-900 opacity-30"></div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-surface border border-slate-700 flex items-center justify-center mb-6 relative z-10 group-hover:border-indigo-500 group-hover:scale-110 transition-all duration-300 shadow-xl">
                  <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed px-4">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Process;