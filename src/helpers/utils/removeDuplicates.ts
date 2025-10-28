const removeDuplicates = (arr: unknown[]) => {
  if (!Array.isArray(arr)) return [];
  // @ts-ignore
  return [...new Set(arr)];
};

export default removeDuplicates;
