/**
 * Home page content — every value comes from `src/data/home.json`,
 * which is edited in Pages CMS. This file adds types only.
 */
import homeData from '../data/home.json';

export type AudienceIcon = 'family' | 'kids' | 'seniors' | 'calm' | 'new' | 'emergency';
export type Audience = { title: string; body: string; href: string; icon: AudienceIcon };

export const HOME = homeData;
export const HERO = homeData.hero;
export const PROCESS = homeData.process;
export const SPLIT_ONE = homeData.splitOne;
export const SPLIT_TWO = homeData.splitTwo;
export const BENTO = homeData.bento;
export const METRICS = homeData.metrics;
export const TESTIMONIAL = homeData.testimonial;
export const AUDIENCES = homeData.audiences as Audience[];
export const AUDIENCES_WIDE = homeData.audiencesWide as Audience[];
export const FIRST_VISIT_ROWS = homeData.firstVisitRows;
export const DIRECT_BILL_PLANS = homeData.directBillPlans;

/** Switch the full-bleed photo testimonial band off from the CMS. */
export const HOME_FEATURES = {
  photoTestimonial: homeData.showPhotoTestimonial,
};
