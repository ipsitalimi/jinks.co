// JINKS.CO — festival content. All photography is the supplied festival set.

const BASE = "https://media.base44.com/images/public/user_6afc950b142133c580d65550";

export const PHOTOS = {
  crowd: `${BASE}/56118826ceacab3d65eb4eb9b2e4c1ec_IMG_1697.jpg`,
  dj: `${BASE}/404b873d63f08205f9a0b8a81ce4d2e5_IMG_1698.jpg`,
  singer: `${BASE}/2f80a7c0b78f7a934e69d51a8d70c45d_IMG_1699.jpg`,
  drummer: `${BASE}/329ebb3c3c629fbed940f311e00d73d6_IMG_1700.jpg`,
  disco: `${BASE}/ee296d357c29e7dd0a1bd4116d5bd3d3_IMG_1701.jpg`,
  food: `${BASE}/c2ac2f25630a120807602f49b07043eb_IMG_1702.jpg`,
};

export const LOADER_FRAMES = [
  PHOTOS.crowd,
  PHOTOS.singer,
  PHOTOS.dj,
  PHOTOS.disco,
  PHOTOS.drummer,
  PHOTOS.food,
];

export const FESTIVAL = {
  name: "JINKS.CO",
  dates: "12—14 JUNE 2027",
  datesShort: "12—14.06.27",
  venue: "DOCKYARD 9",
  city: "ROTTERDAM, NL",
  statement: ["LOUD MUSIC.", "BAD IDEAS.", "GOOD PEOPLE."],
  start: "2027-06-12T18:00:00Z",
};

export const ARTISTS = [
  {
    id: "nocturne-909",
    name: "NOCTURNE 909",
    photo: PHOTOS.dj,
    stage: "MAIN DOCK",
    day: "FRI 12",
    time: "01:00 — 03:00",
    genre: "HARD TECHNO",
    note: "Rotterdam's own. Two hours of acid, no requests, no phones on the rail.",
    rotate: "-3deg",
  },
  {
    id: "sister-vex",
    name: "SISTER VEX",
    photo: PHOTOS.singer,
    stage: "FURNACE",
    day: "SAT 13",
    time: "22:30 — 00:00",
    genre: "EBM / VOCAL",
    note: "Live vocal over blown-out drum machines. Bring earplugs, lose your voice anyway.",
    rotate: "2.5deg",
  },
  {
    id: "kilowatt-kid",
    name: "KILOWATT KID",
    photo: PHOTOS.drummer,
    stage: "MAIN DOCK",
    day: "SAT 13",
    time: "19:00 — 20:30",
    genre: "BREAKCORE",
    note: "A drum kit, a sampler and a grudge. The set that empties the bar and fills the pit.",
    rotate: "-1.5deg",
  },
  {
    id: "mono-stereo",
    name: "MONO/STEREO",
    photo: PHOTOS.crowd,
    stage: "BASEMENT",
    day: "SUN 14",
    time: "00:00 — 02:00",
    genre: "DUB TECHNNO",
    note: "Sub-heavy, slow-burning, mostly smoke. Best experienced from the back wall.",
    rotate: "3.5deg",
  },
  {
    id: "acid-priest",
    name: "ACID PRIEST",
    photo: PHOTOS.disco,
    stage: "FURNACE",
    day: "FRI 12",
    time: "23:00 — 01:00",
    genre: "ACID HOUSE",
    note: "One 303, one strobe, forty years of records in a flight case.",
    rotate: "-2.5deg",
  },
  {
    id: "luna-haze",
    name: "LUNA HAZE",
    photo: PHOTOS.food,
    stage: "BASEMENT",
    day: "SUN 14",
    time: "18:00 — 19:30",
    genre: "AMBIENT / DOWNTEMPO",
    note: "The opening set. Eat something, sit down, let it creep up on you.",
    rotate: "1.5deg",
  },
];

export const MORE_NAMES = [
  "TOTAL ECLIPSE",
  "BASSMENT",
  "DRY ICE",
  "KRAFTWERK 4AM",
  "SILO",
  "HEAVY WATER",
  "NO ENCORE",
];

export const TICKETS = [
  {
    id: "day",
    name: "DAY PASS",
    price: 59,
    detail: "ONE NIGHT / ANY NIGHT",
    stock: "AVAILABLE",
  },
  {
    id: "weekender",
    name: "WEEKENDER",
    price: 149,
    detail: "ALL THREE NIGHTS + CAMPING",
    stock: "SELLING FAST",
  },
  {
    id: "vip",
    name: "DOCKYARD VIP",
    price: 249,
    detail: "STAGE-SIDE DECK + FREE FOOD",
    stock: "200 LEFT",
  },
];