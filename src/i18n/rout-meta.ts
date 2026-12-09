/**
 * Identifiers and addresses shared by every ROUT page. Kept apart from the
 * page copy so small modules (schema, sitemap, topic pages) can use them
 * without loading the long texts.
 */

export const ROUT_URL = "https://rout.be";
export const ROUT_REPO_URL = "https://github.com/Routbe/routbe-main-website";

/** Day the facts were last checked against ROUT's own publications. */
export const ROUT_VERIFIED_ISO = "2026-12-09";
/** Day the ROUT pages were first published on this site. */
export const ROUT_PUBLISHED_ISO = "2026-12-09";

/** Identifiers ROUT uses in its own structured data, reused so both sites describe the same entities. */
export const ROUT_ORG_ID = `${ROUT_URL}/#org`;
export const ROUT_APP_ID = `${ROUT_URL}/#app`;
export const ROUT_SOURCE_ID = `${ROUT_URL}/#source`;
export const ROUT_FOUNDER_ID = `${ROUT_URL}/#founder`;
export const ROUT_FOUNDER_NAME = "Jona Zeno Delplanche";
export const ROUT_PROFILES = [
  "https://github.com/routbe",
  "https://bsky.app/profile/rout.be",
  "https://mastodon.social/@routbe",
] as const;
