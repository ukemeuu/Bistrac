import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Briefcase, GraduationCap, ChevronRight, Layout, PenTool, Calculator, Settings } from 'lucide-react';

const teamData = {
  leadership: {
    director: {
      id: 1,
      name: 'Moses Ouma',
      role: 'Managing Director & Project Manager',
      initials: 'MO',
      email: 'info@bilstracltd.com',
      bio: 'Moses is the Managing Director and Project Manager at Bilstrac Consultants. He oversees all company operations and project delivery, ensuring excellence from inception to completion across East Africa.',
      education: 'BEng, GMEBK',
      experience: '6+ Years',
    },
    partners: [
      {
        id: 2,
        name: 'Robert Hope',
        role: 'Managing Partner & Registered Architect',
        initials: 'RH',
        email: 'robert@bilstrac.com',
        bio: 'Hope joined Bilstrac Consultants in 2024 as part of the design team, contributing valuable expertise in commercial interior design and architectural space planning. He has been actively involved in the design and coordination of office fit-out and interior refurbishment projects, particularly within public and institutional settings. His proficiency in ArchiCAD, Revit, and 3D visualization tools enables efficient development of tailored design solutions.',
        education: 'B.Arch, Technical University of Kenya | BORAQS Reg. No. A1828',
        experience: '8+ Years',
      },
      {
        id: 3,
        name: 'Isaiah Goga',
        role: 'Managing Partner & Registered QS',
        initials: 'IG',
        email: 'isaiah@bilstrac.com',
        bio: 'Expert quantity surveyor specializing in cost management, project viability studies, and contract administration.',
        education: 'B.A. Quantity Surveying | MIQSK, MAAK',
        experience: '7+ Years',
      },
      {
        id: 4,
        name: 'Felix Owino',
        role: 'Managing Partner & Mechanical Engineer',
        initials: 'FO',
        email: 'felix@bilstrac.com',
        bio: 'Owino is a Licensed mechanical professional engineer who joined Bilstrac Ltd in 2023, bringing over 12 years of experience in mechanical systems design, building services engineering, and project coordination. He has played a key role in delivering efficient, sustainable, and code-compliant mechanical solutions for commercial and institutional developments ranging from HVAC systems design and plumbing services to fire protection and mechanical infrastructure installations.',
        education: 'B.Eng Mechanical & Production, Moi University | EBK Reg. No. A5036, IEK No. M.11190',
        experience: '12+ Years',
      },
    ]
  },
  admin: {
    id: 5,
    name: 'Mevis Aurell',
    role: 'HR & Office Administrator',
    initials: 'MA',
    email: 'mevis@bilstrac.com',
    bio: 'Oversees organizational operations and human resource management to ensure seamless project support.',
    education: 'B.A. Business Administration',
    experience: '6+ Years',
  },
  departments: [
    {
      name: 'Architectural',
      icon: Layout,
      members: [
        { id: 6, name: 'Andrew Ogony', role: 'Senior Architectural Technician', initials: 'AO', experience: '8+ Years' },
        { id: 7, name: 'Austine Owich', role: 'Architectural Technician', initials: 'AW', experience: '6+ Years' },
        { id: 8, name: 'Nemwel Onsangi', role: 'Architectural Technician', initials: 'NO', experience: '5+ Years' },
        { id: 9, name: 'Vincent Mulimu', role: 'Architectural Technician', initials: 'VM', experience: '3+ Years' },
      ]
    },
    {
      name: 'Interior Design',
      icon: PenTool,
      members: [
        { id: 10, name: 'David Gitau', role: 'Lead Interior Designer', initials: 'DG', experience: '6+ Years' },
        { id: 11, name: 'Anne Karime', role: 'Interior Designer', initials: 'AK', experience: '4+ Years' },
        { id: 12, name: 'Diana Alice', role: 'Assisting Interior Designer', initials: 'DA', experience: '3+ Years' },
      ]
    },
    {
      name: 'Engineering',
      icon: Settings,
      members: [
        { id: 4, name: 'Felix Owino', role: 'Mechanical Engineer (Partner)', initials: 'FO', experience: '12+ Years' },
        { id: 14, name: 'Tom Alphonse', role: 'Construction Manager', initials: 'TA', experience: '5+ Years' },
        { id: 15, name: 'Andrew Nyansimera', role: 'Graduate Engineer', initials: 'AN', experience: '3+ Years' },
      ]
    },
    {
      name: 'Quantity Survey',
      icon: Calculator,
      members: [
        { id: 13, name: 'Euphemia Mayama', role: 'Assisting Quantity Surveyor', initials: 'EM', experience: '6+ Years' },
      ]
    },
  ]
};

const PersonNode = ({ member, onClick, size = 'md' }) => {
  const sizes = {
    sm: 'w-16 h-16 text-sm',
    md: 'w-24 h-24 text-xl',
    lg: 'w-32 h-32 text-2xl',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onClick={() => onClick(member)}
      className="flex flex-col items-center gap-3 group cursor-pointer"
    >
      <div className={`${sizes[size]} rounded-full bg-surface-light border-2 border-white/10 group-hover:border-gray-400 text-gray-400 flex items-center justify-center font-display font-bold transition-all duration-500 group-hover:shadow-lg group-hover:-translate-y-1`}>
        {member.initials}
      </div>
      <div className="text-center">
        <div className="text-white font-bold text-sm group-hover:text-gray-300 transition-colors leading-tight">
          {member.name}
        </div>
        <div className="text-white/40 text-xs mt-0.5 max-w-[160px] leading-tight">
          {member.role}
        </div>
      </div>
    </motion.div>
  );
};

