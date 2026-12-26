export type SeriesBook = {
  slug: string; title: string; cover: string; group: "prequels" | "trilogy" | "after";
  number: number; status: string; synopsis?: string; experience?: string; href?: string;
};

export const seriesBooks: SeriesBook[] = [
  { slug: "apprentice", title: "Apprentice", cover: "/covers/series/apprentice.jpg", group: "prequels", number: 1, status: "In development",
    synopsis: "Baltimore, the 1980s. Docks, rail yards, unions and police favors, and a young detective who still believes standing close to the truth is enough to act on it. This is where the machine starts.",
    experience: "A slow-burn police and labor noir. Period detail, procedure, and two men making a bargain that will outlast both of them." },
  { slug: "architect", title: "Architect", cover: "/covers/series/architect.jpg", group: "prequels", number: 2, status: "In development",
    synopsis: "The early 1990s. Leo Davidson opens his firm and learns that winning a case does nothing for a client once the courtroom empties. The respectable surface goes up, one favor at a time.",
    experience: "Legal and political noir. Quiet rooms, signed papers, and a family being raised next to a machine." },
  { slug: "contempt", title: "Contempt", cover: "/covers/contempt-cover.png", group: "trilogy", number: 3, status: "Out now since Father\u2019s Day, June 2026", href: "/books",
    synopsis: "Baltimore, 2006. Shawn Davidson comes home after his father\u2019s death and inherits the defense of an eighteen-year-old accused of killing a deputy mayor. The evidence is strong. The city has already decided.",
    experience: "Courtroom noir with the whole city on the stand, told through the lawyer, the cop, the reporter and the accused." },
  { slug: "capo", title: "Capo", cover: "/covers/series/capo.jpg", group: "trilogy", number: 4, status: "Drafted",
    synopsis: "The same city and the same months, seen from underneath. Nico Moretti reads Baltimore through debt, routes, property and routine, and treats every empty seat in power as inventory.",
    experience: "Crime noir. Quiet, logistical, no spectacle. The half of the story the court never saw." },
  { slug: "complicit", title: "Complicit", cover: "/covers/series/complicit.jpg", group: "trilogy", number: 5, status: "In early development",
    synopsis: "2007. The case is closed and the damage is not. Lawyers, donors, officials and reporters have to decide what they knew and what they will say now that no one can claim ignorance.",
    experience: "Political and legal noir. The book that closes the trilogy." },
  { slug: "sentinel", title: "Sentinel", cover: "/covers/series/sentinel.jpg", group: "after", number: 6, status: "After Complicit" },
  { slug: "sandtown", title: "Sandtown", cover: "/covers/series/sandtown.jpg", group: "after", number: 7, status: "After Complicit" },
];

export const groupLabels = { prequels: "The prequels", trilogy: "The trilogy", after: "After Complicit" } as const;

export const trailers = [
  { id: "fqcT5eRmA08", title: "TITHE$ \u2014 Official Trailer", kind: "TITHE$", ratio: "16/9" },
  { id: "pqWulttn-KU", title: "Contempt \u2014 The Trailer", kind: "Contempt", ratio: "16/9" },
  { id: "DVzU_lJ1RU0", title: "Contempt \u2014 Short", kind: "Contempt", ratio: "9/16" },
];

export const comingUp = [
  { title: "Good Neighbors", cover: "/covers/series/goodneighbors.jpg", genre: "Contemporary fiction \u00B7 A novella in twelve hours", when: "February 14, 2027", href: "/read/good-neighbors" },
  { title: "TITHE$", cover: "/covers/series/tithes.jpg", genre: "Crime fiction \u00B7 South Dallas, 1987", when: "Easter Sunday 2028", href: "/read/tithes" },
];

export const published = [
  { title: "Contempt", cover: "/covers/contempt-cover.png", genre: "Civic noir \u00B7 Courtroom novel", href: "/chapter-one", cta: "Read Chapter One" },
  { title: "The Rooms We Keep", cover: "/covers/series/rooms.jpg", genre: "Literary fiction \u00B7 A novella", href: "/read/the-rooms-we-keep", cta: "Read the opening" },
  { title: "Greener Grass", cover: "/covers/series/greener.jpg", genre: "Reflections \u00B7 100 short entries", href: "/read/greener-grass", cta: "Read three reflections" },
];
