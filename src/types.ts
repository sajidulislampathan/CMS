/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface MediaProject {
  id: string;
  title: string;
  category: 'production' | 'brand-collaboration' | 'fashion-shoot';
  client: string;
  description: string;
  videoUrl?: string; // Showcase video or image
  imageUrl: string;
  stats?: string; // Reach, viewers, etc.
}

export interface DanceClass {
  id: string;
  style: string;
  instructor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  time: string;
  day: string;
  room: string;
  price: number;
}

export interface StudioSpace {
  id: string;
  name: string;
  area: string; // sq.ft.
  capacity: number;
  hourlyRate: number;
  features: string[];
  imageUrl: string;
}

export interface InfluencerProfile {
  id: string;
  name: string;
  niche: string[];
  platforms: {
    instagram?: string; // e.g., "1.2M"
    youtube?: string;
    tiktok?: string;
  };
  engagement: string;
  accentColor: string;
  imageUrl: string;
  featuredWork: string;
}

export interface CourseProgram {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  price: number;
  schedule: string;
  description: string;
  curriculum: string[];
}

export interface BookingState {
  workshops: { id: string; style: string; date: string }[];
  floorRentals: { studioId: string; date: string; timeSlot: string; duration: number; totalPrice: number }[];
  photoStudioSessions: { packageId: string; date: string; time: string; totalPrice: number }[];
  brandInquiries: { influencerIds: string[]; campaignObjectives: string; budget: string; companyName: string }[];
}

export interface AIPlanningInquiry {
  solutionType: 'scriptwriting' | 'choreography' | 'influencer-brief' | 'acting-scene' | 'photo-pitch';
  userInput: string;
  budget?: string;
  complexity?: string;
}
