export const getColorFromPercentage = (percentage: number): string => {
  percentage = Math.max(0, Math.min(percentage, 100));
  const hue = (120 - percentage * 1.2) % 360;
  const saturation = 100;
  const lightness = 50;
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};
