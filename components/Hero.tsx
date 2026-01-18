import React from 'react';
import { ArrowRight, ChevronRight, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './ui/Button';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Abstract Animated Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
        <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-[600px] h-[600px] bg-cyan-600/10 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
        
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-8 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wide">Taking new clients for 2024</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight mb-6"
          >
            Websites That Turn <br className="hidden md:block" />
            <span className="text-gradient">Visitors Into Customers</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            We build high-performance, custom websites for local businesses. Stop losing leads to competitors and start growing your revenue with a professional online presence.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button variant="secondary" size="lg" icon={<ArrowRight size={18} />}>
              Get a Free Website Review
            </Button>
            <Button variant="outline" size="lg" icon={<Globe size={18} />}>
              View Our Work
            </Button>
          </motion.div>
        </div>

        {/* Floating UI Elements Mockup - Decorative */}
        <motion.div 
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 relative max-w-5xl mx-auto perspective-1000"
        >
          <div className="relative rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur-xl shadow-2xl p-2 aspect-[16/9] overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-slate-950 via-transparent to-transparent z-20 pointer-events-none"></div>
            {/* Fake Browser Header */}
            <div className="h-8 bg-slate-900 border-b border-slate-800 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
              <div className="ml-4 h-5 w-64 bg-slate-800 rounded-md"></div>
            </div>
            {/* Abstract Content Placeholder */}
            <div className="p-8 grid grid-cols-12 gap-6 h-full bg-slate-950/30">
              <div className="col-span-12 md:col-span-7 space-y-4 pt-10">
                <div className="h-12 w-3/4 bg-slate-800 rounded-lg animate-pulse"></div>
                <div className="h-12 w-1/2 bg-slate-800 rounded-lg animate-pulse"></div>
                <div className="h-4 w-full bg-slate-800/50 rounded mt-6"></div>
                <div className="h-4 w-5/6 bg-slate-800/50 rounded"></div>
                <div className="flex gap-4 mt-8">
                  <div className="h-10 w-32 bg-indigo-500/20 border border-indigo-500/30 rounded-lg"></div>
                  <div className="h-10 w-32 bg-slate-800 rounded-lg"></div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-5 relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl border border-white/5"></div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;