
import React from 'react';

const SkillsSection: React.FC = () => {
  const skills = [
    'TypeScript', 'JavaScript', 'React', 'Node.js', 'Express.js', 
    'Flutter', 'Firebase', 'PHP', 'Laravel', 'HTML', 'CSS', 'Tailwind CSS',
    'SQL', 'MongoDB', 'Native Development'
  ];

  return (
    <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Skills">
        <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0a192f]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
            <h2 className="text-sm font-bold uppercase tracking-widest text-gray-200">Skills</h2>
        </div>
        <div className="flex flex-wrap gap-2 animate-fade-in-up" style={{ animationDelay: '200ms', opacity: 0 }}>
            {skills.map((skill, index) => (
                <div key={index} className="flex items-center rounded-full bg-indigo-400/10 px-3 py-1 text-sm font-medium leading-5 text-indigo-300">
                    {skill}
                </div>
            ))}
        </div>
    </section>
  );
};

export default SkillsSection;