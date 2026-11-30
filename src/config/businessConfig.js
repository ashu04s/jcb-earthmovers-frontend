/**
 * Central Business Configuration
 * All components across the website read from this file automatically.
 */
export const businessConfig = {
  businessName: 'Raja Kumar',
  shortBrand: 'RAJA KUMAR JCB',
  tagline: 'Basement Excavation, Soil Lifting & Complete Earthmoving Solutions',
  phoneDisplay: '+91 98702 80403',
  phoneRaw: '919870280403',
  whatsappRaw: '919870280403',
  email: '',
  serviceArea: 'Greater Noida & Nearby Areas',
  officeAddress: 'X-797, Jalvayu Vihar, P4, Greater Noida',
  workingHours: 'Mon - Sun: 6:00 AM - 9:00 PM (Emergency Site Support Available)',
};

export const servicesData = [
  {
    id: 'basement-excavation',
    title: 'Basement Excavation',
    localTag: 'Basement Khodna',
    description:
      'Precision deep excavation for residential, commercial, and parking basements with clean wall cutting and proper slope safety.',
    highlights: ['Measured depth marking', 'Safe edge cutting', 'Hourly or full contract'],
  },
  {
    id: 'soil-lifting',
    title: 'Soil Lifting & Loading',
    localTag: 'Mitti Uthana & Loading',
    description:
      'Fast mitti uthana, tractor-trolley / dumper loading, and bulk earth shifting to keep your construction site clean and on schedule.',
    highlights: ['High-speed bucket loading', 'Dumper & trolley support', 'Bulk soil shifting'],
  },
  {
    id: 'plot-leveling',
    title: 'Plot Leveling & Clearing',
    localTag: 'Zameen Samtal Karna',
    description:
      'Complete land grading, uneven plot leveling, bush clearing, and soil compaction prep before boundary wall or construction starts.',
    highlights: ['Smooth grading finish', 'Tree & root removal', 'Ready-to-build surface'],
  },
  {
    id: 'foundation-trenching',
    title: 'Foundation & Trench Digging',
    localTag: 'Neev & Nali Khudai',
    description:
      'Accurate footing pits, column foundations, sewer lines, water pipelines, and underground cable trench excavation.',
    highlights: ['Clean narrow trenches', 'Minimal soil wastage', 'Exact layout alignment'],
  },
  {
    id: 'debris-removal',
    title: 'Malba & Debris Shifting',
    localTag: 'Malba Hataana',
    description:
      'Quick clearing and loading of construction waste, demolished concrete, broken bricks, and site scrap.',
    highlights: ['Heavy-duty loader bucket', 'Fast site clearance', 'Safe loading workflow'],
  },
  {
    id: 'road-site-prep',
    title: 'Road & Site Preparation',
    localTag: 'Site & Road Work',
    description:
      'Sub-base preparation, rural/colony road cutting, material spreading, and heavy earthmoving support for contractors.',
    highlights: ['Sub-base spreading', 'Drainage channel cutting', 'Reliable operator support'],
  },
];

export const fleetData = [
  {
    name: 'JCB 3DX Backhoe Loader',
    role: 'All-Rounder Excavation & Loading',
    idealFor: ['Basement digging', 'Mitti loading', 'Trenching & leveling'],
    description:
      'Versatile front loader bucket and rear backhoe arm ideal for city plots, narrow lanes, and multi-purpose site work.',
  },
  {
    name: 'Heavy Hydraulic Excavator',
    role: 'Deep & Large-Scale Excavation',
    idealFor: ['Deep basements', 'Hard soil & rock', 'Bulk earthmoving'],
    description:
      'High-power digging reach for big residential complexes, commercial basements, and continuous heavy-duty output.',
  },
  {
    name: 'Dumper & Tractor-Trolley Fleet',
    role: 'Soil & Malba Shifting Support',
    idealFor: ['Soil disposal', 'Mitti supply', 'Malba transport'],
    description:
      'Coordinated tipping vehicles paired with JCB loading so excavation never pauses due to soil pile-up on site.',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Call or WhatsApp Requirement',
    description:
      'Share your site location, work type (basement, mitti uthana, leveling), and preferred schedule.',
  },
  {
    step: '02',
    title: 'Clear Rate & Work Estimate',
    description:
      'Choose transparent hourly, daily shift, or lump-sum contract pricing with no hidden charges.',
  },
  {
    step: '03',
    title: 'On-Time Machine Dispatch',
    description:
      'Well-maintained JCB machine arrives at your site with an experienced operator ready to work.',
  },
  {
    step: '04',
    title: 'Clean Execution & Handover',
    description:
      'Accurate excavation, proper loading/shifting, and tidy site completion on time.',
  },
];
