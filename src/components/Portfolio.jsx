import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, ChevronRight } from 'lucide-react';
import { projects } from '../data/projects';

const Portfolio = () => {
  // Show only the first 4 projects on home
  const homeProjects = projects.slice(0, 4);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="portfolio" className="section bg-white relative">
      <div className="container">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-col items-center text-center gap-6 mb-16 max-w-3xl mx-auto"
        >
          <motion.div variants={itemVariants} className="section-label justify-center">Our Portfolio</motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Crafting architectural <br />
            <span className="text-gradient-dark italic">lasting legacies.</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-gray-500 text-lg max-w-xl">
            Explore our curated selection of residential and commercial developments across Kenya.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {homeProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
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
                  <div className="absolute top-4 left-4 bg-gray-800 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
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
        </div>

        {/* View More CTA */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={itemVariants}
          className="flex justify-center"
        >
          <Link to="/projects" className="btn bg-gray-900 text-white hover:bg-black px-10 py-5 group">
            Explore All Projects
            <ArrowRight size={18} className="ml-3 transition-transform group-hover:translate-x-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
