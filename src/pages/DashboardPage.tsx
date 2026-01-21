import React, { useState } from 'react';
import { clsx } from 'clsx';
import { Header } from '../components/layout/Header';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const { contracts } = useStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'active' | 'pending' | 'signed'>('all');

  const filteredContracts = contracts.filter(c => 
    filter === 'all' ? true : c.status === filter
  );

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400';
      case 'signed': return 'bg-primary/10 text-primary';
      case 'revoked': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusDot = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-500';
      case 'pending': return 'bg-amber-500';
      case 'signed': return 'bg-primary';
      case 'revoked': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <>
    <Header />
    <div className="p-8 flex flex-col gap-6 max-w-7xl mx-auto w-full">
      <div className="flex flex-col gap-1">
        <h2 className="text-3xl font-extrabold tracking-tight">Contract Registry</h2>
        <p className="text-[#657b86] font-medium">Manage and track your active legal documents ({contracts.length} total)</p>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center justify-between border-b border-[#dce2e5] dark:border-gray-800">
        <div className="flex gap-8">
          {(['all', 'active', 'pending', 'signed'] as const).map((tab) => (
             <button 
               key={tab}
               onClick={() => setFilter(tab)}
               className={clsx(
                 "pb-4 text-sm font-medium border-b-2 flex items-center gap-2 transition-colors capitalize",
                 filter === tab 
                   ? "border-primary text-primary font-bold" 
                   : "border-transparent text-[#657b86] hover:text-[#121517] dark:hover:text-white"
               )}
             >
               {tab} 
               <span className={clsx(
                 "px-2 py-0.5 rounded text-[10px]",
                  filter === tab ? "bg-primary/10" : "bg-gray-100 dark:bg-gray-800"
               )}>
                 {tab === 'all' ? contracts.length : contracts.filter(c => c.status === tab).length}
               </span>
             </button>
          ))}
        </div>
        <button className="mb-3 flex items-center gap-2 text-sm font-bold text-[#657b86] hover:text-primary transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-lg">filter_list</span>
          Advanced Filters
        </button>
      </div>

      {/* Table Section */}
      <div className="overflow-hidden rounded-xl border border-[#dce2e5] dark:border-gray-800 bg-background-light dark:bg-gray-900/50 shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#f8f9fa] dark:bg-gray-800/50 border-b border-[#dce2e5] dark:border-gray-800">
              <th className="px-6 py-4 text-xs font-bold text-[#657b86] uppercase tracking-wider">Contract Name</th>
              <th className="px-6 py-4 text-xs font-bold text-[#657b86] uppercase tracking-wider">Blueprint</th>
              <th className="px-6 py-4 text-xs font-bold text-[#657b86] uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-[#657b86] uppercase tracking-wider">Created Date</th>
              <th className="px-6 py-4 text-xs font-bold text-[#657b86] uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dce2e5] dark:divide-gray-800">
            {filteredContracts.map((contract) => (
              <tr 
                key={contract.id} 
                onClick={() => navigate(`/contracts/${contract.id}`)}
                className="hover:bg-[#f0f3f4]/50 dark:hover:bg-gray-800/30 transition-colors group cursor-pointer"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-xl">description</span>
                    </div>
                    <span className="text-sm font-bold text-[#121517] dark:text-white">{contract.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-sm font-medium text-[#657b86]">{contract.blueprintName}</span>
                </td>
                <td className="px-6 py-5">
                  <span className={clsx("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold", getStatusColor(contract.status))}>
                    <span className={clsx("w-1.5 h-1.5 rounded-full mr-2", getStatusDot(contract.status))}></span>
                    <span className="capitalize">{contract.status}</span>
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className="text-sm text-[#657b86]">{new Date(contract.createdAt).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}</span>
                </td>
                <td className="px-6 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1 text-[#657b86] hover:text-primary transition-colors cursor-pointer" onClick={(e) => { e.stopPropagation(); navigate(`/contracts/${contract.id}`); }}>
                      <span className="material-symbols-outlined">visibility</span>
                    </button>
                    <button className="p-1 text-[#657b86] hover:text-primary transition-colors cursor-pointer">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-6 py-4 flex items-center justify-between bg-[#f8f9fa] dark:bg-gray-800/50 border-t border-[#dce2e5] dark:border-gray-800">
          <p className="text-sm text-[#657b86]">Showing <span className="font-bold text-[#121517] dark:text-white">1-4</span> of <span className="font-bold text-[#121517] dark:text-white">124</span> results</p>
          <div className="flex items-center gap-1">
            <button className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors disabled:opacity-30 cursor-pointer" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="size-8 flex items-center justify-center rounded-lg bg-primary text-white text-xs font-bold cursor-pointer">1</button>
            <button className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium transition-colors cursor-pointer">2</button>
            <button className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium transition-colors cursor-pointer">3</button>
            <span className="size-8 flex items-center justify-center text-xs text-[#657b86]">...</span>
            <button className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-xs font-medium transition-colors cursor-pointer">12</button>
            <button className="size-8 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

       {/* Dashboard Stats Summary (Extra delight component) */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-xl border border-[#dce2e5] dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm flex items-center gap-4">
          <div className="size-12 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
            <span className="material-symbols-outlined">speed</span>
          </div>
          <div>
            <p className="text-xs font-bold text-[#657b86] uppercase tracking-wide">Avg. Review Time</p>
            <p className="text-2xl font-extrabold">2.4 Days</p>
          </div>
        </div>
        <div className="p-5 rounded-xl border border-[#dce2e5] dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm flex items-center gap-4">
          <div className="size-12 rounded-full bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-green-600">
            <span className="material-symbols-outlined">verified</span>
          </div>
          <div>
            <p className="text-xs font-bold text-[#657b86] uppercase tracking-wide">Completion Rate</p>
            <p className="text-2xl font-extrabold">94.2%</p>
          </div>
        </div>
        <div className="p-5 rounded-xl border border-[#dce2e5] dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm flex items-center gap-4">
          <div className="size-12 rounded-full bg-primary/5 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">contract</span>
          </div>
          <div>
            <p className="text-xs font-bold text-[#657b86] uppercase tracking-wide">Active Expansions</p>
            <p className="text-2xl font-extrabold">$1.2M</p>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default DashboardPage;
