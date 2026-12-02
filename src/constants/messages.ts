export const minErrorMsg = (min: number, fieldName: string) =>
  `Value of ${fieldName} must be greater than or equal to ${min}`;
export const maxErrorMsg = (max: number, fieldName: string) =>
  `Value of ${fieldName} must be less than or equal to ${max}`;
export const typeErrorMsg = (reqType: string, fieldName: string) =>
  `Value of ${fieldName} must be of type ${reqType}`;
export const emptyMsg = (fieldName: string) => `${fieldName} is required`;
