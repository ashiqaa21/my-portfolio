"use client"
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Instagram, ArrowUp } from 'lucide-react';

const SmallStunningFooter = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-amber-50 py-12 px-6">
      {/* The Floating Dock */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto bg-white/40 backdrop-blur-xl border border-white/20 rounded-3xl p-6 md:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] flex flex-col md:flex-row items-center justify-between gap-6"
      >
        {/* Left: Branding & Status */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="h-3 w-3 rounded-full bg-[#e8b81a] animate-ping absolute" />
            <div className="h-3 w-3 rounded-full bg-[#e8b81a] relative" />
          </div>
          <div>
            <h4 className="text-sm font-black text-zinc-900 leading-none">READY TO BUILD</h4>
            {/* <p className="text-[10px] text-zinc-500 font-mono mt-1 uppercase tracking-widest">Available for hire</p> */}
        <a href="">    <p className="text-[10px] text-zinc-800 hover:scale-105 transition duration-300 font-mono mt-1 uppercase tracking-widest bg-[#e8b81a] py-2 px-2 -ml-1 rounded-full">Download my resume</p></a>
          </div>
        </div>

        {/* Center: Social Icons with Tooltips */}
        <div className="flex items-center gap-3 bg-white/50 p-2 rounded-2xl border border-white/50">
          {[
            { icon: <Github size={20} />, link: "#" },
            { icon: <Linkedin size={20} />, link: "#" },
            { icon: <Instagram size={20} />, link: "#" },
            { icon: <Mail size={20} />, link: "mailto:ashikahaneef@gmail.com" },
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              whileHover={{ scale: 1.1, backgroundColor: '#fff' }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-zinc-600 hover:text-[#e8b81a] transition-colors shadow-sm"
            >
              {item.icon}
            </motion.a>
          ))}
        </div>

        {/* Right: Scroll to Top Button */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ y: -5 }}
          className="flex items-center gap-2 text-xs font-black uppercase tracking-wider bg-[#e8b81a] text-white px-5 py-3 rounded-xl  transition-colors shadow-lg shadow-yellow-200"
        >
          Back to top <ArrowUp size={14} />
        </motion.button>
      </motion.div>

      {/* Minimalist Bottom Bar */}
      <div className="mt-12 text-center">
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.5em] mb-2">
          © 2026 — Ashika NH
        </p>
        <div className="h-1 w-12 bg-[#e8b81a] mx-auto rounded-full" />
      </div>
    </footer>
  );
};

export default SmallStunningFooter;