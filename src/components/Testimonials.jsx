import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'James Mwangi',
    role: 'CEO, Mwangi Properties Ltd',
    text: 'BILSTRAC delivered our Kileleshwa project ahead of schedule and under budget. Their project management expertise and transparent communication made a complex development feel seamless.',
    initials: 'JM',
    image: '/projects/karen-maisonette/200975.webp',
    rating: 5,
  },
  {
    name: 'Amina Hassan',
    role: 'Director, Coastal Developers',
    text: 'The quantity surveying team at BILSTRAC saved us over 15% in construction costs through strategic value engineering. Their attention to detail in cost management is unmatched in the Kenyan market.',
    initials: 'AH',
    image: '/projects/joska-villa/Front View.webp',
    rating: 5,
  },
  {
    name: 'David Ochieng',
    role: 'Project Lead, Infrastructure Kenya',
    text: 'Working with BILSTRAC on our Thika Highway project was transformative. Their structural engineering solutions were innovative, safe, and fully compliant with all regulatory requirements.',
    initials: 'DO',
    image: '/projects/nziu-villa/Exterior_2 - Photo.webp',
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="section bg-surface relative overflow-hidden">
      {/* Faded editorial background image */}
      <div className="absolute inset-0">
        <img
          src="/projects/karen-villa/Exterior_1 - Photo.webp"
          alt=""
          className="w-full h-full object-cover opacity-[0.08]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-surface/95 via-transparent to-surface/95"></div>
      </div>
      
      {/* Lights & Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] rounded-full blur-[150px]"></div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Left: Header */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.1 }}
            className="lg:col-span-2"
          >
            <motion.div variants={itemVariants} className="section-label">Testimonials</motion.div>
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Authentic stories from{' '}
              <span className="text-gradient">our valued clients.</span>
            </motion.h2>
            <motion.p variants={itemVariants} className="text-white/40 text-lg leading-relaxed mb-8">
              Our track record speaks through the success stories of our partners across Kenya and East Africa.
            </motion.p>

            {/* Navigation */}
            <motion.div variants={itemVariants} className="flex items-center gap-4">
              <button
                onClick={prev}
                className="w-14 h-14 border border-white/10 flex items-center justify-center text-white/50 hover:border-white hover:text-white transition-all duration-300 hover:shadow-lg"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="w-14 h-14 border border-white/10 flex items-center justify-center text-white/50 hover:border-white hover:text-white transition-all duration-300 hover:shadow-lg"
              >
                <ChevronRight size={20} />
              </button>
              <span className="text-white/20 text-sm font-mono ml-2">
                {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </span>
            </motion.div>
          </motion.div>

          {/* Right: Testimonial Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 relative"
          >
            <AnimatePresence mode="wait">
              <motion.div 
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-card p-0 relative overflow-hidden"
              >
                <div className="grid md:grid-cols-5 h-full min-h-[400px]">
                  {/* Testimonial Project Image (New) */}
                  <div className="md:col-span-2 relative group overflow-hidden hidden md:block">
                    <img 
                      src={testimonials[current].image} 
                      alt="Project" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                    <div className="absolute bottom-6 left-6 text-white text-[10px] font-bold uppercase tracking-widest bg-white/10 backdrop-blur-md px-3 py-1">
                      Project Site
                    </div>
                  </div>

                  {/* Testimonial Content */}
                  <div className="md:col-span-3 p-10 md:p-12 relative flex flex-col justify-center">
                    {/* Star rating */}
                    <div className="flex gap-1 mb-6 relative z-10">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star key={i} size={14} className="text-gray-400 fill-gray-400" />
                      ))}
                    </div>

                    <p className="text-white/80 text-xl leading-relaxed font-light mb-10 relative z-10 italic">
                      {testimonials[current].text}
                    </p>

                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-12 h-12 bg-gray-700 text-white flex items-center justify-center font-bold text-sm">
                        {testimonials[current].initials}
                      </div>
                      <div>
                        <div className="font-bold text-white text-base">{testimonials[current].name}</div>
                        <div className="text-white/40 text-[10px] uppercase tracking-wider">{testimonials[current].role}</div>
                      </div>
                    </div>

                    {/* Counter removed for minimalist style */}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
