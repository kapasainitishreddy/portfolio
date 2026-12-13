export type NovelAccent = "amber" | "blue" | "crimson" | "gold" | "violet" | "monsoon" | "noir" | "city";
export type NovelCoverKey =
  | "stillFiguringItOut"
  | "bareMinimum"
  | "regret"
  | "catWhoStayed"
  | "wolfOneRedMonsoon"
  | "girlDeadMan"
  | "cityDrinking";

export interface Novel {
  id: string;
  title: string;
  premise: string;
  genre: string;
  tone: string;
  accent: NovelAccent;
  coverKey?: NovelCoverKey;
}

export const novels: Novel[] = [
  {
    id: "still-figuring-it-out",
    title: "Still Figuring It Out",
    premise: "Uncertainty, relationships, and becoming without pretending adulthood arrives with instructions.",
    genre: "Autofiction",
    tone: "Reflective · intimate",
    accent: "blue",
    coverKey: "stillFiguringItOut",
  },
  {
    id: "bare-minimum",
    title: "Bare Minimum",
    premise: "A relationship turns emotional expectations into a language of scorekeeping.",
    genre: "Relationship drama",
    tone: "Intimate · cautionary",
    accent: "amber",
    coverKey: "bareMinimum",
  },
  {
    id: "you-always-come-back",
    title: "You Always Come Back",
    premise: "Recurring patterns, entitlement, and the stories people tell themselves to stay innocent.",
    genre: "Psychological drama",
    tone: "Uncomfortable · observant",
    accent: "violet",
  },
  {
    id: "regret",
    title: "REGRET",
    premise: "A woman confronts intimacy, stigma, memory, and the cost of being reduced to her past.",
    genre: "Literary drama",
    tone: "Adult · reflective",
    accent: "crimson",
    coverKey: "regret",
  },
  {
    id: "the-cat-who-stayed",
    title: "The Cat Who Stayed",
    premise: "Grief, loneliness, home, and a white ragdoll cat that refuses to leave.",
    genre: "Contemporary fiction",
    tone: "Warm · bittersweet",
    accent: "gold",
    coverKey: "catWhoStayed",
  },
  {
    id: "wolf-one-red-monsoon",
    title: "Wolf One: Red Monsoon",
    premise: "A Hyderabad vigilante thriller about family legacy and the line between protection and obsession.",
    genre: "Vigilante thriller",
    tone: "Dark · kinetic",
    accent: "monsoon",
    coverKey: "wolfOneRedMonsoon",
  },
  {
    id: "girl-who-drew-a-dead-man",
    title: "The Girl Who Drew a Dead Man",
    premise: "A strange drawing pulls a quiet life toward a mystery it should never have known.",
    genre: "Mystery thriller",
    tone: "Unsettling · atmospheric",
    accent: "noir",
    coverKey: "girlDeadMan",
  },
  {
    id: "when-city-stopped-drinking",
    title: "When the City Stopped Drinking",
    premise: "A city-wide rupture exposes the habits, loyalties, and desperation hiding beneath routine.",
    genre: "Speculative drama",
    tone: "Urban · tense",
    accent: "city",
    coverKey: "cityDrinking",
  },
];

const coverByKey: Partial<Record<NovelCoverKey, string>> = {
  stillFiguringItOut: "/book-covers/still-figuring-it-out.webp",
  bareMinimum: "/book-covers/bare-minimum.webp",
  regret: "/book-covers/regret.webp",
  catWhoStayed: "/book-covers/the-cat-who-stayed.webp",
  wolfOneRedMonsoon: "/book-covers/wolf-one-red-monsoon.webp",
};

export const featuredBooks = novels.flatMap((book) => {
  const cover = book.coverKey && coverByKey[book.coverKey];
  return cover ? [{ ...book, cover }] : [];
}).slice(0, 4);
