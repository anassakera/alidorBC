
export type FoamDensity = 'D33' | 'D30' | 'D25' | 'D20' | 'PH7' | 'PH8';

export interface CommonSpecs {
  width: number;
  thickness: number;
  density: FoamDensity;
  options: string[];
}

export interface SedariPiece {
  id: string;
  length: number;
  quantity: number;
}

export interface SedariGroup {
  id: string;
  type: 'sedari_group';
  common_specs: CommonSpecs;
  pieces: SedariPiece[];
}

export interface GabaritSides {
  a: number;
  b: number;
  c: number;
  d: number;
  e?: number;
}

export interface GabaritCorner {
  id: string;
  type: 'gabarit_corner';
  shape_type: 'l_shape' | 'cut_corner' | 'pentagon';
  sides: GabaritSides;
  thickness: number;
}

export interface Matelas {
  id: string;
  type: 'matelas';
  model: string;
  dimensions: string; // e.g., 140x190
  density: FoamDensity | 'Ressort';
  color: string;
  quantity: number;
}

export type OrderItem = SedariGroup | GabaritCorner | Matelas;

export interface Order {
  id: string;
  client_name: string;
  date: string;
  is_urgent: boolean;
  global_notes: string;
  items: OrderItem[];
}
