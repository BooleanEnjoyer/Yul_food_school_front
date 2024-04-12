export const validateTaxpayerId = (value: string) => {
  // Usunięcie znaków nie będących cyframi
  const cleanedNIP: string = value.replace(/[^\d]/g, '');

  // Sprawdzenie, czy NIP ma dokładnie 10 cyfr
  if (cleanedNIP.length !== 10) {
    return "NIP should have exactly 10 characters";
  }

  // Sprawdzenie poprawności sumy kontrolnej
  const weights: number[] = [6, 5, 7, 2, 3, 4, 5, 6, 7];
  const checksum: number = cleanedNIP
    .slice(0, 9)
    .split('')
    .map((digit, index) => parseInt(digit, 10) * weights[index])
    .reduce((sum, value) => sum + value, 0);

  const expectedChecksum: number = checksum % 11 === 10 ? 0 : checksum % 11;
  const actualChecksum: number = parseInt(cleanedNIP[9], 10);
  if (actualChecksum !== expectedChecksum) return "Control sum is not correct"
  return "";
}

export const validatePassword = (value: string) => {
  if (value.length < 8) {
    return "Password should have at least 8 charakters";
  }

  // Check if the password contains at least one uppercase letter
  if (!/[A-Z]/.test(value)) {
    return "Password should have at least 1 uppercase letter";
  }

  // Check if the password contains at least one lowercase letter
  if (!/[a-z]/.test(value)) {
    return "Password should have at least 1 lowercase letter";
  }

  // Check if the password contains at least one digit
  if (!/\d/.test(value)) {
    return "Password should have at least 1 digit";
  }

  // If all criteria are met, return true
  return "";
}

export const validateName = (title: string): string =>
  title.trim() ? '' : 'Name is required.';

export const validateFirstName = (title: string): string =>
  title.trim() ? '' : 'First name is required.';

export const validateLastName = (title: string): string =>
  title.trim() ? '' : 'last name is required.';
export const validateAddress = (title: string): string =>
  title.trim() ? '' : 'Address is required.';

export const validateDays = (value: string) => {
  if (!value) {
    return "Amount of dayes is required.";
  }
  return "";
};

export const validateSelection = (value: string) => {
  if (value==='') {
    return "Please select the order";
  }
  return "";
};