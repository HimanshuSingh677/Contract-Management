import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { clsx } from 'clsx';
import type { ContractStatus } from '../types';

const ContractDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { contracts, updateContract } = useStore();
  const contract = contracts.find(c => c.id === id);

  if (!contract) return <div>Contract not found</div>;

  const handleStatusChange = (status: ContractStatus) => {
    updateContract(contract.id, { status });
  };

  const steps = ['active', 'pending', 'signed', 'locked'];
  const currentStepIndex = steps.indexOf(contract.status);

  return (
    <>
      {/* Top Nav Bar */}
      <header className="h-16 border-b border-[#f0f3f4] dark:border-[#2a2a2a] bg-background-light dark:bg-background-dark flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="flex items-center text-sm font-medium text-[#657b86]">
            <NavLink to="/" className="hover:text-primary transition-colors">Contracts</NavLink>
            <span className="mx-2 text-[#d1d5db]">/</span>
            <span className="text-[#121517] dark:text-white capitalize">{contract.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={clsx("px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest border capitalize", 
              contract.status === 'active' ? "bg-green-100 text-green-700 border-green-200" :
              contract.status === 'pending' ? "bg-amber-100 text-amber-700 border-amber-200" :
              contract.status === 'signed' ? "bg-blue-100 text-blue-700 border-blue-200" :
              contract.status === 'revoked' ? "bg-red-100 text-red-700 border-red-200" :
              "bg-gray-100 text-gray-700 border-gray-200"
          )}>
            {contract.status}
          </span>
        </div>
      </header>

      {/* Content Scrollable */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto px-8 py-8">
          {/* Page Heading */}
          <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
            <div className="space-y-1">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#121517] dark:text-white">{contract.name}</h2>
              <p className="text-[#657b86] text-sm">Blueprint: <span className="text-primary font-medium hover:underline cursor-pointer">{contract.blueprintName}</span></p>
            </div>
          </div>

          {/* Progress Stepper */}
          <div className="bg-background-light dark:bg-background-dark border border-[#f0f3f4] dark:border-[#2a2a2a] rounded-xl p-6 mb-8 flex items-center justify-between">
            {['Draft', 'Active', 'Pending', 'Signed'].map((label, index) => {
                const stepKey = label.toLowerCase();
                 // This is a simplified mapping logic for demo
                const isActive = (contract.status === 'active' && index <= 1) || 
                                 (contract.status === 'pending' && index <= 2) ||
                                 (contract.status === 'signed' && index <= 3);

                return (
                    <React.Fragment key={label}>
                        <div className={clsx("flex flex-col items-center gap-1.5", isActive ? "opacity-100" : "opacity-40")}>
                            <div className={clsx("size-7 rounded-full flex items-center justify-center text-xs font-bold", isActive ? "bg-primary text-white" : "bg-gray-200 text-gray-500")}>
                                {isActive ? <span className="material-symbols-outlined text-sm">check</span> : index + 1}
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
                        </div>
                        {index < 3 && <div className="h-px flex-1 bg-[#f0f3f4] dark:bg-[#2a2a2a] mb-4 mx-4"></div>}
                    </React.Fragment>
                )
            })}
          </div>

          {/* Grid Layout: Document & Action Panel */}
          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Document Preview Container */}
            <div className="col-span-12 lg:col-span-8">
              <div className="bg-white dark:bg-[#1a1a1a] border border-[#e5e7eb] dark:border-[#2a2a2a] rounded-lg document-shadow min-h-[1000px] p-16 relative" style={{ boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.1)' }}>
                {/* Watermark/Status Indicator */}
                <div className="absolute top-8 right-8 text-[#657b86]/10 font-black text-6xl rotate-[-15deg] pointer-events-none uppercase">Preview</div>
                <div className="max-w-[600px] mx-auto space-y-8">
                    {/* Simulated Document Content */}
                  <div className="text-center mb-12">
                    <h3 className="text-xl font-bold uppercase tracking-widest border-b-2 border-black inline-block pb-1">Contract Agreement</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#333] dark:text-[#ccc]">
                    This Agreement is made and entered into as of {new Date(contract.createdAt).toLocaleDateString()}, by and between <strong>Client</strong> and <strong>Provider</strong>.
                  </p>
                  
                  {/* Dynamic Fields Placeholder - In a real app we'd render the blueprint fields here */}
                   <div className="my-8 p-4 bg-gray-50 border border-dashed border-gray-300 rounded text-center text-xs text-gray-500">
                        [Filled Data Would Appear Here based on Blueprint Fields]
                   </div>
                  
                  <div className="pt-20 grid grid-cols-2 gap-12">
                     {/* Signatures */}
                    <div className="space-y-4">
                      <div className="border-b border-black dark:border-white h-12 flex items-end pb-1 italic text-[#657b86]">
                        {contract.status === 'signed' ? '/s/ Signed User' : ''}
                      </div>
                      <p className="text-[10px] font-bold uppercase">Provider Signature</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Sidebar (Sticky) */}
            <aside className="col-span-12 lg:col-span-4 sticky top-8 space-y-6">
              {/* Primary Actions */}
              <div className="bg-background-light dark:bg-background-dark border border-[#f0f3f4] dark:border-[#2a2a2a] rounded-xl p-6 shadow-sm">
                <h5 className="text-xs font-bold uppercase tracking-widest text-[#657b86] mb-4">Actions</h5>
                <div className="space-y-3">
                  {contract.status !== 'signed' && contract.status !== 'revoked' && (
                       <button 
                         onClick={() => handleStatusChange('signed')}
                         className="cursor-pointer w-full bg-primary text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                       >
                         <span className="material-symbols-outlined text-lg">draw</span>
                         Sign Contract
                       </button>
                  )}
                  {contract.status === 'active' && (
                       <button 
                         onClick={() => handleStatusChange('pending')}
                         className="cursor-pointer w-full bg-amber-100 text-amber-800 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-amber-200 transition-all"
                       >
                         <span className="material-symbols-outlined text-lg">hourglass_empty</span>
                         Mark as Pending
                       </button>
                  )}
                  <button className="cursor-pointer w-full bg-[#f0f3f4] dark:bg-[#2a2a2a] text-[#121517] dark:text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#e5e7eb] transition-all">
                    <span className="material-symbols-outlined text-lg">download</span>
                    Download PDF
                  </button>
                  
                  {contract.status !== 'revoked' && (
                    <div className="pt-2 border-t border-[#f0f3f4] dark:border-[#2a2a2a] mt-2">
                        <button 
                            onClick={() => handleStatusChange('revoked')}
                            className="w-full text-status-revoked py-2 rounded-lg font-bold text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-status-revoked/5 transition-all cursor-pointer"
                        >
                        <span className="material-symbols-outlined text-lg">cancel</span>
                        Revoke Contract
                        </button>
                    </div>
                  )}
                </div>
              </div>

               {/* Metadata */}
               <div className="bg-background-light dark:bg-background-dark border border-[#f0f3f4] dark:border-[#2a2a2a] rounded-xl overflow-hidden shadow-sm">
                 <div className="p-6">
                    <h5 className="text-xs font-bold uppercase tracking-widest text-[#657b86] mb-3">Timeline</h5>
                    <div className="space-y-3">
                        <div className="flex gap-3">
                        <div className="w-1 bg-[#d1d5db] rounded-full"></div>
                        <div>
                            <p className="text-[11px] font-bold">Draft Created</p>
                            <p className="text-[10px] text-[#657b86]">{new Date(contract.createdAt).toLocaleString()}</p>
                        </div>
                        </div>
                         {contract.status === 'signed' && (
                            <div className="flex gap-3">
                                <div className="w-1 bg-green-500 rounded-full"></div>
                                <div>
                                    <p className="text-[11px] font-bold">Signed</p>
                                    <p className="text-[10px] text-[#657b86]">{new Date().toLocaleString()}</p>
                                </div>
                            </div>
                         )}
                    </div>
                 </div>
               </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContractDetailPage;
