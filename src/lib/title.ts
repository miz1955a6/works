export const SITE_NAME = 'miz — works'

export function pageTitle(title?: string): string {
  return title ? `${title} | ${SITE_NAME}` : SITE_NAME
}
