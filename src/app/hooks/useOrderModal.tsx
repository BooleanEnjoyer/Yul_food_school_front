import { create } from 'zustand';

interface useOrderModelStore {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

const useOrderModal = create<useOrderModelStore>((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}));


export default useOrderModal;
