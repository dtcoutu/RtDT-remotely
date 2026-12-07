export const GEAR = [
  {
    id: "blessed_sceptres",
    name: "Blessed Sceptres",
    type: "gear",
    description: "After your Reinforce remove 1 skull from the building on your space.",
  },
  {
    id: "brass_talismans",
    name: "Brass Talismans",
    type: "gear",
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
    description:
      'Prevent up to 2 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="18" height="18" /> losses per battle card',
  },
  {
    id: "longswords",
    name: "Longswords",
    type: "gear",
    description: "+1 MELEE Advantage",
    system: {
      advantage: "MELEE",
      amount: 1,
    },
  },
  {
    id: "trusted_maps",
    name: "Trusted Maps",
    type: "gear",
    description: "Your base move is +1.",
  },
];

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
