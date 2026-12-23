// Central configuration for the autored.ai landing page.
// Replace TALLY_FORM_ID with your Tally Form ID (e.g. "wM1abc") from https://tally.so
// to automatically render the embedded Tally form on contribute.html.
window.SITE_CONFIG = {
  organization: "autored.ai",
  contactEmail: "flashoop@gmail.com",
  tallyFormId: "Dq1x7Z", // e.g. "wM1abc" -> loads https://tally.so/embed/wM1abc
  tallyFormUrl: "https://tally.so/r/Dq1x7Z", // Direct fallback link to your Tally form
  repos: {
    workerRuntime: "https://github.com/flashoop/worker-runtime",
    paiSkills: "https://github.com/flashoop/pai-skills",
    askcyber: "https://github.com/flashoop/askcyber",
    roleSchema: "https://github.com/flashoop/RoleSchema",
  },
};
