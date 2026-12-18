/** The app lives on its own host; the website only links to it. */
export const APP_URL = (
  import.meta.env.VITE_APP_URL || 'https://app.propsell.si'
).replace(/\/$/, '')

export const CONTACT_EMAIL = 'tech@openstars.in'

/** Openstars company site, linked from the Company page. */
export const OPENSTARS_URL = 'https://openstars.in/'

export const LINKEDIN_URL = 'https://www.linkedin.com/showcase/propsellsi/home/'
export const INSTAGRAM_URL = 'https://www.instagram.com/propsell.si/'

// Every Sign in / Start free link goes straight to the app's login.
export const LOGIN_URL = `${APP_URL}/login`
