import { create } from 'zustand';

interface useConfigModelStore {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useConfigModal = create<useConfigModelStore>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false })
}));


export default useConfigModal;
