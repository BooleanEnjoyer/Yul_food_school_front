import { create } from 'zustand';

interface useSchoolModelStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useSchoolModal = create<useSchoolModelStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useSchoolModal;
