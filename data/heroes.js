const archwright = {
  id: "archwright",
  name: "Archwright",
  color: "gold",
  summary: "Controls banners that provide anyone in the same space as then Advantage.",
  expansion: "alliances",
  banner: "Place a battlement on any space or move a battlement up to 2 spaces.",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Innovative",
      type: "virtue",
      description: "+1 BEAST Advantage",
      permanent: true,
      system: {
        advantage: "BEAST",
        amount: 1,
      },
    },
    {
      id: "base-virtue-2",
      name: "Clever",
      type: "virtue",
      description: "Battlements give you +2 Wild Advantages (instead of +1).",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "Wily",
      type: "virtue",
      description: "Battlements give you Advantages when you Quest (in addition to when you Battle).",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Tactical",
      type: "virtue",
      description:
        "While on a battlement, you can Battle a foe on an adjacent space. (Terrain advantages use the space you are on.)",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Exalted",
      type: "virtue",
      description: "While on a battlement, you may Cleanse to remove skulls from all adjacent buildings.",
      active: false,
      system: {},
    },
  ],
};

const brutal_warlord = {
  id: "brutal-warlord",
  name: "Brutal Warlord",
  color: "crimson",
  summary: "Recruits warriors and is good at Battles.",
  expansion: "base",
  banner: 'Gain 5 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />',
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Baleful",
      type: "virtue",
      description: "+1 MELEE Advantage",
      permanent: true,
      system: {
        advantage: "MELEE",
        amount: 1,
      },
    },
    {
      id: "base-virtue-2",
      name: "Veteran",
      type: "virtue",
      description: "+1 Wild Advantage when you Battle",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "Inspiring",
      type: "virtue",
      description:
        'After you Reinforce, also gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Callous",
      type: "virtue",
      description:
        'After you Battle, if you lost at least 10 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />, gain a treasure from the market.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Relentless",
      type: "virtue",
      description: "If you double your move, gain +1 Wild Advantage",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
  ],
};

const clever_tinkerer = {
  id: "clever-tinkerer",
  name: "Clever Tinkerer",
  color: "gray",
  summary: "Works with gear and can improve them.",
  expansion: "expeditions",
  banner: "Gain 1 gear",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Astute",
      type: "virtue",
      description: "After you reinforce, spend a gear to upgrade another gear.",
      permanent: true,
      system: {
        upgradeGear: true,
      },
    },
    {
      id: "base-virtue-2",
      name: "Ingenious",
      type: "virtue",
      description: "You can have a duplicate gear if one of them is upgraded",
      permanent: true,
      system: {
        duplicateUpgradedGear: true,
      },
    },
    {
      id: "additional-virtue-1",
      name: "Sprocket's Condenser",
      type: "virtue",
      description:
        'When you spend a gear gain 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> or 1 potion.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Sprocket's Manifold",
      type: "virtue",
      description: "After you Battle or Quest, gain a gear and upgrade it for free.",
      active: false,
      system: {
        upgradeGear: true,
      },
    },
    {
      id: "additional-virtue-3",
      name: "Sprocket's Resonator",
      type: "virtue",
      description:
        'At the start of your turn, gain 2 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> for each upgraded gear you have.',
      active: false,
      system: {},
    },
  ],
};

const devious_swindler = {
  id: "devious-swindler",
  name: "Devious Swindler",
  color: "coral",
  summary: "Leans on luck with the haggle die and gaining Advantages from treasure cards in the market.",
  expansion: "covenant",
  banner: "Roll the haggle die and gain the result",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Inventive",
      type: "virtue",
      description: "When you Battle, gain all advantages in the treasure market.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "Joyful",
      type: "virtue",
      description: "When you roll the haggle die, ignore Bazaar Closed.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Calculating",
      type: "virtue",
      description:
        'You may ignore <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> and <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> losses on <b>critical hit</b> battle cards.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Fortuitous",
      type: "virtue",
      description: "After you roll the haggle die, you may reroll once and take either result.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Opportunistic",
      type: "virtue",
      description: "When any player gains a treasure from the treasure market, you gain a blessing.",
      active: false,
      system: {},
    },
  ],
};

