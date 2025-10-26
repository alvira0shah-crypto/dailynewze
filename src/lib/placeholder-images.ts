import data from './placeholder-images.json';
import type { PlaceholderImage } from '@/types';

// The user-facing lib has this as ImagePlaceholder, but the json has PlaceholderImage
// This is a small discrepancy, but we will keep the type name consistent with the user-facing lib
export type ImagePlaceholder = PlaceholderImage;

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
