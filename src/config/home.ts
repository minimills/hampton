/**
 * Home page content.
 *
 * Every value below comes from `src/data/home.json`, which is editable in
 * Pages CMS. This file only adds types.
 */
import homeData from '../data/home.json';

export type AudienceIcon = 'family' | 'kids' | 'seniors' | 'calm' | 'new' | 'emergency';

export type Audience = { title: string; body: string; href: string; icon: AudienceIcon };

export const HOME = homeData;

export const HERO = homeData.hero;

/** Switch the full-bleed photo testimonial band off from the CMS. */
export const HOME_FEATURES = {
  photoTestimonial: homeData.showPhotoTestimonial,
};

export const DIRECT_BILL_PLANS = homeData.directBillPlans;
export const PROCESS_STEPS = homeData.processSteps;
export const BENTO_TILES = homeData.bentoTiles;
export const METRICS = homeData.metrics;
export const TESTIMONIAL = homeData.testimonial;
export const AUDIENCES = homeData.audiences as Audience[];
export const AUDIENCES_WIDE = homeData.audiencesWide as Audience[];
export const FIRST_VISIT_ROWS = homeData.firstVisitRows;