const enlightened_ascetic = {
  id: "enlightened-ascetic",
  name: "Enlightened Ascetic",
  color: "violet",
  summary: "Has more available vitures that applify abilities, but avoids Treasures.",
  expansion: "expeditions",
  banner: "Remove a skull up to a number of spaces away from you equal to how many virtues you have.",
  move: 3,
  warrior: 0,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Centered",
      type: "virtue",
      description:
        'Your virtues cost only 4 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "Studied",
      type: "virtue",
      description: "+1 HUMANOID Advantage",
      permanent: true,
      system: {
        advantage: "HUMANOID",
        amount: 1,
      },
    },
    {
      id: "additional-virtue-1",
      name: "Illuminated",
      type: "virtue",
      description: "You make lock this virtue to gain +1 Wild Advantage for each virtue you have (including this one).",
      permanent: false,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-2",
      name: "Long-strider",
      type: "virtue",
      description: "After you Reinforce, move up to 1 space for each virtue you have.",
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Temperate",
      type: "virtue",
      description:
        'Prevent up to 1 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> loss per battle card for each virtue you have.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-4",
      name: "Alternate Virtue",
      type: "virtue",
      description: "Choose an alternate virtue during setup.",
      placeholder: true,
      system: {},
    },
    {
      id: "additional-virtue-5",
      name: "Alternate Virtue",
      type: "virtue",
      description: "Choose an alternate virtue during setup.",
      placeholder: true,
      system: {},
    },
  ],
};

const grizzled_mariner = {
  id: "grizzled_mariner",
  name: "Grizzled Mariner",
  color: "seagreen",
  summary: "Has a companion ship that they can act through.",
  expansion: "expeditions",
  banner: "Move the Brinewraith up to 3 spaces",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Commanding",
      type: "virtue",
      description: "You can take your heroic action as if you were in the Brinewraith's space.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "Seasoned",
      type: "virtue",
      description: "+1 Wild Advantage when you Battle on or adjacent to a river or lake space",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "Accursed",
      type: "virtue",
      description: "Once per turn, remove all skulls from a space the Brinewraith enters.",
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Marauding",
      type: "virtue",
      description:
        'After you take your Banner action, gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />, 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />, 1 gear, or 1 potion.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Ruthless",
      type: "virtue",
      description: "+1 Wild Advantage and +1 UNDEAD Advantage when you use your Commanding virtue",
      permanent: false,
      system: {
        advantages: [{ advantage: "Wild" }, { advantage: "UNDEAD" }],
      },
    },
  ],
};

const haunted_recluse = {
  id: "haunted-recluse",
  name: "Haunted Recluse",
  color: "indigo",
  summary: "Moves skulls and can gain Advantages from buildings with skulls on them.",
  expansion: "alliances",
  banner: "Move 1 skull from any building to any other building with 2 or fewer skulls",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Spiritreaver",
      type: "virtue",
      description: "+1 UNDEAD Advantage",
      permanent: true,
      system: {
        advantage: "UNDEAD",
        amount: 1,
      },
    },
    {
      id: "base-virtue-2",
      name: "Skullweaver",
      type: "virtue",
      description:
        "When a skull emerges in your home kingdom, you can place it on any building with 2 or fewer skulls in any kingdom.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Sinbearer",
      type: "virtue",
      description:
        'At the end of the month, you can spend 12 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> to remove all skulls from your current kingdom.',
      active: false,
      system: {
        endOfMonth: true,
      },
    },
    {
      id: "additional-virtue-2",
      name: "Shadowspinner",
      type: "virtue",
      description: "+1 Wild Advantage for each building with skulls on or adjacent to your space.",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-3",
      name: "Soulreaper",
      type: "virtue",
      description:
        'Prevent up to 2 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> losses per battle card for each skull on or adjacent to your space.',
      active: false,
      system: {},
    },
  ],
};

