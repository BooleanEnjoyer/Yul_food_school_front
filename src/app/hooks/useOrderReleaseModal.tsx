import { create } from 'zustand';

interface UseOrderReleaseModalStore {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

const useOrderReleaseModal = create<UseOrderReleaseModalStore>((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}));

export default useOrderReleaseModal;
