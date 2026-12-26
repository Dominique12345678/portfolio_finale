/** Données fictives, en millions de FCFA. Elles servent aussi aux vignettes. */
export const months = ['Janv.', 'Févr.', 'Mars', 'Avr.', 'Mai', 'Juin', 'Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];
export const year = [31, 28, 36, 39, 42, 38, 35, 33, 45, 49, 58, 64];
export const previous = [27, 29, 31, 33, 37, 39, 34, 30, 38, 42, 46, 55];
export const costs = [24, 23, 26, 28, 29, 30, 29, 28, 31, 33, 38, 41];
export const targets = [30, 30, 35, 35, 40, 40, 38, 38, 42, 46, 55, 60];

export const regions = ['Lomé', 'Kara', 'Sokodé', 'Kpalimé'];
export const products = ['Équipement', 'Services', 'Formation'];
export const cells: Record<string, number[]> = {
  Lomé: [120, 86, 34],
  Kara: [48, 22, 19],
  Sokodé: [37, 18, 8],
  Kpalimé: [29, 25, 41],
};
export const byRegion: Record<string, number[]> = {
  Lomé: [15, 14, 17, 19, 20, 18, 17, 16, 22, 24, 28, 30],
  Kara: [6, 5, 7, 7, 8, 7, 6, 6, 8, 8, 10, 11],
  Sokodé: [4, 4, 5, 5, 5, 5, 5, 4, 6, 6, 7, 7],
  Kpalimé: [6, 5, 7, 8, 9, 8, 7, 7, 9, 11, 13, 16],
};

export const running = (v: number[]) => v.reduce<number[]>((acc, n) => [...acc, (acc[acc.length - 1] ?? 0) + n], []);
export const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
