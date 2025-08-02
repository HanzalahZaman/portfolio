
import React from 'react';
import { Project } from '../types';
import { ArrowIcon } from './IconComponents';

const projects: Project[] = [
    {
        title: 'Donation App',
        description: 'A comprehensive mobile application built with Flutter and Firebase, enabling real-time donation tracking. Features a seamless fund addition process, campaign monitoring, and automated generation of PDF receipts for donors.',
        tags: ['Flutter', 'Firebase', 'Dart', 'PDF Generation'],
    },
    {
        title: 'Restaurant POS Mobile App',
        description: 'A robust Point-of-Sale (POS) system for restaurants. The app facilitates efficient inventory management, product additions, and streamlined order taking, complete with invoice generation and order history.',
        tags: ['Flutter', 'Firebase', 'Mobile', 'State Management'],
    },
    {
        title: 'Business Management Website',
        description: 'A full-scale business management portal with modules for e-commerce order tracking, real-time inventory, loan management, and a system for creating professional quotations and invoices in PDF format.',
        tags: ['PHP', 'Laravel', 'SQL', 'JavaScript', 'Bootstrap'],
    },
    {
        title: 'Ecommerce Website',
        description: 'A feature-rich e-commerce platform built using the MERN stack. Includes a dynamic product catalog, intuitive shopping cart, secure checkout, customer accounts, and a comprehensive admin panel.',
        tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    },
    {
        title: 'Astrologer Web & Mobile App',
        description: 'Contributed to a large-scale astrology platform, involving both a PHP/Laravel web app and a Flutter mobile app. The platform connects users with astrologers for consultations, featuring appointment scheduling and live chat.',
        tags: ['PHP', 'Laravel', 'Flutter', 'Web Sockets'],
    },
    {
        title: 'Prize Bond Checker App',
        description: 'A user-friendly mobile utility to effortlessly check prize bond numbers against official government draws. Users can save their bond numbers and receive push notifications for new draw results.',
        tags: ['Flutter', 'API Integration', 'Push Notifications'],
    },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <li className="mb-12 animate-fade-in-up" style={{ animationDelay: '300ms', opacity: 0 }}>
        <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
            <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-gray-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
            <div className="z-10 sm:col-span-8">
                <h3 className="font-medium leading-snug text-gray-200">
                    <a href="#" className="inline-flex items-baseline font-medium leading-tight text-gray-200 hover:text-indigo-400 focus-visible:text-indigo-400 group/link text-base">
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                        <span>{project.title} <ArrowIcon /></span>
                    </a>
                </h3>
                <p className="mt-2 text-sm leading-normal">{project.description}</p>
                <ul className="mt-2 flex flex-wrap" aria-label="Technologies used:">
                    {project.tags.map((tag, index) => (
                        <li key={index} className="mr-1.5 mt-2">
                            <div className="flex items-center rounded-full bg-indigo-400/10 px-3 py-1 text-xs font-medium leading-5 text-indigo-300">{tag}</div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </li>
);

const ProjectsSection: React.FC = () => {
  return (
    <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
        <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0a192f]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-200">Projects</h2>
        </div>
        <ul className="group/list">
            {projects.map((project, index) => (
                <ProjectCard key={index} project={project} />
            ))}
        </ul>
    </section>
  );
};

export default ProjectsSection;