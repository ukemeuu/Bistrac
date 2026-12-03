import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Share2, ChevronRight } from 'lucide-react';
import { blogPosts } from '../data/blog';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const BlogPostPage = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center text-gray-900">
        <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
        <Link to="/blog" className="btn btn-blue">Back to Journal</Link>
      </div>
    );
  }

  const socialIcons = [
    { name: 'Share', icon: Share2 },
    { 
      name: 'Facebook', 
      icon: (props) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
        </svg>
      )
    },
    { 
      name: 'Twitter', 
      icon: (props) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
        </svg>
      )
    },
    { 
      name: 'LinkedIn', 
      icon: (props) => (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden bg-gray-50">
        <div className="container relative z-10">
          <div className="max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link 
                to="/blog" 
                className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-900 transition-colors mb-12 text-[10px] font-bold uppercase tracking-widest group"
              >
                <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
                Back to Journal
              </Link>
              
              <div className="flex items-center gap-4 mb-8">
                <span className="px-3 py-1 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest">
                  {post.category}
                </span>
                <span className="text-gray-300 text-xs font-mono">/</span>
                <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
                {post.title}
              </h1>

              <div className="flex flex-wrap items-center gap-8 py-8 border-y border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-xs text-gray-500">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Author</div>
                    <div className="text-sm font-bold text-gray-900">{post.author}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Published</div>
                    <div className="text-sm font-bold text-gray-900">{post.date}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-16">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="mb-16"
              >
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full aspect-video object-cover mb-16 shadow-2xl"
                  loading="eager"
                  {...{ fetchpriority: "high" }}
                />
                
                <div className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-p:mb-8 text-xl font-light leading-relaxed text-gray-600 whitespace-pre-line">
                  {post.content}
                </div>
              </motion.div>

              {/* Tags/Footer */}
              <div className="pt-12 border-t border-gray-100 flex flex-wrap justify-between items-center gap-8">
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Share Article</span>
                  <div className="flex gap-2">
                    {socialIcons.map((social, i) => (
                      <button key={i} className="w-10 h-10 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:border-gray-900 transition-all">
                        <social.icon size={16} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 space-y-12">
                {/* Related Posts */}
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-widest mb-8 text-gray-900">Recent Insights</h3>
                  <div className="space-y-8">
                    {blogPosts.filter(p => p.id !== post.id).slice(0, 3).map((related) => (
                      <Link key={related.id} to={`/blog/${related.id}`} className="group block">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">{related.category}</div>
                        <h4 className="font-bold text-gray-900 group-hover:text-gray-600 transition-colors leading-tight mb-2">
                          {related.title}
                        </h4>
                        <div className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Read More</div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Newsletter Box */}
                <div className="bg-gray-900 p-8 text-white">
                  <h3 className="text-xl font-bold mb-4">Stay Informed</h3>
                  <p className="text-white/40 text-sm mb-6 font-light leading-relaxed">
                    Subscribe to our monthly newsletter for the latest insights in African construction.
                  </p>
                  <form className="space-y-4">
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm focus:outline-none focus:border-white transition-colors"
                    />
                    <button className="btn btn-blue w-full py-4 text-xs font-bold uppercase tracking-widest">
                      Subscribe
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Post CTA */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">Ready for more insights?</h2>
          <Link to="/blog" className="btn btn-blue px-10 py-5">
            Back to Journal
            <ChevronRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPostPage;
