export const SITE_NAME = 'miz の作品'

export function pageTitle(title?: string): string {
  return title ? `${title} | ${SITE_NAME}` : SITE_NAME
}
