
export type BackgroundStyleId = 'white' | 'marble' | 'dark' | 'lifestyle';
export type GenerationMode = 'studio' | 'avatar';
export type Gender = 'male' | 'female';
export type AspectRatio = '1:1' | '16:9' | '4:3';
export type SceneId = 'studio' | 'gym' | 'urban' | 'nature' | 'home';
export type PoseId = 'neutral' | 'action' | 'closeup' | 'dynamic';
export type HairColor = 'black' | 'brown' | 'blonde' | 'red' | 'grey';
export type Hairstyle = 'short' | 'medium' | 'long' | 'curly' | 'bun' | 'pixie';
export type SkinTone = 'fair' | 'light' | 'medium' | 'olive' | 'tan' | 'deep';

export interface BackgroundStyle {
  id: BackgroundStyleId;
  label: string;
  description: string;
  prompt: string;
  icon: string;
  color: string;
}

export interface Scene {
  id: SceneId;
  label: string;
  prompt: string;
  icon: string;
}

export interface Pose {
  id: PoseId;
  label: string;
  prompt: string;
  icon: string;
}

export interface GenerationResult {
  originalUrl: string;
  generatedUrl: string;
  styleLabel: string;
  mode: GenerationMode;
  aspectRatio: AspectRatio;
  timestamp: number;
}
