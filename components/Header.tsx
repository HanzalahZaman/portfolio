
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 z-50 w-full bg-[#0a192f]/75 backdrop-blur-sm lg:hidden">
      <div className="mx-auto max-w-screen-xl px-6 py-3">
        <div className="flex items-center justify-between">
          <a href="#about" className="text-lg font-bold tracking-tight text-gray-200 hover:text-indigo-400">
            Hanzalah Zaman
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;