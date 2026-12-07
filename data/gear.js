export const GEAR = [
  {
    id: "blessed_sceptres",
    name: "Blessed Sceptres",
    type: "gear",
    expansion: "base",
    description: "After your Reinforce remove 1 skull from the building on your space.",
  },
  {
    id: "brass_talismans",
    name: "Brass Talismans",
    type: "gear",
    expansion: "base",
    description: "+1 MAGIC Advantage",
    system: {
      advantage: "MAGIC",
      amount: 1,
    },
  },
  {
    id: "dusky_cloaks",
    name: "Dusky Cloaks",
    type: "gear",
    expansion: "base",
    description: "+1 STEALTH Advantage",
    system: {
      advantage: "STEALTH",
      amount: 1,
    },
  },
  {
    id: "leather_armor",
    name: "Leather Armor",
    type: "gear",
    expansion: "base",
    description:
      'Prevent up to 2 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="18" height="18" /> losses per battle card',
  },
  {
    id: "longswords",
    name: "Longswords",
    type: "gear",
    expansion: "base",
    description: "+1 MELEE Advantage",
    system: {
      advantage: "MELEE",
      amount: 1,
    },
  },
  {
    id: "trusted_maps",
    name: "Trusted Maps",
    expansion: "base",
    type: "gear",
    description: "Your base move is +1.",
  },
  {
    id: "aqua_vitae",
    name: "Aqua Vitae",
    expansion: "expeditions",
    type: "gear",
    description: "After you Cleanse, move up to 2 spaces.",
  },
  {
    id: "fell_snares",
    name: "Fell Snares",
    expansion: "expeditions",
    type: "gear",
    description: "+1 BEAST Advantage",
    system: {
      advantage: "BEAST",
      amount: 1,
    },
  },
  {
    id: "fulgent_relics",
    name: "Fulgent Relics",
    expansion: "expeditions",
    type: "gear",
    description: "+1 UNDEAD Advantage",
    system: {
      advantage: "UNDEAD",
      amount: 1,
    },
  },
  {
    id: "gilded_alembic",
    name: "Gilded Alembic",
    expansion: "expeditions",
    type: "gear",
    description:
      'After you Quest gain 1 potion and 3 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />',
  },
  {
    id: "reinforced_staves",
    name: "Reinforced Staves",
    expansion: "expeditions",
    type: "gear",
    description: "+1 HUMANOID Advantage",
    system: {
      advantage: "HUMANOID",
      amount: 1,
    },
  },
  {
    id: "rugged_garb",
    name: "Rugged Garb",
    expansion: "expeditions",
    type: "gear",
    description:
      'Prevent 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> loss per Battle or Quest action',
  },
];

// The gear used when new gear isn't included.
export const BASE_GEAR_IDS = GEAR.filter((gear) => gear.expansion === "base").map((gear) => gear.id);

export const GEAR_UPGRADES = [
  {
    id: "autodistiller",
    name: "Autodistiller",
    description: "When you defeat a foe, gain 1 potion.",
    system: {},
  },
  {
    id: "dryadic-girding",
    name: "Dryadic Girding",
    description: "If you start your turn in a non-building space, your base move is +1.",
    system: {},
  },
  {
    id: "morphic-runes",
    name: "Morphic Runes",
    description:
      'Spend this gear to gain 2 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
    system: {},
  },
  {
    id: "quicksilver-core",
    name: "Quicksilver Core",
    description: "You may count this gear as any item type.",
    system: {},
  },
  {
    id: "shineguide",
    name: "Shineguide",
    description: "+1 Wild Advantage when you Quest",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "songsteel-chasing",
    name: "Songsteel Chasing",
    description: "Spending this gear to gain +2 Wild Advantages in Battle",
    system: {
      advantage: "Wild",
    },
  },
];
