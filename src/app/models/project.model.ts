export interface Project {
  id: string;
  name: string;
  location: string;
  locationArea: string;
  bhkMix: string;
  status: 'Ongoing' | 'Completed';
  possessionDate?: string;
  siteArea?: string;
  floors?: number;
  units?: number;
  highlights: string[];
  connectivity: string[];
  imageUrl?: string;
  officialUrl: string;
  
  // Location coordinates for Google Maps
  latitude?: number;
  longitude?: number;
  
  // Additional fields for enhanced project detail page
  priceRange?: string;
  apartmentTypes?: string[];
  amenities?: string[];
  reraNumber?: string;
  builderName?: string;
  projectType?: string;
  configuration?: string;
  towerCount?: number;
  unitSizes?: string;
  carParking?: string;
  waterSupply?: string;
  powerBackup?: string;
  security?: string;
  flooring?: string;
  wallFinishes?: string;
  kitchenFeatures?: string[];
  bathroomFeatures?: string[];
  elevationStandards?: string;
  approvals?: string[];
  constructionStatus?: string;
  completionDate?: string;
  possessionStatus?: string;
  loanApproved?: string[];
  distanceFromAirport?: string;
  distanceFromRailway?: string;
  nearbySchools?: string[];
  nearbyHospitals?: string[];
  nearbyMalls?: string[];
  videoUrl?: string;
  brochureUrl?: string;
  floorPlans?: {
    type: string;
    size: string;
    imageUrl: string;
  }[];
}