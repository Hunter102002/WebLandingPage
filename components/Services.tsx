import React from 'react';
import SectionWrapper from './ui/SectionWrapper';
import { Palette, Code, Rocket, BarChart3, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Palette className="text-indigo-400" size={32} />,
      title: "Custom Web Design",
      description: "No templates. We design stunning, unique websites that reflect your brand identity and captivate your audience."
    },
    {
      icon: <Code className="text-purple-400" size={32} />,
      title: "Expert Development",
      description: "Clean, semantic code built with modern frameworks (React, Next.js) for lightning-fast performance and security."
    },
    {
      icon: <Rocket className="text-cyan-400" size={32} />,
      title: "Landing Pages",
      description: "High-converting landing pages specifically designed to turn ad traffic into paying leads and customers."
    },
    {
      icon: <BarChart3 className="text-emerald-400" size={32} />,
      title: "SEO Optimization",
      description: "We bake technical SEO into every site we build, helping you rank higher on Google and get found by locals."
    },
    {
      icon: <Zap className="text-amber-400" size={32} />,
      title: "Speed Performance",
      description: "90+ Google PageSpeed scores. Fast loading times mean better user experience and higher search rankings."
    },
    {
      icon: <ShieldCheck className="text-rose-400" size={32} />,
      title: "Support & Maintenance",
      description: "We don't just launch and leave. We provide ongoing security updates, hosting management, and content changes."
    }
  ];

  return (
    <SectionWrapper id="services" className="bg-slate-950">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Everything You Need to Win Online</h2>
        <p className="text-slate-400 text-lg">We provide a comprehensive suite of digital services designed to help small businesses compete with the big guys.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group p-8 rounded-2xl bg-surface border border-slate-800 hover:border-indigo-500/30 hover:bg-slate-900 transition-all duration-300 relative overflow-hidden"
          >
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="mb-6 p-3 bg-slate-950/50 rounded-lg inline-block border border-slate-800 group-hover:border-slate-700 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Services;