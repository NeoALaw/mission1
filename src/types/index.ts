export interface CameraModel {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  badge?: string;
  badgeColor?: string;
  features: string[];
  specs: { label: string; value: string }[];
  image: string;
  available: boolean;
}

export interface SpecStat {
  value: string;
  unit: string;
  label: string;
  sublabel?: string;
  icon?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ParticleConfig {
  count: number;
  size: number;
  speed: number;
  spread: number;
}

export interface ScrollProgress {
  progress: number;
  direction: 'up' | 'down';
  velocity: number;
}

export interface Hotspot {
  id: string;
  position: [number, number, number];
  label: string;
  description: string;
}
