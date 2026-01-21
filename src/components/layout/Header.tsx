import React from 'react';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="h-16 border-b border-[#dce2e5] dark:border-gray-800 flex items-center justify-between px-8 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#657b86] text-xl">search</span>
          <input 
            className="w-full pl-10 pr-4 py-2 bg-[#f0f3f4] dark:bg-gray-800 border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-sm transition-all dark:placeholder:text-gray-500" 
            placeholder="Search contracts, clients, or tags..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6">
        <Link to="/blueprints" className="flex items-center gap-2 bg-primary text-white hover:bg-primary/90 rounded-lg h-10 px-5 transition-all font-bold text-sm shadow-sm">
          <span className="material-symbols-outlined text-lg">add</span>
          <span>Create Contract</span>
        </Link>
        <div className="flex items-center gap-3 pl-6 border-l border-[#dce2e5] dark:border-gray-800">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-tight">Alex Rivera</p>
            <p className="text-xs text-[#657b86] font-medium">Legal Counsel</p>
          </div>
          <div 
            className="size-10 rounded-full bg-cover bg-center border-2 border-primary/20 ring-4 ring-primary/5" 
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAMQz-tYhFNF8liJicQDskTNCSpWkZT7bYTSp2yRRvvpITZAl_8cgFXKImUWT-33igtWXdoRw_1JpLTpSti9S14etBMRA6dCow62H9pPfg-R469m9Qs7nrehnO5o9t1k_QFKmCKZ2BaoLmikQ_A4QhLaEEWfXDuZBP5DDZHXFajNjKgX3V8xfGGHHBE19jY8MCiuV_aYANIydkmsDFMLjDgBw-zZODYEeBQbyO6fj2Dax29JhTiSGcC5MC3zJKOsSD9OsqBs6s4O2c")' }}
          ></div>
        </div>
      </div>
    </header>
  );
};
