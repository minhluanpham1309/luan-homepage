import { parse } from 'yaml';
import cvRaw from '../data/cv.yml?raw';
import demoRaw from '../data/demo.yml?raw';
import i18nRaw from '../data/i18n.yml?raw';
import newsRaw from '../data/news.yml?raw';
import profileRaw from '../data/profile.yml?raw';
import projectsRaw from '../data/projects.yml?raw';
import publicationsRaw from '../data/publications.yml?raw';

// Trang admin có thể lưu ô trống thành '' hoặc null, nên mọi trường đều coi là có thể thiếu.
type Text = string | null | undefined;

export interface Profile {
  name: string;
  name_vi?: Text;
  highlight_name?: Text;
  position?: Text;
  position_vi?: Text;
  affiliation?: Text;
  affiliation_vi?: Text;
  affiliation_url?: Text;
  email?: Text;
  location?: Text;
  location_vi?: Text;
  photo?: Text;
  cv_pdf?: Text;
  bio?: Text;
  bio_vi?: Text;
  interests: string[];
  interests_vi: string[];
  links: Record<string, Text>;
}

export interface Publication {
  title: string;
  authors: string;
  venue?: Text;
  venue_short?: Text;
  year: number;
  type?: Text;
  status?: Text;
  selected?: boolean | null;
  pdf?: Text;
  doi?: Text;
  code?: Text;
  url?: Text;
  abstract?: Text;
  bibtex?: Text;
}

export interface Project {
  title: string;
  title_vi?: Text;
  period?: Text;
  period_vi?: Text;
  role?: Text;
  role_vi?: Text;
  funding?: Text;
  funding_vi?: Text;
  image?: Text;
  icon?: Text;
  url?: Text;
  summary?: Text;
  summary_vi?: Text;
}

export interface NewsItem {
  date: string;
  text: string;
  text_vi?: Text;
}

/** Một dòng trong CV: các trường tuỳ theo mục (degree, title, institution, ...). */
export type CvEntry = Record<string, Text>;
type CvSection = 'education' | 'experience' | 'awards' | 'service' | 'skills';

const list = <T>(value: T[] | null | undefined): T[] => value ?? [];

const rawProfile = parse(profileRaw);
export const profile: Profile = {
  ...rawProfile,
  interests: list(rawProfile.interests),
  interests_vi: list(rawProfile.interests_vi),
  links: rawProfile.links ?? {},
};

export const publications = list<Publication>(parse(publicationsRaw)?.publications);
export const projects = list<Project>(parse(projectsRaw)?.projects);

/** Tin tức, mới nhất trước. */
export const news = list<NewsItem>(parse(newsRaw)?.news)
  .map((item) => ({ ...item, date: String(item.date) }))
  .sort((a, b) => a.date.localeCompare(b.date))
  .reverse();

const rawCv = parse(cvRaw) ?? {};
export const cv: Record<CvSection, CvEntry[]> = {
  education: list(rawCv.education),
  experience: list(rawCv.experience),
  awards: list(rawCv.awards),
  service: list(rawCv.service),
  skills: list(rawCv.skills),
};

export const i18n: Record<string, { en: string; vi: string }> = parse(i18nRaw);
export const demo: unknown = parse(demoRaw);

/** Bài báo theo năm giảm dần; trong cùng một năm, bài nằm sau trong file hiện trước. */
export const byYearDesc = (pubs: Publication[]) =>
  [...pubs].sort((a, b) => Number(a.year) - Number(b.year)).reverse();
