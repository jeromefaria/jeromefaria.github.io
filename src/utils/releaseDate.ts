export const isoYear = (date: string): string => date.slice(0, 4);

export const releaseYear = (released: string): number => Number(isoYear(released));

export const releaseYearString = (released: string): string => String(releaseYear(released));
