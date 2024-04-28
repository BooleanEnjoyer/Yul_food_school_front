import { create } from 'zustand';

interface useIngredientModelStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useIngredientModalEdit = create<useIngredientModelStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useIngredientModalEdit;
