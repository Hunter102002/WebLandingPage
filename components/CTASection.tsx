import React from 'react';
import Button from './ui/Button';
import { ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-slate-950 to-slate-950 z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-surface/50 border border-white/10 rounded-3xl p-8 md:p-16 text-center backdrop-blur-sm overflow-hidden relative">
          
          {/* Decorative Glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2"></div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Ready to upgrade your <br />
            <span className="text-indigo-400">online presence?</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          >
            Don't let an outdated website hold your business back. Get a free audit and proposal today. No pressure, just value.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="secondary" size="lg" icon={<ArrowRight size={18} />}>
              Start Your Project
            </Button>
            <Button variant="outline" size="lg" icon={<Mail size={18} />}>
              Contact Us
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;