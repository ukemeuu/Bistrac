import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';
import { projects, categories } from '../data/projects';

const ProjectsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation Bar */}
      <div className="bg-dark sticky top-0 z-50">
        <div className="container flex items-center justify-between py-5">
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/logo.jpg" alt="BILSTRAC Logo" className="h-10 w-10 object-contain" />
            <span className="font-display font-bold text-2xl tracking-tight text-white">BILSTRAC</span>
          </Link>
          <Link 
            to="/" 
            className="text-white/60 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider flex items-center gap-2"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Page Hero */}
      <div className="bg-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.015] rounded-full blur-[150px]"></div>
        </div>
        <div className="container relative py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-gray-500"></span>
              Our Portfolio
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Reference{' '}
              <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-white/40 text-xl max-w-2xl leading-relaxed">
              Explore our complete portfolio of construction, office fit-out, and residential projects across East Africa.
            </p>
            <div className="flex items-center gap-6 mt-10 text-sm">
              <div className="flex items-center gap-2 text-white/30">
                <span className="w-3 h-3 bg-gray-800 rounded-sm border border-white/10"></span>
                <span className="font-bold uppercase tracking-wider">{projects.length} Projects</span>
              </div>
              <div className="w-px h-4 bg-white/10"></div>
              <div className="flex items-center gap-2 text-white/30">
                <span className="w-3 h-3 bg-gray-800 rounded-sm border border-white/10"></span>
                <span className="font-bold uppercase tracking-wider">{projects.filter(p => p.status === 'Complete').length} Complete</span>
              </div>
              <div className="w-px h-4 bg-white/10"></div>
              <div className="flex items-center gap-2 text-white/30">
                <span className="w-3 h-3 bg-gray-800 rounded-sm border border-white/10"></span>
                <span className="font-bold uppercase tracking-wider">{projects.filter(p => p.status === 'In Progress').length} In Progress</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="container">
          <div className="flex flex-wrap gap-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-5 text-sm font-bold uppercase tracking-wider transition-all relative ${
                  activeCategory === cat
                    ? 'text-gray-900'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeProjectFilter"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-gray-900"
                  ></motion.div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="container py-16 md:py-24">
        <motion.div 
          layout
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div 
                key={project.id}
                layout
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <Link 
                  to={`/projects/${project.id}`}
                  className="block group relative overflow-hidden bg-white cursor-pointer border border-gray-100 hover:border-gray-300 transition-all duration-700 hover:-translate-y-1 hover:shadow-xl"
                >
                  {/* Image */}
                  <div className="relative h-56 overflow-hidden">
                    <div className="watermark-container">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="watermark-overlay"></div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>


                    {/* Status Badge */}
                    <div className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white ${
                      project.status === 'In Progress' ? 'bg-amber-700' : 'bg-gray-800'
                    }`}>
                      {project.status}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-wider mb-2">
                      <MapPin size={11} className="text-gray-400" />
                      {project.location}
                    </div>
                    <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-gray-600 transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-1">
                      {project.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className="text-xs font-bold text-gray-900 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        Details <ChevronRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-20 pt-16 border-t border-gray-200 text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ready to start your project?</h3>
          <p className="text-gray-500 text-lg mb-10 max-w-lg mx-auto">
            Let us bring your vision to life with our expertise in construction and project management.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/#contact" className="btn btn-blue inline-flex">
              Get in Touch
              <ArrowRight className="ml-3" size={16} />
            </Link>
            <Link to="/" className="inline-flex items-center gap-2 px-8 py-4 border border-gray-300 text-gray-700 font-bold text-sm uppercase tracking-wider hover:border-gray-900 hover:text-gray-900 transition-all">
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default ProjectsPage;
