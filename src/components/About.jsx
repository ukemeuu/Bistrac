import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Building2, Target, Eye } from 'lucide-react';

const About = () => {
  const stats = [
    { number: '2021', label: 'Established', icon: Building2 },
    { number: '15+', label: 'Team Members', icon: Users },
    { number: 'KES 270M+', label: 'Projects Delivered', icon: Award },
    { number: 'East Africa', label: 'Operations', icon: Target },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="section bg-surface relative overflow-hidden">
      {/* Intense glow accents for "more light" */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-[140px]"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px]"></div>

      <div className="container">
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
          className="section-label"
        >
          About Us
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center mb-24">
          {/* Left: Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-10">
              <span className="text-gradient">Construction experts</span>{' '}
              actualizing your world.
            </motion.h2>
            <motion.div variants={itemVariants} className="space-y-6 text-white/50 text-lg leading-relaxed">
              <p>
                At Bilstrac Consultants Co.Ltd, we create solutions based on our clients' needs courtesy of our prodigious passion for innovation deeply embodied in our systems.
              </p>
              <p>
                We are a design-based collective delivering innovative architecture, interiors, masterplans, project management and graphic design solutions that transcend convention, engage and inspire our clients.
              </p>
              <p>
                Bilstrac Consultants Co.Ltd is a private limited company established in 2021 and is based in Nairobi, Kenya with operations in East Africa.
              </p>
              {/* Sector Categories */}
              <div className="flex flex-wrap gap-3 pt-4">
                {['Commercial', 'Residential', 'Industrial', 'Civic & Cultural'].map((sector) => (
                  <span key={sector} className="text-xs font-bold uppercase tracking-wider px-4 py-2 border border-white/10 text-white/60">
                    {sector}
                  </span>
                ))}
              </div>
            </motion.div>
            <motion.div variants={itemVariants} className="mt-10">
              <a href="#services" className="btn btn-blue inline-flex">
                Explore Our Services
                <ArrowRight className="ml-3" size={16} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Magazine Image + Stats overlay */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Main Image */}
            <div className="magazine-img relative overflow-hidden shadow-2xl">
              <img
                src="/projects/ahero-countryside-villa/Front View.webp"
                alt="Bilstrac project excellence"
                className="w-full h-[500px] object-cover transition-transform duration-1000 hover:scale-105"
                loading="lazy"
              />
            </div>
            {/* Floating Stats Card */}
            <motion.div 
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-8 -left-8 bg-surface-light border border-white/10 p-6 backdrop-blur-xl shadow-2xl animate-float hidden md:block"
            >
              <div className="stat-number text-3xl">KES 270M+</div>
              <div className="text-white/60 text-sm mt-1">Projects Delivered</div>
            </motion.div>
            {/* Accent Line */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-white/10 hidden md:block"></div>

            {/* Stats Grid (below image on mobile) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 md:hidden">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="glass-card p-5 transition-all duration-300">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white/5 flex items-center justify-center flex-shrink-0">
                        <Icon size={20} className="text-gray-400" />
                      </div>
                      <div>
                        <div className="stat-number text-xl leading-none mb-1">{stat.number}</div>
                        <div className="text-white/40 text-[10px] uppercase tracking-wider font-bold">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Mission & Vision Section */}
        <div className="space-y-8">
          {/* Top Imagery for Mission (New) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full h-64 md:h-80 overflow-hidden relative group"
          >
          <div className="h-full">
            <img 
              src="/projects/sega-maisonette/Front View.webp" 
              alt="Architectural Vision" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              loading="lazy"
            />
          </div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <h3 className="text-white font-display font-bold text-3xl tracking-tight uppercase">Our Foundation</h3>
            </div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-8"
          >
            {/* Mission */}
            <motion.div 
              variants={itemVariants}
              className="glass-card p-10 md:p-12 relative group hover:border-white/20 hover:shadow-lg transition-all duration-500 overflow-hidden"
            >
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">Our Mission</h4>
              <p className="text-white/80 text-xl md:text-2xl leading-relaxed font-light italic">
                To actualize our clients' world within feasible timelines, acceptable standards and agreed cost.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div 
              variants={itemVariants}
              className="glass-card p-10 md:p-12 relative group hover:border-white/20 hover:shadow-lg transition-all duration-500 overflow-hidden"
            >
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400 mb-4">Our Vision</h4>
              <p className="text-white/80 text-xl md:text-2xl leading-relaxed font-light italic">
                Being a dependable and the preferred firm offering value in our services.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
