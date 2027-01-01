// Facts used across the site: header, footer, JSON-LD and OG images. The values
// live in src/data/site.json, which the CMS at /admin/ edits (Site settings).
// Certifications, roles, skills and education are in src/data/ too.
import { z } from 'astro/zod';
import data from './data/site.json';

const schema = z.object({
  name: z.string().min(1),
  jobTitle: z.string().min(1),
  location: z.string().min(1),
  email: z.email(),
  github: z.url(),
  linkedin: z.url(),
  // Work authorization line shown on /contact/. Left out when empty.
  availability: z.string().optional(),
  // Short form for the home page; the resume uses src/data/education.yaml.
  education: z.object({ degree: z.string().min(1), school: z.string().min(1) }),
});

// Not in the CMS: changing the domain also means DNS, ingress and astro.config.mjs.
export const site = { url: 'https://danavira.com', ...schema.parse(data) };
