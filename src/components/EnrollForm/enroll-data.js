// ============================================================
// ENROLL FORM DATA
// ------------------------------------------------------------
// Everything the Enroll Now form offers lives here.
//
// mode "batches"  = fixed start dates (teacher training courses).
//                   startDays = the day of the month a batch starts.
//                   days      = length of the course (start day counts as day 1).
// mode "flexible" = visitor picks the arrival date. Check-out is worked out
//                   from the number of days.
// ============================================================

export const PROGRAM_TYPES = [
  {
    id: "ttc",
    label: "Yoga Teacher Training",
    mode: "batches",
    rooms: ["Shared Room", "Private Room"],
    programs: [
      { id: "100", label: "100 Hour Yoga TTC", days: 16, startDays: [3, 15] },
      { id: "200", label: "200 Hour Yoga TTC", days: 24, startDays: [3] },
      { id: "300", label: "300 Hour Yoga TTC", days: 28, startDays: [3] },
    ],
  },
  {
    id: "retreat",
    label: "Yoga Retreat",
    mode: "flexible",
    rooms: ["Shared Room", "Private Room"],
    programs: [
      { id: "3", label: "3 Days Yoga Retreat", days: 3 },
      { id: "5", label: "5 Days Yoga Retreat", days: 5 },
      { id: "7", label: "7 Days Yoga Retreat", days: 7 },
      { id: "10", label: "10 Days Yoga Retreat", days: 10 },
      { id: "14", label: "14 Days Yoga Retreat", days: 14 },
    ],
  },
  {
    id: "ayurveda",
    label: "Ayurveda Course",
    mode: "flexible",
    rooms: ["Shared Room", "Private Room"],
    programs: [
      { id: "7", label: "7 Days Ayurveda Course", days: 7 },
      { id: "10", label: "10 Days Ayurveda Course", days: 10 },
      { id: "15", label: "15 Days Ayurveda Course", days: 15 },
    ],
  },
  {
    id: "sound",
    label: "Sound Healing Course",
    mode: "flexible",
    rooms: ["Private Room", "Without Stay"],
    programs: [
      { id: "1", label: "1 Day Sound Healing Course", days: 1 },
      { id: "3", label: "3 Days Sound Healing Course", days: 3 },
      { id: "5", label: "5 Days Sound Healing Course", days: 5 },
      { id: "7", label: "7 Days Sound Healing Course", days: 7 },
    ],
  },
];

export const EXPERIENCE = ["Beginner", "Intermediate", "Advanced"];

export const GENDERS = ["Female", "Male", "Other"];

export const HEARD_FROM = [
  "Online Search (Google / Internet)",
  "AI Recommendation (ChatGPT, Claude, etc.)",
  "Social Media (Instagram / Facebook)",
  "Ashtanga Yoga In Rishikesh Ex-Student",
  "Recommended by Friends / Family",
];

export const COUNTRIES = [
  "Afghanistan", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahrain", "Bangladesh", "Belarus", "Belgium", "Bhutan", "Bolivia", "Brazil",
  "Bulgaria", "Cambodia", "Canada", "Chile", "China", "Colombia", "Costa Rica",
  "Croatia", "Cyprus", "Czech Republic", "Denmark", "Ecuador", "Egypt",
  "Estonia", "Finland", "France", "Georgia", "Germany", "Greece", "Hong Kong",
  "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland",
  "Israel", "Italy", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kuwait",
  "Latvia", "Lebanon", "Lithuania", "Luxembourg", "Malaysia", "Maldives",
  "Malta", "Mexico", "Mongolia", "Morocco", "Myanmar", "Nepal", "Netherlands",
  "New Zealand", "Nigeria", "Norway", "Oman", "Pakistan", "Peru",
  "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia",
  "Saudi Arabia", "Serbia", "Singapore", "Slovakia", "Slovenia",
  "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland",
  "Taiwan", "Thailand", "Turkey", "Ukraine", "United Arab Emirates",
  "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Venezuela",
  "Vietnam", "Other",
];

// ---------- date helpers ----------

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function ordinal(n) {
  const rest = n % 100;
  if (rest >= 11 && rest <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

function addDays(date, count) {
  const copy = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  copy.setDate(copy.getDate() + count);
  return copy;
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

const part = (date) => `${ordinal(date.getDate())} ${MONTHS[date.getMonth()]}`;

/** "3rd Dec - 18th Dec 2026" (or with both years when the batch crosses a year) */
export function formatRange(start, end) {
  if (start.getFullYear() === end.getFullYear()) {
    return `${part(start)} - ${part(end)} ${end.getFullYear()}`;
  }
  return `${part(start)} ${start.getFullYear()} - ${part(end)} ${end.getFullYear()}`;
}

/** Batches of one program in one year that have not started yet. */
export function getBatches(program, year) {
  if (!program || !year) return [];
  const today = startOfToday();
  const list = [];

  for (let month = 0; month < 12; month += 1) {
    program.startDays.forEach((day) => {
      const start = new Date(year, month, day);
      if (start < today) return;
      const end = addDays(start, program.days - 1);
      list.push(formatRange(start, end));
    });
  }
  return list;
}

/** Years (this year, next year) that still have at least one batch. */
export function getYears(program) {
  if (!program) return [];
  const thisYear = new Date().getFullYear();
  return [thisYear, thisYear + 1].filter(
    (year) => getBatches(program, year).length > 0
  );
}

/** "YYYY-MM-DD" for the date input */
export function toISO(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function fromISO(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/** Check-in "YYYY-MM-DD" + number of days -> readable check-in and check-out */
export function formatStay(checkIn, days) {
  const start = fromISO(checkIn);
  const end = addDays(start, days - 1);
  const full = (date) => `${part(date)} ${date.getFullYear()}`;
  return { checkIn: full(start), checkOut: full(end) };
}
