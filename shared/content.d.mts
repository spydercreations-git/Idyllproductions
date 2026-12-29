export type Shape = '9:16' | '16:9';
export interface WorkVideo { video: string; views: string; likes: string }
export interface VideoTestimonial { id: string; video: string; shape: Shape; name: string; role: string; company: string; logo: string; url: string; quote: string; show: boolean }
export interface Quote { id: string; text: string; name: string; role: string; url: string; photo: string; logo: string; logoInSquare: boolean; links: { label: string; href: string }[]; show: boolean }
export interface FormatCategory { id: string; name: string }
export interface Format { id: string; name: string; category: string; video: string; shape: Shape; tags: string[]; description: string; credit?: string; creditUrl?: string; cover?: string; show: boolean }
export interface Formats { categories: FormatCategory[]; items: Format[] }
/** null (or a missing work category) means: use what is built into the site */
export interface SiteContent { version: number; hero: string | null; work: Record<string, WorkVideo[]>; videos: VideoTestimonial[] | null; quotes: Quote[] | null; formats: Formats | null }
export const WORK_CATEGORIES: string[];
export const EMPTY_CONTENT: SiteContent;
export function toVideoUrl(input: unknown): string;
export function toFormatVideo(input: unknown): string;
export function isInstagram(video: unknown): boolean;
export function instagramEmbed(video: unknown): string;
export function posterFor(video: unknown): string;
export function slugify(text: unknown): string;
export function cleanContent(input: unknown): SiteContent;
export function publicContent(content: SiteContent): SiteContent;
