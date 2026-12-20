// Notary fee data — sourced from the National Notary Association's
// official "2026 Notary Fees By State" table (nationalnotary.org),
// last verified against source: Sep 22, 2026 (NNA page last updated Sep 16, 2026).
//
// Fees are per signature/act unless "note" says otherwise.
// hasCap: false means the state sets no statutory maximum — the notary
// may charge a reasonable, disclosed fee (see noCapDisclosure states below).

export const NOTARY_FEES = [
  { code: "AL", name: "Alabama", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10, ronNote: "paper documents only" },
  { code: "AK", name: "Alaska", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "AZ", name: "Arizona", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10 },
  { code: "AR", name: "Arkansas", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "CA", name: "California", hasCap: true, ack: 15, jurat: 15, oath: 15, ron: null, ronNote: "RON not yet implemented" },
  { code: "CO", name: "Colorado", hasCap: true, ack: 15, jurat: 15, oath: 15, ron: 25 },
  { code: "CT", name: "Connecticut", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10, ronNote: "paper documents only" },
  { code: "DE", name: "Delaware", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 25 },
  { code: "DC", name: "District of Columbia", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: null, ronNote: "RON not yet implemented" },
  { code: "FL", name: "Florida", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25 },
  { code: "GA", name: "Georgia", hasCap: true, ack: 2, jurat: 2, oath: 2, ron: null, ronNote: "RON not permitted" },
  { code: "HI", name: "Hawaii", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 25 },
  { code: "ID", name: "Idaho", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 5 },
  { code: "IL", name: "Illinois", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 25 },
  { code: "IN", name: "Indiana", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25 },
  { code: "IA", name: "Iowa", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "KS", name: "Kansas", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "KY", name: "Kentucky", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "LA", name: "Louisiana", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "ME", name: "Maine", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "MD", name: "Maryland", hasCap: true, ack: 8, jurat: 8, oath: 8, ron: 30 },
  { code: "MA", name: "Massachusetts", hasCap: false, ack: null, jurat: null, oath: null, ron: null, ronNote: "RON not yet implemented" },
  { code: "MI", name: "Michigan", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10 },
  { code: "MN", name: "Minnesota", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 5 },
  { code: "MS", name: "Mississippi", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: null, ronNote: "RON not permitted" },
  { code: "MO", name: "Missouri", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 5, ronNote: "+ RON transaction fee" },
  { code: "MT", name: "Montana", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10, ronNote: "+ technology fee" },
  { code: "NE", name: "Nebraska", hasCap: true, ack: 5, jurat: 2, oath: 2, ron: 25, ronNote: "+ regular notary fee" },
  { code: "NV", name: "Nevada", hasCap: true, ack: 15, jurat: 15, oath: 7.5, ron: 25, ackNote: "$15 first signature, $7.50 each additional" },
  { code: "NH", name: "New Hampshire", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25 },
  { code: "NJ", name: "New Jersey", hasCap: true, ack: 2.5, jurat: 2.5, oath: 2.5, ron: 2.5, note: "Tiered: $2.50 standard / $15 real estate grantor transfers / $25 mortgagor financing transactions" },
  { code: "NM", name: "New Mexico", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 5, ronNote: "+ $25 RON technology fee" },
  { code: "NY", name: "New York", hasCap: true, ack: 2, jurat: 2, oath: 2, ron: 25 },
  { code: "NC", name: "North Carolina", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: null, ronNote: "RON not yet implemented" },
  { code: "ND", name: "North Dakota", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 5, ronNote: "+ technology fee" },
  { code: "OH", name: "Ohio", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 30, ronNote: "+ up to $10 technology fee" },
  { code: "OK", name: "Oklahoma", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 25 },
  { code: "OR", name: "Oregon", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25 },
  { code: "PA", name: "Pennsylvania", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 20, ackNote: "$5 per act, $2 each additional name", ronNote: "+ regular notary fee" },
  { code: "RI", name: "Rhode Island", hasCap: true, ack: 25, jurat: 25, oath: 25, ron: 25 },
  { code: "SC", name: "South Carolina", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: null, ronNote: "RON not permitted" },
  { code: "SD", name: "South Dakota", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "TN", name: "Tennessee", hasCap: false, ack: null, jurat: null, oath: null, ron: 25 },
  { code: "TX", name: "Texas", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25, ackNote: "$10 first signature, $1 each additional", ronNote: "+ regular notary fee" },
  { code: "UT", name: "Utah", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25 },
  { code: "VT", name: "Vermont", hasCap: false, ack: null, jurat: null, oath: null, ron: null },
  { code: "VA", name: "Virginia", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 25 },
  { code: "WA", name: "Washington", hasCap: true, ack: 15, jurat: 15, oath: 15, ron: 25 },
  { code: "WV", name: "West Virginia", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10 },
  { code: "WI", name: "Wisconsin", hasCap: true, ack: 5, jurat: 5, oath: 5, ron: 5, ronNote: "+ technology fee" },
  { code: "WY", name: "Wyoming", hasCap: true, ack: 10, jurat: 10, oath: 10, ron: 10, ronNote: "+ technology fee" },
];

// States where notaries must disclose their fee to the signer in advance
// (relevant context to show on the "no set fee" result screen)
export const NO_CAP_DISCLOSURE_STATES = ["AK", "AR", "KS", "KY", "ME"];

// States that require a posted/displayed fee schedule
export const POSTED_FEE_SCHEDULE_STATES = [
  "AZ", "CO", "GA", "IL", "IN", "MI", "MO", "MT", "NV", "NC", "OR", "PA", "RI", "SC", "TX", "UT",
];

export const ACT_TYPES = [
  { key: "ack", label: "Acknowledgment", description: "Signer confirms identity and that they signed willingly. Used for deeds, mortgages, powers of attorney." },
  { key: "jurat", label: "Jurat", description: "Signer swears/affirms the document's contents are true. Used for affidavits, sworn statements." },
  { key: "oath", label: "Verbal Oath / Affirmation", description: "A verbal pledge of truthfulness, no document signature required." },
  { key: "ron", label: "Remote Online Notarization (RON)", description: "Notarization performed via live audio-video technology." },
];

export const SOURCE_INFO = {
  name: "National Notary Association",
  url: "https://www.nationalnotary.org/knowledge-center/about-notaries/notary-fees-by-state",
  lastVerified: "September 22, 2026",
};