const ProfileModal = ({ member, onClose }) => {
  if (!member) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
    >
      <div className="absolute inset-0 bg-dark/90 backdrop-blur-md" onClick={onClose}></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-surface border border-white/10 w-full max-w-4xl relative z-10 overflow-hidden"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-20"
        >
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-5 h-full">
          <div className="md:col-span-2 bg-surface-light p-10 flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full bg-dark border-2 border-white/10 flex items-center justify-center text-white text-4xl font-display font-bold mb-6">
              {member.initials}
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
            <p className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-8">{member.role}</p>
            
            <div className="space-y-4 w-full pt-8 border-t border-white/5">
              <a href={`mailto:${member.email}`} className="flex items-center gap-3 text-white/60 hover:text-white transition-colors text-sm">
                <Mail size={16} />
                {member.email || 'info@bilstrac.com'}
              </a>
            </div>
          </div>

          <div className="md:col-span-3 p-10 md:p-14">
            <div className="mb-10">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20 mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-white/20"></span>
                Professional Bio
              </h4>
              <p className="text-white/60 text-lg leading-relaxed">
                {member.bio || "Key member of the Bilstrac technical team, dedicated to delivering excellence in every project aspect."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20 mb-4 flex items-center gap-2">
                  <span className="w-8 h-px bg-white/20"></span>
                  Education
                </h4>
                <div className="flex items-start gap-3">
                  <GraduationCap size={18} className="text-gray-400 mt-1" />
                  <p className="text-white/80 text-sm font-medium">{member.education || "Professional Certification"}</p>
                </div>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white/20 mb-4 flex items-center gap-2">
                  <span className="w-8 h-px bg-white/20"></span>
                  Experience
                </h4>
                <div className="flex items-start gap-3">
                  <Briefcase size={18} className="text-gray-400 mt-1" />
                  <p className="text-white/80 text-sm font-medium">{member.experience || "5+ Years"}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={onClose}
              className="mt-12 text-white font-bold text-sm uppercase tracking-widest flex items-center gap-2 group hover:text-gray-400 transition-colors"
            >
              Back to Team
              <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Team = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const openProfile = (member) => setSelectedMember(member);
  const closeProfile = () => setSelectedMember(null);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="team" className="py-20 bg-dark relative overflow-hidden">
      {/* Lights & Glows */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="w-[600px] h-[600px] bg-white/[0.02] rounded-full blur-[150px]"></div>
      </div>

      <div className="container relative">
        {/* Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ staggerChildren: 0.1 }}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="section-label justify-center">Our Team</motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Bilstrac Consultants —{' '}
            <span className="text-gradient">Professional Expertise</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-white/40 text-lg mt-6 max-w-2xl mx-auto">
            A team of 15+ professionals delivering innovative architecture, interiors, masterplans and project management solutions.
          </motion.p>
        </motion.div>

        {/* ─── Managing Director ─── */}
        <div className="flex flex-col items-center mb-10">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Management</div>
          <PersonNode member={teamData.leadership.director} onClick={openProfile} size="lg" />
        </div>

        {/* Connector line */}
        <div className="w-px h-10 bg-white/10 mx-auto mb-6"></div>

        {/* ─── Managing Partners ─── */}
        <div className="flex flex-col items-center mb-16">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Managing Partners</div>
          <div className="flex flex-wrap justify-center gap-12 md:gap-16">
            {teamData.leadership.partners.map((member) => (
              <PersonNode key={member.id} member={member} onClick={openProfile} size="md" />
            ))}
          </div>
        </div>

        {/* ─── Departmental Organization ─── */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {teamData.departments.map((dept, di) => {
            const DeptIcon = dept.icon;
            return (
              <motion.div 
                key={di}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: di * 0.1 }}
                className="bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-sm relative"
              >
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-white/5">
                  <DeptIcon size={16} className="text-gray-500" />
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">{dept.name}</h4>
                </div>
                <div className="space-y-6">
                  {dept.members.map((member) => (
                    <div 
                      key={member.id}
                      onClick={() => openProfile(member)}
                      className="group cursor-pointer"
                    >
                      <div className="text-white font-bold text-sm group-hover:text-gray-300 transition-colors leading-tight">
                        {member.name}
                      </div>
                      <div className="text-white/40 text-[10px] mt-1 leading-tight uppercase tracking-wider">
                        {member.role}
                      </div>
                      {member.experience && (
                        <div className="text-white/20 text-[10px] mt-0.5 tracking-wider">
                          {member.experience}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Admin Support */}
        <div className="mt-16 pt-10 border-t border-white/5 flex flex-col items-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 mb-4">Administration</div>
          <PersonNode member={teamData.admin} onClick={openProfile} size="sm" />
        </div>

        <p className="text-center text-white/20 text-[10px] mt-12 uppercase tracking-[0.3em]">
          Departmental excellence through collaborative expertise
        </p>
      </div>

      <AnimatePresence>
        {selectedMember && (
          <ProfileModal member={selectedMember} onClose={closeProfile} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Team;
