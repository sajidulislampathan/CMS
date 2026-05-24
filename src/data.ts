/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TeamMember, MediaProject, DanceClass, StudioSpace, InfluencerProfile, CourseProgram } from './types';

export const teamMembers: TeamMember[] = [
  {
    id: 't1',
    name: 'Sasha Kovac',
    role: 'Creative Director & Founder',
    bio: 'Former lead choreographer at London Contemporary Theatre and Commercial Video Director with 15+ years of active experience staging national media campaigns.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 't2',
    name: 'Vikram Rathore',
    role: 'Head of Film & Production',
    bio: 'Award-winning cinematographer and film specialist focusing on music video rhythm, movement symmetry, and high-fashion brand commercials.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 't3',
    name: 'Aria Chen',
    role: 'Dance Director',
    bio: 'Master of Contemporary Fusion and Jazz. Aria has collaborated with international choreographers and trains elite media influencers for stage and camera work.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 't4',
    name: 'Marcus Sterling',
    role: 'Dramatic Arts & Modeling Lead',
    bio: 'Industry-renowned acting coach and runway designer who has groomed professional talent for international fashion houses and cinematic features.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop'
  }
];

export const mediaProjects: MediaProject[] = [
  {
    id: 'p1',
    title: 'Elysium - Cinematic Dance Film',
    category: 'production',
    client: 'Creative Motion Originals',
    description: 'A visual exploration of modern urban isolation expressed through highly athletic floorwork choreography, filmed with high-speed phantom cameras.',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1200&auto=format&fit=crop',
    stats: '1.8M Views | Golden Reel Nominee'
  },
  {
    id: 'p2',
    title: 'Pulse Neon Campaign',
    category: 'brand-collaboration',
    client: 'Aether Streetwear',
    description: 'A synchronized urban dance integration featuring our elite dance creators highlighting water-resistant smart fabrics under dynamic neon storm effects.',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1200&auto=format&fit=crop',
    stats: '4.5M Reach | +35% Conversions'
  },
  {
    id: 'p3',
    title: 'Vogue editorial: Concrete Shards',
    category: 'fashion-shoot',
    client: 'Concrete & Silk Magazine',
    description: 'Brutalist concrete architecture contrasted with flowy red chiffon gowns, exploring human posture, symmetry, and architectural shadows.',
    imageUrl: '/src/assets/images/cms_fashion_shoot_1779607550042.png',
    stats: 'September Cover Feature'
  },
  {
    id: 'p4',
    title: 'Echoes of the Beat - Music Video',
    category: 'production',
    client: 'Synthwave Records',
    description: 'Choreographed electronic dreamscape narrative combining hyper-focused mirror lighting sequences with complex multi-stage camera sweeps.',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    stats: '12M YouTube Streams'
  }
];

export const danceClasses: DanceClass[] = [
  {
    id: 'dc1',
    style: 'Contemporary Floorwork & Flow',
    instructor: 'Aria Chen',
    level: 'Intermediate',
    time: '10:00 AM - 11:30 AM',
    day: 'Monday, Wednesday',
    room: 'Studio Alpha',
    price: 35
  },
  {
    id: 'dc2',
    style: 'Street-Jazz & Camera Angles',
    instructor: 'Sasha Kovac',
    level: 'Advanced',
    time: '01:00 PM - 03:00 PM',
    day: 'Tuesday, Thursday',
    room: 'The Glass Floor',
    price: 45
  },
  {
    id: 'dc3',
    style: 'Commercial Hip Hop Choreography',
    instructor: 'Aiden Sparks',
    level: 'Beginner',
    time: '05:00 PM - 06:30 PM',
    day: 'Monday, Friday',
    room: 'Noir Box Studio',
    price: 30
  },
  {
    id: 'dc4',
    style: 'Symmetric Geometry & Dance Form',
    instructor: 'Mirabelle Vane',
    level: 'All Levels',
    time: '11:00 AM - 12:30 PM',
    day: 'Saturday',
    room: 'Studio Alpha',
    price: 40
  },
  {
    id: 'dc5',
    style: 'Acting through Movement & Posture',
    instructor: 'Marcus Sterling',
    level: 'Intermediate',
    time: '03:30 PM - 05:30 PM',
    day: 'Wednesday, Friday',
    room: 'Dramatic Forum',
    price: 50
  }
];

