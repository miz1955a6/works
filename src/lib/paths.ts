export const paths = {
  home: '/',
  projects: '/projects',
  project: (slug: string) => `/projects/${slug}`,
  process: '/process',
} as const
