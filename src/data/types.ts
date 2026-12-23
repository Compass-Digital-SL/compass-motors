export const bodyTypes = ['Sedan', 'Hatchback', 'SUV', 'Crossover', 'MPV', 'Van', 'Pickup', 'Commercial'] as const;
export type BodyType = (typeof bodyTypes)[number];

export const availabilities = ['Available', 'Reserved', 'Sold', 'Coming Soon'] as const;
export type Availability = (typeof availabilities)[number];

export type FuelType = 'Petrol' | 'Diesel' | 'Hybrid' | 'Plug-in Hybrid' | 'Electric';
export type Transmission = 'Automatic' | 'CVT' | 'Manual' | 'Single-speed';
export type Condition = 'Brand New' | 'Reconditioned' | 'Used';

/** Millimetres. Used to draw every vehicle on the same scale. */
export interface Dimensions {
  length: number;
  width: number;
  height: number;
  wheelbase: number;
}

export interface VehicleImage {
  /** File name in src/assets/photos, without extension. */
  file: string;
  alt: string;
  /** CSS object-position, when the default centre crop cuts the vehicle. */
  position?: string;
}

export interface Vehicle {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  price: number;
  currency: 'LKR';
  condition: Condition;
  /** Kilometres. */
  mileage: number;
  fuelType: FuelType;
  transmission: Transmission;
  /** Cubic centimetres. null for electric vehicles. */
  engineCapacity: number | null;
  bodyType: BodyType;
  exteriorColour: string;
  interior: string;
  seats: number;
  drivetrain: string;
  description: string;
  features: string[];
  safety: string[];
  specifications: Record<string, string>;
  dimensions: Dimensions;
  images: VehicleImage[];
  availability: Availability;
  featured: boolean;
  /** ISO date. Drives "newest" sorting. */
  listedAt: string;
}
