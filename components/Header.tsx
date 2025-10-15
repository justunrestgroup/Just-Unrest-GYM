import React from 'react';
import LogoIcon from './icons/LogoIcon';

const Header: React.FC = () => {
  return (
    <header className="w-full py-20 md:py-24 flex flex-col items-center justify-center text-center text-white bg-gradient-to-b from-gray-900 via-gray-800 to-black">
      <div className="flex flex-col items-center p-4">
        <LogoIcon className="w-24 h-24 md:w-28 md:h-28 mb-6 text-white" />
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-wider">
          Just Unrest GYM
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-400 italic">
          Created by Just Unrest Group
        </p>
      </div>
    </header>
  );
};

export default Header;
