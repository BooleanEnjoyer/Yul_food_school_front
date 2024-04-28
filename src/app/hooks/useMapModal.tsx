import { create } from 'zustand';

interface useMapModelStore {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

const useMapModal = create<useMapModelStore>((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}));


export default useMapModal;
