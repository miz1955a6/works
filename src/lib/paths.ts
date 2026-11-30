export const paths = {
  home: '/',
  projects: '/projects',
  project: (slug: string) => `/projects/${slug}`,
  aiDev: '/ai-driven-development',
} as const
