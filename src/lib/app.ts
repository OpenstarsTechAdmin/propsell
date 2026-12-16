/** The app lives on its own host; the website only links to it. */
export const APP_URL = (
  import.meta.env.VITE_APP_URL || 'https://app.propsell.si'
).replace(/\/$/, '')

export const CONTACT_EMAIL = 'tech@openstars.in'

/** Openstars company site; the Company page hides its link while this is empty. */
export const OPENSTARS_URL = ''
