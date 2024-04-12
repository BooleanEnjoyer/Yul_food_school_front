// validation.tsx

export const validatePersonalIdNumber = (value: string) => {
    return value.length > 0 ? "" : "Invalid Personal ID";
};
export const validateName = (value: string) => {
    return value.length > 0 ? "" : "Invalid Name";
};
export const validateDateOfBirth = (value: string) => {
    if (!value) {
        return "Date of Birth is required";
    }

    const dateFormat = /^\d{4}-\d{2}-\d{2}$/; // YYYY-MM-DD format
    if (!dateFormat.test(value)) {
        return "Invalid Date format. Use YYYY-MM-DD";
    }

    const date = new Date(value);
    const today = new Date();
    const minAge = 0; // Set minimum age requirement here
    const maxAge = 120; // Set maximum age limit here

    if (!(date instanceof Date && !isNaN(date.getTime()))) {
        return "Invalid Date";
    }

    let age = today.getFullYear() - date.getFullYear();
    const m = today.getMonth() - date.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < date.getDate())) {
        age--;
    }

    if (age < minAge || age > maxAge) {
        return `Age must be between ${minAge} and ${maxAge}`;
    }

    return "";
};

export const validateEmail = (value: string) => {
    if (!value) {
        return "Email is required";
    }

    // More comprehensive regex for email validation
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    // Check if the email is excessively long
    if (value.length > 254) {
        return "Email is too long";
    }

    return re.test(String(value).toLowerCase()) ? "" : "Invalid Email";
};


export const validatePhoneNumber = (value: string) => {
    if (!value) {
        return "Phone number is required";
    }
    // const re = /^\+(?:[0-9] ?){6,14}[0-9]$/;

    return "";
};
