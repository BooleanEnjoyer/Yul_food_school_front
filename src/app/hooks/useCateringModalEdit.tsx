import { create } from 'zustand';

interface useCateringModelStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useCateringModalEdit = create<useCateringModelStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useCateringModalEdit;
