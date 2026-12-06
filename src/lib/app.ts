/** The app lives on its own host; the website only links to it. */
export const APP_URL = (
  import.meta.env.VITE_APP_URL || 'https://app.propsell.si'
).replace(/\/$/, '')