export const studioSpaces: StudioSpace[] = [
  {
    id: 'ss1',
    name: 'Studio Alpha (The Great Hall)',
    area: '2,400 sq.ft.',
    capacity: 60,
    hourlyRate: 120,
    features: ['Harlequin Sprung Floor', 'State-of-the-art D&B Audio', 'Dynamic RGB Ceiling Lights', 'Full-length 30m Smart Mirrors'],
    imageUrl: 'https://images.unsplash.com/photo-1547153760-18fc22160394?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'ss2',
    name: 'Noir Box Studio (Cyclorama & Stage)',
    area: '1,800 sq.ft.',
    capacity: 40,
    hourlyRate: 150,
    features: ['Infinite White & Green Cyclorama Backdrops', 'Pre-rigged ARRI Grid System', 'Acoustically soundproofed walls', 'Air-suspension floors'],
    imageUrl: 'https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 'ss3',
    name: 'The Glass Rehearsal Room',
    area: '1,200 sq.ft.',
    capacity: 25,
    hourlyRate: 90,
    features: ['Spacious natural skylight', 'Ballet barres', 'Surround sound audio', 'Private performer green-room access'],
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=1000&auto=format&fit=crop'
  }
];

export const influencerProfiles: InfluencerProfile[] = [
  {
    id: 'inf1',
    name: 'Sienna & Kiara',
    niche: ['Contemporary Dance', 'High-Fashion Aesthetics', 'Duos'],
    platforms: { instagram: '1.4M', youtube: '850K' },
    engagement: '5.2%',
    accentColor: '#E6C280',
    imageUrl: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=600&auto=format&fit=crop',
    featuredWork: 'Choreographed campaign for luxury brand jewelry showcasing micro-hand movements.'
  },
  {
    id: 'inf2',
    name: 'Zack "Pulse" Martinez',
    niche: ['Hip Hop', 'Tech Gear Reviews', 'Street Culture'],
    platforms: { instagram: '920K', tiktok: '2.1M' },
    engagement: '7.8%',
    accentColor: '#EB5A3C',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
    featuredWork: 'Viral athletic shoe teaser that generated 15M combined views on social media channels.'
  },
  {
    id: 'inf3',
    name: 'Lena Petrova',
    niche: ['Yoga Fusion', 'Creative Direction', 'Minimalist Aesthetics'],
    platforms: { instagram: '640K', youtube: '400K' },
    engagement: '4.8%',
    accentColor: '#8CC4C4',
    imageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop',
    featuredWork: 'Ambient film project combining slow-motion poses with modern organic skincare values.'
  }
];

export const coursePrograms: CourseProgram[] = [
  {
    id: 'cp1',
    title: 'Acting for Dance & Cinematic Movement',
    instructor: 'Marcus Sterling',
    duration: '6 Weeks (Saturdays)',
    price: 350,
    schedule: 'Saturdays, 2:00 PM - 5:00 PM',
    description: 'Designed for camera actors who want to master physical control patterns and dancers wanting heavy expression/theatrics in their frames.',
    curriculum: [
      'Micro-expressions on dynamic camera shots',
      'The silent narrative: Posture, gravity, and presence',
      'Physical theatre and emotional projection',
      'Mastering commercial product placement framing'
    ]
  },
  {
    id: 'cp2',
    title: 'Choreography Composition & Creative Tech',
    instructor: 'Sasha Kovac',
    duration: '8 Weeks (Tues/Thurs)',
    price: 480,
    schedule: 'Tuesdays & Thursdays, 7:00 PM - 9:00 PM',
    description: 'Curating choreography that translates beautifully to raw digital screens. We teach light coordination, camera motion integration, and digital frame edits.',
    curriculum: [
      'Understanding perspective (Cinematography vs Stage)',
      'Designing with lighting cues (strobe, spotlight, ambient shading)',
      'Directing professional multi-dancer synchronicity',
      'Creating viral vertical loop templates'
    ]
  },
  {
    id: 'cp3',
    title: 'Professional Runway Modeling & Camera Presence',
    instructor: 'Eva Vance',
    duration: '4 Weeks (Sundays)',
    price: 290,
    schedule: 'Sundays, 11:00 AM - 2:00 PM',
    description: 'Complete pipeline on fashion projection: posture correction, the geometry of runway walking, and building striking lookbooks in the cyc studio.',
    curriculum: [
      'High-fashion posture mathematics and joint angles',
      'Runway dynamics: tempo, pivots, and garment interaction',
      'Lookbook composition and studio lighting workflows',
      'Selecting portfolios that tell custom brand stories'
    ]
  }
];
