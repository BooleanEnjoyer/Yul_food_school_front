import { create } from 'zustand';

interface useParentDataChangeModalStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useParentDataChangeModal = create<useParentDataChangeModalStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useParentDataChangeModal;