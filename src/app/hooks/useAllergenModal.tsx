import { create } from 'zustand';

interface useAllergenModelStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useAllergenModal = create<useAllergenModelStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useAllergenModal;
