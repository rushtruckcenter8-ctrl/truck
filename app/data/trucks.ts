export interface Truck {
  // ── Identity ──────────────────────────────────────────────────
  id: string;
  name: string;
  brand: string;
  year: number;
  condition?: string;          // e.g. "Used" | "New"
  stockNumber?: string;
  vin?: string;
  hours?: number;
  dot?: boolean;

  // ── Pricing ───────────────────────────────────────────────────
  price: number;
  downPayment?: number;
  currency?: "EUR" | "USD";   // defaults to "EUR"

  // ── Mileage ───────────────────────────────────────────────────
  mileage: number;
  mileageUnit?: "km" | "mi";  // defaults to "km"

  // ── Images ────────────────────────────────────────────────────
  image: string;              // primary / thumbnail image
  images?: string[];          // full gallery (used on detail page)

  // ── Description ───────────────────────────────────────────────
  description: string;
  category: "tractor" | "dump truck" | "trailer" | "box truck" | "flatbed" | "parts";

  // ── Engine ────────────────────────────────────────────────────
  engine: string;             // formatted display string
  engineManufacturer?: string;
  engineModel?: string;
  engineDisplacement?: number; // litres
  horsepower: number;
  fuelType: string;

  // ── Transmission ──────────────────────────────────────────────
  transmission: string;
  transmissionSpeeds?: number;

  // ── Chassis / Body ────────────────────────────────────────────
  color?: string;
  drive?: string;             // e.g. "6x4"
  suspension?: string;        // e.g. "Air Ride"
  rearAxles?: string;         // e.g. "Tandem"
  gvwr?: string;              // e.g. "Class 8 (33,001 lbs+)"
  wheelType?: string;         // e.g. "All Steel"
  wheelbase?: string;         // e.g. "178 in"
  driveSide?: string;         // e.g. "Left Hand Drive"
  fifthWheelType?: string;
  cabStyle?: string;
  sleeperType?: string;
  sleeperSize?: string;
  fuelCapacity?: string;
  axleRatio?: string;
  beds?: number;
  hasApu?: boolean;
}

// ── Helper: build gallery paths for files named "prefix (n).jpeg" ──────────
function galleryImages(prefix: string, count: number): string[] {
  return Array.from(
    { length: count },
    (_, i) => `/images/${prefix}%20(${i + 1}).jpeg`
  );
}

