import { create } from "zustand";
import { ContractStatus } from "../models/Contract";
import type { Contract } from "../models/Contract";
import { canTransition } from "../utils/lifecycle";
import { load, save } from "../utils/storage";


interface ContractState {
  contracts: Contract[];
  addContract: (c: Contract) => void;
  transitionStatus: (id: string, status: ContractStatus) => void;
}

export const useContractStore = create<ContractState>((set, get) => ({
  contracts: load("contracts", []),

  addContract: (c) => {
    const updated = [...get().contracts, c];
    save("contracts", updated);
    set({ contracts: updated });
  },

  transitionStatus: (id, next) => {
    const updated = get().contracts.map((c) => {
      if (c.id !== id) return c;
      if (!canTransition(c.status, next)) return c;
      return { ...c, status: next };
    });

    save("contracts", updated);
    set({ contracts: updated });
  },
}));
