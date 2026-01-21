import { create } from 'zustand';
import type { Blueprint, Contract } from '../types';

interface AppState {
  blueprints: Blueprint[];
  contracts: Contract[];
  activeBlueprint: Blueprint | null;
  
  // Actions
  addBlueprint: (blueprint: Blueprint) => void;
  updateBlueprint: (id: string, updates: Partial<Blueprint>) => void;
  deleteBlueprint: (id: string) => void;
  setActiveBlueprint: (blueprint: Blueprint | null) => void;
  
  addContract: (contract: Contract) => void;
  updateContract: (id: string, updates: Partial<Contract>) => void;
}

const MOCK_BLUEPRINTS: Blueprint[] = [
  {
    id: 'bp-1',
    name: 'Standard MSA',
    category: 'Legal',
    createdAt: '2023-10-01T10:00:00Z',
    updatedAt: '2023-10-01T10:00:00Z',
    fields: [],
  },
  {
    id: 'bp-2',
    name: 'HR Template',
    category: 'HR',
    createdAt: '2023-10-05T10:00:00Z',
    updatedAt: '2023-10-05T10:00:00Z',
    fields: [],
  },
  {
    id: 'bp-3',
    name: 'Mutual NDA',
    category: 'Legal',
    createdAt: '2023-10-10T10:00:00Z',
    updatedAt: '2023-10-10T10:00:00Z',
    fields: [],
  }
];

const MOCK_CONTRACTS: Contract[] = [
  {
    id: 'cnt-1',
    name: 'Service Agreement - Acme Corp',
    blueprintId: 'bp-1',
    blueprintName: 'Standard MSA',
    status: 'active',
    createdAt: '2023-10-12T10:00:00Z',
    updatedAt: '2023-10-12T10:00:00Z',
    signatories: [],
    fieldValues: {},
  },
  {
    id: 'cnt-2',
    name: 'Employment Offer - Jane Doe',
    blueprintId: 'bp-2',
    blueprintName: 'HR Template',
    status: 'pending',
    createdAt: '2023-10-14T10:00:00Z',
    updatedAt: '2023-10-14T10:00:00Z',
    signatories: [],
    fieldValues: {},
  },
  {
    id: 'cnt-3',
    name: 'NDA - Stealth Startup',
    blueprintId: 'bp-3',
    blueprintName: 'Mutual NDA',
    status: 'signed',
    createdAt: '2023-10-10T10:00:00Z',
    updatedAt: '2023-10-10T10:00:00Z',
    signatories: [],
    fieldValues: {},
  },
  {
    id: 'cnt-4',
    name: 'Lease Agreement - Downtown Office',
    blueprintId: 'bp-4',
    blueprintName: 'Commercial Lease',
    status: 'active',
    createdAt: '2023-10-05T10:00:00Z',
    updatedAt: '2023-10-05T10:00:00Z',
    signatories: [],
    fieldValues: {},
  }
];

export const useStore = create<AppState>((set) => ({
  blueprints: MOCK_BLUEPRINTS,
  contracts: MOCK_CONTRACTS,
  activeBlueprint: null,

  addBlueprint: (blueprint) => set((state) => ({ 
    blueprints: [...state.blueprints, blueprint] 
  })),

  updateBlueprint: (id, updates) => set((state) => ({
    blueprints: state.blueprints.map((bp) => 
      bp.id === id ? { ...bp, ...updates } : bp
    )
  })),

  deleteBlueprint: (id) => set((state) => ({
    blueprints: state.blueprints.filter((bp) => bp.id !== id)
  })),

  setActiveBlueprint: (blueprint) => set({ activeBlueprint: blueprint }),

  addContract: (contract) => set((state) => ({
    contracts: [...state.contracts, contract]
  })),

  updateContract: (id, updates) => set((state) => ({
    contracts: state.contracts.map((c) => 
      c.id === id ? { ...c, ...updates } : c
    )
  })),
}));
