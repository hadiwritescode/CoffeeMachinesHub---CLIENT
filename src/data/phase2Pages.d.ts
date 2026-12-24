import type { Product } from '../types';

export interface Phase2Page {
  path: string;
  file: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
}

export interface FinderModel {
  id: string;
  title: string;
  brand: string;
  kind: 'machine' | 'grinder';
  burrSize: number;
  groups: number;
  image?: string;
  preOwned: boolean;
}

export interface SpareItem {
  id: string;
  name: string;
  summary: string;
  productIds: string[];
  categoryPath: string;
  quoteOnly: boolean;
}

export interface CareCopy {
  title: string;
  intro: string;
  steps: string[];
}

export interface CareSection {
  id: string;
  en: CareCopy;
  ur: CareCopy;
}

export interface TrackerCheck {
  id: string;
  cadence: 'daily' | 'weekly' | 'monthly';
  label: string;
  ur: string;
}

export interface WarrantyInfo {
  state: 'unknown' | 'active' | 'expired';
  expiry: string;
  label: string;
}

export const PARTS_CATEGORY_PATH: string;
export const CLEANING_CATEGORY_PATH: string;
export const ACCESSORIES_PARTS_PATH: string;
export const ACCESSORIES_CLEANING_PATH: string;
export const PHASE2_PAGES: Record<'parts' | 'guides' | 'tracker', Phase2Page>;
export const PARTS_FAQS: { question: string; answer: string }[];
export const GUIDES_FAQS: { question: string; answer: string }[];
export const TRACKER_FAQS: { question: string; answer: string }[];
export const FEATURED_MODEL_IDS: string[];
export const MACHINE_SPARES: SpareItem[];
export const CARE_SECTIONS: CareSection[];
export const TRACKER_CHECKS: TrackerCheck[];
export const TRACKER_STORAGE_KEY: string;
export function burrSizeOf(p: Product): number;
export function isFinderMachine(p: Product): boolean;
export function isFinderGrinder(p: Product): boolean;
export function catalogModels(products: Product[]): FinderModel[];
export function grinderSpares(model: FinderModel | null | undefined): SpareItem[];
export function sparesForModel(model: FinderModel | null | undefined): SpareItem[];
export function findLiveProducts(products: Product[], ids: string[]): Product[];
export function addMonths(isoDate: string, months: number): string;
export function warrantyStatus(installDate: string | undefined, today?: Date): WarrantyInfo;
export function partsQuoteMessage(model: FinderModel | null | undefined, selectedNames: string[]): string;
export function trackerServiceMessage(machine: { modelName?: string; kind?: string; serial?: string; installDate?: string }): string;
export function trackerPartsMessage(machine: { modelName?: string; kind?: string; serial?: string }): string;
