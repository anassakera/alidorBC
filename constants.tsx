
import { FoamDensity } from './types';

export const FOAM_DENSITIES: FoamDensity[] = ['D33', 'D30', 'D25', 'D20', 'PH7', 'PH8'];

export const ADD_ONS = [
  { id: 'abs', label: 'ABS' },
  { id: 'ouate', label: 'Ouate' },
  { id: 'piquage', label: 'Piquage' },
  { id: 'plastique', label: 'Plastique' },
];

export const MATELAS_DENSITIES = [...FOAM_DENSITIES, 'Ressort'];
export const MATELAS_COLORS = ['White', 'Beige', 'Blue', 'Grey'];

export const SHAPE_TYPES = [
  { id: 'l_shape', label: 'L-Shape (Coin L)' },
  { id: 'cut_corner', label: 'Cut-Corner (Coupé)' },
  { id: 'pentagon', label: 'Pentagon (5 Sides)' },
];
