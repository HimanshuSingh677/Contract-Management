import React, { useState } from 'react';
import { clsx } from 'clsx';
import { NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import type { Field, FieldType } from '../types';

const BlueprintEditorPage = () => {
  const navigate = useNavigate();
  const { addBlueprint } = useStore();
  const [fields, setFields] = useState<Field[]>([]);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [draggedType, setDraggedType] = useState<FieldType | null>(null);

  const selectedField = fields.find(f => f.id === selectedFieldId);

  const handleDragStart = (type: FieldType) => {
    setDraggedType(type);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedType) return;

    const newField: Field = {
      id: crypto.randomUUID(),
      type: draggedType,
      label: draggedType === 'signature' ? 'Signature' : 'New Field',
      required: false,
      role: 'Disclosing Party',
    };

    setFields([...fields, newField]);
    setSelectedFieldId(newField.id);
    setDraggedType(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // update cursor
  };

  const updateField = (id: string, updates: Partial<Field>) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const deleteField = (id: string) => {
    setFields(fields.filter(f => f.id !== id));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const handleSave = () => {
    addBlueprint({
      id: crypto.randomUUID(),
      name: 'New Blueprint Draft',
      fields,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    navigate('/');
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#f8fafb] dark:bg-background-dark font-display text-[#121517] dark:text-white antialiased">
      {/* Header / TopNavBar */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#e5e7eb] dark:border-[#333] bg-background-light dark:bg-background-dark px-6">
        <div className="flex items-center gap-4">
          <NavLink to="/" className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-lg">arrow_back</span>
          </NavLink>
          <div className="flex flex-col">
            <h1 className="text-sm font-bold leading-none tracking-tight">Standard NDA</h1>
            <span className="text-[11px] text-[#657b86] font-medium uppercase tracking-wider mt-1">Contract Blueprint • Draft</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="mr-4 flex items-center gap-2 border-r border-[#e5e7eb] pr-4">
            <button className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[20px]">undo</span>
            </button>
            <button className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-[20px]">redo</span>
            </button>
          </div>
          <button className="flex h-9 items-center gap-2 rounded-lg bg-gray-100 dark:bg-zinc-800 px-4 text-xs font-bold transition-colors hover:bg-gray-200 cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">visibility</span>
            Preview
          </button>
          <button 
            onClick={handleSave}
            className="flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-bold text-white transition-opacity hover:opacity-90 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            Save Blueprint
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-800 transition-colors hover:bg-gray-200 cursor-pointer">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* Sidebar / Toolbox */}
        <aside className="flex w-72 shrink-0 flex-col border-r border-[#e5e7eb] dark:border-[#333] bg-background-light dark:bg-background-dark">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#657b86]">Field Toolbox</h2>
              <span className="material-symbols-outlined text-[16px] text-[#657b86]">info</span>
            </div>
            <div className="space-y-6">
              {/* Category: Text */}
              <div>
                <h3 className="px-2 mb-2 text-[11px] font-bold text-[#1b6e98] uppercase">Input Fields</h3>
                <div className="grid grid-cols-1 gap-1">
                  <div 
                    draggable
                    onDragStart={() => handleDragStart('text')}
                    className="group flex cursor-grab items-center gap-3 rounded-lg border border-transparent p-2.5 transition-all hover:bg-gray-50 hover:border-gray-200 dark:hover:bg-zinc-800"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-100 dark:bg-zinc-700 text-[#121517] dark:text-zinc-300">
                      <span className="material-symbols-outlined text-[20px]">text_fields</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Short Text</span>
                      <span className="text-[10px] text-[#657b86]">Names, titles, etc.</span>
                    </div>
                  </div>
                  <div 
                    draggable
                    onDragStart={() => handleDragStart('paragraph')}
                    className="group flex cursor-grab items-center gap-3 rounded-lg border border-transparent p-2.5 transition-all hover:bg-gray-50 hover:border-gray-200 dark:hover:bg-zinc-800"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-100 dark:bg-zinc-700 text-[#121517] dark:text-zinc-300">
                      <span className="material-symbols-outlined text-[20px]">notes</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Paragraph</span>
                      <span className="text-[10px] text-[#657b86]">Multi-line descriptions</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Category: Legal */}
              <div>
                <h3 className="px-2 mb-2 text-[11px] font-bold text-[#1b6e98] uppercase">Legal & Compliance</h3>
                <div className="grid grid-cols-1 gap-1">
                  <div 
                    draggable
                    onDragStart={() => handleDragStart('signature')}
                    className="group flex cursor-grab items-center gap-3 rounded-lg border border-transparent p-2.5 transition-all hover:bg-gray-50 hover:border-gray-200 dark:hover:bg-zinc-800"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-100 dark:bg-zinc-700 text-[#121517] dark:text-zinc-300">
                      <span className="material-symbols-outlined text-[20px]">draw</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Signature</span>
                      <span className="text-[10px] text-[#657b86]">Legal digital sign</span>
                    </div>
                  </div>
                  <div 
                    draggable
                    onDragStart={() => handleDragStart('date')}
                    className="group flex cursor-grab items-center gap-3 rounded-lg border border-transparent p-2.5 transition-all hover:bg-gray-50 hover:border-gray-200 dark:hover:bg-zinc-800"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-100 dark:bg-zinc-700 text-[#121517] dark:text-zinc-300">
                      <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Date Picker</span>
                      <span className="text-[10px] text-[#657b86]">Execution date</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-auto border-t border-[#e5e7eb] dark:border-[#333] p-4">
            <div className="rounded-lg bg-primary/5 p-3">
              <p className="text-[11px] font-medium leading-relaxed text-[#1b6e98]">
                <span className="font-bold">Pro Tip:</span> Drag fields onto the canvas to add them to the blueprint.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Canvas Area */}
        <section 
          className="relative flex-1 overflow-auto bg-[#f0f3f4] dark:bg-zinc-900 p-12" 
          style={{ backgroundImage: 'radial-gradient(#dce2e5 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        >
          {/* Document Page */}
          <div 
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="mx-auto min-h-[1100px] w-[800px] bg-background-light dark:bg-background-dark shadow-xl ring-1 ring-black/5 p-20 flex flex-col relative"
          >
            {/* Canvas Content Placeholder */}
            <div className="mb-10 text-center border-b border-gray-100 pb-8">
              <h2 className="text-2xl font-extrabold tracking-tight">NON-DISCLOSURE AGREEMENT</h2>
              <p className="text-xs text-[#657b86] mt-2">v2.4 - Corporate Standard</p>
            </div>
            <div className="space-y-6 text-sm leading-relaxed text-[#121517] dark:text-zinc-300">
              <p>This Non-Disclosure Agreement (the "Agreement") is entered into by and between 
                <span className="inline-flex items-center rounded border-2 border-dashed border-primary/40 bg-primary/5 px-3 py-1 text-primary font-bold mx-1">
                  [DISCLOSING_PARTY_NAME]
                  <span className="material-symbols-outlined text-[14px] ml-1">drag_indicator</span>
                </span> 
                and 
                <span className="inline-flex items-center rounded border-2 border-dashed border-primary/40 bg-primary/5 px-3 py-1 text-primary font-bold mx-1">
                  [RECEIVING_PARTY_NAME]
                  <span className="material-symbols-outlined text-[14px] ml-1">drag_indicator</span>
                </span> 
                effective as of the date of the last signature below.
              </p>
              
              {/* Dynamic Fields Area */}
              <div className="space-y-4">
                 {fields.length === 0 && (
                    <div className="my-10 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#dce2e5] dark:border-[#444] py-20 px-6 group transition-colors hover:border-primary/40">
                      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 dark:bg-zinc-800 text-[#657b86] group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[32px]">add_circle</span>
                      </div>
                      <h4 className="text-base font-bold text-[#121517] dark:text-white">Start Building</h4>
                      <p className="mt-1 max-w-[300px] text-center text-sm text-[#657b86]">Drag fields from the left sidebar to add them here.</p>
                    </div>
                 )}

                 {fields.map((field) => (
                    <div 
                      key={field.id}
                      onClick={() => setSelectedFieldId(field.id)}
                      className={clsx(
                        "p-4 rounded-lg border-2 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-zinc-800",
                        selectedFieldId === field.id ? "border-primary bg-primary/5" : "border-transparent hover:border-gray-200"
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                         <span className="text-xs font-bold uppercase text-[#657b86]">{field.label}</span>
                         <span className="material-symbols-outlined text-gray-400">drag_handle</span>
                      </div>
                      <div className="h-10 w-full rounded border border-gray-200 bg-gray-50 flex items-center px-3 dark:bg-zinc-900 dark:border-zinc-700">
                         <span className="text-sm text-gray-400 italic">
                            {field.type === 'signature' ? 'Signature Placeholder' : 'Text Input Placeholder'}
                         </span>
                      </div>
                    </div>
                 ))}
              </div>
            </div>
            
            {/* Watermark */}
            <div className="absolute bottom-10 left-0 right-0 text-center pointer-events-none opacity-10 select-none">
              <span className="text-6xl font-black uppercase tracking-[1em]">TEMPLATIZE</span>
            </div>
          </div>
          
          {/* Floating Zoom Controls */}
          <div className="fixed bottom-8 right-80 z-20 flex flex-col gap-2">
            <div className="flex flex-col rounded-xl bg-background-light dark:bg-zinc-800 shadow-2xl ring-1 ring-black/5 overflow-hidden">
              <button className="flex h-10 w-10 items-center justify-center hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors">
                <span className="material-symbols-outlined text-[20px]">add</span>
              </button>
              <div className="flex h-10 w-10 items-center justify-center border-y border-gray-100 dark:border-zinc-700 text-[11px] font-bold">
                85%
              </div>
              <button className="flex h-10 w-10 items-center justify-center hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors">
                <span className="material-symbols-outlined text-[20px]">remove</span>
              </button>
            </div>
            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-background-light dark:bg-zinc-800 shadow-2xl ring-1 ring-black/5 hover:bg-gray-100 dark:hover:bg-zinc-700 transition-colors">
              <span className="material-symbols-outlined text-[20px]">fullscreen</span>
            </button>
          </div>
        </section>

        {/* Properties Sidebar (Right) */}
        <aside className="flex w-72 shrink-0 flex-col border-l border-[#e5e7eb] dark:border-[#333] bg-background-light dark:bg-background-dark">
          <div className="flex h-14 items-center border-b border-[#e5e7eb] dark:border-[#333] px-4">
            <span className="text-xs font-bold uppercase tracking-widest">Field Properties</span>
          </div>
          <div className="flex flex-col p-4">
            {selectedField ? (
                <>
                {/* Active Field Indicator */}
                <div className="mb-6 rounded-xl bg-primary/5 p-4 border border-primary/10">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="material-symbols-outlined text-primary text-[20px]">
                        {selectedField.type === 'signature' ? 'draw' : 'text_fields'}
                    </span>
                    <span className="text-xs font-bold">{selectedField.label}</span>
                  </div>
                  <p className="text-[10px] text-[#657b86] leading-relaxed">Configuring this field.</p>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#657b86]">Label Name</label>
                    <input 
                        className="w-full rounded-lg border-gray-200 bg-gray-50 text-xs font-medium focus:border-primary focus:ring-0 dark:bg-zinc-800 dark:border-zinc-700" 
                        type="text" 
                        value={selectedField.label}
                        onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#657b86]">Assigned Role</label>
                    <select 
                        className="w-full rounded-lg border-gray-200 bg-gray-50 text-xs font-medium focus:border-primary focus:ring-0 dark:bg-zinc-800 dark:border-zinc-700"
                        value={selectedField.role}
                        onChange={(e) => updateField(selectedField.id, { role: e.target.value })}
                    >
                      <option>Disclosing Party</option>
                      <option>Receiving Party</option>
                      <option>Witness</option>
                      <option>Legal Counsel</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between py-2 border-t border-gray-50 dark:border-zinc-800 mt-4">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold">Required Field</span>
                      <span className="text-[10px] text-[#657b86]">Signer cannot skip</span>
                    </div>
                    <button 
                        onClick={() => updateField(selectedField.id, { required: !selectedField.required })}
                        className={clsx("relative inline-flex h-5 w-9 cursor-pointer items-center rounded-full transition-colors", selectedField.required ? "bg-primary" : "bg-gray-200")}
                    >
                      <div className={clsx("absolute top-1 h-3 w-3 rounded-full bg-white transition-all", selectedField.required ? "left-5" : "left-1")}></div>
                    </button>
                  </div>
                  <div className="pt-6">
                    <button 
                        onClick={() => deleteField(selectedField.id)}
                        className="w-full rounded-lg border border-red-200 bg-red-50 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-100 cursor-pointer"
                    >
                        Delete Field
                    </button>
                  </div>
                </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center h-48 text-[#657b86]">
                     <span className="material-symbols-outlined text-4xl mb-2 opacity-50">touch_app</span>
                     <p className="text-xs text-center">Select a field on the canvas to configure properties.</p>
                </div>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
};

export default BlueprintEditorPage;
