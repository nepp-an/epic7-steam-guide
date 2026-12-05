/** English individual hero pages — sourced kit notes, no official art. */
export type HeroSkill = { name: string; text: string };
export type HeroSource = { label: string; href: string; date: string };
export type HeroPage = {
  slug: string;
  name: string;
  element: string;
  role: string;
  rarity: string;
  skills: readonly HeroSkill[];
  gear: string;
  foundry: string;
  sources: readonly HeroSource[];
  limits: string;
};

export const HERO_PAGES: readonly HeroPage[] = [
  {
    "slug": "notos",
    "name": "Notos",
    "element": "Light",
    "role": "Knight",
    "rarity": "5-star Moonlight",
    "skills": [
      {
        "name": "Divinity Release (S1)",
        "text": "Attacks one enemy with a 75% chance to inflict decreased Defense for 1 turn. Damage scales with the caster max Health. Under God of Battle, deals additional max-Health proportional damage."
      },
      {
        "name": "Blaze of Battle (S2)",
        "text": "Unaffected by Combat Readiness push or pull. Under God of Battle, attacks with transcendent power and max-Health scaling; soulburn increases damage."
      },
      {
        "name": "God's Might (S3)",
        "text": "Grants God of Battle for 3 turns, fully recovers Health, and turns the field into Sanctuary of Battle where all heroes are immune to buffs and debuffs. Starts the first battle on full cooldown."
      }
    ],
    "gear": "Fribbels Hero Library sample (checked 2026-12-05): Immunity is the dominant set (about 81%), with Health as a secondary (about 15%). Average sample leans bulk: high Health and Defense, mid Speed around 200, modest Crit Chance. Holy Sacrifice appears often as the artifact in top builds. Build him as an HP tank who enables Sanctuary windows, not as an Attack nuker.",
    "foundry": "Worth building on Foundry only if you already own him or are committing Moonlight resources. He is a late-patch control tank, not a free early farmer. On a brand-new Foundry roster, clear Adventure and Wyvern with free or specialty units first; park Notos until you need a Sanctuary-style anti-buff or anti-debuff answer.",
    "sources": [
      {
        "label": "Epic7DB Notos skills and Fribbels aggregate",
        "href": "https://epic7db.com/heroes/notos",
        "date": "2026-12-05"
      }
    ],
    "limits": "Skill text summarized from Epic7DB kit pages. Fribbels averages are community optimizer uploads, not Smilegate grades."
  },
  {
    "slug": "setsuka",
    "name": "Setsuka",
    "element": "Fire",
    "role": "Thief",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Horizontal Slash (S1)",
        "text": "Sword attack that absorbs some damage as Health; damage scales with max HP. Soulburn increases damage."
      },
      {
        "name": "Suppressed Desire (S2, Passive)",
        "text": "Raises all allies Evasion by 30% and counterattacks when another ally evades. When Fighting Spirit is full, grants Demon Blade Unleashed and triggers Blade Art Bewitching Blossom: spend Health to hit all enemies and gain Combat Readiness, scaling with lost Health."
      },
      {
        "name": "Rouge Aroma (S3)",
        "text": "Dispels all enemy buffs, then applies beguile and decreased Hit Chance for 2 turns. Ignores Effect Resistance versus targets with less max Health than Setsuka."
      }
    ],
    "gear": "Fribbels sample (2026-12-05): Immunity leads (about 53%), with Health and Penetration also common. Builds cluster around high Health, high Crit Chance and Crit Damage, and middling Speed. She is an HP-scaling bruiser and evasion enabler, not a pure Speed cleave unit. Gear for max HP first, then Crit, then enough Speed for your draft.",
    "foundry": "High Foundry priority if you pull her early: team-wide evasion plus strip and beguile give new accounts PvP and tough PvE tools that specialty healers cannot replace. Still finish a Wyvern path (Furious, Sigret, Alexa line) before dumping every charm into her.",
    "sources": [
      {
        "label": "Epic7DB Setsuka skills and Fribbels aggregate",
        "href": "https://epic7db.com/heroes/setsuka",
        "date": "2026-12-05"
      }
    ],
    "limits": "Passive spelling on Epic7DB shows Surpressed Desire. Community set rates change with the patch."
  },
  {
    "slug": "tenebria",
    "name": "Tenebria",
    "element": "Fire",
    "role": "Mage",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Dark Explosion (S1)",
        "text": "Explosion of dark energy with a high chance to Sleep the target for 1 turn. This skill does not trigger a Dual Attack."
      },
      {
        "name": "Welcome Dollhouse tools (S2)",
        "text": "RGB control kit piece used for sleep and Combat Readiness pressure in PvE and some PvP. Confirm the live skill panel for exact coefficients before spending Mola."
      },
      {
        "name": "Nightmare finisher (S3)",
        "text": "AoE nuke and control finisher on the RGB Fire kit. Use after Defense break or sleep setup when farming or clearing story walls."
      }
    ],
    "gear": "RGB Tenebria wants Effectiveness for Sleep landing, Speed to act before enemies cleanse, and enough Attack or Crit for S3 damage. Immunity or Speed sets are common community starting points. Do not copy Specter Tenebria (Dark) gear recipes onto this Fire kit.",
    "foundry": "Medium Foundry value: useful early sleep control for Adventure and some Abyss floors, but specialty Angelic Montmorancy and hunt units usually outrank her for first gear. Build after your farmer and cleanser if she is a favorite. She is not Specter Tenebria.",
    "sources": [
      {
        "label": "Epic7DB Tenebria",
        "href": "https://epic7db.com/heroes/tenebria",
        "date": "2026-12-05"
      }
    ],
    "limits": "S2 and S3 prose condensed from Epic7DB headings; open the client skill panel for exact coefficients."
  },
  {
    "slug": "luna",
    "name": "Luna",
    "element": "Ice",
    "role": "Warrior",
    "rarity": "5-star Limited",
    "skills": [
      {
        "name": "Infinity Slash (S1)",
        "text": "Stabs the target a random number of times. Skill cooldown decreases and damage rises with the number of attacks. Soulburn forces maximum hits."
      },
      {
        "name": "Dragon Knight's Will (S2, Passive)",
        "text": "Raises Critical Hit Chance and Critical Hit Resistance by 90%. At 50% Health or more, raises Attack by 90%; below 50% Health, raises Defense by 90%."
      },
      {
        "name": "Ragnar Spear (S3)",
        "text": "Spears the enemy with a 100% chance to decrease Defense for 2 turns, 50% Defense penetration, and bonus souls when the enemy is defeated."
      }
    ],
    "gear": "Fribbels averages for Luna skew Attack, Crit Chance, and Crit Damage with Speed or Penetration pairings. On Foundry she is also the Rank 70 join hero in official celebration notes \u2014 confirm the live STOVE Foundry notice. Build her as Ice PvE damage with Defense break on S3. She is not New Moon Luna.",
    "foundry": "Very high Foundry relevance: official Foundry celebration text highlights a Rank 70 Luna join. Level and gear her when you approach that milestone even if you already own another Ice DPS. Still clear daily summons and hunt foundations first.",
    "sources": [
      {
        "label": "Epic7DB Luna",
        "href": "https://epic7db.com/heroes/luna",
        "date": "2026-12-05"
      },
      {
        "label": "STOVE Foundry celebration (Rank 70 Luna \u2014 verify live)",
        "href": "https://page.onstove.com/epicseven/global/view/14571828",
        "date": "2026-10"
      }
    ],
    "limits": "Rank 70 reward windows move; confirm STOVE before treating Luna as a guaranteed mailbox join."
  },
  {
    "slug": "kayron",
    "name": "Kayron",
    "element": "Fire",
    "role": "Thief",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Void Slash (S1)",
        "text": "Sword hit with a chance to decrease Hit Chance; damage scales with lost Health. With a buff and not from Dual Attack, the skill becomes an all-enemy attack that skips Dual Attack."
      },
      {
        "name": "Exterminate (S2, Passive)",
        "text": "Signature immortality-style passive on the RGB kit that lets him survive a lethal pattern. Confirm the live client wording before theorycrafting exact thresholds."
      },
      {
        "name": "Void pressure (S3)",
        "text": "Finisher patterns that leverage a buffed state and lost-Health scaling. Pair with Attack buffs rather than pure Speed cleave gear."
      }
    ],
    "gear": "Kayron wants Attack, Crit, and enough Health to use lost-HP scaling without dying before the passive window. Counter or Immunity sets appear in community Guild War offense discussions. Epic7DB tags him as currently meta for Guild War offense \u2014 treat that as a dated community tag, not a letter grade.",
    "foundry": "Medium-high if pulled: strong Guild War and PvP threat once geared, but he does not replace Wyvern specialists. Gear him after Sigret, Furious, and Alexa-style hunt cores on a fresh Foundry account.",
    "sources": [
      {
        "label": "Epic7DB Kayron",
        "href": "https://epic7db.com/heroes/kayron",
        "date": "2026-12-05"
      }
    ],
    "limits": "Passive and S3 coefficients should be confirmed in-client."
  },
  {
    "slug": "sigret",
    "name": "Sigret",
    "element": "Ice",
    "role": "Warrior",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Sever (S1)",
        "text": "Scythe attack with chances to inflict two bleeding effects for 2 turns."
      },
      {
        "name": "Destructive Grace (S2)",
        "text": "Applies Defense break and bleed pressure used in Wyvern teams. Confirm live text for exact chances."
      },
      {
        "name": "Embrace of Death (S3)",
        "text": "Heavy single-target nuke that rewards stacked bleeds \u2014 the reason she leads many Wyvern Hell samples."
      }
    ],
    "gear": "Hunt-oriented: Effectiveness for bleeds and Defense break, Crit Chance and Crit Damage, Attack, and Speed suited to your Wyvern turn order. Crit or Speed sets are common starters. On-site Hideout samples historically show her among the most-used Wyvern Hell heroes.",
    "foundry": "Top-tier Foundry PvE build: Wyvern is the main gear engine. If you pull Sigret early, she jumps the queue ahead of vanity PvP units. Pair with Furious from Connections when possible.",
    "sources": [
      {
        "label": "Epic7DB Sigret",
        "href": "https://epic7db.com/heroes/sigret",
        "date": "2026-12-05"
      },
      {
        "label": "On-site Hideout Wyvern samples on tier-list",
        "href": "https://epicsevensteam.com/tier-list/#wyvern-hell",
        "date": "2026-11-13"
      }
    ],
    "limits": "Confirm exact S2 and S3 names in the client before Mola spending."
  },
  {
    "slug": "furious",
    "name": "Furious",
    "element": "Ice",
    "role": "Ranger",
    "rarity": "4-star RGB",
    "skills": [
      {
        "name": "Quickdraw (S1)",
        "text": "Dash shot with a chance to Burn for 2 turns."
      },
      {
        "name": "Sharpshooter (S2)",
        "text": "Defense break utility that makes him the classic Wyvern enabler."
      },
      {
        "name": "Finish Off (S3)",
        "text": "Follow-up pressure after burns and Defense break. Keep him alive so Sigret or Alexa can nuke."
      }
    ],
    "gear": "Effectiveness first so Defense break lands, then Speed to move before your DPS, then bulk. Hit or Speed sets are common. He is a Connections unit \u2014 cheaper to unlock than waiting on a 5-star banner.",
    "foundry": "Must-build on Foundry: Connections Furious is the cheapest reliable Wyvern Defense break for new Steam and Foundry accounts. Gear him before most RGB 5-star vanity pulls.",
    "sources": [
      {
        "label": "Epic7DB Furious",
        "href": "https://epic7db.com/heroes/furious",
        "date": "2026-12-05"
      }
    ],
    "limits": "Connections unlock path is official; gear breakpoints depend on your hunter composition."
  },
  {
    "slug": "angelic-montmorancy",
    "name": "Angelic Montmorancy",
    "element": "Ice",
    "role": "Soul Weaver",
    "rarity": "3-star Specialty Change",
    "skills": [
      {
        "name": "Sleep Sorcery (S1)",
        "text": "Water attack with a 75% chance to Sleep for 1 turn."
      },
      {
        "name": "Purification (S2)",
        "text": "Dispels one debuff from all allies and heals debuffed allies proportional to ally max Health."
      },
      {
        "name": "Earnest Prayer (S3)",
        "text": "Dispels two debuffs from an ally, heals, and grants Immunity for 2 turns. Soulburn applies the effect to all allies."
      }
    ],
    "gear": "Effect Resistance and Speed are the usual community priorities so she cleanses before deadly debuffs stick. Immunity set is a common endgame target. Specialty Change from Montmorancy uses stigma and catalysts, not Covenant pity.",
    "foundry": "Highest early Foundry support priority after you can Specialty Change her: cleanse plus Immunity carries Adventure, Abyss, and early PvP. Do this before gearing random RGB 5-star supports.",
    "sources": [
      {
        "label": "Epic7DB Angelic Montmorancy",
        "href": "https://epic7db.com/heroes/angelic-montmorancy",
        "date": "2026-12-05"
      }
    ],
    "limits": "Specialty Change materials and quests are account-progress gated."
  },
  {
    "slug": "arbiter-vildred",
    "name": "Arbiter Vildred",
    "element": "Dark",
    "role": "Thief",
    "rarity": "5-star Moonlight",
    "skills": [
      {
        "name": "Sweep (S1)",
        "text": "Hits two enemies with a chance to decrease Combat Readiness."
      },
      {
        "name": "Dark Contract (S2, Passive)",
        "text": "On lethal damage: regenerate to full Health, raise Combat Readiness by 100%, refill Focus, and reset Dark Blade cooldown."
      },
      {
        "name": "Dark Blade (S3)",
        "text": "Attacks all enemies and decreases Hit Chance. Consumes full Focus for more damage. Cooldown does not occur when an enemy is defeated."
      }
    ],
    "gear": "Attack, Crit, and Speed cleave stats. Destruction or Critical sets are common community cleave builds. Epic7DB often tags him for Guild War offense and defense \u2014 treat tags as dated.",
    "foundry": "Strong if obtained via Moonlight Blessing or pulls, but do not stall Wyvern gear waiting for him. Once owned, he accelerates Adventure farming and some Guild War offense.",
    "sources": [
      {
        "label": "Epic7DB Arbiter Vildred",
        "href": "https://epic7db.com/heroes/arbiter-vildred",
        "date": "2026-12-05"
      }
    ],
    "limits": "Moonlight Blessing availability is promotional; verify current free ML selectors on STOVE."
  },
  {
    "slug": "specter-tenebria",
    "name": "Specter Tenebria",
    "element": "Dark",
    "role": "Mage",
    "rarity": "5-star Moonlight",
    "skills": [
      {
        "name": "Poison Blast (S1)",
        "text": "Poison explosion with a chance to Poison for 2 turns. Cannot be countered. Hits two enemies when Endless Nightmare is on cooldown. Soulburn grants an extra turn."
      },
      {
        "name": "Endless Nightmare (S2)",
        "text": "Core multi-hit kit piece for PvP and long PvE. Confirm live coefficients in the client."
      },
      {
        "name": "Thanatos-style finisher (S3)",
        "text": "Finisher that rewards poison stacks and turn advantage. Confirm the live skill name and numbers before investing Mola."
      }
    ],
    "gear": "Attack, Crit Chance, Crit Damage, Speed, and enough Effectiveness for poisons. Penetration or Speed sets appear often in community PvP samples. Do not confuse with RGB Fire Tenebria gear.",
    "foundry": "High skill-ceiling Moonlight unit: excellent later, expensive early. On Foundry, secure hunt and cleanse cores first. If Moonlight Blessing offers her and you already have basics, she is a strong pick for Abyss and PvP.",
    "sources": [
      {
        "label": "Epic7DB Specter Tenebria",
        "href": "https://epic7db.com/heroes/specter-tenebria",
        "date": "2026-12-05"
      }
    ],
    "limits": "S2 and S3 names condensed; verify in-client before Mola."
  },
  {
    "slug": "tamarinne",
    "name": "Tamarinne",
    "element": "Fire",
    "role": "Soul Weaver",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Smile (S1)",
        "text": "Basic support attack that feeds her idol and Combat Readiness kit."
      },
      {
        "name": "Play Panther Magic Lamp (S2)",
        "text": "Form-swap, Combat Readiness, and cleanse patterns that make her a premier PvE healer."
      },
      {
        "name": "Finale (S3)",
        "text": "Team Combat Readiness and heal finale used in Wyvern and Abyss samples cited on this site."
      }
    ],
    "gear": "Speed and Effect Resistance. Immunity or Speed sets. She upgrades early healers (Aither or Angelic Montmorancy) when owned. On-site hero-builds notes cite her in dated Wyvern and Banshee samples.",
    "foundry": "Build when owned \u2014 she is a long-term PvE staple \u2014 but do not reroll endlessly for her on Foundry. Specialty Montmorancy covers the early game.",
    "sources": [
      {
        "label": "Epic7DB Tamarinne",
        "href": "https://epic7db.com/heroes/tamarinne",
        "date": "2026-12-05"
      },
      {
        "label": "On-site hero builds library",
        "href": "https://epicsevensteam.com/hero-builds/",
        "date": "2026-11-26"
      }
    ],
    "limits": "Skill names follow common EN client strings; open the panel for exact numbers."
  },
  {
    "slug": "brieg",
    "name": "Brieg",
    "element": "Fire",
    "role": "Knight",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Preceding Duty (S1)",
        "text": "Tank hit that supports his barrier and mitigation kit."
      },
      {
        "name": "Unbreakable Will (S2)",
        "text": "Mitigation and barrier tools used in Brutal Pherus expedition samples."
      },
      {
        "name": "Knight of the Blue Lantern (S3)",
        "text": "Team protection finisher. Epic7DB lists him heavily in Brutal Pherus expedition success samples."
      }
    ],
    "gear": "Health, Defense, and Effect Resistance. Immunity or Health sets. He is a Fire knight built for expedition and PvE walls, not for Speed cleave Arena.",
    "foundry": "High PvE value when pulled: Epic7DB shows strong Brutal Pherus presence. Still secondary to Wyvern unlocks on day-one Foundry. Gear after hunt enablers if expedition is your bottleneck.",
    "sources": [
      {
        "label": "Epic7DB Brieg",
        "href": "https://epic7db.com/heroes/brieg",
        "date": "2026-12-05"
      }
    ],
    "limits": "Expedition rank tags are community success samples, not official Smilegate grades."
  },
  {
    "slug": "falconer-kluri",
    "name": "Falconer Kluri",
    "element": "Earth",
    "role": "Knight",
    "rarity": "3-star Specialty Change",
    "skills": [
      {
        "name": "Flurry (S1)",
        "text": "Basic attack that feeds Combat Readiness and dual-attack style utility."
      },
      {
        "name": "Ready to Raid (S2)",
        "text": "Defense break and Combat Readiness push tools that made Falconer Kluri a budget PvE staple."
      },
      {
        "name": "Ram (S3)",
        "text": "Party Combat Readiness and Defense break finisher \u2014 the reason she enables early hunt comps."
      }
    ],
    "gear": "Effectiveness and Speed first so Defense break lands; bulk second. Hit or Speed sets. Specialty Change from Kluri is a cheap stigma path.",
    "foundry": "Essential budget Foundry unit: Specialty Change Falconer Kluri is historically one of the best early Defense-break and Combat Readiness knights for players without 5-star enablers. Prioritize Specialty Change materials early.",
    "sources": [
      {
        "label": "Epic7DB Falconer Kluri",
        "href": "https://epic7db.com/heroes/falconer-kluri",
        "date": "2026-12-05"
      }
    ],
    "limits": "Exact Specialty Change quest list is in-client."
  },
  {
    "slug": "seaside-bellona",
    "name": "Seaside Bellona",
    "element": "Light",
    "role": "Ranger",
    "rarity": "5-star Limited",
    "skills": [
      {
        "name": "Wave Crash (S1)",
        "text": "Hits that build her dual-attack and target focus patterns."
      },
      {
        "name": "Beach Party (S2)",
        "text": "AoE Defense break staple for PvE and some PvP."
      },
      {
        "name": "Seashell Bomb (S3)",
        "text": "Extra turn and AoE pressure that rewards dual attacks."
      }
    ],
    "gear": "Effectiveness, Speed, and Crit. Speed or Hit sets. Limited banner unit \u2014 do not assume Foundry gives a free copy.",
    "foundry": "Excellent if owned for AoE Defense break, but Foundry players should not spend every bookmark chasing a limited while Wyvern is unfinished. Use Furious or Falconer Kluri first.",
    "sources": [
      {
        "label": "Epic7DB Seaside Bellona",
        "href": "https://epic7db.com/heroes/seaside-bellona",
        "date": "2026-12-05"
      }
    ],
    "limits": "Limited availability; confirm current banners on STOVE."
  },
  {
    "slug": "vildred",
    "name": "Vildred",
    "element": "Earth",
    "role": "Thief",
    "rarity": "5-star RGB",
    "skills": [
      {
        "name": "Sweep (S1)",
        "text": "Hits two enemies; damage scales with Speed."
      },
      {
        "name": "Dancing Blade (S2, Passive)",
        "text": "When an enemy is defeated by Sweep or Blade Ascent: raise Attack and trigger an all-enemy swordstorm."
      },
      {
        "name": "Blade Ascent (S3)",
        "text": "Attacks all enemies with Speed scaling. Soulburn increases damage."
      }
    ],
    "gear": "Speed and Attack first because damage scales with Speed, then Crit. Speed or Destruction sets. Classic Adventure farmer.",
    "foundry": "High early Foundry farmer value if pulled or obtained from side story rate-ups. Speeds up leveling fodder and catalysts. Still pair with a real Wyvern team rather than forcing him into every hunt.",
    "sources": [
      {
        "label": "Epic7DB Vildred",
        "href": "https://epic7db.com/heroes/vildred",
        "date": "2026-12-05"
      }
    ],
    "limits": "Side-story drop-rate banners are time-limited; verify STOVE event list."
  }
] as const;

export function getHeroPage(slug: string): HeroPage | undefined {
  return HERO_PAGES.find((h) => h.slug === slug);
}

export const HERO_PAGE_SLUGS: readonly string[] = HERO_PAGES.map((h) => h.slug);
