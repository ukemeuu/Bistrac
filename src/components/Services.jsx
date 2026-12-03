import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, FolderKanban, Truck, ArrowRight, CheckCircle2 } from 'lucide-react';

const services = [
  {
    icon: Building2,
    title: 'Buildings & Civil Works Construction',
    shortTitle: 'Construction',
    description: 'We have a committed, professional and experienced team both in the building and civil works sectors, delivering quality structures across East Africa.',
    buildings: [
      'Office buildings',
      'Public safety facilities',
      'Government facilities (Schools, Hospitals, etc.)',
      'Single and multi-family residential dwellings',
      'Recreation and fitness centres',
      'Warehouses',
      'Specialty retail buildings',
      'Renovation works',
      'Other general building works',
    ],
    civilWorks: [
      'Road demarcations, excavation and paving',
      'General road construction',
      'Bridge construction',
      'Drainage facilities (Culverts, Manholes, etc.)',
      'Parking facilities',
      'Road marking',
      'Retaining wall construction',
      'Water storage facilities',
      'General pavement construction',
    ],
  },
  {
    icon: FolderKanban,
    title: 'Project Management & Design',
    shortTitle: 'PM & Design',
    description: 'Our construction project managers act on behalf of our clients by offering independent, knowledge driven solutions and professional services necessary to plan, lead, organise and control the safe delivery of projects and programs from inception to reality.',
    phases: [
      {
        name: 'CONSULTANCY',
        items: [
          'Project viability/feasibility study', 
          'Preliminary site assessments', 
          'Conceptual plan designs',
          'Value analysis', 
          'Conceptual cost estimates', 
          'Preliminary schedule development', 
          'Cash flow projections', 
          'Lifecycle cost analysis', 
          'Constructability reviews', 
          'Trade contractor selection'
        ],
      },
      {
        name: 'Design & Concept',
        items: ['Architectural conceptualization', 'Structural integrity analysis', 'Interior spatial planning', 'Sustainable design integration'],
      },
      {
        name: 'Construction Execution',
        items: ['Project scheduling and planning', 'Labour and resource allocation', 'Construction cost control', 'Method statement establishment', 'Progress tracking and valuations', 'Quality control', 'Safety management'],
      },
      {
        name: 'Post Construction',
        items: ['Defects liability assessment', 'Final account analysis', 'Project handing over'],
      },
    ],
  },
  {
    icon: Truck,
    title: 'Construction Materials Supply',
    shortTitle: 'Materials Supply',
    description: 'Our logistics team is committed to delivering standard construction materials that meet project specifications as regards quality and quantity.',
    materials: [
      'Concrete and related additives',
      'General construction materials (Ballast, sand, marram, quarry dust, building blocks/stones, timber)',
      'Electrical connections and fittings materials',
      'Mechanical and Electricals materials',
      'Waterproofing materials',
      'Interior fittings materials (Gypsum, aluminium, joinery, glazing, paintworks, wall-wall carpets, flooring products)',
      'Other general materials',
    ],
  },
];

const Services = () => {
  const [activeTab, setActiveTab] = useState(0);
  const active = services[activeTab];

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="services" className="section bg-dark relative overflow-hidden">
      {/* Faded Background Image */}
      <div className="absolute inset-0 z-0 opacity-[0.03] grayscale pointer-events-none">
        <img 
          src="/projects/katani-3-bedrooms-duplex/IMG_3168.webp" 
          alt="Background" 
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Accent lines & Light Glows */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-500/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-500/20 to-transparent"></div>
      
      {/* More lights - added ambient glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-white/[0.02] rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-white/[0.02] rounded-full blur-[100px]"></div>

      <div className="container relative z-10">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="max-w-3xl mb-16"
        >
          <motion.div variants={itemVariants} className="section-label">Our Services</motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Comprehensive{' '}
            <span className="text-gradient">construction solutions.</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/40 text-xl leading-relaxed">
            We take keen interest in working together with our clients and all stakeholders involved throughout the project lifetime.
          </motion.p>
        </motion.div>

        {/* Service Tabs */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="grid lg:grid-cols-3 gap-4 mb-16"
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.button
                key={i}
                variants={itemVariants}
                onClick={() => setActiveTab(i)}
                className={`p-8 text-left transition-all duration-500 ${
                  activeTab === i
                    ? 'bg-gray-700 text-white shadow-lg shadow-black/20'
                    : 'glass-card text-white hover:border-gray-500/30 hover:-translate-y-1'
                }`}
              >
                <Icon size={32} className={`mb-4 ${activeTab === i ? 'text-white' : 'text-gray-400'}`} />
                <h3 className="font-bold text-lg mb-2">{service.shortTitle}</h3>
                <p className={`text-sm leading-relaxed ${activeTab === i ? 'text-white/70' : 'text-white/40'}`}>
                  {service.description.substring(0, 100)}...
                </p>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Active Service Detail */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-8 md:p-12"
          >
            <div className="flex items-center gap-4 mb-6">
              {React.createElement(active.icon, { size: 36, className: 'text-gray-400' })}
              <h3 className="text-2xl md:text-3xl font-bold text-white">{active.title}</h3>
            </div>
            <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-3xl">
              {active.description}
            </p>

            {/* Construction - Buildings & Civil Works */}
            {activeTab === 0 && (
              <div className="space-y-12">
                <div className="grid lg:grid-cols-3 gap-12">
                  <div className="lg:col-span-1">
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center gap-2">
                      <span className="w-8 h-px bg-gray-400"></span>
                      Buildings
                    </h4>
                    <div className="space-y-3">
                      {active.buildings.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                          <span className="text-white/60 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-1">
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-6 flex items-center gap-2">
                      <span className="w-8 h-px bg-gray-400"></span>
                      Civil Works
                    </h4>
                    <div className="space-y-3">
                      {active.civilWorks.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                          <span className="text-white/60 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Magazine Image for Formwork */}
                  <div className="lg:col-span-1">
                    <div className="magazine-img h-full min-h-[300px] relative overflow-hidden group">
                      <img 
                        src="/projects/katani-3-bedrooms-duplex/IMG_5546.webp" 
                        alt="Formwork in progress" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                      <div className="absolute bottom-6 left-6">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">Technical Excellence</span>
                        <h5 className="text-white font-bold text-lg">Formwork in Progress</h5>
                        <p className="text-white/60 text-xs mt-1">Karen Project - Slab & Beam</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Project Management Phases */}
            {activeTab === 1 && (
              <div className="grid md:grid-cols-2 gap-8">
                {active.phases.map((phase, pi) => (
                  <div key={pi} className="bg-white/[0.02] border border-white/5 p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-gray-400 font-display font-bold text-lg">0{pi + 1}</span>
                      <h4 className="text-white font-bold text-sm uppercase tracking-wide">{phase.name}</h4>
                    </div>
                    <div className="space-y-2">
                      {phase.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={14} className="text-gray-400 mt-1 flex-shrink-0" />
                          <span className="text-white/50 text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Materials Supply */}
            {activeTab === 2 && (
              <div className="grid md:grid-cols-2 gap-4">
                {active.materials.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-white/[0.02] border border-white/5">
                    <CheckCircle2 size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                    <span className="text-white/60 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-10 pt-8 border-t border-white/5">
              <a href="#contact" className="btn btn-blue inline-flex">
                Request a Quote
                <ArrowRight className="ml-3" size={16} />
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Services;
