"use client"
import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: "Novigo Solutions",
    role: "Salesforce Intern",
    period: "July - Oct 2025",
    description: "Developed Alumni Website and optimized performance by 50%.",
    logo: "/images/novigo.jpeg",
    bgColor: "bg-sky-100", // Light Cream
    textColor: "text-[#180c59]"
  },
  {
    company: "Future Intern",
    role: "Cyber Security",
    period: "Oct - Nov 2024",
    description: "Deep dive into security protocols and hands-on threat analysis.",
    logo: "/images/f5.jpeg",
    bgColor: "bg-[#f7ebcd]", // Light Blue-Grey
    textColor: " text-amber-900"
  },
  {
    company: "Mind Matrix",
    role: "Android Developer",
    period: "Feb - June 2026",
    description: "Building GenAI mobile apps with advanced Android tools.",
    logo: "/images/mind1.jpeg",
    bgColor: "bg-[#daf7f8]", // Light Purple
    textColor: "text-[#118591]"
  }
];

const StackedCard = ({ exp, index }: { exp: any, index: number }) => {
  return (
    <div 
      className="sticky top-24 mb-12 " 
      style={{ paddingTop: `${index * 20}px` }} // Creates the "stacked" offset look
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "circOut" }}
        className={`w-full max-w-4xl mx-auto rounded-[40px] p-8 md:p-16 shadow-2xl border border-black/5 ${exp.bgColor} ${exp.textColor} flex flex-col md:flex-row gap-8 items-center`}
      >
        <div className="flex-1">
          <span className="text-xs font-black tracking-[0.3em] uppercase opacity-60">
            {exp.period}
          </span>
          <h3 className="text-4xl md:text-5xl font-black mt-4 mb-2 tracking-tighter">
            {exp.role}
          </h3>
          <p className="text-xl font-bold opacity-80 mb-6">{exp.company}</p>
          <p className="text-lg font-medium leading-relaxed max-w-md opacity-70">
            {exp.description}
          </p>
        </div>

        <div className="relative">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="w-48 h-48 rounded-3xl overflow-hidden shadow-2xl bg-white p-4"
          >
            <img 
              src={exp.logo} 
              alt={exp.company} 
              className="w-full h-full object-contain"
            />
          </motion.div>
          {/* Decorative number badge */}
          <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-white flex items-center justify-center font-black shadow-lg text-black">
            0{index + 1}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const StackingExperience: React.FC = () => {
  return (
    <section className="bg-amber-50 py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-24 text-center">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-6xl md:text-6xl uppercase tracking-wide font-black  tracking-tighter mb-4"
            >
                Internships
            </motion.h2>
            <div className="h-2 w-24 bg-black rounded-full" />
        </div>

        <div className="relative">
          {experiences.map((exp, index) => (
            <StackedCard key={index} exp={exp} index={index} />
          ))}
        </div>
      
      </div>
    </section>
  );
};

export default StackingExperience;