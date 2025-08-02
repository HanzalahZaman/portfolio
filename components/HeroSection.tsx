
import React, { useState, useEffect } from 'react';
import { GithubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './IconComponents';

const HeroSection: React.FC = () => {
  const [activeNav, setActiveNav] = useState('about');

  useEffect(() => {
    const sections = ['about', 'skills', 'projects', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    }, { rootMargin: '-30% 0px -70% 0px' });

    sections.forEach(id => {
      const el = document.getElementById(id);
      if(el) observer.observe(el);
    });

    return () => {
      sections.forEach(id => {
        const el = document.getElementById(id);
        if(el) observer.unobserve(el);
      });
    };
  }, []);

  const navLinkClasses = (id: string) => 
    `flex items-center py-3 cursor-pointer group focus:outline-none ${
      activeNav === id
        ? 'text-indigo-400'
        : 'text-gray-400 hover:text-indigo-400 focus:text-indigo-400'
    }`;

  const navIndicatorClasses = (id: string) => 
    `mr-4 h-px w-8 bg-gray-600 transition-all group-hover:w-16 group-hover:bg-indigo-400 group-focus-visible:w-16 group-focus-visible:bg-indigo-400 motion-reduce:transition-none ${
      activeNav === id ? 'w-16 bg-indigo-400' : ''
    }`;

  const navTextClasses = "text-xs font-bold uppercase tracking-widest";

  return (
    <div className="animate-fade-in-up">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-200 sm:text-5xl">
          Hanzalah Zaman
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-gray-200 sm:text-xl">
          Full-Stack Software Engineer
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          I craft exceptional digital experiences, building scalable and intuitive applications for the web and mobile.
        </p>
      </div>

      <nav className="nav hidden lg:block" aria-label="In-page jump links">
        <ul className="mt-16 w-max">
          <li>
            <a className={navLinkClasses('about')} href="#about">
              <span className={navIndicatorClasses('about')}></span>
              <span className={navTextClasses}>About</span>
            </a>
          </li>
          <li>
            <a className={navLinkClasses('skills')} href="#skills">
              <span className={navIndicatorClasses('skills')}></span>
              <span className={navTextClasses}>Skills</span>
            </a>
          </li>
          <li>
            <a className={navLinkClasses('projects')} href="#projects">
              <span className={navIndicatorClasses('projects')}></span>
              <span className={navTextClasses}>Projects</span>
            </a>
          </li>
           <li>
            <a className={navLinkClasses('contact')} href="#contact">
              <span className={navIndicatorClasses('contact')}></span>
              <span className={navTextClasses}>Contact</span>
            </a>
          </li>
        </ul>
      </nav>

      <div className="mt-8 flex items-center" aria-label="Social media">
          <a href="mailto:hanzalahzaman927@gmail.com" className="mr-4 text-gray-400 hover:text-indigo-400">
            <span className="sr-only">Email</span>
            <MailIcon />
          </a>
          <a href="tel:+923165180043" className="mr-4 text-gray-400 hover:text-indigo-400">
            <span className="sr-only">Phone</span>
            <PhoneIcon />
          </a>
          <a href="https://github.com/hanzalahzaman" target="_blank" rel="noreferrer" className="mr-4 text-gray-400 hover:text-indigo-400">
            <span className="sr-only">GitHub</span>
            <GithubIcon />
          </a>
          <a href="https://linkedin.com/in/hanzalah-zaman" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-indigo-400">
            <span className="sr-only">LinkedIn</span>
            <LinkedInIcon />
          </a>
      </div>
    </div>
  );
};

export default HeroSection;