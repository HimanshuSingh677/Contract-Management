import React from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';

export const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-[#dce2e5] dark:border-gray-800 flex flex-col h-screen sticky top-0 bg-background-light dark:bg-background-dark">
      <div className="p-6 flex flex-col gap-1">
        <div className="flex items-center gap-2 mb-2">
          <div className="size-8 bg-primary rounded flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">description</span>
          </div>
          <h1 className="text-[#121517] dark:text-white text-lg font-extrabold tracking-tight">ContractFlow</h1>
        </div>
        <p className="text-[#657b86] text-xs font-semibold uppercase tracking-wider">Legal Management</p>
      </div>
      <nav className="flex-1 px-3 space-y-1">
        <NavLink 
          to="/" 
          className={({ isActive }) => clsx(
            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
            isActive ? "bg-primary/10 text-primary" : "text-[#657b86] hover:bg-gray-100 dark:hover:bg-gray-800"
          )}
        >
          <span className="material-symbols-outlined fill-[1]">description</span>
          <span className="text-sm font-bold">Contracts</span>
        </NavLink>
        <NavLink 
          to="/blueprints" 
          className={({ isActive }) => clsx(
            "flex items-center gap-3 px-3 py-2 rounded-lg transition-colors group",
             isActive ? "bg-primary/10 text-primary" : "text-[#657b86] hover:bg-gray-100 dark:hover:bg-gray-800"
          )}
        >
          <span className="material-symbols-outlined">assignment</span>
          <span className="text-sm font-medium">Templates</span>
        </NavLink>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#657b86] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" href="#">
          <span className="material-symbols-outlined">account_tree</span>
          <span className="text-sm font-medium">Workflows</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#657b86] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" href="#">
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-sm font-medium">Insights</span>
        </a>
        <div className="pt-4 pb-2 px-3">
          <div className="h-px bg-[#dce2e5] dark:bg-gray-800 w-full"></div>
        </div>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg text-[#657b86] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" href="#">
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm font-medium">Settings</span>
        </a>
      </nav>
      <div className="p-4 border-t border-[#dce2e5] dark:border-gray-800">
        <button className="w-full flex items-center justify-center gap-2 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 rounded-lg h-10 transition-all font-bold text-sm cursor-pointer">
          <span className="material-symbols-outlined text-lg">add_box</span>
          <span>New Workspace</span>
        </button>
      </div>
    </aside>
  );
};
