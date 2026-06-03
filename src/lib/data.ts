import type { CameraModel, SpecStat, FeatureItem } from '@/types';

export const SPECS: SpecStat[] = [
  { value: '8K', unit: '', label: 'Open Gate', sublabel: '7680 × 4320 @ 60fps' },
  { value: '50', unit: 'MP', label: '1" Sensor', sublabel: 'Quad Bayer Technology' },
  { value: 'GP3', unit: '', label: 'Processor', sublabel: '2× Pixel Processing Power' },
  { value: '960', unit: 'fps', label: 'Burst Slo-Mo', sublabel: '32× Slow Motion' },
  { value: '20', unit: 'm', label: 'Waterproof', sublabel: 'No Housing Needed' },
  { value: '5+', unit: 'hr', label: 'Battery Life', sublabel: 'Enduro 2 Cell' },
];

export const CAMERAS: CameraModel[] = [
  {
    id: 'mission1',
    name: 'MISSION 1',
    subtitle: 'Compact cinema camera for serious creators',
    price: 599,
    features: ['8K @ 30fps Open Gate', '50MP Photos', 'HyperSmooth Stabilization', '960fps Burst Slo-Mo', '20m Waterproof', '5+ Hour Battery'],
    specs: [
      { label: 'Resolution', value: '8K 30fps / 4K 120fps' },
      { label: 'Sensor', value: '1" Quad Bayer' },
      { label: 'Slo-Mo', value: 'Up to 240fps @ 4K' },
      { label: 'Battery', value: '2150mAh Enduro 2' },
    ],
    image: '/images/cam1.png',
    available: true,
  },
  {
    id: 'mission1pro',
    name: 'MISSION 1 PRO',
    subtitle: 'Advanced features for pro-level capture',
    price: 799,
    badge: 'MOST POPULAR',
    badgeColor: 'blue',
    features: ['8K @ 60fps', '4K @ 240fps', '960fps Burst Slo-Mo', '32-Bit Float Audio', 'HLG-HDR Video', '10-Bit Color + GP-Log2'],
    specs: [
      { label: 'Resolution', value: '8K 60fps Open Gate' },
      { label: 'Slo-Mo', value: '960fps Burst / 480fps' },
      { label: 'Audio', value: '32-Bit Float, 4 Mics' },
      { label: 'Display', value: '2.59" OLED + 1.4" LCD' },
    ],
    image: '/images/cam2.png',
    available: true,
  },
  {
    id: 'mission1ils',
    name: 'MISSION 1 PRO ILS',
    subtitle: 'Interchangeable Micro Four Thirds lens system',
    price: 1099,
    badge: 'COMING SEP 2026',
    badgeColor: 'gold',
    features: ['MFT Lens Compatible', '8K @ 60fps', 'Cinematic Depth of Field', 'Pro Filmmaker Grade', 'Modular Ecosystem', 'Weather Sealed Body'],
    specs: [
      { label: 'Lenses', value: 'Micro Four Thirds' },
      { label: 'Resolution', value: '8K 60fps' },
      { label: 'System', value: 'Interchangeable Lens' },
      { label: 'Protection', value: 'Weather Sealed' },
    ],
    image: '/images/cam3.png',
    available: false,
  },
];

export const FEATURES: FeatureItem[] = [
  { title: 'HyperSmooth Pro', description: 'Emmy Award-winning stabilization. Zero shake. Total freedom.', icon: '◎', color: '#0A84FF' },
  { title: 'Night Vision', description: 'Superior low-light with the 1" sensor. See what others miss.', icon: '◑', color: '#60B4FF' },
  { title: 'RAW Workflow', description: 'GP-Log2 encoding. 10-bit color. Professional color grading.', icon: '⬡', color: '#C9A84C' },
  { title: 'Pro Audio', description: '32-bit float audio. 4 microphones. Studio-quality sound.', icon: '◈', color: '#0A84FF' },
  { title: 'AI Subject Track', description: 'Real-time face and body detection. Always centered.', icon: '◉', color: '#60B4FF' },
  { title: 'Cloud Connected', description: 'Auto-upload via Wi-Fi 6. 40% faster wireless transfers.', icon: '◫', color: '#C9A84C' },
];

export const COMPARISON_METRICS = [
  { label: 'Resolution', mission1: 95, traditional: 60 },
  { label: 'Low Light', mission1: 90, traditional: 85 },
  { label: 'Stabilization', mission1: 98, traditional: 55 },
  { label: 'Portability', mission1: 95, traditional: 20 },
  { label: 'Durability', mission1: 92, traditional: 40 },
  { label: 'Battery Life', mission1: 85, traditional: 50 },
];

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Specs', href: '#specs' },
  { label: 'Features', href: '#features' },
  { label: 'Cameras', href: '#cameras' },
  { label: 'Compare', href: '#compare' },
];
