const missingColor = [123, 132, 155] as const;
const lowColor = [242, 212, 146] as const;
const mediumColor = [233, 151, 92] as const;
const highColor = [194, 76, 59] as const;
const criticalColor = [123, 30, 43] as const;

export function getSolarPotentialColor(value: number | null) {
  if (value === null) {
    return missingColor;
  }

  if (value < 500) {
    return lowColor;
  }

  if (value < 1200) {
    return mediumColor;
  }

  if (value < 2200) {
    return highColor;
  }

  return criticalColor;
}