const jocular_druid = {
  id: "jocular-druid",
  name: "Jocular Druid",
  color: "sienna",
  summary: "Has a strong connection to their champion terrain.",
  expansion: "expeditions",
  banner: "Change your space to any terrain type until the end of your turn",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Mesmerizing",
      type: "virtue",
      description: "You may spend your moves to move foes in your current kingdom.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "Empowered",
      type: "virtue",
      description: "+1 Wild Advantage to your champion terrain",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "Attuned",
      type: "virtue",
      description:
        'When you Reinforce in your champion terrain, spend 2 less <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Gregarious",
      type: "virtue",
      description:
        'If you end your turn in your champion terrain, gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> and 1 potion.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Mystical",
      type: "virtue",
      description:
        "After you take a heroic action in your champion terrain, place yourself in any space with your champion terrain.",
      permanent: false,
      system: {},
    },
  ],
};

const orphaned_scion = {
  id: "orphaned-scion",
  name: "Orphaned Scion",
  color: "darkgreen",
  summary: "Good at removing skulls from buildings.",
  expansion: "base",
  banner: 'Gain 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />',
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Arcane",
      type: "virtue",
      description: "+1 MAGIC Advantage",
      permanent: true,
      system: {
        advantage: "MAGIC",
        amount: 1,
      },
    },
    {
      id: "base-virtue-2",
      name: "Generous",
      type: "virtue",
      description: "After you Cleanse, remove 1 skull from any building.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Infused",
      type: "virtue",
      description: "At the start of your turn, remove 1 skull from a building in your home kingdom.",
      active: false,
      system: {
        endOfTurn: true,
      },
    },
    {
      id: "additional-virtue-2",
      name: "Blessed",
      type: "virtue",
      description:
        'Spend 1 spirit to prevent up to 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> losses from a battle card or dungeon room.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Anointed",
      type: "virtue",
      description: "+1 Wild Advantage for each building with no skulls on or adjacent to your space.",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
  ],
};

const relentless_warden = {
  id: "relentless-warden",
  name: "Relentless Warden",
  color: "greenyellow",
  summary: "Has a quarry token they place on a foe which makes them better at Battling them.",
  expansion: "covenant",
  banner: "If your quarry token is not on a foe, place it on a foe. Otherwise, move your quarry up to 2 spaces.",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Perceptive",
      type: "virtue",
      description: "+1 Wild Advantage vs. your quarry",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "base-virtue-2",
      name: "Guarded",
      type: "virtue",
      description:
        'Prevent up to 3 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> losses per battle card when you Battle your quarry.',
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Inspiring",
      type: "virtue",
      description: "When you defeat your quarry, remove all skulls on or adjacent to your space.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Instinctive",
      type: "virtue",
      description: "You may remove your quarry token to ignore your quarry during its strike event.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Keen-eyed",
      type: "virtue",
      description: "+2 Wild Advantages vs. your quarry",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
  ],
};

const reverent_astromancer = {
  id: "reverent-astromancer",
  name: "Reverent Astromancer",
  color: "aquamarine",
  summary: "Gains potions and have benefits in using them and at gaining treasure.",
  expansion: "covenant",
  banner: "Remove a skull on or adjacent to your space",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Well Versed",
      type: "virtue",
      description: "If you remove a skull with your Banner action, gain a blessing.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "Pious",
      type: "virtue",
      description: "At the start of each month, prepare spells equal to the month number.",
      permanent: true,
      system: {
        endOfMonth: true,
        spells: "spell",
      },
    },
    {
      id: "additional-virtue-1",
      name: "Bounteous",
      type: "virtue",
      description: "Once per turn, when you cast a spell, gain the top card of the treasure deck.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Exalted",
      type: "virtue",
      description: "You can prepare invocations.",
      active: false,
      system: {
        spells: "invocation",
      },
    },
    {
      id: "additional-virtue-3",
      name: "Zealous",
      type: "virtue",
      description: "Whenever you cast a spell gain a blessing.",
      active: false,
      system: {},
    },
  ],
};

