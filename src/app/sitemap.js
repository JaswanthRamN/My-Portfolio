import { NOTES } from '@/data/notes';
import { PROJECTS, SITE_URL } from '@/utils/constants';

export default function sitemap() {
  const paths = [
    '/',
    '/summary',
    '/notes',
    ...NOTES.map((n) => `/notes/${n.slug}`),
    ...PROJECTS.filter((p) => p.caseStudy).map((p) => p.caseStudy),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p === '/' ? '/' : p}` }));
}