export const trucks: Truck[] = [
  // ────────────────────────────────────────────────
  //  REAL TRUCKS
  // ────────────────────────────────────────────────

  {
    id: "freightliner-cascadia-100666",
    name: "Freightliner Cascadia 126",
    brand: "Freightliner",
    year: 2023,
    condition: "Used",
    stockNumber: "100666",
    vin: "3AKJHHDR9PSUH3028",
    hours: 11811,

    price: 25000,
    downPayment: 5000,
    currency: "USD",

    mileage: 287402,
    mileageUnit: "mi",

    image: "/images/truck2%20(1).jpeg",
    images: galleryImages("truck2", 26),

    description:
      "2023 Freightliner Cascadia 126 with Detroit DD15 rated at 455 HP and Detroit DT12 12-speed automated transmission. 6x4 drivetrain, Air Ride suspension, sliding fifth wheel, and aluminum wheels with 295/75 R22.5 tires. Raised roof sleeper, dual 100-gallon fuel tanks (200-gallon capacity), and well-equipped cab make this an ideal late-model long-haul tractor.",
    category: "tractor",

    engine: "Detroit DD15 — 14.81L Inline-6",
    engineManufacturer: "Detroit",
    engineModel: "DD15",
    engineDisplacement: 14.81,
    horsepower: 455,
    fuelType: "Diesel",

    transmission: "Detroit DT12 12-Speed Automated",
    transmissionSpeeds: 12,

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 lbs or greater (52,350 lbs GVW)",
    wheelType: "All Aluminum",
    wheelbase: "262 in",
    fifthWheelType: "Sliding",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    sleeperSize: "70 in",
    fuelCapacity: "200 gal",
    color: "White",
    cabStyle: "Conventional",
  },

  // {
  //   id: "freightliner-cascadia-268250",
  //   name: "Freightliner Cascadia 126",
  //   brand: "Freightliner",
  //   year: 2023,
  //   condition: "Used",
  //   stockNumber: "268250",
  //   vin: "3AKJHHDRXPSNN5516",
  //   dot: true,

  //   price: 13000,
  //   downPayment: 2000,
  //   currency: "USD",

  //   mileage: 380535,
  //   mileageUnit: "mi",

  //   image: "/images/truck3%20(1).jpeg",
  //   images: galleryImages("truck3", 26),

  //   description:
  //     "2023 Freightliner Cascadia 126 with Detroit DD15 (455 HP) and Detroit 12-speed automated transmission. 6x4 drivetrain, tandem rear axles, Class 8 rating, and aluminum wheels. Raised roof sleeper with two beds and 72-inch bunk, plus APU for comfortable rest periods. Ideal linehaul tractor with 80,000 lb GVW capability.",
  //   category: "tractor",

  //   engine: "Detroit DD15 — 14.81L Inline-6",
  //   engineManufacturer: "Detroit",
  //   engineModel: "DD15",
  //   engineDisplacement: 14.81,
  //   horsepower: 455,
  //   fuelType: "Diesel",

  //   transmission: "Detroit 12-Speed Automated",
  //   transmissionSpeeds: 12,
  //   axleRatio: "2.64",

  //   drive: "6x4",
  //   rearAxles: "Tandem",
  //   gvwr: "Class 8: 33,001 lbs or greater (80,000 lbs GVW)",
  //   wheelType: "Aluminum",
  //   wheelbase: "241 in",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Raised Roof Sleeper",
  //   sleeperSize: "72 in",
  //   beds: 2,
  //   hasApu: true,
  //   color: "Grey",
  //   cabStyle: "Conventional",
  // },

  {
    id: "freightliner-cascadia-uc5646",
    name: "Freightliner Cascadia 126",
    brand: "Freightliner",
    year: 2022,
    condition: "Used",
    stockNumber: "UC5646",
    vin: "3AKJHHDR5NSNC7132",

    price: 17000,
    downPayment: 3000,
    currency: "USD",

    mileage: 431254,
    mileageUnit: "mi",

    image: "/images/truck6%20(1).jpeg",
    images: galleryImages("truck6", 16),

    description:
      "2022 Freightliner Cascadia 126 with Detroit DD15 engine producing 455 HP. Equipped with Detroit DT12 12-speed automated transmission, 6x4 drive, Air Ride suspension, and tandem rear axles rated at 40,000 lb. All aluminum wheels and 223-inch wheelbase. Raised roof sleeper with fresh mattress and clean grey interior for long-haul comfort.",
    category: "tractor",

    engine: "Detroit DD15 — 14.81L Inline-6",
    engineManufacturer: "Detroit",
    engineModel: "DD15",
    engineDisplacement: 14.81,
    horsepower: 455,
    fuelType: "Diesel",

    transmission: "Detroit DT12 12-Speed Automated",
    transmissionSpeeds: 12,

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem (40,000 lb)",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelType: "All Aluminum",
    wheelbase: "223 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    color: "Grey",
    cabStyle: "Conventional",
  },

  // {
  //   id: "freightliner-cascadia-2339",
  //   name: "Freightliner Cascadia 126",
  //   brand: "Freightliner",
  //   year: 2020,
  //   condition: "Used",
  //   stockNumber: "2339",
  //   vin: "3AKJHHDR8LSLW2940",

  //   price: 12000,
  //   downPayment: 1500,
  //   currency: "USD",

  //   mileage: 577275,
  //   mileageUnit: "mi",

  //   image: "/images/truck7%20(1).jpeg",
  //   images: galleryImages("truck7", 16),

  //   description:
  //     "2020 Freightliner Cascadia 126 with Detroit DD15 14.8L engine rated at 505 HP and Detroit DT12 12-speed automated transmission. 6x4 drive, tandem axles, Air Ride suspension, and 3.08 rear ratio. All aluminum wheels, 227-inch wheelbase, 72-inch raised roof sleeper with single bunk and bunk heater. 200-gallon fuel capacity and conventional cab make this a solid long-haul tractor, sold ready to work.",
  //   category: "tractor",

  //   engine: "Detroit DD15 — 14.81L Inline-6",
  //   engineManufacturer: "Detroit",
  //   engineModel: "DD15",
  //   engineDisplacement: 14.81,
  //   horsepower: 505,
  //   fuelType: "Diesel",

  //   transmission: "Detroit DT12 12-Speed Automated",
  //   transmissionSpeeds: 12,
  //   axleRatio: "3.08",

  //   drive: "6x4",
  //   suspension: "Air Ride",
  //   rearAxles: "Tandem",
  //   gvwr: "Class 8: 33,001 pounds or greater (52,350 lbs GVW)",
  //   wheelType: "All Aluminum",
  //   wheelbase: "227 in",
  //   fifthWheelType: "Sliding",
  //   fuelCapacity: "200 gal",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Raised Roof Sleeper",
  //   sleeperSize: "72 in",
  //   beds: 1,
  //   hasApu: true,
  //   color: "White",
  //   cabStyle: "Conventional",
  // },

  {
    id: "freightliner-cascadia-21-frht-350",
    name: "Freightliner Cascadia 126",
    brand: "Freightliner",
    year: 2021,
    condition: "Used",
    stockNumber: "21 FRHT#350",
    vin: "3AKJHHDR7MSMK1350",

    price: 11000,
    downPayment: 1500,
    currency: "USD",

    mileage: 571418,
    mileageUnit: "mi",

    image: "/images/truck8%20(1).jpeg",
    images: galleryImages("truck8", 17),

    description:
      "2021 Freightliner Cascadia 126 with Detroit DD15 14.8L engine rated at 505 HP and Detroit DT12 12-speed automated transmission. 6x4 drivetrain with 2.94 rear ratio, Air Ride suspension, tandem axles, and all aluminum wheels. 231-inch wheelbase, 70-inch raised roof sleeper with two beds, sliding fifth wheel, and collision mitigation system for added safety.",
    category: "tractor",

    engine: "Detroit DD15 — 14.8L Inline-6",
    engineManufacturer: "Detroit",
    engineModel: "DD15",
    engineDisplacement: 14.8,
    horsepower: 505,
    fuelType: "Diesel",

    transmission: "Detroit DT12 12-Speed Automated",
    transmissionSpeeds: 12,
    axleRatio: "2.94",

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater (52,000 lbs GVW)",
    wheelType: "All Aluminum",
    wheelbase: "231 in",
    fifthWheelType: "Sliding",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    sleeperSize: "70 in",
    beds: 2,
    color: "Maroon",
    cabStyle: "Conventional",
  },

  {
    id: "freightliner-cascadia-lllc1833",
    name: "Freightliner Cascadia 126 Mid Roof",
    brand: "Freightliner",
    year: 2020,
    condition: "Used",
    vin: "1FUJHHDV5LLLC1833",

    price: 11500,
    downPayment: 1500,
    currency: "USD",

    mileage: 548469,
    mileageUnit: "mi",

    image: "/images/truck9%20(1).jpeg",
    images: galleryImages("truck9", 23),

    description:
      "2020 Freightliner Cascadia 126 Mid Roof powered by a Detroit DD13 12.81L engine rated at 450 HP, paired with a Detroit DT12 12-speed automated transmission. Equipped with PTO and 2-line wet kit for walking floor trailer, Thermo King APU, engine brake, Air Ride suspension with dump, and double locking differentials. Strong, clean truck regularly serviced with no reported oil or coolant leaks and active DEF system, ready to work.",
    category: "tractor",

    engine: "Detroit DD13 — 12.81L Inline-6",
    engineManufacturer: "Detroit",
    engineModel: "DD13",
    engineDisplacement: 12.81,
    horsepower: 450,
    fuelType: "Diesel",

    transmission: "Detroit DT12 12-Speed Automated",
    transmissionSpeeds: 12,
    axleRatio: "3.25",

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelbase: "235 in",
    fifthWheelType: "Sliding",
    driveSide: "Left Hand Drive",
    sleeperType: "Mid Roof Sleeper",
    hasApu: true,
  },

  // {
  //   id: "freightliner-cascadia-smj3191",
  //   name: "Freightliner Cascadia 126",
  //   brand: "Freightliner",
  //   year: 2021,
  //   condition: "Used",
  //   stockNumber: "SMJ3191",
  //   vin: "3AKJHHDR6MSMJ3191",

  //   price: 11500,
  //   downPayment: 1500,
  //   currency: "USD",

  //   mileage: 797002,
  //   mileageUnit: "mi",

  //   image: "/images/truck11%20(1).jpeg",
  //   images: galleryImages("truck11", 17),

  //   description:
  //     "2021 Freightliner Cascadia PT126SLP heavy duty sleeper with Detroit DD15 14.8L engine rated at 400 HP and Detroit DT12 12-speed automated transmission. 6x4 drivetrain with 2.28 rear ratio, Air Ride suspension, tandem axles, and all aluminum wheels. 233-inch wheelbase and 72-inch raised roof sleeper with double bunks make this red Cascadia a high-mileage but capable long-haul truck backed by OEM support.",
  //   category: "tractor",

  //   engine: "Detroit DD15 — 14.8L Inline-6",
  //   engineManufacturer: "Detroit",
  //   engineModel: "DD15",
  //   engineDisplacement: 14.8,
  //   horsepower: 400,
  //   fuelType: "Diesel",

  //   transmission: "Detroit DT12 12-Speed Automated",
  //   transmissionSpeeds: 12,
  //   axleRatio: "2.28",

  //   drive: "6x4",
  //   suspension: "Air Ride",
  //   rearAxles: "Tandem",
  //   gvwr: "Class 8: 33,001 pounds or greater",
  //   wheelType: "All Aluminum",
  //   wheelbase: "233 in",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Raised Roof Sleeper",
  //   sleeperSize: "72 in",
  //   beds: 2,
  //   color: "Red",
  // },

  {
    id: "volvo-vnl64t760-95948",
    name: "Volvo VNL64T760",
    brand: "Volvo",
    year: 2024,
    condition: "Used",
    stockNumber: "95948",
    vin: "4V4C9EH1RN643459",

    price: 30000,
    downPayment: 7000,
    currency: "USD",

    mileage: 382465,
    mileageUnit: "mi",

    image: "/images/truck12%20(1).jpeg",
    images: galleryImages("truck12", 17),

    description:
      "2024 Volvo VNL64T760 heavy duty conventional sleeper truck with Volvo D13 engine producing 455 HP and automatic transmission. 6x4 drivetrain, Air Ride suspension, tandem rear axles, and aluminum wheels. 252-inch wheelbase and 96-inch raised roof sleeper. Sold as-is, where-is without warranty. Started on site, full operations not tested. Pre-purchase inspections encouraged.",
    category: "tractor",

    engine: "Volvo D13 — 12.81L Inline-6",
    engineManufacturer: "Volvo",
    engineModel: "D13",
    engineDisplacement: 12.81,
    horsepower: 455,
    fuelType: "Diesel",

    transmission: "Automatic",
    transmissionSpeeds: 12,

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater (50,678 lbs GVWR)",
    wheelType: "Aluminum",
    wheelbase: "252 in",
    fuelCapacity: "150 gal",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    sleeperSize: "96 in",
    fifthWheelType: "Air Slide",
    cabStyle: "Conventional",
  },

  {
    id: "volvo-vnl64t760-uc5543",
    name: "Volvo VNL64T760",
    brand: "Volvo",
    year: 2023,
    condition: "Used",
    stockNumber: "UC5543",
    vin: "4V4NC9EH1PN308439",

    price: 21000,
    downPayment: 4000,
    currency: "USD",

    mileage: 357079,
    mileageUnit: "mi",

    image: "/images/truck13%20(1).jpeg",
    images: galleryImages("truck13", 24),

    description:
      "2023 Volvo VNL64T760 heavy duty conventional sleeper truck with Volvo D13 engine producing 455 HP and I-Shift 12-speed automatic transmission. 6x4 drivetrain, Air Ride suspension, tandem rear axles, and aluminum wheels. 228-inch wheelbase and raised roof sleeper. Copper exterior color.",
    category: "tractor",

    engine: "Volvo D13 — 12.81L Inline-6",
    engineManufacturer: "Volvo",
    engineModel: "D13",
    engineDisplacement: 12.81,
    horsepower: 455,
    fuelType: "Diesel",

    transmission: "I-Shift 12-Speed Automatic",
    transmissionSpeeds: 12,

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelType: "Aluminum",
    wheelbase: "228 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    color: "Copper",
    cabStyle: "Conventional",
  },

  {
    id: "volvo-vnl64t760-2531",
    name: "Volvo VNL64T760",
    brand: "Volvo",
    year: 2024,
    condition: "Used",
    stockNumber: "2531",
    vin: "4V4NC9EH1RN662531",
    dot: true,

    price: 35000,
    downPayment: 7000,
    currency: "USD",

    mileage: 168605,
    mileageUnit: "mi",

    image: "/images/truck15%20(1).jpeg",
    images: galleryImages("truck15", 29),

    description:
      "2024 Volvo VNL64T760 with only 168,605 original miles! Still under factory warranty! California truck with no rust. All virgin tires on polished aluminum wheels. Volvo D13 455 HP engine with I-Shift 12-speed automated transmission and 2.64 gear ratio. Features include refrigerator, microwave, TV, inverter, double bunk, and fully inspected, serviced, and detailed. Financing and extended warranty available!",
    category: "tractor",

    engine: "Volvo D13 — 12.81L Inline-6",
    engineManufacturer: "Volvo",
    engineModel: "D13",
    engineDisplacement: 12.81,
    horsepower: 455,
    fuelType: "Diesel",

    transmission: "I-Shift 12-Speed Automated",
    transmissionSpeeds: 12,
    axleRatio: "2.64",

    drive: "6x4",
    suspension: "Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater (80,000 lbs GVWR)",
    wheelType: "All Aluminum",
    wheelbase: "225 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    sleeperSize: "70 in",
    beds: 2,
    color: "White",
    cabStyle: "Conventional",
    fifthWheelType: "Sliding",
  },

  // {
  //   id: "freightliner-cascadia-lj3604",
  //   name: "Freightliner Cascadia 126",
  //   brand: "Freightliner",
  //   year: 2020,
  //   condition: "Used",
  //   stockNumber: "LJ3604",
  //   vin: "1FUJHHDR6LLLJ3604",

  //   price: 13000,
  //   downPayment: 2000,
  //   currency: "USD",

  //   mileage: 572857,
  //   mileageUnit: "mi",

  //   image: "/images/truck16%20(1).jpeg",
  //   images: galleryImages("truck16", 22),

  //   description:
  //     "2020 Freightliner Cascadia 126 with 572,857 miles. Detroit DD15 engine producing 505 HP with engine brake, paired with Detroit DT12 12-speed automated transmission. 72-inch mid-roof XT sleeper, 40,000 lb rear ends with 3.08 ratio, TriPac auxiliary power unit, super singles, Air Ride suspension, hydraulic power steering, dual aluminum fuel tanks, stainless steel quarter fenders, bunk heater, tilt and telescoping steering wheel, cruise control, power windows, adjustable 5th wheel, 240-inch wheelbase, disc brakes, and aluminum disc wheels. Green Elite exterior.",
  //   category: "tractor",

  //   engine: "Detroit DD15 — 14.81L Inline-6",
  //   engineManufacturer: "Detroit",
  //   engineModel: "DD15",
  //   engineDisplacement: 14.81,
  //   horsepower: 505,
  //   fuelType: "Diesel",

  //   transmission: "Detroit DT12 12-Speed Automated",
  //   transmissionSpeeds: 12,
  //   axleRatio: "3.08",

  //   drive: "6x4",
  //   suspension: "Air Ride",
  //   rearAxles: "Tandem",
  //   gvwr: "Class 8: 33,001 pounds or greater (53,300 lbs GVWR)",
  //   wheelType: "Aluminum",
  //   wheelbase: "240 in",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Mid Roof Sleeper",
  //   sleeperSize: "72 in",
  //   beds: 1,
  //   hasApu: true,
  //   color: "Green Elite",
  //   cabStyle: "Conventional",
  //   fifthWheelType: "Fixed",
  //   fuelCapacity: "Dual Aluminum Fuel Tanks",
  // },

  // {
  //   id: "freightliner-122sd-a357",
  //   name: "Freightliner 122SD",
  //   brand: "Freightliner",
  //   year: 2022,
  //   condition: "Used",
  //   stockNumber: "A357",
  //   vin: "3AKJGNDRONDNF7595",

  //   price: 14000,
  //   downPayment: 1500,
  //   currency: "USD",

  //   mileage: 399974,
  //   mileageUnit: "mi",

  //   image: "/images/truck19%20(1).jpeg",
  //   images: galleryImages("truck19", 9),

  //   description:
  //     "2022 Freightliner 122SD with 399,974 miles. 72-inch raised roof sleeper with double bunk. Just polished! California compliant. Detroit DD15 engine producing 455 HP paired with Eaton-Fuller 13-speed automatic transmission. 6x4 drivetrain, Air Ride suspension, tandem rear axles, and aluminum wheels. 226-inch wheelbase.",
  //   category: "tractor",

  //   engine: "Detroit DD15 — 14.8L Inline-6",
  //   engineManufacturer: "Detroit",
  //   engineModel: "DD15",
  //   engineDisplacement: 14.8,
  //   horsepower: 455,
  //   fuelType: "Diesel",

  //   transmission: "Eaton-Fuller 13-Speed Automatic",
  //   transmissionSpeeds: 13,
  //   axleRatio: "3.08",

  //   drive: "6x4",
  //   suspension: "Air Ride",
  //   rearAxles: "Tandem",
  //   gvwr: "Class 8: 33,001 pounds or greater",
  //   wheelType: "Aluminum",
  //   wheelbase: "226 in",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Raised Roof Sleeper",
  //   sleeperSize: "72 in",
  //   beds: 2,
  //   cabStyle: "Conventional",
  // },

  // {
  //   id: "freightliner-122sd-ndnn4022",
  //   name: "Freightliner 122SD",
  //   brand: "Freightliner",
  //   year: 2022,
  //   condition: "Used",
  //   stockNumber: "NDNN4022",
  //   vin: "3AKJGNDR9NDNN4022",

  //   price: 14000,
  //   downPayment: 1500,
  //   currency: "USD",

  //   mileage: 371749,
  //   mileageUnit: "mi",

  //   image: "/images/truck20%20(1).jpeg",
  //   images: galleryImages("truck20", 11),

  //   description:
  //     "2022 Freightliner 122SD (Coronado) with 371,749 miles. One owner truck! Detroit DD15 engine producing 505 HP paired with Eaton Ultra Shift 13-speed automated transmission. 6x4 drivetrain, Air Ride suspension, tandem rear axles, and all aluminum wheels. Flat top sleeper configuration. Call today!",
  //   category: "tractor",

  //   engine: "Detroit DD15 — 14.8L Inline-6",
  //   engineManufacturer: "Detroit",
  //   engineModel: "DD15",
  //   engineDisplacement: 14.8,
  //   horsepower: 505,
  //   fuelType: "Diesel",

  //   transmission: "Eaton Ultra Shift 13-Speed Automated",
  //   transmissionSpeeds: 13,

  //   drive: "6x4",
  //   suspension: "Air Ride",
  //   rearAxles: "Tandem",
  //   gvwr: "Class 8: 33,001 pounds or greater",
  //   wheelType: "All Aluminum",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Flat Top Sleeper",
  //   cabStyle: "Conventional",
  // },
  // {
  //   id: "kenworth-w900l-truck21",
  //   name: "Kenworth W900L",
  //   brand: "Kenworth",
  //   year: 2018,
  //   condition: "Used",

  //   price: 25000,
  //   downPayment: 2000,
  //   currency: "USD",

  //   mileage: 395573,
  //   mileageUnit: "mi",

  //   image: "/images/truck21%20(1).jpeg",
  //   images: galleryImages("truck21", 13),

  //   description:
  //     "Excellent condition, work-ready 2018 Kenworth W900L with strong specs and low recent maintenance miles. Cummins X15 (565 HP), Fuller Super 18 manual transmission with about 25,000 miles on transmission, 8x4 drive, tri-axle setup with 46,000 lb rear ends, drop axle, and wet kit configured for side dump and belly dump. Dual fuel tanks (90 gal/100 gal), 11R22.5 tires, front tires around 1,000 miles, rear tires about 50% remaining, dual Legacy low-back seats, heated LED headlights, and full locking differentials. No downtime - get in and go to work.",
  //   category: "tractor",

  //   engine: "Cummins X15",
  //   engineManufacturer: "Cummins",
  //   engineModel: "X15",
  //   horsepower: 565,
  //   fuelType: "Diesel",

  //   transmission: "Fuller Super 18 Manual",
  //   transmissionSpeeds: 18,

  //   drive: "8x4",
  //   suspension: "Air Ride",
  //   rearAxles: "Tri (46,000 lb)",
  //   gvwr: "Class 8: 33,001 pounds or greater",
  //   wheelType: "All Aluminum",
  //   wheelbase: "283 in",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Mid Roof Sleeper",
  //   sleeperSize: "38 in AeroCab",
  //   fuelCapacity: "90 gal / 100 gal",
  //   cabStyle: "Conventional",
  // },
  {
    id: "kenworth-t680-truck23",
    name: "Kenworth T680",
    brand: "Kenworth",
    year: 2022,
    condition: "Used",
    stockNumber: "NJ101217U",
    vin: "1XKYD49X7NJ101217",

    price: 30000,
    downPayment: 2000,
    currency: "USD",

    mileage: 399103,
    mileageUnit: "mi",

    image: "/images/truck23%20(1).jpeg",
    images: galleryImages("truck23", 19),

    description:
      "2022 Kenworth T680 in used condition. Cummins X15 rated at 450 HP with Endurant 12-speed automated transmission. 6x4 drive, AG 400L suspension, tandem rear axles with 40,000 lb rear axle rating, all aluminum wheels, and 244-inch wheelbase. Mid roof sleeper with 76-inch sleeper size and one bed. Power locks, A/C in good condition, vinyl/cloth seats, and APU equipped.",
    category: "tractor",

    engine: "Cummins X15",
    engineManufacturer: "Cummins",
    engineModel: "X15",
    engineDisplacement: 15.1,
    horsepower: 450,
    fuelType: "Diesel",

    transmission: "Endurant 12-Speed Automated",
    transmissionSpeeds: 12,

    drive: "6x4",
    suspension: "AG 400L",
    rearAxles: "Tandem (40,000 lb)",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelType: "All Aluminum",
    wheelbase: "244 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Mid Roof Sleeper",
    sleeperSize: "76 in",
    beds: 1,
    hasApu: true,
    cabStyle: "Conventional",
  },
  {
    id: "peterbilt-579-md742911",
    name: "Peterbilt 579",
    brand: "Peterbilt",
    year: 2021,
    condition: "Used",
    vin: "1XPBDP9X8MD742911",

    price: 22000,
    downPayment: 5000,
    currency: "USD",

    mileage: 375462,
    mileageUnit: "mi",

    image: "/images/truck29%20(1).jpeg",
    images: galleryImages("truck29", 14),

    description:
      "2021 Peterbilt 579 conventional sleeper with remaining OEM Peterbilt extended warranty — 6-year/600,000-mile engine & aftertreatment coverage and 5-year/600,000-mile basic vehicle & towing coverage (DIS: July 1, 2021). PACCAR MX-13 engine with 12-speed automatic transmission, Low Air Leaf suspension, tandem rear axles, and 2.64 axle ratio. 80-inch Ultraloft sleeper, aero molded bumper, Premier Interior in Sterling Gray, Mordura driver and passenger seats, dual 26-inch aluminum 100-gallon fuel tanks (200-gallon total), and 228-inch wheelbase. White exterior.",
    category: "tractor",

    engine: "PACCAR MX-13",
    engineManufacturer: "PACCAR",
    engineModel: "MX-13",
    horsepower: 510,
    fuelType: "Diesel",

    transmission: "12-Speed Automatic",
    transmissionSpeeds: 12,
    axleRatio: "2.64",

    drive: "6x4",
    suspension: "Low Air Leaf",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelType: "Aluminum",
    wheelbase: "228 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Ultraloft Sleeper",
    sleeperSize: "80 in",
    fuelCapacity: "200 gal",
    color: "White",
    cabStyle: "Conventional",
  },

  {
    id: "peterbilt-579-truck28",
    name: "Peterbilt 579",
    brand: "Peterbilt",
    year: 2026,
    condition: "New",

    price: 30000,
    downPayment: 2000,
    currency: "USD",

    mileage: 0,
    mileageUnit: "mi",

    image: "/images/truck28%20(1).jpeg",
    images: galleryImages("truck28", 16),

    description:
      "Brand-new 2026 Peterbilt 579 Prestige trim in Sterling Grey/White. PACCAR MX-13 engine producing 510 HP and 1,850 lb-ft of torque, paired with the PACCAR TX-12 12-speed automated transmission. Meritor 12,500 lb front axle and Meritor 40,000 lb rear axle with 3.42 ratio. Peterbilt Low Air Leaf rear suspension and 244-inch wheelbase. 80-inch Ultraloft cab configuration. 295/75R22.5 tires front and rear. A flagship spec ready to work from day one.",
    category: "tractor",

    engine: "PACCAR MX-13",
    engineManufacturer: "PACCAR",
    engineModel: "MX-13",
    horsepower: 510,
    fuelType: "Diesel",

    transmission: "PACCAR TX-12 12-Speed Automated",
    transmissionSpeeds: 12,
    axleRatio: "3.42",

    drive: "6x4",
    suspension: "Peterbilt Low Air Leaf",
    rearAxles: "Tandem (40,000 lb)",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelbase: "244 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Ultraloft Sleeper",
    sleeperSize: "80 in",
    color: "White",
    cabStyle: "Conventional",
  },

  {
    id: "freightliner-cascadia-rsva8454",
    name: "Freightliner Cascadia 126",
    brand: "Freightliner",
    year: 2024,
    condition: "Used",
    vin: "3AKJHHDR1RSVA8454",

    price: 32000,
    downPayment: 7000,
    currency: "USD",

    mileage: 225000,
    mileageUnit: "mi",

    image: "/images/truck27%20(1).jpeg",
    images: galleryImages("truck27", 22),

    description:
      "2024 Freightliner Cascadia 126 with only 225,000 miles and active warranty through August 28, 2028 (up to 550,000 miles). Detroit DD15 engine producing 505 HP with engine brake, turbo, and Detroit DT12 12-speed automated transmission. 6x4 drivetrain, 4-bag Air Ride suspension, tandem rear axles with 3.08 gear ratio, and 239-inch wheelbase. 72-inch raised roof sleeper, aluminum wheels, 300-gallon total fuel capacity (dual 150-gallon tanks), APU, collision mitigation system, power locks, and A/C. Gray exterior. A clean, low-mileage late-model Cascadia ready to earn.",
    category: "tractor",

    engine: "Detroit DD15 — 14.81L Inline-6",
    engineManufacturer: "Detroit",
    engineModel: "DD15",
    engineDisplacement: 14.81,
    horsepower: 505,
    fuelType: "Diesel",

    transmission: "Detroit DT12 12-Speed Automated",
    transmissionSpeeds: 12,
    axleRatio: "3.08",

    drive: "6x4",
    suspension: "4 Bag Air Ride",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater (80,000 lbs GVW)",
    wheelType: "Aluminum",
    wheelbase: "239 in",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    sleeperSize: "72 in",
    beds: 1,
    hasApu: true,
    fuelCapacity: "300 gal",
    color: "Gray",
    cabStyle: "Conventional",
  },

  {
    id: "peterbilt-579-truck38",
    name: "Peterbilt 579",
    brand: "Peterbilt",
    year: 2023,
    condition: "Used",

    price: 26000,
    downPayment: 6000,
    currency: "USD",

    mileage: 327000,
    mileageUnit: "mi",

    image: "/images/truck38%20(1).jpeg",
    images: galleryImages("truck38", 12),

    description:
      "2023 Peterbilt 579 sleeper in eye-catching green with matching green-painted frame. Cummins X15 engine paired with a 12-speed automatic transmission, APU equipped, and 327,000 miles. Raised roof sleeper with bunk, black leather seats, polished aluminum wheels, stainless quarter fenders, and a clean, detailed engine bay. A sharp, late-model long-haul tractor ready to work.",
    category: "tractor",

    engine: "Cummins X15",
    engineManufacturer: "Cummins",
    engineModel: "X15",
    engineDisplacement: 15,
    horsepower: 450,
    fuelType: "Diesel",

    transmission: "12-Speed Automatic",
    transmissionSpeeds: 12,

    drive: "6x4",
    rearAxles: "Tandem",
    gvwr: "Class 8: 33,001 pounds or greater",
    wheelType: "Aluminum",
    driveSide: "Left Hand Drive",
    sleeperType: "Raised Roof Sleeper",
    hasApu: true,
    color: "Green",
    cabStyle: "Conventional",
  },

  // ────────────────────────────────────────────────
  //  TRAILERS
  // ────────────────────────────────────────────────
  {
    id: "vanguard-vxp-trailer1",
    name: "Vanguard VXP 53' Dry Van",
    brand: "Vanguard",
    year: 2017,
    condition: "Used",

    price: 6000,
    downPayment: 1500,
    currency: "USD",

    mileage: 0,
    mileageUnit: "mi",

    image: "/images/trailer1%20(1).jpeg",
    images: galleryImages("trailer1", 6),

    description:
      "2017 Vanguard VXP 53'×102\" dry van trailer. Air Ride suspension, aluminum roof, 48-inch logistic centers, side skirts, front and rear vents, galvanized rear frame, swing doors, wood floor, and 22.5 LP tires on all-steel wheels. Tandem rear axles. Plate/composite construction with logistic posts.",
    category: "trailer",

    engine: "N/A",
    horsepower: 0,
    fuelType: "N/A",
    transmission: "N/A",

    suspension: "Air Ride",
    rearAxles: "Tandem",
    wheelType: "All Steel",
    color: "White",
  },

  {
    id: "utility-reefer-trailer7",
    name: "Utility 53' Reefer Trailer",
    brand: "Utility",
    year: 2021,
    condition: "Used",

    price: 7000,
    downPayment: 1500,
    currency: "USD",

    mileage: 0,
    mileageUnit: "mi",

    image: "/images/trailer7%20(1).jpeg",
    images: galleryImages("trailer7", 9),

    description:
      "2021 Utility reefer trailer with Thermo King S600 unit — owner-operator spec. Chrome unit, 3 lights, side skirts, 13,000 hours. Tires and drum brakes in good condition.",
    category: "trailer",

    engine: "Thermo King S600",
    horsepower: 0,
    fuelType: "Diesel",
    transmission: "N/A",

    hours: 13000,
  },

  // {
  //   id: "thermoking-reefer-trailer4",
  //   name: "Thermo King 53' Reefer Trailer",
  //   brand: "Thermo King",
  //   year: 2022,
  //   condition: "Used",

  //   price: 7500,
  //   downPayment: 1500,
  //   currency: "USD",

  //   mileage: 0,
  //   mileageUnit: "mi",

  //   image: "/images/trailer4%20(1).jpeg",
  //   images: galleryImages("trailer4", 10),

  //   description:
  //     "2022 Thermo King 53' reefer trailer with Thermo King C-600 unit at 11,800 hours. Equipped with PSI tire inflation system, side skirts, swing doors, rub rails, and galvanized cross members. New brake shoes, newer deep rubber tires, and new battery. No rust, clean title, road ready.",
  //   category: "trailer",

  //   engine: "Thermo King C-600",
  //   horsepower: 0,
  //   fuelType: "Diesel",
  //   transmission: "N/A",

  //   hours: 11800,
  // },

  {
    id: "wabash-53ft-trailer3",
    name: "Wabash 53' Dry Van",
    brand: "Wabash",
    year: 2022,
    condition: "Used",

    price: 7500,
    downPayment: 1500,
    currency: "USD",

    mileage: 0,
    mileageUnit: "mi",

    image: "/images/trailer3%20(1).jpeg",
    images: galleryImages("trailer3", 6),

    description:
      "2022 Wabash 53ft dry van trailer in like-new condition. Clean title, excellent brakes all around, good tires, and annual inspection valid through 2025. Road ready and available now.",
    category: "trailer",

    engine: "N/A",
    horsepower: 0,
    fuelType: "N/A",
    transmission: "N/A",
  },

  // {
  //   id: "international-mv607-536513",
  //   name: "International MV607",
  //   brand: "International",
  //   year: 2022,
  //   condition: "Used",
  //   vin: "3H4EUMML6NL536513",

  //   price: 10500,
  //   downPayment: 2000,
  //   currency: "USD",

  //   mileage: 168341,
  //   mileageUnit: "mi",

  //   image: "/images/truck30%20(10).jpeg",
  //   images: galleryImages("truck30", 16),

  //   description:
  //     "2022 International MV607 with a Smyrna Truck & Cargo 26-foot van body offers a versatile solution for a variety of commercial transportation needs. Powered by a reliable Cummins B6.7 diesel engine.",
  //   category: "box truck",

  //   engine: "Cummins B6.7 — 6.7L Inline-6",
  //   engineManufacturer: "Cummins",
  //   engineModel: "B6.7",
  //   horsepower: 240,
  //   fuelType: "Diesel",

  //   transmission: "Allison HS Automatic",
  //   axleRatio: "5.57",

  //   suspension: "Spring",
  //   rearAxles: "Single",
  //   gvwr: "25,999 lb",
  //   wheelbase: "254 in",
  //   driveSide: "Left Hand Drive",
  //   color: "White",
  //   cabStyle: "Conventional",
  // },

  {
    id: "international-4300-kl328418",
    name: "International 4300",
    brand: "International",
    year: 2019,
    condition: "Used",
    stockNumber: "A67",
    vin: "3HAEUMML8KL328418",

    price: 10000,
    downPayment: 1500,
    currency: "USD",

    mileage: 266430,
    mileageUnit: "mi",

    image: "/images/truck32%20(6).jpeg",
    images: galleryImages("truck32", 10),

    description:
      "The 2019 International 4300 is a versatile and dependable 26-foot box truck built to handle demanding commercial and delivery operations. Powered by a proven Cummins diesel engine and paired with an automatic transmission, this truck offers a strong combination of performance, efficiency, and easy operation. A practical solution for businesses looking for a reliable medium-duty truck.",
    category: "box truck",

    engine: "Cummins ISB — 6.7L Inline-6",
    engineManufacturer: "Cummins",
    engineModel: "ISB 6.7",
    engineDisplacement: 6.7,
    horsepower: 200,
    fuelType: "Diesel",

    transmission: "Automatic",

    driveSide: "Left Hand Drive",
    color: "White",
    cabStyle: "Conventional",
  },

  {
    id: "international-mv607-extended-cab-1501",
    name: "International MV607 Extended Cab Edition",
    brand: "International",
    year: 2022,
    condition: "Used",

    price: 11000,
    downPayment: 2000,
    currency: "USD",

    mileage: 23857,
    mileageUnit: "mi",

    image: "/images/truck33%20(2).jpeg",
    images: galleryImages("truck33", 10),

    description:
      "2022 International MV607 Extended Cab Edition with an extended cab back seat to pull over and lay down on after a hard day of driving. Features a 26ft box with a heavy-duty 3,300 lb Dhollandia lift gate and 16ft ramp, 103\" interior height, and 26,000 lb GVWR (Non-CDL). Cummins 6.7L engine with Allison automatic transmission, Air Ride suspension and air ride seats, Bluetooth audio, and grey interior. One owner, financing available.",
    category: "box truck",

    engine: "Cummins 6.7L Inline-6",
    engineManufacturer: "Cummins",
    horsepower: 220,
    fuelType: "Diesel",

    transmission: "Allison Automatic",

    suspension: "Air Ride",
    gvwr: "26,000 lb (Non-CDL)",
    driveSide: "Left Hand Drive",
    color: "White",
    cabStyle: "Extended Cab",
  },

  // {
  //   id: "freightliner-m2-106-plus-vdxd6255",
  //   name: "Freightliner Business Class M2 106 Plus",
  //   brand: "Freightliner",
  //   year: 2027,
  //   condition: "New",
  //   stockNumber: "972811",
  //   vin: "3ALACWFC9VDXD6255",

  //   price: 11500,
  //   downPayment: 2000,
  //   currency: "USD",

  //   mileage: 1950,
  //   mileageUnit: "mi",

  //   image: "/images/truck34%20(3).jpeg",
  //   images: galleryImages("truck34", 4),

  //   description:
  //     "2027 Freightliner Business Class M2 106 Plus extended cab box truck. 4x2 axle configuration with 255/70R22.5 tires front and rear, air brakes, engine brake, cruise control, heated mirrors, tilt/telescope steering, power locks, and A/C.",
  //   category: "box truck",

  //   engine: "Cummins B6.7 — 6.7L Inline-6",
  //   engineManufacturer: "Cummins",
  //   engineModel: "B6.7",
  //   horsepower: 240,
  //   fuelType: "Diesel",

  //   transmission: "Allison HS Automatic",
  //   axleRatio: "5.56",

  //   drive: "4x2",
  //   rearAxles: "Single",
  //   driveSide: "Left Hand Drive",
  //   color: "White",
  //   cabStyle: "Extended Cab",
  // },

  // {
  //   id: "freightliner-cascadia-dut7435",
  //   name: "Freightliner Cascadia 126",
  //   brand: "Freightliner",
  //   year: 2024,
  //   condition: "Used",
  //   vin: "3AKJHHDR2RDUT7435",

  //   price: 25000,
  //   downPayment: 3000,
  //   currency: "USD",

  //   mileage: 486005,
  //   mileageUnit: "mi",

  //   image: "/images/truck36%20(1).jpeg",
  //   images: galleryImages("truck36", 19),

  //   description:
  //     "2024 Freightliner Cascadia 126 with Detroit engine rated at 455 HP and Detroit DT12-OA-1650 12-speed automated manual transmission. AirLiner suspension, 12,350 lb front axle and 40,000 lb rear axle, and 2.16 rear ratio. 227-inch wheelbase, air slide fifth wheel, and 72-inch raised roof sleeper. Class 8 rated at 52,350 lbs GVWR, engine brake equipped, and white exterior — a well-equipped long-haul tractor ready to work.",
  //   category: "tractor",

  //   engine: "Detroit — 14.81L Inline-6",
  //   engineManufacturer: "Detroit",
  //   horsepower: 455,
  //   fuelType: "Diesel",

  //   transmission: "Detroit DT12-OA-1650 12-Speed Automated Manual",
  //   transmissionSpeeds: 12,
  //   axleRatio: "2.16",

  //   drive: "6x4",
  //   suspension: "AirLiner",
  //   rearAxles: "Tandem (40,000 lb)",
  //   gvwr: "Class 8: 33,001 pounds or greater (52,350 lbs GVWR)",
  //   wheelbase: "227 in",
  //   fifthWheelType: "Air Slide",
  //   driveSide: "Left Hand Drive",
  //   sleeperType: "Raised Roof Sleeper",
  //   sleeperSize: "72 in",
  //   color: "White",
  //   cabStyle: "Conventional",
  // },

];

/** Utility: get all unique brands from the data */
export const allBrands = [...new Set(trucks.map((t) => t.brand))];

/** Utility: get all unique categories from the data */
export const allCategories = [...new Set(trucks.map((t) => t.category))];

/** Look up a single truck by id */
export function getTruckById(id: string): Truck | undefined {
  return trucks.find((t) => t.id === id);
}

/** Format price with correct currency symbol */
export function formatPrice(truck: Truck): string {
  const symbol = truck.currency === "USD" ? "$" : "€";
  return `${symbol}${truck.price.toLocaleString()}`;
}

/** Format mileage with correct unit */
export function formatMileage(truck: Truck): string {
  return `${truck.mileage.toLocaleString()} ${truck.mileageUnit ?? "km"}`;
}
