import React from 'react';
import { motion } from 'framer-motion';
import { Users, Lightbulb, Award, Zap } from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Customer-First Approach',
    description: 'We prioritize our customers at every stage, ensuring your vision is at the center of every decision we make.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Solutions',
    description: 'We approach project development innovatively and our solutions are designed to exceed expectations while staying on budget.',
  },
  {
    icon: Award,
    title: 'Expert Consultancy',
    description: 'Our team of experts provide exceptional consultancy solutions backed by years of professional experience across East Africa.',
  },
  {
    icon: Zap,
    title: 'Dynamic & Adaptive',
    description: 'We are dynamic — adapting swiftly to evolving project requirements and market conditions to deliver results.',
  },
];

const WhyChooseUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="section bg-white relative overflow-hidden">
      {/* Accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Header + Magazine Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="section-label">Why Choose Us</motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Your trusted partner in{' '}
              <span className="text-gradient-dark">construction excellence.</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-gray-500 text-lg leading-relaxed mb-10">
              We take keen interest in working together with our clients and all stakeholders involved throughout the project lifetime, ensuring every project is a success.
            </motion.p>

            {/* Magazine Image */}
            <motion.div 
              variants={itemVariants}
              className="magazine-img relative overflow-hidden group"
            >
              <img
                src="/projects/eldoret-kapseret-villa/Exterior_Photo - 1.webp"
                alt="Construction team collaboration"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 z-10">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white">Our Approach</span>
                <p className="text-sm text-white/80 mt-1">Collaboration at every stage</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Reasons Grid */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-2 gap-5"
          >
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div 
                  key={i} 
                  variants={itemVariants}
                  className="bg-gray-50 border border-gray-100 p-6 group hover:border-gray-300 transition-all duration-500 hover:-translate-y-1"
                >
                  <div className="w-11 h-11 bg-gray-200 flex items-center justify-center mb-4 group-hover:bg-gray-300 transition-all duration-500">
                    <Icon size={20} className="text-gray-600" />
                  </div>
                  <h3 className="text-gray-900 font-bold text-sm mb-2">{reason.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{reason.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
