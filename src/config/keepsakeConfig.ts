/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  KEEPSAKE CONFIG: edit everything personal in this one file.
 * ─────────────────────────────────────────────────────────────────────────────
 *  • Names, dates, captions, the letter, the music path and the photo paths all
 *    live here. Components only read from this object.
 *  • Search this file for "TODO" to find what still needs filling in.
 *  • Dates are plain "YYYY-MM-DD" strings (read as local dates, no timezone shift).
 *  • {her} and {him} inside any text are replaced with the names below, {day} with
 *    the day of the proposal date, and {target} with the mini-game score to reach.
 */

import { formatLong, formatShort, parseLocalDate } from "../lib/dates";

export type FlowerKind =
  | "rose"
  | "tulip"
  | "daisy"
  | "sunflower"
  | "sakura"
  | "lily"
  | "lavender";

export interface Milestone {
  /** Small label above the title. */
  chapter: string;
  title: string;
  /** Optional date shown next to the label, e.g. "Jan 2030". Leave "" to hide it. */
  date: string;
  /** Path inside /public. */
  photo: string;
  photoAlt: string;
  /** Handwritten caption under the polaroid. */
  polaroidCaption: string;
  story: string;
}

export interface EvidencePhoto {
  photo: string;
  photoAlt: string;
  caption: string;
}

export const keepsakeConfig = {
  // ── Names ─────────────────────────────────────────────────────────────────
  herName: "Jane", // TODO: her first name, shown as "Dr. <name>"
  hisName: "John", // TODO: your first name
  /** Case-file number shown on the intake card and the certificate. */
  fileNumber: "RX-0000-0000",

  // ── Dates & numbers ───────────────────────────────────────────────────────
  herBirthday: "2000-01-15",
  /**
   * Your birthday. The age gap on the page is calculated from these two dates,
   * so if you change either one the gap updates by itself.
   */
  hisBirthday: "2001-03-20",
  /** The range of days the calendar picker hops around in. */
  luckyRange: [1, 31] as const,
  /**
   * TODO: DATE OF PROPOSAL, as "YYYY-MM-DD". While it is "", the page shows
   * placeholders ("DD", "[Date of proposal]"). Once set, the wax seals, calendar,
   * lucky number and certificate all follow it.
   */
  proposalDate: "",

  // ── Music ─────────────────────────────────────────────────────────────────
  music: {
    src: "/music/our-song.mp3", // drop the file at public/music/our-song.mp3
    title: "Your Song",
    artist: "Artist Name",
    volume: 0.7,
  },

  // ── Section 1: Entry gate & intake ────────────────────────────────────────
  gate: {
    heading: "Dr. {her}, your file is ready.",
    body: "A few notes I’ve been keeping about you.",
    button: "Open Your File",
    footnote: "Sound on, if you can.",
  },
  intake: {
    title: "Official Appreciation & Case File",
    fields: [
      { label: "Therapist", value: "Dr. {her}" },
      { label: "Patient", value: "{him}" },
      { label: "Presenting issue", value: "Overthinking" },
      { label: "Treatment", value: "Talking to you" },
      { label: "Sessions so far", value: "3" },
      { label: "Progress", value: "Good" },
    ],
  },

  // ── Section 2: Her favourites ─────────────────────────────────────────────
  prescription: {
    flowers: [
      "rose",
      "tulip",
      "daisy",
      "sunflower",
      "sakura",
      "lily",
      "lavender",
    ] as FlowerKind[],
    comfort: [
      {
        id: "drink",
        name: "[Favourite drink]", // TODO
        dosage: "Example: one tall glass, as needed. Best with good company.",
        sideEffects: "[a funny side effect]",
      },
      {
        id: "food",
        name: "[Favourite food]", // TODO
        dosage: "Example: one big bowl, as often as needed.",
        sideEffects: "[a funny side effect]",
      },
    ],
  },

  // ── Section 3: Timeline ───────────────────────────────────────────────────
  milestones: [
    {
      chapter: "Milestone 1",
      title: "[Example title: how you met]",
      date: "", // TODO (optional), e.g. "Jan 2030"
      photo: "/photos/photo-1.jpg",
      photoAlt: "Milestone 1 photo",
      polaroidCaption: "[caption 1]",
      story:
        "Sample text: where you met, who spoke first, and what you noticed about her. Two or three sentences read well here.",
    },
    {
      chapter: "Milestone 2",
      title: "[Example title: first hangout]",
      date: "",
      photo: "/photos/photo-2.jpg",
      photoAlt: "Milestone 2 photo",
      polaroidCaption: "[caption 2]",
      story:
        "Sample text: your first time out together. Where you went, and the small moment you still think about.",
    },
    {
      chapter: "Milestone 3",
      title: "[Example title: a favourite day]",
      date: "",
      photo: "/photos/photo-3.jpg",
      photoAlt: "Milestone 3 photo",
      polaroidCaption: "[caption 3]",
      story:
        "Sample text: a day you both loved. What made you laugh, and when it started to feel easy.",
    },
    {
      chapter: "Milestone 4",
      title: "[Example title: when you knew]",
      date: "",
      photo: "/photos/photo-4.jpg",
      photoAlt: "Milestone 4 photo",
      polaroidCaption: "[caption 4]",
      story:
        "Sample text: the turning point. The moment you knew you wanted to ask.",
    },
  ] satisfies Milestone[],
  evidence: [
    { photo: "/photos/photo-5.jpg", photoAlt: "Us", caption: "" },
    { photo: "/photos/photo-6.jpg", photoAlt: "Us again", caption: "" },
  ] satisfies EvidencePhoto[],

  // ── Section 3½: Notes on my therapist ─────────────────────────────────────
  notes: {
    title: "Notes on My Therapist",
    // ─────────────────────────────────────────────────────────────────────────
    // TODO: YOUR HONEST LINES GO HERE
    //   One string per note, in your own words. Add or remove as many as you
    //   like (3 to 7 reads well). Short and specific beats long and poetic.
    //   Lines starting with "[PLACEHOLDER" get a dashed outline on the page.
    // ─────────────────────────────────────────────────────────────────────────
    items: [
      "Sample note: the first thing you noticed about her.",
      "Sample note: something she does that she probably doesn’t know you love.",
      "Sample note: how you feel when it’s just the two of you.",
      "Sample note: what she has changed for you.",
      "Sample note: the one thing you want her to remember.",
    ],
  },

  // ── Section 4: Mini-game ──────────────────────────────────────────────────
  game: {
    target: 10,
    title: "One more thing",
    instructions: "Catch {target} of your favourite things to open the last page.",
    startButton: "Start",
    winTitle: "That’s all {target}.",
    skipLabel: "Skip to the letter",
  },

  // ── Section 5: Letter ─────────────────────────────────────────────────────
  letter: {
    salutation: "Dear {her},",
    // ─────────────────────────────────────────────────────────────────────────
    // TODO: PASTE PERSONAL LETTER HERE
    //   One string per paragraph. Replace the sample paragraphs below.
    //   Any paragraph that starts with "[PLACEHOLDER" gets a dashed outline on
    //   the page so you can't miss it while previewing.
    // ─────────────────────────────────────────────────────────────────────────
    paragraphs: [
      "This is a sample letter. Replace it with your own words: how you’ve been, what you’ve been meaning to say, and why you made this page.",
      "Use the middle for the long part. Tell the story of how you got here, the things you admire about her, and what you’re looking forward to.",
      "End with the line that leads into the question on the next card.",
    ],
    signoff: "Yours,",
    signature: "{him}",
  },

  // ── Section 5: The date reveal ────────────────────────────────────────────
  dateReveal: {
    setup: "Remember when I asked you to pick a number?",
    answer: "You picked {day}.",
    explanation: "So that’s the day I’m asking.",
  },

  // ── Section 5: The question ───────────────────────────────────────────────
  question: {
    text: "Will you officially be my girlfriend?",
    yes: "Yes",
    maybe: "Let me think…",
    surrender: "Okay, yes",
    excuses: [
      "Doctor’s orders: that button is out of stock.",
      "Error 404: “maybe” not found in this file.",
      "Second opinion denied. The first one was correct.",
      "This option has been prescribed for removal.",
      "Side effects of thinking may include saying yes.",
      "Insurance doesn’t cover “let me think”.",
    ],
    /** After this many dodges the evasive button gives up and becomes a Yes. */
    dodgesBeforeSurrender: 6,
    acceptedTitle: "It’s official.",
  },

  // ── Section 5: Keepsake certificate ───────────────────────────────────────
  certificate: {
    heading: "Certificate of Official Togetherness",
    body: "Dr. {her} said yes. {him} is officially hers.",
    status: "Case Status: Together",
    /** Labels under the two signatures. */
    herRole: "Personal Therapist",
    hisRole: "Very Happy Patient",
    fileName: "our-keepsake.png",
  },

  footer: "Made by {him}, for Dr. {her}.",
};

