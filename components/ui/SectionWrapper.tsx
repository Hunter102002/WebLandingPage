import React from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../../types';

interface SectionWrapperProps extends SectionProps {
  children: React.ReactNode;
  delay?: number;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, className = '', children, delay = 0 }) => {
  return (
    <section id={id} className={`py-20 md:py-32 relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay, ease: "easeOut" }}
        className="container mx-auto px-6 relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;