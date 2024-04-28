
export const validateDescription= (desc: string): string =>
    desc.trim() ? '' : 'Description is required.';