"use client"
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Project {
  title: string;
  cat: string;
  img: string;
  x: string;
  y: string;
  url: string; // Added URL field
}

const projects: Project[] = [
  { 
    title: "Alumni Connect", 
    cat: "Development", 
    img: "/images/1.jpeg", 
    x: "10%", 
    y: "25%",
    url: "https://your-link.com/alumni" 
  },
  { 
    title: "Cyber Shield", 
    cat: "Security", 
    img: "/images/1.jpeg", 
    x: "65%", 
    y: "20%",
    url: "https://your-link.com/security" 
  },
  { 
    title: "Mind Matrix", 
    cat: "GenAI", 
    img: "/images/1.jpeg", 
    x: "40%", 
    y: "55%",
    url: "https://your-link.com/genai" 
  },
  { 
    title: "FinTrack", 
    cat: "SaaS", 
    img: "/images/1.jpeg", 
    x: "15%", 
    y: "75%",
    url: "https://your-link.com/fintrack" 
  },
  { 
    title: "Creative Lab", 
    cat: "UI/UX", 
    img: "/images/1.jpeg", 
    x: "70%", 
    y: "75%",
    url: "https://your-link.com/creative" 
  },
];

const MagneticProject = ({ project, mouseX, mouseY }: { project: Project, mouseX: any, mouseY: any }) => {
  const ref = useRef<HTMLDivElement>(null);

  const offX = useTransform(mouseX, (val: number) => {
    if (!ref.current) return 0;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    return (val - centerX) * 0.1;
  });

  const offY = useTransform(mouseY, (val: number) => {
    if (!ref.current) return 0;
    const rect = ref.current.getBoundingClientRect();
    const centerY = rect.top + rect.height / 2;
    return (val - centerY) * 0.1;
  });

  const springX = useSpring(offX, { stiffness: 150, damping: 15 });
  const springY = useSpring(offY, { stiffness: 150, damping: 15 });

  return (
    <motion.div
      ref={ref}
      style={{
        left: project.x,
        top: project.y,
        x: springX,
        y: springY,
      }}
      className="absolute group z-10"
    >
      <a 
        href={project.url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="block cursor-none" // Kept cursor-none to allow the custom circle to follow
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="relative overflow-hidden rounded-2xl shadow-2xl w-48 h-64 md:w-64 md:h-80 border border-black/5"
        >
          <img 
            src={project.img} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
            alt={project.title} 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
            <p className="text-[10px] text-purple-400 font-bold uppercase tracking-widest">{project.cat}</p>
            <h4 className="text-white text-xl font-black">{project.title}</h4>
            <span className="text-[10px] text-white/50 mt-2 font-mono">CLICK TO VIEW →</span>
          </div>
        </motion.div>
      </a>
    </motion.div>
  );
};

const MagneticGrid: React.FC = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <section 
      onMouseMove={handleMouseMove}
      className="relative h-[130vh] bg-amber-50 overflow-hidden"
    >
      {/* Heading Section */}
      <div className="absolute top-20 left-0 w-full z-0 px-10 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
       
          <h2 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-none">
            My<br />
            <span className="text-transparent border-text" style={{ WebkitTextStroke: '2px #111' }}>
              Projects
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Background Text Overlay */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <h2 className="text-[25vw] font-black text-black/[0.02] leading-none">WORKS</h2>
      </div>

      <div className="relative w-full h-full">
        {projects.map((p, i) => (
          <MagneticProject key={i} project={p} mouseX={mouseX} mouseY={mouseY} />
        ))}
      </div>

      {/* Floating Custom Cursor */}
      <motion.div 
        style={{ x: mouseX, y: mouseY }}
        className="fixed top-0 left-0 w-12 h-12 rounded-full border-2 border-purple-500 mix-blend-difference pointer-events-none z-50 -ml-6 -mt-6 flex items-center justify-center"
      >
        <div className="w-1 h-1 bg-purple-500 rounded-full" />
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-400 font-mono text-[10px] tracking-widest uppercase">
        Click a project to explore
      </div>
    </section>
  );
};

export default MagneticGrid;