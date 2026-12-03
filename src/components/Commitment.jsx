import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Heart, Leaf, TrendingUp, MessageSquare, Link2, Users } from 'lucide-react';

const commitments = [
  {
    icon: Heart,
    title: 'Safe & Healthy Workplace',
    text: 'We believe all injuries, occupational ill-health and environment incidents can be avoided. We encourage our employees to adopt a healthy and safe lifestyle.',
  },
  {
    icon: Leaf,
    title: 'Environment Commitment',
    text: 'Climate change calls for innovative, efficient and sustainable solutions. We make every effort to reduce our operations\' negative environmental impact.',
  },
  {
    icon: TrendingUp,
    title: 'Continuous Improvement',
    text: 'We continually review our standards, conduct and equipment to reduce risk and environmental impact with active employee participation.',
  },
  {
    icon: MessageSquare,
    title: 'Communication',
    text: 'We measure and assess our performance and are open and transparent in our communication, reporting on status and progress with stakeholders.',
  },
  {
    icon: Link2,
    title: 'Value Chain',
    text: 'We comply with all applicable EHS standards throughout our value chain and develop knowledge to reach world class EHS performance.',
  },
  {
    icon: Users,
    title: 'Responsibilities',
    text: 'We value human life above all other considerations. All employees are accountable for conforming with our EHS Policy and Principles.',
  },
];

const Commitment = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-gray-100 rounded-full blur-[120px] -translate-y-1/2"></div>

      <div className="container">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.div variants={itemVariants} className="section-label justify-center">Our Commitment</motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
            EHS Policy &{' '}
            <span className="text-gradient-dark">CSR Values</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-gray-500 text-lg leading-relaxed">
            BILSTRAC believes in EHS excellence through consistent implementation of management systems, best practices and a strong commitment to continuous improvement.
          </motion.p>
        </motion.div>

        {/* Commitment Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {commitments.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div 
                key={i} 
                variants={itemVariants}
                className="bg-gray-50 border border-gray-100 p-8 group hover:border-gray-300 transition-all duration-500 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-gray-200 flex items-center justify-center mb-5 group-hover:bg-gray-300 transition-all">
                  <Icon size={22} className="text-gray-600" />
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CSR Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-gray-900 p-10 md:p-14 relative overflow-hidden"
        >
          <div className="absolute top-6 right-8 text-white/5 font-display font-bold text-6xl select-none hidden md:block">CSR</div>
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[100px]"></div>
          <div className="flex items-center gap-4 mb-6 relative z-10">
            <Shield size={32} className="text-gray-400" />
            <h3 className="text-white font-bold text-xl md:text-2xl">Corporate Social Responsibility</h3>
          </div>
          <div className="max-w-3xl relative z-10">
            <p className="text-white/60 text-lg leading-relaxed italic mb-6">
              "Using architecture to improve life"
            </p>
            <p className="text-white/40 text-sm leading-relaxed mb-4">
              BILSTRAC is committed to a CSR policy that positively contributes to our local communities and environment, both ecologically and socially. Through ethical working practices and leading by example, we seek to be sensitive and inclusive of the needs of the wider community.
            </p>
            <div className="flex flex-wrap gap-4 mt-6">
              {['The Environment', 'Health & Safety', 'People Development', 'Community Engagement', 'Charity & Pro-bono'].map((principle, i) => (
                <span key={i} className="text-xs font-bold uppercase tracking-wider text-gray-300 bg-white/5 px-4 py-2">
                  {principle}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Commitment;