export type KeepsakeConfig = typeof keepsakeConfig;

/** Everything derived from proposalDate, with placeholders while it is empty. */
const isDateSet = keepsakeConfig.proposalDate !== "";
const proposalIso = isDateSet ? keepsakeConfig.proposalDate : "2030-01-15"; // only positions the sample calendar
const proposalDay = parseLocalDate(proposalIso);

export const proposal = {
  isSet: isDateSet,
  iso: proposalIso,
  day: proposalDay.getDate(),
  dayLabel: isDateSet ? String(proposalDay.getDate()) : "DD",
  month: isDateSet
    ? proposalDay.toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "[Month of proposal]",
  long: isDateSet ? formatLong(proposalIso) : "[Date of proposal]",
  short: isDateSet ? formatShort(proposalIso) : "[Date of proposal]",
  dotted: isDateSet
    ? `${proposalDay.getDate()} · ${proposalDay.getMonth() + 1} · ${proposalDay.getFullYear()}`
    : "DD · MM · YY",
};

/** Replace the {her} / {him} / {day} / {target} tokens with the configured values. */
export function fill(text: string): string {
  return text
    .replaceAll("{her}", keepsakeConfig.herName)
    .replaceAll("{him}", keepsakeConfig.hisName)
    .replaceAll("{day}", proposal.dayLabel)
    .replaceAll("{target}", String(keepsakeConfig.game.target));
}
