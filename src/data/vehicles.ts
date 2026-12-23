import type { Vehicle } from './types.ts';

/**
 * DEMONSTRATION INVENTORY. None of these vehicles is for sale.
 * Prices, mileages, conditions and availability are samples. Dimensions and engine
 * sizes follow the manufacturers' published figures for each model and should still be
 * checked against the actual vehicle before real stock is listed.
 *
 * To go live: replace this array, add photos to src/assets/photos, and set
 * `demo: false` in src/config/site.ts. Nothing else holds vehicle data.
 */
const list: Omit<Vehicle, 'id' | 'currency'>[] = [
  {
    slug: 'toyota-prius-2023', make: 'Toyota', model: 'Prius Z', year: 2023, price: 21900000, condition: 'Reconditioned', mileage: 14200,
    fuelType: 'Hybrid', transmission: 'CVT', engineCapacity: 1986, bodyType: 'Hatchback', exteriorColour: 'Ash grey', interior: 'Black, driver-focused layout with a central touchscreen', seats: 5, drivetrain: 'Front-wheel drive',
    description: 'The fifth-generation Prius trades the old upright shape for a low, fast roofline. The two-litre hybrid system switches between petrol and electric drive by itself, so there is nothing to plug in.',
    features: ['Central touchscreen', 'LED headlamps', '19-inch alloy wheels', 'Keyless entry and start', 'Reversing camera', 'Automatic climate control'],
    safety: ['Front, side and curtain airbags', 'Lane departure alert', 'Pre-collision braking', 'Vehicle stability control'],
    specifications: { 'Hybrid type': 'Self-charging', 'Boot access': 'Rear liftback', Steering: 'Right-hand drive' },
    dimensions: { length: 4600, width: 1780, height: 1430, wheelbase: 2750 },
    images: [
      { file: 'prius-1', alt: 'Grey Toyota Prius seen from the front left in a bright showroom' },
      { file: 'prius-2', alt: 'Grey Toyota Prius seen from the front right' },
      { file: 'prius-3', alt: 'Rear of the grey Toyota Prius with its full-width light bar' },
      { file: 'prius-4', alt: 'Toyota Prius dashboard with right-hand steering wheel and central touchscreen' },
      { file: 'prius-5', alt: 'Close view of a Toyota Prius 19-inch alloy wheel' },
    ],
    availability: 'Available', featured: true, listedAt: '2026-12-18',
  },
  {
    slug: 'mercedes-benz-c-class-2022', make: 'Mercedes-Benz', model: 'C 220 d AMG Line', year: 2022, price: 38500000, condition: 'Used', mileage: 26800,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 1993, bodyType: 'Sedan', exteriorColour: 'Selenite grey', interior: 'Black with an 11.9-inch portrait touchscreen', seats: 5, drivetrain: 'Rear-wheel drive',
    description: 'A compact executive saloon with the cabin of a larger one. The AMG Line trim adds the deeper bumpers and five-spoke wheels, and most controls live on the portrait screen between the front seats.',
    features: ['11.9-inch central touchscreen', 'Digital driver display', 'Ambient lighting', 'AMG Line exterior', 'LED headlamps', 'Two-zone climate control'],
    safety: ['Front, side and curtain airbags', 'Active brake assist', 'Attention assist', 'Reversing camera'],
    specifications: { 'Trim line': 'AMG Line', 'Hybrid assistance': '48-volt mild hybrid', Gears: '9-speed' },
    dimensions: { length: 4751, width: 1820, height: 1438, wheelbase: 2865 },
    images: [
      { file: 'w206-3', alt: 'Grey Mercedes-Benz C-Class seen from the front left' },
      { file: 'w206-2', alt: 'Side and rear of the grey Mercedes-Benz C-Class' },
      { file: 'w206-1', alt: 'Grey Mercedes-Benz C-Class parked in sunlight, seen from the front right' },
      { file: 'w206-4', alt: 'Mercedes-Benz C-Class dashboard with a portrait touchscreen' },
    ],
    availability: 'Available', featured: true, listedAt: '2026-12-15',
  },
  {
    slug: 'land-rover-defender-110-2020', make: 'Land Rover', model: 'Defender 110', year: 2020, price: 62000000, condition: 'Used', mileage: 48300,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 1999, bodyType: 'SUV', exteriorColour: 'Gondwana stone', interior: 'Black and light trim with an exposed magnesium dash beam', seats: 5, drivetrain: 'Four-wheel drive',
    description: 'Square, tall and unapologetic. The 110 is the five-door Defender, with short overhangs for rough ground and a cabin built around surfaces you can wipe down.',
    features: ['Terrain Response drive modes', 'Central touchscreen', 'Side-hinged tailgate', 'Roof rails', 'Rubberised flooring', 'Alpine roof lights'],
    safety: ['Front and side airbags', 'Emergency braking', '360-degree cameras', 'Hill descent control'],
    specifications: { Gears: '8-speed', 'Spare wheel': 'Full size, on the tailgate' },
    dimensions: { length: 5018, width: 2008, height: 1967, wheelbase: 3022 },
    images: [
      { file: 'defender-1', alt: 'Bronze Land Rover Defender 110 seen from the front left' },
      { file: 'defender-2', alt: 'Land Rover Defender cabin with an exposed dash beam and central screen' },
    ],
    availability: 'Reserved', featured: true, listedAt: '2026-12-11',
  },
  {
    slug: 'honda-hr-v-2022', make: 'Honda', model: 'HR-V e:HEV', year: 2022, price: 19800000, condition: 'Reconditioned', mileage: 31500,
    fuelType: 'Hybrid', transmission: 'Automatic', engineCapacity: 1498, bodyType: 'Crossover', exteriorColour: 'Crystal red', interior: 'Black fabric', seats: 5, drivetrain: 'Front-wheel drive',
    description: 'Sold as the Vezel in Japan. The coupe-like roof hides one of the more useful small cabins around: the rear seat bases fold up as well as down, so tall items can stand behind the front seats.',
    features: ['Rear seats that fold up or flat', 'Touchscreen with phone mirroring', 'LED headlamps', 'Hidden rear door handles', 'Keyless entry and start'],
    safety: ['Front, side and curtain airbags', 'Collision mitigation braking', 'Lane keeping assist', 'Hill start assist'],
    specifications: { 'Hybrid type': 'Self-charging, two motors', 'Also known as': 'Honda Vezel' },
    dimensions: { length: 4340, width: 1790, height: 1582, wheelbase: 2610 },
    images: [
      { file: 'vezel-1', alt: 'Red Honda HR-V parked by a hedge, seen from the front left' },
      { file: 'vezel-2', alt: 'Rear of the red Honda HR-V' },
    ],
    availability: 'Available', featured: true, listedAt: '2026-12-20',
  },
  {
    slug: 'toyota-alphard-2024', make: 'Toyota', model: 'Alphard Z', year: 2024, price: 58500000, condition: 'Brand New', mileage: 60,
    fuelType: 'Hybrid', transmission: 'CVT', engineCapacity: 2487, bodyType: 'MPV', exteriorColour: 'Precious white', interior: 'Black, two captain seats in the second row', seats: 7, drivetrain: 'Front-wheel drive',
    description: 'A seven-seater designed from the second row forward. Power sliding doors open wide in narrow spaces, and the middle seats recline with their own leg rests.',
    features: ['Power sliding doors', 'Second-row captain seats', 'Wide central touchscreen', 'Three-zone climate control', 'Power tailgate', 'Fold-away third row'],
    safety: ['Airbags in all three rows', 'Pre-collision braking', 'Lane tracing assist', 'Blind spot monitor'],
    specifications: { 'Hybrid type': 'Self-charging', Steering: 'Right-hand drive' },
    dimensions: { length: 4995, width: 1850, height: 1935, wheelbase: 3000 },
    images: [
      { file: 'alphard-1', alt: 'White Toyota Alphard with a sliding door open, seen from the front' },
      { file: 'alphard-2', alt: 'Rear of the white Toyota Alphard' },
      { file: 'alphard-3', alt: 'Toyota Alphard front cabin with right-hand steering wheel and wide screen' },
      { file: 'alphard-4', alt: 'Close view of a Toyota Alphard alloy wheel' },
    ],
    availability: 'Coming Soon', featured: true, listedAt: '2026-12-21',
  },
  {
    slug: 'byd-atto-3-2023', make: 'BYD', model: 'Atto 3', year: 2023, price: 15900000, condition: 'Used', mileage: 18700,
    fuelType: 'Electric', transmission: 'Single-speed', engineCapacity: null, bodyType: 'Crossover', exteriorColour: 'Ski white', interior: 'Two-tone with a rotating central screen', seats: 5, drivetrain: 'Front-wheel drive',
    description: 'A family-sized electric crossover with a flat floor and a long wheelbase for its length. The central screen turns between portrait and landscape.',
    features: ['Rotating central touchscreen', 'Panoramic roof', 'Heat pump', 'Vehicle-to-load power outlet', 'Powered tailgate'],
    safety: ['Front, side and curtain airbags', 'Automatic emergency braking', 'Lane departure warning', '360-degree camera'],
    specifications: { 'Battery capacity': '60.5 kWh', 'Charging connector': 'Type 2 and CCS2', 'Motor output': '150 kW' },
    dimensions: { length: 4455, width: 1875, height: 1615, wheelbase: 2720 },
    images: [
      { file: 'atto-1', alt: 'White BYD Atto 3 on grass, seen from the front right' },
      { file: 'atto-2', alt: 'Rear of the white BYD Atto 3' },
    ],
    availability: 'Available', featured: true, listedAt: '2026-12-09',
  },
  {
    slug: 'ford-ranger-wildtrak-2023', make: 'Ford', model: 'Ranger Wildtrak', year: 2023, price: 29500000, condition: 'Used', mileage: 35400,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 1996, bodyType: 'Pickup', exteriorColour: 'Cyber orange', interior: 'Black with orange stitching', seats: 5, drivetrain: 'Four-wheel drive',
    description: 'A double-cab pickup that works through the week and carries the family at the weekend. Side steps behind the rear wheels make the load bed easier to reach.',
    features: ['Portrait touchscreen', 'Roof rails and sports bar', 'Load-bed side steps', 'Matrix LED headlamps', 'Tow bar'],
    safety: ['Front, side and curtain airbags', 'Pre-collision assist', 'Trailer sway control', 'Hill descent control'],
    specifications: { Gears: '10-speed', Cab: 'Double cab', Trim: 'Wildtrak' },
    dimensions: { length: 5370, width: 1918, height: 1884, wheelbase: 3270 },
    images: [
      { file: 'ranger-1', alt: 'Orange Ford Ranger Wildtrak pickup seen from the front left' },
      { file: 'ranger-2', alt: 'Rear and load bed of the orange Ford Ranger Wildtrak' },
    ],
    availability: 'Available', featured: false, listedAt: '2026-12-05',
  },
  {
    slug: 'bmw-330i-2019', make: 'BMW', model: '330i M Sport', year: 2019, price: 27900000, condition: 'Used', mileage: 52600,
    fuelType: 'Petrol', transmission: 'Automatic', engineCapacity: 1998, bodyType: 'Sedan', exteriorColour: 'Portimao blue', interior: 'Black leather', seats: 5, drivetrain: 'Rear-wheel drive',
    description: 'A sports saloon in the traditional layout: engine in front, drive at the back. M Sport trim brings firmer suspension and larger wheels.',
    features: ['Digital instrument cluster', 'Central touchscreen', 'M Sport exterior', 'LED headlamps', 'Three-zone climate control'],
    safety: ['Front, side and curtain airbags', 'Frontal collision warning', 'Dynamic stability control', 'Parking sensors'],
    specifications: { Gears: '8-speed', Trim: 'M Sport' },
    dimensions: { length: 4709, width: 1827, height: 1442, wheelbase: 2851 },
    images: [
      { file: 'g20-1', alt: 'Blue BMW 330i parked on gravel, seen from the front right' },
      { file: 'g20-2', alt: 'Rear of a blue BMW 330i' },
      { file: 'g20-3', alt: 'Blue BMW 330i seen from the front left' },
    ],
    availability: 'Sold', featured: false, listedAt: '2026-11-14',
  },
  {
    slug: 'suzuki-swift-2019', make: 'Suzuki', model: 'Swift', year: 2019, price: 7950000, condition: 'Used', mileage: 41200,
    fuelType: 'Petrol', transmission: 'Manual', engineCapacity: 1242, bodyType: 'Hatchback', exteriorColour: 'Burning red', interior: 'Black fabric', seats: 5, drivetrain: 'Front-wheel drive',
    description: 'Under four metres long and light on its feet. The Swift suits tight parking and short city trips, with rear door handles hidden in the pillars.',
    features: ['Touchscreen audio', 'Air conditioning', '16-inch alloy wheels', 'Fog lamps', 'Folding rear seats'],
    safety: ['Front, side and curtain airbags', 'Anti-lock brakes', 'Stability control', 'ISOFIX child-seat points'],
    specifications: { Gears: '5-speed', Steering: 'Right-hand drive' },
    dimensions: { length: 3840, width: 1735, height: 1495, wheelbase: 2450 },
    images: [
      { file: 'swift-1', alt: 'Red Suzuki Swift seen from the front left' },
      { file: 'swift-2', alt: 'Rear of the red Suzuki Swift' },
      { file: 'swift-3', alt: 'Suzuki Swift dashboard with right-hand steering wheel' },
    ],
    availability: 'Available', featured: false, listedAt: '2026-12-13',
  },
  {
    slug: 'toyota-land-cruiser-prado-2018', make: 'Toyota', model: 'Land Cruiser Prado', year: 2018, price: 46500000, condition: 'Used', mileage: 67900,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 2755, bodyType: 'SUV', exteriorColour: 'Pearl white', interior: 'Three rows, dark trim', seats: 7, drivetrain: 'Four-wheel drive',
    description: 'A body-on-frame seven-seater for poor roads and long trips. Permanent four-wheel drive with low range, and a spare wheel on the tailgate.',
    features: ['Seven seats', 'Low-range transfer case', 'Side steps', 'Roof rails', 'Rear air conditioning'],
    safety: ['Front, side and curtain airbags', 'Active traction control', 'Hill start assist', 'Reversing camera'],
    specifications: { Gears: '6-speed', 'Spare wheel': 'Full size, on the tailgate' },
    dimensions: { length: 4995, width: 1885, height: 1890, wheelbase: 2790 },
    images: [
      { file: 'prado-1', alt: 'White Toyota Land Cruiser Prado on a city street, seen from the front right' },
      { file: 'prado-2', alt: 'Rear of the white Toyota Land Cruiser Prado with its spare wheel cover' },
    ],
    availability: 'Available', featured: false, listedAt: '2026-11-28',
  },
  {
    slug: 'nissan-leaf-2019', make: 'Nissan', model: 'Leaf', year: 2019, price: 9800000, condition: 'Reconditioned', mileage: 38900,
    fuelType: 'Electric', transmission: 'Single-speed', engineCapacity: null, bodyType: 'Hatchback', exteriorColour: 'White with black roof', interior: 'Black fabric', seats: 5, drivetrain: 'Front-wheel drive',
    description: 'A five-door electric hatchback with one-pedal driving and a deep boot. Ask for a current battery health reading before you decide on any used electric vehicle.',
    features: ['e-Pedal one-pedal driving', 'Touchscreen with phone mirroring', 'Heated front seats', 'Two-tone paint', 'Reversing camera'],
    safety: ['Front, side and curtain airbags', 'Automatic emergency braking', 'Lane departure warning', 'Blind spot warning'],
    specifications: { 'Battery capacity': '40 kWh', 'Charging connector': 'Type 2 and CHAdeMO', 'Motor output': '110 kW' },
    dimensions: { length: 4490, width: 1788, height: 1540, wheelbase: 2700 },
    images: [
      { file: 'leaf-1', alt: 'White Nissan Leaf with a black roof, seen from the front right' },
      { file: 'leaf-2', alt: 'Rear of the white Nissan Leaf' },
      { file: 'leaf-3', alt: 'Open boot of the white Nissan Leaf' },
    ],
    availability: 'Available', featured: false, listedAt: '2026-12-01',
  },
  {
    slug: 'mazda-cx-5-2017', make: 'Mazda', model: 'CX-5', year: 2017, price: 17400000, condition: 'Used', mileage: 58100,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 2191, bodyType: 'Crossover', exteriorColour: 'Soul red', interior: 'Black leather', seats: 5, drivetrain: 'All-wheel drive',
    description: 'A family crossover with the steering of a smaller car. The diesel engine pulls strongly from low speed, which helps on hill roads.',
    features: ['Leather seats', 'Head-up display', '19-inch alloy wheels', 'Rotary media controller', 'Powered tailgate'],
    safety: ['Front, side and curtain airbags', 'Smart city braking', 'Blind spot monitoring', 'Lane keeping assist'],
    specifications: { Gears: '6-speed' },
    dimensions: { length: 4550, width: 1840, height: 1675, wheelbase: 2700 },
    images: [
      { file: 'cx5-1', alt: 'Red Mazda CX-5 indoors, seen from the front right' },
      { file: 'cx5-2', alt: 'Rear of the red Mazda CX-5' },
    ],
    availability: 'Reserved', featured: false, listedAt: '2026-11-22',
  },
  {
    slug: 'toyota-hiace-2020', make: 'Toyota', model: 'HiAce', year: 2020, price: 24500000, condition: 'Used', mileage: 72300,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 2755, bodyType: 'Van', exteriorColour: 'Silver', interior: 'Grey fabric, passenger layout', seats: 9, drivetrain: 'Rear-wheel drive',
    description: 'The long-nose HiAce puts the engine ahead of the cabin, which makes it quieter and easier to step into than the older shape. Laid out here for passengers.',
    features: ['Sliding side doors', 'Rear air conditioning', 'Touchscreen audio', 'Wide-opening tailgate'],
    safety: ['Front airbags', 'Stability control', 'Pre-collision braking', 'Reversing camera'],
    specifications: { Gears: '6-speed', Steering: 'Right-hand drive' },
    dimensions: { length: 5265, width: 1950, height: 1990, wheelbase: 3210 },
    images: [
      { file: 'hiace-1', alt: 'Silver Toyota HiAce van seen from the front right' },
      { file: 'hiace-2', alt: 'Rear of the silver Toyota HiAce van' },
    ],
    availability: 'Available', featured: false, listedAt: '2026-11-18',
  },
  {
    slug: 'isuzu-elf-2024', make: 'Isuzu', model: 'Elf dropside', year: 2024, price: 22800000, condition: 'Reconditioned', mileage: 9400,
    fuelType: 'Diesel', transmission: 'Automatic', engineCapacity: 2999, bodyType: 'Commercial', exteriorColour: 'White', interior: 'Grey vinyl, three-abreast cab', seats: 3, drivetrain: 'Rear-wheel drive',
    description: 'A cab-over light truck with drop-down sides on the load bed. The short nose keeps the turning circle small for its load length.',
    features: ['Drop-down bed sides', 'Three-seat cab', 'LED headlamps', 'Air conditioning'],
    safety: ['Front airbags', 'Anti-lock brakes', 'Stability control', 'Pre-collision braking'],
    specifications: { Body: 'Steel dropside bed', Gears: '9-speed' },
    dimensions: { length: 4690, width: 1695, height: 1980, wheelbase: 2500 },
    images: [{ file: 'elf-1', alt: 'White Isuzu Elf dropside truck seen from the front left' }],
    availability: 'Available', featured: false, listedAt: '2026-12-03',
  },
];

export const vehicles: Vehicle[] = list.map((v, i) => ({ ...v, id: `demo-${String(i + 1).padStart(3, '0')}`, currency: 'LKR' }));

export const bySlug = (slug: string) => {
  const v = vehicles.find((x) => x.slug === slug);
  if (!v) throw new Error(`Unknown vehicle: ${slug}`);
  return v;
};