const relic_hunter = {
  id: "relic-hunter",
  name: "Relic Hunter",
  color: "darkblue",
  summary: "Casts spells with some skull cleaning as well.",
  expansion: "base",
  banner: "Gain 1 potion",
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Precise",
      type: "virtue",
      description: "+1 HUMANOID Advantage",
      permanent: true,
      system: {
        advantage: "HUMANOID",
        amount: 1,
      },
    },
    {
      id: "base-virtue-2",
      name: "Prepared",
      type: "virtue",
      description:
        'When you reinforce at a bazaar, spend 1 less <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> to gain a treasure.',
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Crafty",
      type: "virtue",
      description: "When you spend a potion, double the number on it.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Lucky",
      type: "virtue",
      description: "When you spend (not lose) a treasure, gain the top card of the treasure deck.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Inventive",
      type: "virtue",
      description: "Spend 4 potions to remove a foe from your space.",
      active: false,
      system: {},
    },
  ],
};

const spymaster = {
  id: "spymaster",
  name: "Spymaster",
  color: "ivory",
  summary: "Fast movement and can double up on reinforcements.",
  expansion: "base",
  banner: "Place your hero on any space in your current kingdom",
  move: 4,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Alert",
      type: "virtue",
      description: "+1 STEALTH Advantage",
      permanent: true,
      system: {
        advantage: "STEALTH",
        amount: 1,
      },
    },
    {
      id: "base-virtue-2",
      name: "Swift",
      type: "virtue",
      description: "Your base move is 4.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Fortunate",
      type: "virtue",
      description: "You may Reinforce twice per turn at the same building.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "Resourceful",
      type: "virtue",
      description:
        'At the end of each month, gain 15 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />.',
      active: false,
      system: {
        endOfMonth: true,
      },
    },
    {
      id: "additional-virtue-3",
      name: "Unseen",
      type: "virtue",
      description:
        'When you complete a monthly quest, you may remove a foe instead of gaining <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
      active: false,
      system: {},
    },
  ],
};

const undaunted_ageis = {
  id: "undaunted_ageis",
  name: "Undaunted Ageis",
  color: "saddlebrown",
  summary: "Can have three (instead of two) corruptions and gains benefits based on how many they have.",
  expansion: "covenant",
  banner:
    'For each corruption you have, gain 3 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />. You may spend 10 Warrior to remove one of your corruptions.',
  move: 3,
  warrior: 7,
  spirit: 1,
  virtues: [
    {
      id: "base-virtue-1",
      name: "Ascetic",
      type: "virtue",
      description:
        'Gain 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> for each battle card you spend no Advantages on.',
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "Iron-willed",
      type: "virtue",
      description: "You can have an additional corruption. Start the game with 1 random corruption.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "Emboldened",
      type: "virtue",
      description: "+1 Wild Advantage for each corruption you have",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-2",
      name: "Resolute",
      type: "virtue",
      description:
        'When you Reinforce, spend 1 less <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> for each corruption you have.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "Steeled",
      type: "virtue",
      description:
        'Once per turn, if another hero would gain a corruption, you may gain it instead and gain 2 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
      active: false,
      system: {},
    },
  ],
};

export const HEROES = [
  archwright,
  brutal_warlord,
  clever_tinkerer,
  devious_swindler,
  enlightened_ascetic,
  grizzled_mariner,
  haunted_recluse,
  jocular_druid,
  orphaned_scion,
  relic_hunter,
  relentless_warden,
  reverent_astromancer,
  spymaster,
  undaunted_ageis,
];
