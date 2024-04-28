import { create } from 'zustand';

interface useSchoolModelStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useSchoolModalEdit = create<useSchoolModelStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useSchoolModalEdit;
