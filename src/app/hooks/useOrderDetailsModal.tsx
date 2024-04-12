import { create } from 'zustand';

interface useOrderDetailsStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useOrderConfirmModal = create<useOrderDetailsStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useOrderConfirmModal;
