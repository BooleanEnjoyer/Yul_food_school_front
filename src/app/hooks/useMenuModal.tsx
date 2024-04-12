import { create } from 'zustand';

interface useMenuModelStore {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

const useMenuModal = create<useMenuModelStore>((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}));


export default useMenuModal;
