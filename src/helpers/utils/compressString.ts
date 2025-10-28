const compressString = (str = "", length = 10, showAll = false) => {
  if (showAll) return str;
  if (str && str.length > length) {
    return str.slice(0, length) + "...";
  }
  return str;
};

export default compressString;
