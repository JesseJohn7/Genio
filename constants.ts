
import { BackgroundStyle, Scene, Pose, HairColor, Hairstyle, SkinTone } from './types';

export const BACKGROUND_STYLES: BackgroundStyle[] = [
  {
    id: 'white',
    label: 'White Studio',
    description: 'Minimalist, clean white professional studio backdrop.',
    prompt: 'minimalist, bright, clean white studio background with soft grey shadows, high-end photography',
    icon: 'fa-cube',
    color: 'bg-white'
  },
  {
    id: 'marble',
    label: 'Luxury Marble',
    description: 'Elegant white marble surface with soft reflections.',
    prompt: 'luxury white marble countertop background with soft, elegant reflection and warm ambient studio lighting',
    icon: 'fa-gem',
    color: 'bg-stone-100'
  },
  {
    id: 'dark',
    label: 'Moody Dark',
    description: 'Dark charcoal slate with dramatic spotlighting.',
    prompt: 'moody, dark charcoal slate background with dramatic spotlighting and sharp professional shadows',
    icon: 'fa-moon',
    color: 'bg-gray-800'
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    description: 'Natural setting with soft bokeh and sunlight.',
    prompt: 'blurred modern kitchen or living room background with soft bokeh and natural sunlight coming from a side window',
    icon: 'fa-home',
    color: 'bg-blue-50'
  }
];

export const SCENES: Scene[] = [
  {
    id: 'studio',
    label: 'Studio',
    prompt: 'a professional minimalist photography studio with clean lighting and neutral grey floor',
    icon: 'fa-camera-retro'
  },
  {
    id: 'gym',
    label: 'Gym',
    prompt: 'a modern high-end gym with professional exercise equipment and mirrors in the background',
    icon: 'fa-dumbbell'
  },
  {
    id: 'urban',
    label: 'Urban City',
    prompt: 'a modern metropolitan city street with tall glass buildings and soft urban ambient light',
    icon: 'fa-city'
  },
  {
    id: 'nature',
    label: 'Outdoor Nature',
    prompt: 'a serene natural landscape with soft greenery, trees, and natural warm sunlight',
    icon: 'fa-tree'
  },
  {
    id: 'home',
    label: 'Home Lifestyle',
    prompt: 'a cozy and modern living room or home office environment with warm interior lighting',
    icon: 'fa-couch'
  }
];

export const POSES: Pose[] = [
  {
    id: 'neutral',
    label: 'Standing / Neutral',
    prompt: 'The model is in a natural, neutral standing pose, looking professional and calm.',
    icon: 'fa-person'
  },
  {
    id: 'action',
    label: 'Action / In-use',
    prompt: 'The model is actively using the product in a dynamic, realistic action pose relevant to the product.',
    icon: 'fa-person-running'
  },
  {
    id: 'closeup',
    label: 'Close-up Focus',
    prompt: 'A close-up shot focused on the interaction between the model and the product to highlight detail.',
    icon: 'fa-magnifying-glass'
  },
  {
    id: 'dynamic',
    label: 'Side Dynamic',
    prompt: 'A dynamic side-angle shot showing the model and product from a perspective view with depth.',
    icon: 'fa-arrows-left-right'
  }
];

export const HAIR_COLORS: { id: HairColor; label: string; color: string }[] = [
  { id: 'black', label: 'Black', color: 'bg-black' },
  { id: 'brown', label: 'Brown', color: 'bg-[#4b3621]' },
  { id: 'blonde', label: 'Blonde', color: 'bg-[#faf0be]' },
  { id: 'red', label: 'Red', color: 'bg-[#8b0000]' },
  { id: 'grey', label: 'Grey', color: 'bg-[#808080]' },
];

export const HAIRSTYLES: { id: Hairstyle; label: string }[] = [
  { id: 'short', label: 'Short' },
  { id: 'medium', label: 'Medium' },
  { id: 'long', label: 'Long' },
  { id: 'curly', label: 'Curly' },
  { id: 'bun', label: 'Bun' },
  { id: 'pixie', label: 'Pixie' },
];

export const SKIN_TONES: { id: SkinTone; label: string; color: string }[] = [
  { id: 'fair', label: 'Fair', color: 'bg-[#fdf5e6]' },
  { id: 'light', label: 'Light', color: 'bg-[#ffe4c4]' },
  { id: 'medium', label: 'Medium', color: 'bg-[#d2b48c]' },
  { id: 'olive', label: 'Olive', color: 'bg-[#808000]' },
  { id: 'tan', label: 'Tan', color: 'bg-[#b8860b]' },
  { id: 'deep', label: 'Deep', color: 'bg-[#3d2b1f]' },
];
