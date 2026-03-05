export const asyncHandler = (wrappedFunction) => {
  return async (req, res, next) => {
    Promise.resolve(wrappedFunction(req, res, next)).catch(next);
  };
};
