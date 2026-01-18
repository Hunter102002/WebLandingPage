import React from 'react';

const TrustSection: React.FC = () => {
  const companies = [
    "NorthWest Construction",
    "Apex Legal Group",
    "Modern Dentistry",
    "Summit Financial",
    "Elite Fitness",
    "Urban Real Estate"
  ];

  return (
    <section className="py-10 border-y border-slate-900 bg-slate-950/50">
      <div className="container mx-auto px-6">
        <p className="text-center text-slate-500 text-sm font-medium mb-8">TRUSTED BY AMBITIOUS LOCAL BUSINESSES ACROSS THE U.S.</p>
        
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8 grayscale opacity-60 hover:opacity-100 transition-opacity duration-500">
          {companies.map((company, index) => (
            <div key={index} className="flex items-center gap-2">
               {/* Placeholder Logo Icon */}
               <div className="w-6 h-6 rounded bg-slate-700/50"></div>
               <span className="text-lg font-bold text-slate-400 font-display">{company}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;