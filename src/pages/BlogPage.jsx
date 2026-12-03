import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { blogPosts } from '../data/blog';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BlogPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Page Hero */}
      <div className="bg-dark relative overflow-hidden pt-32">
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
              Insights & Expertise
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              The Bilstrac{' '}
              <span className="text-gradient italic">Journal</span>
            </h1>
            <p className="text-white/40 text-xl max-w-2xl leading-relaxed">
              Perspectives on architectural innovation, construction technology, and the future of design in East Africa.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="container py-24">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 lg:gap-16"
        >
          {blogPosts.map((post) => (
            <motion.article
              key={post.id}
              variants={itemVariants}
              className="group"
            >
              <Link to={`/blog/${post.id}`} className="block">
                <div className="relative aspect-[16/9] overflow-hidden mb-8 bg-gray-100">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-6 left-6">
                    <span className="px-4 py-1.5 bg-white/95 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-gray-900 shadow-xl">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-6">
                  <span className="flex items-center gap-2">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 group-hover:text-gray-600 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8 font-light">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-3 text-gray-900 text-sm font-bold uppercase tracking-widest group-hover:gap-5 transition-all">
                  Read Article
                  <ArrowRight size={16} />
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPage;
