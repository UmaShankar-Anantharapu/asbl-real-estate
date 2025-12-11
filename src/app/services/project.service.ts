import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {
  private projects: Project[] = [
    {
      id: 'spectra',
      name: 'Spectra',
      location: 'Gachibowli, Hyderabad',
      locationArea: 'Gachibowli',
      bhkMix: '3 BHK',
      status: 'Ongoing',
      possessionDate: 'Dec 2027',
      siteArea: '2.5 acres',
      floors: 35,
      units: 420,
      latitude: 17.4448,
      longitude: 78.3881,
      highlights: [
        'Premium downtown lifestyle',
        'Smart home automation',
        'Infinity pool with city views',
        '24/7 concierge services',
        'Prime location in Financial District',
        'Excellent connectivity to IT hubs'
      ],
      connectivity: [
        '5 mins from ORR & Financial District',
        '10 mins from Gachibowli IT hub',
        '15 mins from HITEC City metro station',
        'Close to International schools & hospitals',
        'Easy access to Raidurg Metro Station',
        'Connected to all major business districts'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      officialUrl: '/spectra',
      
      // Additional detailed information
      priceRange: '₹1.2 - 1.8 Cr',
      apartmentTypes: ['3 BHK Premium', '3 BHK Luxury'],
      amenities: [
        'Swimming Pool', 'Gymnasium', 'Club House', 'Spa & Wellness Center',
        'Kids Play Area', 'Basketball Court', 'Tennis Court', 'Cricket Nets',
        'Co-working Space', 'Multipurpose Hall', 'Library', 'Party Lawn',
        'Jogging Track', 'Amphitheater', 'Rain Water Harvesting'
      ],
      reraNumber: 'TS/RERA/PRJ/2023/001',
      builderName: 'ASBL Constructions',
      projectType: 'Residential Apartment',
      configuration: 'High-rise Towers',
      towerCount: 2,
      unitSizes: '1,800 - 2,200 sq.ft.',
      carParking: '2 covered parking spaces per unit',
      waterSupply: '24/7 treated water supply',
      powerBackup: '100% power backup',
      security: '3-tier security with CCTV surveillance',
      flooring: 'Premium vitrified tiles in living areas',
      wallFinishes: 'Premium emulsion paint',
      kitchenFeatures: [
        'Modular kitchen',
        'Granite platform',
        'SS sink & drain board'
      ],
      bathroomFeatures: [
        'Italian ceramic tiles',
        'CP fittings with health faucets',
        'Exhaust fan in toilet'
      ],
      elevationStandards: 'Premium stone cladding facade',
      approvals: ['HMDA', 'RERA', 'Fire Safety'],
      constructionStatus: 'Foundation completed',
      completionDate: 'Nov 2027',
      possessionStatus: 'Ready for move-in by Dec 2027',
      loanApproved: ['SBI', 'HDFC', 'ICICI', 'Axis Bank'],
      distanceFromAirport: '25 km',
      distanceFromRailway: '15 km',
      nearbySchools: [
        'Delhi Public School',
        'Oakridge International School',
        'Chettinad Vidyashram'
      ],
      nearbyHospitals: [
        'Apollo Hospitals',
        'KIMS Hospital',
        'Yashoda Hospital'
      ],
      nearbyMalls: [
        'Inorbit Mall',
        'GVK One',
        'Manjeera Trinity Mall'
      ],
      videoUrl: '/videos/spectra-tour.mp4',
      brochureUrl: '/brochures/spectra.pdf',
      floorPlans: [
        {
          type: '3 BHK Premium',
          size: '1,800 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        {
          type: '3 BHK Luxury',
          size: '2,200 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80'
        }
      ]
    },
    {
      id: 'loft',
      name: 'Loft',
      location: 'Gachibowli, Hyderabad',
      locationArea: 'Gachibowli',
      bhkMix: '3, 3.5 & 4 BHK',
      status: 'Ongoing',
      possessionDate: 'Jun 2028',
      siteArea: '4.92 acres',
      floors: 45,
      units: 894,
      highlights: [
        'Two iconic towers',
        'Sky gardens on every 10th floor',
        'Clubhouse with co-working spaces',
        'Retail podium with premium brands'
      ],
      connectivity: [
        'ORR, Financial District',
        'Gachibowli IT hub',
        'HITEC City metro station',
        'International schools & hospitals'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      officialUrl: '/loft',
      
      // Additional detailed information
      priceRange: '₹1.5 - 3.2 Cr',
      apartmentTypes: ['3 BHK Standard', '3.5 BHK Premium', '4 BHK Luxury'],
      amenities: [
        'Olympic Size Swimming Pool', 'Fully Equipped Gym', 'Spa & Salon',
        'Banquet Hall', 'Conference Room', 'Kids Play Zone', 'Senior Citizen Zone',
        'Jogging Track', 'Yoga Deck', 'Library', 'Games Room', 'Party Lawn',
        'Rain Water Harvesting', 'Solar Panels', 'Waste Management System'
      ],
      reraNumber: 'TS/RERA/PRJ/2023/002',
      builderName: 'ASBL Constructions',
      projectType: 'Mixed Development',
      configuration: 'Twin Towers with Retail Podium',
      towerCount: 2,
      unitSizes: '1,900 - 3,500 sq.ft.',
      carParking: '2-3 covered parking spaces per unit',
      waterSupply: '24/7 treated water with dual piping system',
      powerBackup: '100% power backup for common areas, 2000W per unit',
      security: '4-tier security with biometric access and drone surveillance',
      flooring: 'Premium vitrified tiles with wooden laminates in bedrooms',
      wallFinishes: 'Asian Paints with designer texture finish',
      kitchenFeatures: [
        'Modular kitchen with quartz platform',
        'SS sink with grooved drain board',
        'Provision for hob, chimney and RO water purifier'
      ],
      bathroomFeatures: [
        'Italian marble flooring and wall cladding',
        'Premium CP fittings with sensor faucets',
        'Provision for instant geysers and Jacuzzi'
      ],
      elevationStandards: 'Contemporary glass and metal facade',
      approvals: ['RERA', 'HMDA', 'Vastu Compliant', 'LEED Certified'],
      constructionStatus: 'Pile foundation completed, superstructure in progress',
      completionDate: 'Dec 2027',
      possessionStatus: 'Ready for possession by Jun 2028',
      loanApproved: ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'PNB'],
      distanceFromAirport: '22 km',
      distanceFromRailway: '18 km',
      nearbySchools: ['Oakridge International', 'Chettinad Vidyashram', 'Meridian School'],
      nearbyHospitals: ['KIMS Hospital', 'Yashoda Hospital', 'Apollo Hospitals'],
      nearbyMalls: ['Inorbit Mall', 'Forum Sujana Mall', 'Gachibowli Central'],
      videoUrl: 'https://example.com/loft-video',
      brochureUrl: 'https://example.com/loft-brochure.pdf',
      floorPlans: [
        {
          type: '3 BHK Standard',
          size: '1,900 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        {
          type: '3.5 BHK Premium',
          size: '2,800 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80'
        },
        {
          type: '4 BHK Luxury',
          size: '3,500 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        }
      ]
    },
    {
      id: 'broadway',
      name: 'Broadway',
      location: 'Financial District, Hyderabad',
      locationArea: 'Financial District',
      bhkMix: '3 BHK',
      status: 'Ongoing',
      possessionDate: 'Dec 2029',
      siteArea: '1.8 acres',
      floors: 50,
      units: 360,
      latitude: 17.4239,
      longitude: 78.3872,
      highlights: [
        'Iconic tower in Financial District',
        'Panoramic city views',
        'Ultra-luxury amenities',
        'Exclusive clubhouse facilities',
        'Prime location in Hyderabad\'s CBD',
        'Future-ready infrastructure'
      ],
      connectivity: [
        '5 mins from ORR & Financial District',
        '10 mins from HITEC City',
        '15 mins from Gachibowli IT hub',
        'Close to Raidurg Metro Station',
        'Connected to all major business districts',
        'Easy access to International Airport'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      officialUrl: '/broadway',
      
      // Additional detailed information
      priceRange: '₹1.5 - 2.2 Cr',
      apartmentTypes: ['3 BHK Executive', '3 BHK Elite'],
      amenities: [
        'Infinity Pool', 'Fully equipped Gym', 'Spa & Wellness Center',
        'Private Clubhouse', 'Business Lounge', 'Multi-cuisine Restaurant',
        'Kids Activity Center', 'Indoor Games Zone', 'Home Theatre',
        'Library & Study Room', 'Guest Rooms', 'Concierge Services',
        '24/7 Security', 'Valet Parking', 'Housekeeping Services'
      ],
      reraNumber: 'TS/RERA/PRJ/2023/002',
      builderName: 'ASBL Constructions',
      projectType: 'Luxury Residential Apartment',
      configuration: 'Super-tall Tower',
      towerCount: 1,
      unitSizes: '2,000 - 2,500 sq.ft.',
      carParking: '2 covered parking spaces per unit',
      waterSupply: '24/7 treated water supply with RO purification',
      powerBackup: '100% power backup',
      security: '5-tier security with biometric access',
      flooring: 'Premium Italian marble in living areas',
      wallFinishes: 'Designer wallpaper with premium emulsion',
      kitchenFeatures: [
        'Modular kitchen with quartz platform',
        'SS sink & drain board',
        'Built-in appliances'
      ],
      bathroomFeatures: [
        'Italian marble flooring',
        'CP fittings with rain shower',
        'Jacuzzi bathtub in master bathroom'
      ],
      elevationStandards: 'Glass curtain wall facade',
      approvals: ['HMDA', 'RERA', 'Fire Safety', 'Green Building Certification'],
      constructionStatus: 'Foundation completed',
      completionDate: 'Sep 2029',
      possessionStatus: 'Ready for move-in by Dec 2029',
      loanApproved: ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'PNB'],
      distanceFromAirport: '22 km',
      distanceFromRailway: '18 km',
      nearbySchools: [
        'Delhi Public School',
        'Oakridge International School',
        'Chettinad Vidyashram',
        'Meridian School'
      ],
      nearbyHospitals: [
        'Apollo Hospitals',
        'KIMS Hospital',
        'Yashoda Hospital',
        'Continental Hospitals'
      ],
      nearbyMalls: [
        'GVK One',
        'Manjeera Trinity Mall',
        'Inorbit Mall',
        'Forum Sujana Mall'
      ],
      videoUrl: '/videos/broadway-tour.mp4',
      brochureUrl: '/brochures/broadway.pdf',
      floorPlans: [
        {
          type: '3 BHK Executive',
          size: '2,000 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        {
          type: '3 BHK Elite',
          size: '2,500 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80'
        }
      ]
    },
    {
      id: 'landmark',
      name: 'Landmark',
      location: 'Kukatpally, Hyderabad',
      locationArea: 'Kukatpally',
      bhkMix: '3 & 3.5 BHK',
      status: 'Ongoing',
      possessionDate: 'Mar 2028',
      siteArea: '6.6 acres',
      floors: 20,
      units: 480,
      latitude: 17.4841,
      longitude: 78.4145,
      highlights: [
        'Strategically located at Y Junction',
        'Spacious luxury apartments',
        'Modern urban lifestyle',
        'Excellent connectivity to all parts of the city',
        'Growing neighborhood with premium amenities',
        'Great investment opportunity'
      ],
      connectivity: [
        '5 mins from KPHB Colony',
        '10 mins from Miyapur Metro Station',
        '15 mins from HITEC City',
        'Close to major shopping centers',
        'Connected to all major business districts',
        'Easy access to International Airport'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80',
      officialUrl: '/landmark',
      
      // Additional detailed information
      priceRange: '₹95 - 1.4 Cr',
      apartmentTypes: ['3 BHK Classic', '3.5 BHK Grand'],
      amenities: [
        'Swimming Pool', 'Gymnasium', 'Club House', 'Spa & Wellness Center',
        'Kids Play Area', 'Basketball Court', 'Badminton Court',
        'Multipurpose Hall', 'Library', 'Party Lawn', 'Jogging Track',
        'Rain Water Harvesting', 'Solar Power Generation'
      ],
      reraNumber: 'TS/RERA/PRJ/2023/003',
      builderName: 'ASBL Constructions',
      projectType: 'Residential Apartment',
      configuration: 'Mid-rise Towers',
      towerCount: 3,
      unitSizes: '1,645 - 2,560 sq.ft.',
      carParking: '2 covered parking spaces per unit',
      waterSupply: '24/7 treated water supply',
      powerBackup: '100% power backup for common areas, 1500W per unit',
      security: '3-tier security with CCTV surveillance',
      flooring: 'Vitrified tiles in living areas, marble in bedrooms',
      wallFinishes: 'Premium emulsion paint with texture finish',
      kitchenFeatures: [
        'Modular kitchen with granite platform',
        'SS sink and drain board',
        'Provision for hob and chimney'
      ],
      bathroomFeatures: [
        'Italian vitrified tiles',
        'CP fittings with health faucets',
        'Provision for geysers'
      ],
      elevationStandards: 'Contemporary glass facade with LED lighting',
      approvals: ['HMDA', 'RERA', 'Fire Safety', 'Vastu Compliant'],
      constructionStatus: 'Foundation completed, Tower construction in progress',
      completionDate: 'Jan 2028',
      possessionStatus: 'Ready for possession by Mar 2028',
      loanApproved: ['SBI', 'HDFC', 'ICICI', 'Axis Bank'],
      distanceFromAirport: '30 km',
      distanceFromRailway: '20 km',
      nearbySchools: [
        'Delhi Public School',
        'Chettinad Vidyashram',
        'Oakridge International',
        'Meridian School'
      ],
      nearbyHospitals: [
        'Apollo Hospitals',
        'KIMS Hospital',
        'Yashoda Hospital',
        'Continental Hospitals'
      ],
      nearbyMalls: [
        'GVK One',
        'Manjeera Trinity Mall',
        'Inorbit Mall',
        'Forum Sujana Mall'
      ],
      videoUrl: '/videos/landmark-tour.mp4',
      brochureUrl: '/brochures/landmark.pdf',
      floorPlans: [
        {
          type: '3 BHK Classic',
          size: '1,645 - 2,065 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        {
          type: '3.5 BHK Grand',
          size: '1,955 - 2,560 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80'
        }
      ]
    },
    {
      id: 'spire',
      name: 'Spire',
      location: 'Kokapet, Hyderabad',
      locationArea: 'Kokapet',
      bhkMix: '3 & 4 BHK',
      status: 'Completed',
      siteArea: '5.5 acres',
      floors: 50,
      units: 480,
      highlights: [
        'Iconic skyline presence',
        'Panoramic city views',
        'Luxury amenities deck',
        'Advanced security systems'
      ],
      connectivity: [
        'ORR, Financial District',
        'Gachibowli IT hub',
        'HITEC City metro station',
        'Upcoming infrastructure projects'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      officialUrl: '/spire',
      
      // Additional detailed information
      priceRange: '₹1.8 - 3.5 Cr',
      apartmentTypes: ['3 BHK Premium', '4 BHK Luxury'],
      amenities: [
        'Olympic Size Swimming Pool', 'Luxury Spa', 'Sauna & Steam Bath',
        'Fully Equipped Gym', 'Yoga Studio', 'Kids Play Zone', 'Senior Citizen Zone',
        'Jogging Track', 'Garden', 'Banquet Hall', 'Conference Room',
        'Library', 'Games Room', 'Party Lawn', '24/7 Security',
        '100% Power Backup', 'Water Treatment Plant', 'Solar Panels'
      ],
      reraNumber: 'TS/RERA/PRJ/2022/015',
      builderName: 'ASBL Constructions',
      projectType: 'Luxury Residential Apartment',
      configuration: 'Super-tall Tower',
      towerCount: 1,
      unitSizes: '2,200 - 4,000 sq.ft.',
      carParking: '2-3 covered parking spaces per unit',
      waterSupply: '24/7 treated water with dual piping and softening system',
      powerBackup: '100% power backup for entire project',
      security: '5-tier security with biometric access, facial recognition and drone surveillance',
      flooring: 'Premium Italian marble in living areas, premium laminates in bedrooms',
      wallFinishes: 'Premium emulsion paint with designer texture finish',
      kitchenFeatures: [
        'Modular kitchen with granite/quartz platform',
        'SS sink with grooved drain board',
        'Provision for hob, chimney, RO water purifier and wine cellar'
      ],
      bathroomFeatures: [
        'Italian marble flooring and wall cladding',
        'Premium CP fittings with sensor faucets',
        'Provision for instant geysers, Jacuzzi and steam bath'
      ],
      elevationStandards: 'Contemporary glass and metal facade with LED lighting',
      approvals: ['RERA', 'HMDA', 'Vastu Compliant', 'LEED Certified'],
      constructionStatus: 'Completed',
      completionDate: 'Dec 2023',
      possessionStatus: 'Ready for immediate possession',
      loanApproved: ['SBI', 'HDFC', 'ICICI', 'Axis Bank', 'PNB', 'Kotak'],
      distanceFromAirport: '18 km',
      distanceFromRailway: '20 km',
      nearbySchools: ['Delhi Public School', 'Oakridge International', 'Meridian School'],
      nearbyHospitals: ['Apollo Hospitals', 'KIMS Hospital', 'Yashoda Hospital'],
      nearbyMalls: ['Inorbit Mall', 'Forum Sujana Mall', 'Gachibowli Central'],
      videoUrl: 'https://example.com/spire-video',
      brochureUrl: 'https://example.com/spire-brochure.pdf',
      floorPlans: [
        {
          type: '3 BHK Premium',
          size: '2,200 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        {
          type: '4 BHK Luxury',
          size: '4,000 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80'
        }
      ]
    },
    {
      id: 'springs',
      name: 'Springs',
      location: 'Pocharam, Secunderabad',
      locationArea: 'Pocharam',
      bhkMix: '2 & 3 BHK',
      status: 'Ongoing',
      possessionDate: 'Dec 2029',
      siteArea: '7.2 acres',
      floors: 25,
      units: 540,
      highlights: [
        'Tranquil suburban living',
        'Natural landscape preservation',
        'Community hall & sports courts',
        'Organic waste management'
      ],
      connectivity: [
        'NH9 highway',
        'Secunderabad railway station',
        'Upcoming metro extensions',
        'Educational institutions'
      ],
      imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      officialUrl: '/springs',
      
      // Additional detailed information
      priceRange: '₹75 L - 1.2 Cr',
      apartmentTypes: ['2 BHK Standard', '2 BHK Premium', '3 BHK Standard', '3 BHK Premium'],
      amenities: [
        'Swimming Pool', 'Gymnasium', 'Yoga Deck', 'Kids Play Area',
        'Garden', 'Jogging Track', 'Sports Courts', 'Community Hall',
        'Multipurpose Hall', 'Reading Room', 'Guest Rooms', '24/7 Security',
        'Power Backup', 'Water Treatment Plant', 'Rain Water Harvesting',
        'Organic Waste Management', 'Solar Panels'
      ],
      reraNumber: 'TS/RERA/PRJ/2023/005',
      builderName: 'ASBL Constructions',
      projectType: 'Residential Apartment',
      configuration: 'Mid-rise Towers',
      towerCount: 3,
      unitSizes: '1,100 - 1,700 sq.ft.',
      carParking: '1-2 covered parking spaces per unit',
      waterSupply: '24/7 treated water with overhead and underground tanks',
      powerBackup: '80% power backup for common areas, 1000W per unit',
      security: '3-tier security with intercom and CCTV surveillance',
      flooring: 'Vitrified tiles in living areas, laminated wooden flooring in bedrooms',
      wallFinishes: 'Premium emulsion paint',
      kitchenFeatures: [
        'Modular kitchen with granite platform',
        'SS sink with drain board',
        'Provision for hob and chimney'
      ],
      bathroomFeatures: [
        'Vitrified tiles with anti-skid finish',
        'CP fittings with health faucets',
        'Provision for geysers'
      ],
      elevationStandards: 'Contemporary design with stone cladding',
      approvals: ['RERA', 'HMDA', 'Vastu Compliant'],
      constructionStatus: 'Foundation work in progress',
      completionDate: 'Jun 2029',
      possessionStatus: 'Ready for possession by Dec 2029',
      loanApproved: ['SBI', 'HDFC', 'ICICI'],
      distanceFromAirport: '35 km',
      distanceFromRailway: '8 km',
      nearbySchools: ['Little Angels School', 'St. Ann\'s High School', 'Narayana Junior College'],
      nearbyHospitals: ['Sri Sai Hospital', 'Kamineni Hospital', 'Apollo Cradle'],
      nearbyMalls: ['Secunderabad Shopping Mall', 'CMR Shopping Mall'],
      videoUrl: 'https://example.com/springs-video',
      brochureUrl: 'https://example.com/springs-brochure.pdf',
      floorPlans: [
        {
          type: '2 BHK Standard',
          size: '1,100 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
        },
        {
          type: '3 BHK Premium',
          size: '1,700 sq.ft.',
          imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1153&q=80'
        }
      ]
    }
  ];

  getAllProjects(): Project[] {
    return this.projects;
  }

  getProjectById(id: string): Project | undefined {
    return this.projects.find(project => project.id === id);
  }

  getProjectsByLocation(location: string): Project[] {
    return this.projects.filter(project => 
      project.locationArea.toLowerCase().includes(location.toLowerCase())
    );
  }

  getProjectsByStatus(status: 'Ongoing' | 'Completed'): Project[] {
    return this.projects.filter(project => project.status === status);
  }

  getProjectsByBhk(bhk: string): Project[] {
    return this.projects.filter(project => 
      project.bhkMix.includes(bhk)
    );
  }

  searchProjects(query: string): Project[] {
    const lowerQuery = query.toLowerCase();
    return this.projects.filter(project => 
      project.name.toLowerCase().includes(lowerQuery) ||
      project.location.toLowerCase().includes(lowerQuery) ||
      project.locationArea.toLowerCase().includes(lowerQuery)
    );
  }
}