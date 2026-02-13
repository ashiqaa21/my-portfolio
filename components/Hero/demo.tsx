"use client"
import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { MinimalistHero } from './minimalist-hero'; // Adjust the import path as needed
import Demo from '../Curved/Demo';

const MinimalistHeroDemo = () => {
  const navLinks = [
    { label: 'HOME', href: '#' },
    //  { label: 'ABOUT US', href: '#' },
    { label: 'PROJECTS', href: '#' },
    { label: 'SKILLS', href: '#' },
    { label: 'CONTACT', href: '#' },
   
  ];

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Linkedin, href: '#' },
  ];

  return (
<>
    <MinimalistHero
      logoText=""
      navLinks={navLinks}
      mainText="B.E in Computer Science and Engineering "
      readMoreLink="#"
      imageSrc="/images/1.png"
      imageAlt="A portrait of a person in a black turtleneck, in profile."
      overlayText={{
        part1: 'Iam a',
        part2: 'Software developer',
      }}
      socialLinks={socialLinks}
      locationText="Arlington Heights, IL"
    />

    <Demo/>
</>
  );
};

export default MinimalistHeroDemo;
