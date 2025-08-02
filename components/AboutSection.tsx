
import React from 'react';

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-[#0a192f]/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-200">{children}</h2>
    </div>
);

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About me">
      <SectionTitle>About</SectionTitle>
      <div className="animate-fade-in-up" style={{ animationDelay: '100ms', opacity: 0 }}>
        <p className="mb-4">
          As a dedicated and versatile software engineer, I have a proven track record of developing high-quality, scalable applications across various platforms. My journey in technology began with a strong academic foundation, earning a Bachelor's in <span className="font-medium text-indigo-400">Computer Science from Karachi University</span> and a comprehensive <span className="font-medium text-indigo-400">Software Engineering Diploma from Aptech Institute</span>.
        </p>
        <p className="mb-4">
          My expertise spans both web and mobile development, with proficiency in the <span className="font-medium text-gray-200">MERN stack</span> for building dynamic web applications and <span className="font-medium text-gray-200">Flutter</span> for creating cross-platform mobile experiences. I am adept at working with technologies like PHP, Firebase, and various SQL databases to build robust back-end systems.
        </p>
        <p>
          I thrive on solving complex problems and am passionate about creating software that not only meets technical requirements but also provides a seamless and intuitive user experience. From real-time data processing in donation apps to comprehensive inventory management in POS systems, I enjoy tackling diverse challenges and delivering impactful solutions.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;