import { create } from "zustand";
import type { Blueprint } from "../models/Blueprint";
import { load, save } from "../utils/storage";

interface BlueprintState {
  blueprints: Blueprint[];
  addBlueprint: (bp: Blueprint) => void;
}

export const useBlueprintStore = create<BlueprintState>((set, get) => ({
  blueprints: load("blueprints", []),

  addBlueprint: (bp) => {
    const updated = [...get().blueprints, bp];
    save("blueprints", updated);
    set({ blueprints: updated });
  },
}));
