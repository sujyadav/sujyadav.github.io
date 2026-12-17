// Where the site lives. The GitHub Actions workflow sets these when it builds for GitHub Pages:
//   NEXT_PUBLIC_SITE_URL  e.g. https://your-username.github.io
//   NEXT_PUBLIC_BASE_PATH ''  for a user site (your-username.github.io)
//                         '/repo-name' for a project site (your-username.github.io/repo-name)
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000') + BASE_PATH

/** Prefix a file in /public with the base path so it also works on a project site. */
export const asset = (path: string) => `${BASE_PATH}${path}`
