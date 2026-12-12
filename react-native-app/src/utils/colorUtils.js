const withOpacity = (hexColor, opacity = 1) => {
  if (!hexColor || hexColor.length !== 7) return `rgba(0,0,0,${opacity})`;
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};
export { withOpacity };