import { create } from 'zustand';

interface useSchoolDataChangeModalStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useSchoolDataChangeModal = create<useSchoolDataChangeModalStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useSchoolDataChangeModal;