export const validateName = (value: string) => {
    return value.length > 0 ? "" : "Invalid Menu Name";
};

export const validateStartDate = (value: string, endDateValue: string, today = new Date()) => {
    if (!value) return "Start date is required";

    const startDate = new Date(value);
    const endDate = endDateValue ? new Date(endDateValue) : null;

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (startDate < yesterday) return "Start date cannot be in the past";
    if (endDate && startDate > endDate) return "Start date cannot be after end date";

    return "";
};

export const validateEndDate = (value: string, startDateValue: string) => {
    if (!value) return "End date is required";

    const endDate = new Date(value);
    const startDate = new Date(startDateValue);

    if (endDate < startDate) return "End date cannot be before start date";

    return "";
};


export const validateCount = (value: string) => {
    const count = parseInt(value, 10);
    if (isNaN(count) || count <= 0) return "Count must be a positive number";
    return "";
};
