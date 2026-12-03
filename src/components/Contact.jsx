import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, Globe, Calendar, ExternalLink, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formStatus, setFormStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    const form = e.target;
    const data = new FormData(form);
    
    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormStatus('success');
        form.reset();
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <section id="contact" className="section bg-dark relative overflow-hidden">
      {/* Intense accent lines & lights */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[140px]"></div>

      <div className="container">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="max-w-3xl mb-16"
        >
          <motion.div variants={itemVariants} className="section-label">Get In Touch</motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Let's build something{' '}
            <span className="text-gradient">extraordinary</span> together.
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/40 text-xl leading-relaxed">
            Ready to actualize your vision? Reach out to our consultants or schedule a direct appointment today.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left: Contact Info & Scheduling */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="lg:col-span-2 space-y-6"
          >
            {/* Scheduling Card (New - Lead Conversion) */}
            <motion.div 
              variants={itemVariants}
              className="bg-white/5 border border-white/10 p-8 rounded-sm group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.03] rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <Calendar className="text-gray-400 mb-6" size={32} />
              <h3 className="text-white font-bold text-xl mb-3">Schedule a Consultation</h3>
              <p className="text-white/50 text-sm mb-6 leading-relaxed">
                Book a 30-minute introductory meeting with our lead consultants via Google Calendar.
              </p>
              <a 
                href="https://calendar.google.com/calendar/u/0/appointments/schedules/placeholder" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-blue w-full flex items-center justify-center gap-3"
              >
                Book Appointment
                <ExternalLink size={16} />
              </a>
            </motion.div>

            {[
              { icon: Phone, label: 'Call Us', value: '0700 429 857', href: 'tel:+254700429857' },
              { icon: MessageSquare, label: 'WhatsApp', value: '0700 429 857', href: 'https://wa.me/254700429857' },
              { icon: Mail, label: 'Email Us', value: 'info@bilstracltd.com', href: 'mailto:info@bilstracltd.com' },
              { icon: MapPin, label: 'Visit Our Office', value: 'Purple Tower, Mombasa Rd. Nairobi', href: '#' },
            ].map((item, i) => (
              <motion.a 
                key={i} 
                variants={itemVariants}
                href={item.href} 
                className="flex items-start gap-5 group glass-card p-5 transition-all duration-300 hover:border-white/20 hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-dark transition-all">
                  <item.icon size={20} className="text-gray-400 group-hover:text-dark" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">{item.label}</div>
                  <div className="text-white text-base font-medium truncate">{item.value}</div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          {/* Right: Contact Form (3 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} action="https://formspree.io/f/mwvypdnd" method="POST" className="glass-card p-8 md:p-12 relative overflow-hidden bg-white/[0.01]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full blur-3xl"></div>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3 block">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full border-b border-white/10 bg-transparent py-4 text-white focus:outline-none focus:border-white/40 transition-colors text-lg placeholder:text-white/10"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3 block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full border-b border-white/10 bg-transparent py-4 text-white focus:outline-none focus:border-white/40 transition-colors text-lg placeholder:text-white/10"
                    placeholder="you@company.co.ke"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3 block">Service Needed</label>
                <select name="service" required className="w-full border-b border-white/10 bg-transparent py-4 text-white/50 focus:outline-none focus:border-white/40 transition-colors text-lg appearance-none cursor-pointer">
                  <option value="" className="bg-dark">Select a service</option>
                  <option value="Buildings & Civil Works Construction" className="bg-dark">Buildings & Civil Works Construction</option>
                  <option value="Project Management & Design" className="bg-dark">Project Management & Design</option>
                  <option value="Consultancy" className="bg-dark">Consultancy</option>
                  <option value="Construction Materials Supply" className="bg-dark">Construction Materials Supply</option>
                </select>
              </div>
              <div className="mb-8">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-3 block">Project Details</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full border-b border-white/10 bg-transparent py-4 text-white focus:outline-none focus:border-white/40 transition-colors text-lg resize-none placeholder:text-white/10"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              {formStatus === 'success' ? (
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-sm text-center">
                  Your inquiry has been successfully submitted. A member of our team will contact you shortly.
                </div>
              ) : formStatus === 'error' ? (
                <div className="text-red-400 text-sm text-center mb-4">
                  Something went wrong. Please try again later.
                </div>
              ) : null}
              {formStatus !== 'success' && (
                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className={`btn btn-blue w-full md:w-auto px-10 py-5 ${formStatus === 'submitting' ? 'opacity-50 cursor-not-allowed' : 'hover:-translate-y-1 transition-transform'}`}
                >
                  <Send size={14} className="mr-3" />
                  {formStatus === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                </button>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
