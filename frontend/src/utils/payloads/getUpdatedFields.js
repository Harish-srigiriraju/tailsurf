export const getUpdatedFields = (original = {}, current = {}) => {
    const updatedFields = {};
  
    Object.entries(current).forEach(([key, currentValue]) => {
      const originalValue = original[key];
  
      const isDifferent =
        Array.isArray(currentValue) || typeof currentValue === "object"
          ? JSON.stringify(currentValue) !== JSON.stringify(originalValue)
          : currentValue !== originalValue;
  
      const hasValue =
        (Array.isArray(currentValue) && currentValue.length > 0) ||
        (typeof currentValue === "object" && Object.keys(currentValue).length > 0) ||
        (typeof currentValue !== "object" && currentValue !== "" && currentValue !== null);
  
      if (isDifferent && hasValue) {
        updatedFields[key] = currentValue;
      }
    });
  
    return updatedFields;
  };
  