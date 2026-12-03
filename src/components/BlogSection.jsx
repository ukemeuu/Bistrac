import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User, Clock } from 'lucide-react';
import { blogPosts } from '../data/blog';

const BlogSection = () => {
  // Show only the latest 3 posts on home
  const recentPosts = blogPosts.slice(0, 3);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="blog" className="section bg-white relative overflow-hidden">
      <div className="container">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <motion.div variants={itemVariants} className="section-label text-gray-400">Insights</motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Knowledge for the{' '}
              <span className="text-gradient-dark italic">modern builder.</span>
            </motion.h2>
          </div>
          <motion.div variants={itemVariants}>
            <Link to="/blog" className="flex items-center gap-3 group text-gray-900 font-bold uppercase tracking-widest text-xs hover:text-gray-500 transition-colors">
              Explore All Articles
              <div className="w-10 h-10 border border-gray-200 flex items-center justify-center group-hover:border-gray-900 transition-colors">
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {recentPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={itemVariants}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <Link to={`/blog/${post.id}`} className="block">
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-gray-100">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-gray-900">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">
                  <span className="flex items-center gap-2">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>

                {/* Title & Excerpt */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-gray-600 transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2 font-light">
                  {post.excerpt}
                </p>

                {/* Read More */}
                <div className="flex items-center gap-2 text-gray-900 text-xs font-bold uppercase tracking-widest">
                  Read Article
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
