
import { MillworkCategory, MillworkStyle, MillworkMaterial } from '../types';

// This simulates the data from your Excel sheet
export const CATEGORIES: MillworkCategory[] = [
  {
    id: 'kitchen',
    label: 'Kitchen Cabinetry',
    basePricePerLinearFoot: 450, // Base cost for lower + upper cabinets
    description: 'Full kitchen renovation including lowers, uppers, and standard hardware.',
    image: 'https://picsum.photos/id/180/400/300',
  },
  {
    id: 'wardrobe',
    label: 'Custom Wardrobe',
    basePricePerLinearFoot: 380, // Floor to ceiling
    description: 'Built-in closet systems with hanging rods and drawers.',
    image: 'https://picsum.photos/id/100/400/300',
  },
  {
    id: 'vanity',
    label: 'Bathroom Vanity',
    basePricePerLinearFoot: 300,
    description: 'Floating or floor-mounted bathroom storage.',
    image: 'https://picsum.photos/id/200/400/300',
  },
  {
    id: 'wall-unit',
    label: 'Media Wall / Built-ins',
    basePricePerLinearFoot: 350,
    description: 'Living room shelving and TV units.',
    image: 'https://picsum.photos/id/300/400/300',
  },
];

export const STYLES: MillworkStyle[] = [
  {
    id: 'slab',
    label: 'Modern Slab (Flat)',
    priceMultiplier: 1.0, // Standard
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'shaker',
    label: 'Classic Shaker',
    priceMultiplier: 1.25, // More labor intensive
    image: 'https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'thin-shaker',
    label: 'Slim Shaker (Micro)',
    priceMultiplier: 1.35,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: 'reeding',
    label: 'Reeded / Fluted',
    priceMultiplier: 1.6, // High end
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&w=300&q=80',
  },
];

export const MATERIALS: MillworkMaterial[] = [
  {
    id: 'melamine',
    label: 'Textured Melamine',
    priceMultiplier: 1.0,
    colors: ['White Matte', 'Light Oak', 'Walnut', 'Charcoal'],
  },
  {
    id: 'painted-mdf',
    label: 'Painted MDF (Satin)',
    priceMultiplier: 1.4,
    colors: ['Chantilly White', 'Classic Grey', 'Navy Blue', 'Forest Green', 'Black'],
  },
  {
    id: 'wood-veneer',
    label: 'Natural Wood Veneer',
    priceMultiplier: 1.8,
    colors: ['White Oak', 'Walnut', 'Rift Cut Oak', 'Ash'],
  },
  {
    id: 'high-gloss',
    label: 'High Gloss Acrylic',
    priceMultiplier: 1.5,
    colors: ['White', 'Cream', 'Light Grey', 'Dark Grey'],
  },
];
