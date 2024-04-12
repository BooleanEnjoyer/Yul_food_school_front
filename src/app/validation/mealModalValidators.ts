// mealModalValidators.ts

export const validateTitle = (title: string): string =>
    title.trim() ? '' : 'Title is required.';

export const validatePrice = (price: string): string =>
    !isNaN(parseFloat(price)) && parseFloat(price) > 0 ? '' : 'Invalid price. Price must be a positive number.';

export const validateWeight = (weight: string): string =>
    !isNaN(parseFloat(weight)) && parseFloat(weight) > 0 ? '' : 'Invalid weight. Weight must be a positive number.';

export const validateDescription = (description: string): string =>
    description.trim() ? '' : 'Description is required.';

export const validateCalories = (calories: string): string =>
    !isNaN(parseFloat(calories)) && parseFloat(calories) >= 0 ? '' : 'Invalid calories. Calories must be a non-negative number.';

export const validateCarbohydrates = (carbohydrates: string): string =>
    !isNaN(parseFloat(carbohydrates)) && parseFloat(carbohydrates) >= 0 ? '' : 'Invalid carbohydrates. Carbohydrates must be a non-negative number.';

export const validateFats = (fats: string): string =>
    !isNaN(parseFloat(fats)) && parseFloat(fats) >= 0 ? '' : 'Invalid fats. Fats must be a non-negative number.';

export const validateProtein = (protein: string): string =>
    !isNaN(parseFloat(protein)) && parseFloat(protein) >= 0 ? '' : 'Invalid protein. Protein must be a non-negative number.';

export const validateFiber = (fiber: string): string =>
    !isNaN(parseFloat(fiber)) && parseFloat(fiber) >= 0 ? '' : 'Invalid fiber. Fiber must be a non-negative number.';

export const validateIngredients = (ingredients: Array<any>): string => '' ;

export const validateAllergens = (allergens: Array<any>): string => '' ;

export const validateImageFile = (imageFile: File | null): string =>
    imageFile ? '' : 'An image file must be selected.';
