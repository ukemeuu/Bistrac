import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar, Briefcase, CheckCircle2, ChevronRight } from 'lucide-react';
import { projects } from '../data/projects';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ProjectDetailsPage = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen bg-dark flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link to="/projects" className="btn btn-blue">Back to Portfolio</Link>
      </div>
    );
  }

  const stats = [
    { label: 'Location', value: project.location, icon: MapPin },
    { label: 'Status', value: project.status, icon: CheckCircle2 },
    { label: 'Client', value: project.client || 'Private Client', icon: Briefcase },
    { label: 'Year', value: project.year || '2023', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-dark text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
        <div className="watermark-container">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
            loading="eager"
            {...{ fetchpriority: "high" }}
          />
          <div className="watermark-overlay"></div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent"></div>
        
        <div className="container absolute bottom-0 left-0 right-0 pb-16">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link 
              to="/projects" 
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8 text-sm uppercase tracking-widest font-bold group"
            >
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
              Back to Portfolio
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-white/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest">
                {project.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold leading-tight">
              {project.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Main Info */}
            <div className="lg:col-span-2">
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-8 h-px bg-white/20"></span>
                  Overview
                </h2>
                <p className="text-white/60 text-lg leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {project.features && (
                <div className="mb-12">
                  <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                    <span className="w-8 h-px bg-white/20"></span>
                    Key Features
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-4 bg-white/[0.03] p-6 border border-white/5">
                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 text-gray-400">
                          <CheckCircle2 size={16} />
                        </div>
                        <span className="text-white/80 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Stats */}
            <div className="lg:col-span-1">
              <div className="bg-white/[0.02] border border-white/5 p-8 md:p-10 sticky top-32">
                <h3 className="text-lg font-bold uppercase tracking-widest mb-10 text-gray-400">Project Details</h3>
                <div className="space-y-8">
                  {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div key={i} className="flex items-start gap-5 group">
                        <div className="w-10 h-10 bg-white/5 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-white group-hover:text-dark">
                          <Icon size={18} className="text-gray-500 group-hover:text-dark" />
                        </div>
                        <div>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">{stat.label}</div>
                          <div className="text-white font-medium">{stat.value}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-12 pt-10 border-t border-white/5">
                  <a 
                    href="https://wa.me/254700429857" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-blue w-full py-5"
                  >
                    Inquire About This
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {project.gallery && (
        <section className="pb-32">
          <div className="container">
            <h2 className="text-2xl font-bold mb-12 flex items-center gap-3">
              <span className="w-8 h-px bg-white/20"></span>
              Project Gallery
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.gallery.map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative group overflow-hidden ${i === 0 ? 'md:col-span-2 md:row-span-2 h-[600px]' : 'h-[300px]'}`}
                >
                  <div className="watermark-container h-full">
                    <img 
                      src={img} 
                      alt={`${project.title} gallery ${i}`} 
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="watermark-overlay"></div>
                  </div>
                  <div className="absolute inset-0 bg-dark/20 group-hover:bg-dark/0 transition-colors"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Projects */}
      <section className="py-24 bg-surface border-t border-white/5">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-12">Looking for more?</h2>
          <Link to="/projects" className="btn btn-blue px-10 py-5">
            View All Projects
            <ChevronRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProjectDetailsPage;
