/** Locked snapshot of https://www.epic7rtastats.com/heroes — do not invent or re-grade. */
export type RtaStatRow = {
  rank: number;
  hero: string;
  pick_ban_rate: string;
  games: string;
  pre_ban_rate: string;
  post_ban_rate: string;
  win_rate: string;
};

export const RTA_STATS_SOURCE = 'https://www.epic7rtastats.com/heroes' as const;
export const RTA_STATS_SEASON = 'Pre-Season (Post Fall 2026)' as const;
export const RTA_STATS_FILTER = 'Champion+' as const;
export const RTA_STATS_PAGE_UPDATED = 'Dec 5, 2026' as const;
export const RTA_STATS_LAST_UPDATED_UTC = '2026-12-05T08:47:32.918Z' as const;
/** Asia/Shanghai equivalent of season_last_updated_utc. */
export const RTA_STATS_LAST_UPDATED_SHANGHAI = '2026-12-05 16:47 Asia/Shanghai' as const;
export const RTA_STATS_CAPTURED = '2026-12-05 ~22:35 Asia/Shanghai' as const;

export const RTA_STATS_ROWS: readonly RtaStatRow[] = [
  {
    "rank": 1,
    "hero": "Lisette",
    "pick_ban_rate": "89.83 %",
    "games": "41,993",
    "pre_ban_rate": "98.73 %",
    "post_ban_rate": "23.54 %",
    "win_rate": "63.25 %"
  },
  {
    "rank": 2,
    "hero": "Lady of the Scales",
    "pick_ban_rate": "82.98 %",
    "games": "38,792",
    "pre_ban_rate": "70.59 %",
    "post_ban_rate": "15.70 %",
    "win_rate": "54.12 %"
  },
  {
    "rank": 3,
    "hero": "Rhianna and Luciella",
    "pick_ban_rate": "75.28 %",
    "games": "35,193",
    "pre_ban_rate": "49.49 %",
    "post_ban_rate": "13.01 %",
    "win_rate": "51.08 %"
  },
  {
    "rank": 4,
    "hero": "Bunny Girl Mafia Yufine",
    "pick_ban_rate": "70.09 %",
    "games": "32,767",
    "pre_ban_rate": "6.96 %",
    "post_ban_rate": "8.13 %",
    "win_rate": "52.01 %"
  },
  {
    "rank": 5,
    "hero": "Estelle",
    "pick_ban_rate": "45.37 %",
    "games": "21,209",
    "pre_ban_rate": "1.22 %",
    "post_ban_rate": "7.34 %",
    "win_rate": "51.13 %"
  },
  {
    "rank": 6,
    "hero": "Notos",
    "pick_ban_rate": "44.65 %",
    "games": "20,872",
    "pre_ban_rate": "27.56 %",
    "post_ban_rate": "33.63 %",
    "win_rate": "54.08 %"
  },
  {
    "rank": 7,
    "hero": "School Nurse Yulha",
    "pick_ban_rate": "43.47 %",
    "games": "20,322",
    "pre_ban_rate": "3.73 %",
    "post_ban_rate": "10.49 %",
    "win_rate": "50.68 %"
  },
  {
    "rank": 8,
    "hero": "Shepherd of the Dark Diene",
    "pick_ban_rate": "42.16 %",
    "games": "19,707",
    "pre_ban_rate": "6.34 %",
    "post_ban_rate": "39.32 %",
    "win_rate": "56.02 %"
  },
  {
    "rank": 9,
    "hero": "Harsetti",
    "pick_ban_rate": "40.65 %",
    "games": "19,002",
    "pre_ban_rate": "26.70 %",
    "post_ban_rate": "28.93 %",
    "win_rate": "51.85 %"
  },
  {
    "rank": 10,
    "hero": "Zio",
    "pick_ban_rate": "29.65 %",
    "games": "13,859",
    "pre_ban_rate": "13.38 %",
    "post_ban_rate": "8.44 %",
    "win_rate": "42.63 %"
  },
  {
    "rank": 11,
    "hero": "Arbiter Vildred",
    "pick_ban_rate": "28.50 %",
    "games": "13,322",
    "pre_ban_rate": "1.22 %",
    "post_ban_rate": "17.87 %",
    "win_rate": "50.82 %"
  },
  {
    "rank": 12,
    "hero": "Uncharted Pioneer Politis",
    "pick_ban_rate": "28.46 %",
    "games": "13,306",
    "pre_ban_rate": "1.59 %",
    "post_ban_rate": "11.08 %",
    "win_rate": "51.69 %"
  },
  {
    "rank": 13,
    "hero": "Bunny Girl Maid Cecilia",
    "pick_ban_rate": "28.25 %",
    "games": "13,208",
    "pre_ban_rate": "2.01 %",
    "post_ban_rate": "8.37 %",
    "win_rate": "52.25 %"
  },
  {
    "rank": 14,
    "hero": "Perfumer Byblis",
    "pick_ban_rate": "27.38 %",
    "games": "12,800",
    "pre_ban_rate": "3.81 %",
    "post_ban_rate": "11.32 %",
    "win_rate": "56.64 %"
  },
  {
    "rank": 15,
    "hero": "Monarch of the Sword Iseria",
    "pick_ban_rate": "26.70 %",
    "games": "12,481",
    "pre_ban_rate": "2.39 %",
    "post_ban_rate": "28.76 %",
    "win_rate": "53.26 %"
  },
  {
    "rank": 16,
    "hero": "Boss Arunka",
    "pick_ban_rate": "26.12 %",
    "games": "12,210",
    "pre_ban_rate": "3.76 %",
    "post_ban_rate": "11.18 %",
    "win_rate": "49.07 %"
  },
  {
    "rank": 17,
    "hero": "Tidal Rift Elvira",
    "pick_ban_rate": "20.10 %",
    "games": "9,397",
    "pre_ban_rate": "5.55 %",
    "post_ban_rate": "20.71 %",
    "win_rate": "52.76 %"
  },
  {
    "rank": 18,
    "hero": "Belian",
    "pick_ban_rate": "20.07 %",
    "games": "9,380",
    "pre_ban_rate": "3.39 %",
    "post_ban_rate": "30.63 %",
    "win_rate": "53.04 %"
  },
  {
    "rank": 19,
    "hero": "Eye of the Abyss Fumyr",
    "pick_ban_rate": "18.75 %",
    "games": "8,764",
    "pre_ban_rate": "5.08 %",
    "post_ban_rate": "9.97 %",
    "win_rate": "52.33 %"
  },
  {
    "rank": 20,
    "hero": "New Moon Luna",
    "pick_ban_rate": "17.44 %",
    "games": "8,151",
    "pre_ban_rate": "1.40 %",
    "post_ban_rate": "25.41 %",
    "win_rate": "53.83 %"
  },
  {
    "rank": 21,
    "hero": "Aubade Ludwig",
    "pick_ban_rate": "16.01 %",
    "games": "7,484",
    "pre_ban_rate": "0.91 %",
    "post_ban_rate": "40.99 %",
    "win_rate": "50.14 %"
  },
  {
    "rank": 22,
    "hero": "Midnight Gala Lilias",
    "pick_ban_rate": "14.54 %",
    "games": "6,796",
    "pre_ban_rate": "0.30 %",
    "post_ban_rate": "17.25 %",
    "win_rate": "51.01 %"
  },
  {
    "rank": 23,
    "hero": "Aube",
    "pick_ban_rate": "13.40 %",
    "games": "6,264",
    "pre_ban_rate": "2.61 %",
    "post_ban_rate": "6.00 %",
    "win_rate": "54.17 %"
  },
  {
    "rank": 24,
    "hero": "Haru",
    "pick_ban_rate": "12.62 %",
    "games": "5,898",
    "pre_ban_rate": "0.15 %",
    "post_ban_rate": "10.87 %",
    "win_rate": "51.10 %"
  },
  {
    "rank": 25,
    "hero": "Ivana",
    "pick_ban_rate": "12.15 %",
    "games": "5,678",
    "pre_ban_rate": "0.42 %",
    "post_ban_rate": "54.32 %",
    "win_rate": "47.90 %"
  },
  {
    "rank": 26,
    "hero": "Salome",
    "pick_ban_rate": "12.12 %",
    "games": "5,664",
    "pre_ban_rate": "0.88 %",
    "post_ban_rate": "14.42 %",
    "win_rate": "48.92 %"
  },
  {
    "rank": 27,
    "hero": "Genesis Ras",
    "pick_ban_rate": "11.28 %",
    "games": "5,275",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "20.82 %",
    "win_rate": "54.12 %"
  },
  {
    "rank": 28,
    "hero": "Rinak",
    "pick_ban_rate": "10.61 %",
    "games": "4,960",
    "pre_ban_rate": "0.64 %",
    "post_ban_rate": "19.91 %",
    "win_rate": "49.40 %"
  },
  {
    "rank": 29,
    "hero": "Tactical Archetype Coli",
    "pick_ban_rate": "10.11 %",
    "games": "4,727",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "29.36 %",
    "win_rate": "50.84 %"
  },
  {
    "rank": 30,
    "hero": "Kawerik",
    "pick_ban_rate": "9.60 %",
    "games": "4,489",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "22.51 %",
    "win_rate": "48.62 %"
  },
  {
    "rank": 31,
    "hero": "Desert Jewel Basar",
    "pick_ban_rate": "9.59 %",
    "games": "4,482",
    "pre_ban_rate": "0.36 %",
    "post_ban_rate": "13.67 %",
    "win_rate": "48.90 %"
  },
  {
    "rank": 32,
    "hero": "Lone Crescent Bellona",
    "pick_ban_rate": "9.45 %",
    "games": "4,418",
    "pre_ban_rate": "0.02 %",
    "post_ban_rate": "28.70 %",
    "win_rate": "49.50 %"
  },
  {
    "rank": 33,
    "hero": "Bunny Girl Great Detective Moro",
    "pick_ban_rate": "9.16 %",
    "games": "4,284",
    "pre_ban_rate": "0.44 %",
    "post_ban_rate": "7.65 %",
    "win_rate": "48.41 %"
  },
  {
    "rank": 34,
    "hero": "Frieren",
    "pick_ban_rate": "8.83 %",
    "games": "4,126",
    "pre_ban_rate": "0.23 %",
    "post_ban_rate": "34.06 %",
    "win_rate": "56.29 %"
  },
  {
    "rank": 35,
    "hero": "Mei Lin",
    "pick_ban_rate": "8.40 %",
    "games": "3,925",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "19.79 %",
    "win_rate": "48.09 %"
  },
  {
    "rank": 36,
    "hero": "Hecate",
    "pick_ban_rate": "8.17 %",
    "games": "3,818",
    "pre_ban_rate": "0.47 %",
    "post_ban_rate": "26.82 %",
    "win_rate": "46.78 %"
  },
  {
    "rank": 37,
    "hero": "Elvira",
    "pick_ban_rate": "7.76 %",
    "games": "3,628",
    "pre_ban_rate": "0.29 %",
    "post_ban_rate": "26.10 %",
    "win_rate": "47.64 %"
  },
  {
    "rank": 38,
    "hero": "Renoa",
    "pick_ban_rate": "7.74 %",
    "games": "3,619",
    "pre_ban_rate": "0.06 %",
    "post_ban_rate": "16.63 %",
    "win_rate": "46.81 %"
  },
  {
    "rank": 39,
    "hero": "Bystander Hwayoung",
    "pick_ban_rate": "7.73 %",
    "games": "3,614",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "29.09 %",
    "win_rate": "44.78 %"
  },
  {
    "rank": 40,
    "hero": "Schniel",
    "pick_ban_rate": "7.44 %",
    "games": "3,480",
    "pre_ban_rate": "0.17 %",
    "post_ban_rate": "20.19 %",
    "win_rate": "49.27 %"
  },
  {
    "rank": 41,
    "hero": "Empyrean Ilynav",
    "pick_ban_rate": "7.34 %",
    "games": "3,430",
    "pre_ban_rate": "0.46 %",
    "post_ban_rate": "28.02 %",
    "win_rate": "49.69 %"
  },
  {
    "rank": 42,
    "hero": "Mort",
    "pick_ban_rate": "7.10 %",
    "games": "3,320",
    "pre_ban_rate": "0.52 %",
    "post_ban_rate": "40.71 %",
    "win_rate": "52.47 %"
  },
  {
    "rank": 43,
    "hero": "Requiem Roana",
    "pick_ban_rate": "6.46 %",
    "games": "3,018",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "34.44 %",
    "win_rate": "47.66 %"
  },
  {
    "rank": 44,
    "hero": "Disciplinary Prefect Aria",
    "pick_ban_rate": "6.18 %",
    "games": "2,887",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "19.51 %",
    "win_rate": "51.79 %"
  },
  {
    "rank": 45,
    "hero": "Aram",
    "pick_ban_rate": "5.53 %",
    "games": "2,585",
    "pre_ban_rate": "0.25 %",
    "post_ban_rate": "27.24 %",
    "win_rate": "49.61 %"
  },
  {
    "rank": 46,
    "hero": "Vildred",
    "pick_ban_rate": "5.32 %",
    "games": "2,487",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "25.49 %",
    "win_rate": "51.43 %"
  },
  {
    "rank": 47,
    "hero": "Witch of the Mere Tenebria",
    "pick_ban_rate": "5.28 %",
    "games": "2,468",
    "pre_ban_rate": "0.03 %",
    "post_ban_rate": "26.56 %",
    "win_rate": "46.88 %"
  },
  {
    "rank": 48,
    "hero": "Hellion Lua",
    "pick_ban_rate": "5.12 %",
    "games": "2,394",
    "pre_ban_rate": "0.03 %",
    "post_ban_rate": "4.74 %",
    "win_rate": "55.08 %"
  },
  {
    "rank": 49,
    "hero": "Maid Chloe",
    "pick_ban_rate": "5.10 %",
    "games": "2,384",
    "pre_ban_rate": "0.04 %",
    "post_ban_rate": "20.70 %",
    "win_rate": "54.12 %"
  },
  {
    "rank": 50,
    "hero": "Setsuka",
    "pick_ban_rate": "5.00 %",
    "games": "2,337",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "35.08 %",
    "win_rate": "51.93 %"
  },
  {
    "rank": 51,
    "hero": "Moon Bunny Dominiel",
    "pick_ban_rate": "4.94 %",
    "games": "2,311",
    "pre_ban_rate": "0.03 %",
    "post_ban_rate": "22.29 %",
    "win_rate": "48.54 %"
  },
  {
    "rank": 52,
    "hero": "Young Senya",
    "pick_ban_rate": "4.86 %",
    "games": "2,270",
    "pre_ban_rate": "0.07 %",
    "post_ban_rate": "41.79 %",
    "win_rate": "53.60 %"
  },
  {
    "rank": 53,
    "hero": "Briar Witch Iseria",
    "pick_ban_rate": "4.79 %",
    "games": "2,239",
    "pre_ban_rate": "0.94 %",
    "post_ban_rate": "10.44 %",
    "win_rate": "49.19 %"
  },
  {
    "rank": 54,
    "hero": "Ruele of Light",
    "pick_ban_rate": "4.65 %",
    "games": "2,174",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "37.12 %",
    "win_rate": "53.36 %"
  },
  {
    "rank": 55,
    "hero": "Silvertide Christy",
    "pick_ban_rate": "4.63 %",
    "games": "2,164",
    "pre_ban_rate": "0.04 %",
    "post_ban_rate": "22.52 %",
    "win_rate": "48.58 %"
  },
  {
    "rank": 56,
    "hero": "Spirit Eye Celine",
    "pick_ban_rate": "4.30 %",
    "games": "2,009",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "18.19 %",
    "win_rate": "45.54 %"
  },
  {
    "rank": 57,
    "hero": "Fallen Cecilia",
    "pick_ban_rate": "3.61 %",
    "games": "1,688",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "15.24 %",
    "win_rate": "46.56 %"
  },
  {
    "rank": 58,
    "hero": "Death Dealer Ray",
    "pick_ban_rate": "3.59 %",
    "games": "1,679",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "30.55 %",
    "win_rate": "44.79 %"
  },
  {
    "rank": 59,
    "hero": "Dark Corvus",
    "pick_ban_rate": "3.36 %",
    "games": "1,571",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "41.80 %",
    "win_rate": "50.22 %"
  },
  {
    "rank": 60,
    "hero": "Sea Phantom Politis",
    "pick_ban_rate": "3.16 %",
    "games": "1,475",
    "pre_ban_rate": "0.02 %",
    "post_ban_rate": "14.40 %",
    "win_rate": "47.71 %"
  },
  {
    "rank": 61,
    "hero": "Lidica",
    "pick_ban_rate": "2.74 %",
    "games": "1,279",
    "pre_ban_rate": "0.02 %",
    "post_ban_rate": "8.83 %",
    "win_rate": "50.91 %"
  },
  {
    "rank": 62,
    "hero": "Faithless Lidica",
    "pick_ban_rate": "2.62 %",
    "games": "1,223",
    "pre_ban_rate": "0.08 %",
    "post_ban_rate": "13.83 %",
    "win_rate": "54.22 %"
  },
  {
    "rank": 63,
    "hero": "Saria",
    "pick_ban_rate": "2.54 %",
    "games": "1,189",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "52.06 %",
    "win_rate": "51.05 %"
  },
  {
    "rank": 64,
    "hero": "Chaos Sect Axe",
    "pick_ban_rate": "2.37 %",
    "games": "1,107",
    "pre_ban_rate": "0.02 %",
    "post_ban_rate": "35.88 %",
    "win_rate": "46.08 %"
  },
  {
    "rank": 65,
    "hero": "Aki",
    "pick_ban_rate": "2.30 %",
    "games": "1,076",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "46.56 %",
    "win_rate": "49.35 %"
  },
  {
    "rank": 66,
    "hero": "Successor Taeyou",
    "pick_ban_rate": "2.25 %",
    "games": "1,051",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "46.43 %",
    "win_rate": "43.86 %"
  },
  {
    "rank": 67,
    "hero": "Urban Shadow Choux",
    "pick_ban_rate": "2.24 %",
    "games": "1,049",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "16.78 %",
    "win_rate": "46.98 %"
  },
  {
    "rank": 68,
    "hero": "Lone Wolf Peira",
    "pick_ban_rate": "2.14 %",
    "games": "1,002",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "10.48 %",
    "win_rate": "48.20 %"
  },
  {
    "rank": 69,
    "hero": "Frida",
    "pick_ban_rate": "2.11 %",
    "games": "985",
    "pre_ban_rate": "0.14 %",
    "post_ban_rate": "40.43 %",
    "win_rate": "46.20 %"
  },
  {
    "rank": 70,
    "hero": "Infinite Horizon Achates",
    "pick_ban_rate": "1.91 %",
    "games": "891",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "26.60 %",
    "win_rate": "41.19 %"
  },
  {
    "rank": 71,
    "hero": "Swift Flagbearer Sigret",
    "pick_ban_rate": "1.82 %",
    "games": "850",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "18.71 %",
    "win_rate": "46.71 %"
  },
  {
    "rank": 72,
    "hero": "Politis",
    "pick_ban_rate": "1.77 %",
    "games": "829",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "34.55 %",
    "win_rate": "51.70 %"
  },
  {
    "rank": 73,
    "hero": "Summer Break Charlotte",
    "pick_ban_rate": "1.76 %",
    "games": "824",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "27.79 %",
    "win_rate": "43.57 %"
  },
  {
    "rank": 74,
    "hero": "Celine",
    "pick_ban_rate": "1.54 %",
    "games": "722",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "31.07 %",
    "win_rate": "43.83 %"
  },
  {
    "rank": 75,
    "hero": "Afternoon Soak Flan",
    "pick_ban_rate": "1.54 %",
    "games": "720",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "31.81 %",
    "win_rate": "52.78 %"
  },
  {
    "rank": 76,
    "hero": "Argent Waves Hwayoung",
    "pick_ban_rate": "1.40 %",
    "games": "655",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "33.44 %",
    "win_rate": "53.74 %"
  },
  {
    "rank": 77,
    "hero": "Wanderer Silk",
    "pick_ban_rate": "1.39 %",
    "games": "648",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "55.40 %",
    "win_rate": "53.40 %"
  },
  {
    "rank": 78,
    "hero": "Commander Pavel",
    "pick_ban_rate": "1.33 %",
    "games": "622",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "38.75 %",
    "win_rate": "55.47 %"
  },
  {
    "rank": 79,
    "hero": "Little Queen Charlotte",
    "pick_ban_rate": "1.33 %",
    "games": "620",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "26.94 %",
    "win_rate": "49.84 %"
  },
  {
    "rank": 80,
    "hero": "Abyssal Yufine",
    "pick_ban_rate": "1.27 %",
    "games": "595",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "30.76 %",
    "win_rate": "54.79 %"
  },
  {
    "rank": 81,
    "hero": "Festive Eda",
    "pick_ban_rate": "1.13 %",
    "games": "530",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "20.38 %",
    "win_rate": "52.08 %"
  },
  {
    "rank": 82,
    "hero": "Elena",
    "pick_ban_rate": "1.10 %",
    "games": "513",
    "pre_ban_rate": "0.01 %",
    "post_ban_rate": "34.38 %",
    "win_rate": "50.10 %"
  },
  {
    "rank": 83,
    "hero": "Blooming Lidica",
    "pick_ban_rate": "1.07 %",
    "games": "498",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "21.08 %",
    "win_rate": "51.41 %"
  },
  {
    "rank": 84,
    "hero": "Schuri",
    "pick_ban_rate": "1.05 %",
    "games": "490",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "50.20 %",
    "win_rate": "52.45 %"
  },
  {
    "rank": 85,
    "hero": "Lionheart Cermia",
    "pick_ban_rate": "1.04 %",
    "games": "484",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "30.17 %",
    "win_rate": "43.80 %"
  },
  {
    "rank": 86,
    "hero": "Ran",
    "pick_ban_rate": "0.90 %",
    "games": "419",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "1.44 %",
    "win_rate": "48.56 %"
  },
  {
    "rank": 87,
    "hero": "Veronica",
    "pick_ban_rate": "0.87 %",
    "games": "408",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "35.05 %",
    "win_rate": "49.51 %"
  },
  {
    "rank": 88,
    "hero": "Silver Blade Aramintha",
    "pick_ban_rate": "0.85 %",
    "games": "396",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "33.84 %",
    "win_rate": "53.79 %"
  },
  {
    "rank": 89,
    "hero": "Tori",
    "pick_ban_rate": "0.82 %",
    "games": "382",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "31.68 %",
    "win_rate": "46.07 %"
  },
  {
    "rank": 90,
    "hero": "Inheritor Amiki",
    "pick_ban_rate": "0.79 %",
    "games": "369",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "43.36 %",
    "win_rate": "47.70 %"
  },
  {
    "rank": 91,
    "hero": "Holiday Yufine",
    "pick_ban_rate": "0.77 %",
    "games": "358",
    "pre_ban_rate": "0.04 %",
    "post_ban_rate": "21.11 %",
    "win_rate": "57.77 %"
  },
  {
    "rank": 92,
    "hero": "Sinful Angelica",
    "pick_ban_rate": "0.75 %",
    "games": "351",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "7.41 %",
    "win_rate": "41.88 %"
  },
  {
    "rank": 93,
    "hero": "Straze",
    "pick_ban_rate": "0.73 %",
    "games": "343",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "34.69 %",
    "win_rate": "50.15 %"
  },
  {
    "rank": 94,
    "hero": "Sealed Eye Surin",
    "pick_ban_rate": "0.71 %",
    "games": "331",
    "pre_ban_rate": "0.42 %",
    "post_ban_rate": "17.65 %",
    "win_rate": "52.21 %"
  },
  {
    "rank": 95,
    "hero": "Pirate Captain Flan",
    "pick_ban_rate": "0.66 %",
    "games": "307",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "25.41 %",
    "win_rate": "46.91 %"
  },
  {
    "rank": 96,
    "hero": "Diene",
    "pick_ban_rate": "0.65 %",
    "games": "306",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "16.34 %",
    "win_rate": "50.65 %"
  },
  {
    "rank": 97,
    "hero": "Lethe",
    "pick_ban_rate": "0.60 %",
    "games": "281",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "3.91 %",
    "win_rate": "52.31 %"
  },
  {
    "rank": 98,
    "hero": "Jenua",
    "pick_ban_rate": "0.51 %",
    "games": "238",
    "pre_ban_rate": "0.00 %",
    "post_ban_rate": "17.23 %",
    "win_rate": "35.71 %"
  },
  {
    "rank": 99,
    "hero": "Fenris",
    "pick_ban_rate": "0.50 %",
    "games": "235",
    "pre_ban_rate": "0.08 %",
    "post_ban_rate": "30.46 %",
    "win_rate": "54.82 %"
  }
];

export const RTA_STATS_TOP20: readonly RtaStatRow[] = RTA_STATS_ROWS.slice(0, 20);
