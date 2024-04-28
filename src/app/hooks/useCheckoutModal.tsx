import { create } from 'zustand';

interface useCheckoutModalStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useCheckoutModal = create<useCheckoutModalStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useCheckoutModal;
