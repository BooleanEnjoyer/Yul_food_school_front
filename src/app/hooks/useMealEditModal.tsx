import { create } from 'zustand';

interface useStudentModelStore {
    isOpen: boolean;
    onOpen: () => void;
    onClose: () => void;
}

const useMealEditModal = create<useStudentModelStore>((set) => ({
    isOpen: false,
    onOpen: () => set({ isOpen: true }),
    onClose: () => set({ isOpen: false })
}));


export default useMealEditModal;
