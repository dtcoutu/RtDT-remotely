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
      name: "innovative",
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
      name: "clever",
      type: "virtue",
      description: "Battlements give you +2 Wild Advantages (instead of +1).",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "wily",
      type: "virtue",
      description: "Battlements give you Advantages when you Quest (in addition to when you Battle).",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "tactical",
      type: "virtue",
      description:
        "While on a battlement, you can Battle a foe on an adjacent space. (Terrain advantages use the space you are on.)",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "exalted",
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
      name: "baleful",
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
      name: "veteran",
      type: "virtue",
      description: "+1 Wild Advantage when you Battle",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "inspiring",
      type: "virtue",
      description:
        'After you Reinforce, also gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "callous",
      type: "virtue",
      description:
        'After you Battle, if you lost at least 10 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />, gain a treasure from the market.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "relentless",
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
      name: "astute",
      type: "virtue",
      description: "After you reinforce, spend a gear to upgrade another gear.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "ingenious",
      type: "virtue",
      description: "You can have a duplicate gear if one of them is upgraded",
      permanent: true,
      system: {
        duplicateUpgradedGear: true,
      },
    },
    {
      id: "additional-virtue-1",
      name: "sprocket's condenser",
      type: "virtue",
      description:
        'When you spend a gear gain 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> or 1 potion.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "sprocket's manifold",
      type: "virtue",
      description: "After you Battle or Quest, gain a gear and upgrade it for free.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "sprocket's resonator",
      type: "virtue",
      description:
        'At the start of your turn, gain 2 <img src=" / icons / warrior.png" title="warrior" alt="warrior" width="22" height="22" /> for each upgraded gear you have.',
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
      name: "inventive",
      type: "virtue",
      description: "When you Battle, gain all advantages in the treasure market.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "joyful",
      type: "virtue",
      description: "When you roll the haggle die, ignore Bazaar Closed.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "calculating",
      type: "virtue",
      description:
        'You may ignore <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> and <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> losses on <b>critical hit</b> battle cards.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "fortuitous",
      type: "virtue",
      description: "After you roll the haggle die, you may reroll once and take either result.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "opportunistic",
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
      name: "centered",
      type: "virtue",
      description:
        'Your virtues cost only 4 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "studied",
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
      name: "illuminated",
      type: "virtue",
      description: "You make lock this virtue to gain +1 Wild Advantage for each virtue you have (including this one).",
      permanent: false,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-2",
      name: "long-strider",
      type: "virtue",
      description: "After you Reinforce, move up to 1 space for each virtue you have.",
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "temperate",
      type: "virtue",
      description:
        'Prevent up to 1 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> loss per battle card for each virtue you have.',
      permanent: false,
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
      name: "commanding",
      type: "virtue",
      description: "You can take your heroic action as if you were in the Brinewraith's space.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "seasoned",
      type: "virtue",
      description: "+1 Wild Advantage when you Battle on or adjacent to a river or lake space",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "accursed",
      type: "virtue",
      description: "Once per turn, remove all skulls from a space the Brinewraith enters.",
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "marauding",
      type: "virtue",
      description:
        'After you take your Banner action, gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />, 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />, 1 gear, or 1 potion.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "ruthless",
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
      name: "spiritreaver",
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
      name: "skullweaver",
      type: "virtue",
      description:
        "When a skull emerges in your home kingdom, you can place it on any building with 2 or fewer skulls in any kingdom.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "sinbearer",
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
      name: "shadowspinner",
      type: "virtue",
      description: "+1 Wild Advantage for each building with skulls on or adjacent to your space.",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-3",
      name: "soulreaper",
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
  vitures: [
    {
      id: "base-virtue-1",
      name: "mesmerizing",
      type: "virtue",
      description: "You may spend your moves to move foes in your current kingdom.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "empowered",
      type: "virtue",
      description: "+1 Wild Advantage to your champion terrain",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-1",
      name: "attuned",
      type: "virtue",
      description:
        'When you Reinforce in your champion terrain, spend 2 less <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "gregarious",
      type: "virtue",
      description:
        'If you end your turn in your champion terrain, gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> and 1 potion.',
      permanent: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "mystical",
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
      name: "arcane",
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
      name: "generous",
      type: "virtue",
      description: "After you Cleanse, remove 1 skull from any building.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "infused",
      type: "virtue",
      description: "At the start of your turn, remove 1 skull from a building in your home kingdom.",
      active: false,
      system: {
        endOfTurn: true,
      },
    },
    {
      id: "additional-virtue-2",
      name: "blessed",
      type: "virtue",
      description:
        'Spend 1 spirit to prevent up to 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> losses from a battle card or dungeon room.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "anointed",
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
      name: "perceptive",
      type: "virtue",
      description: "+1 Wild Advantage vs. your quarry",
      permanent: true,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "base-virtue-2",
      name: "guarded",
      type: "virtue",
      description:
        'Prevent up to 3 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> losses per battle card when you Battle your quarry.',
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "inspiring",
      type: "virtue",
      description: "When you defeat your quarry, remove all skulls on or adjacent to your space.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "instinctive",
      type: "virtue",
      description: "You may remove your quarry token to ignore your quarry during its strike event.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "keen-eyed",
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
      name: "well versed",
      type: "virtue",
      description: "If you remove a skull with your Banner action, gain a blessing.",
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "pious",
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
      name: "bounteous",
      type: "virtue",
      description: "Once per turn, when you cast a spell, gain the top card of the treasure deck.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "exalted",
      type: "virtue",
      description: "You can prepare invocations.",
      active: false,
      system: {
        spells: "invocation",
      },
    },
    {
      id: "additional-virtue-3",
      name: "zealous",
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
      name: "precise",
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
      name: "prepared",
      type: "virtue",
      description:
        'When you reinforce at a bazaar, spend 1 less <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> to gain a treasure.',
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "crafty",
      type: "virtue",
      description: "When you spend a potion, double the number on it.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "lucky",
      type: "virtue",
      description: "When you spend (not lose) a treasure, gain the top card of the treasure deck.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "inventive",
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
      name: "alert",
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
      name: "swift",
      type: "virtue",
      description: "Your base move is 4.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "fortunate",
      type: "virtue",
      description: "You may Reinforce twice per turn at the same building.",
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-2",
      name: "resourceful",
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
      name: "unseen",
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
      name: "ascetic",
      type: "virtue",
      description:
        'Gain 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> for each battle card you spend no Advantages on.',
      permanent: true,
      system: {},
    },
    {
      id: "base-virtue-2",
      name: "iron-willed",
      type: "virtue",
      description: "You can have an additional corruption. Start the game with 1 random corruption.",
      permanent: true,
      system: {},
    },
    {
      id: "additional-virtue-1",
      name: "emboldened",
      type: "virtue",
      description: "+1 Wild Advantage for each corruption you have",
      active: false,
      system: {
        advantage: "Wild",
      },
    },
    {
      id: "additional-virtue-2",
      name: "resolute",
      type: "virtue",
      description:
        'When you Reinforce, spend 1 less <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> for each corruption you have.',
      active: false,
      system: {},
    },
    {
      id: "additional-virtue-3",
      name: "steeled",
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
  devious_swindler,
  haunted_recluse,
  orphaned_scion,
  relic_hunter,
  relentless_warden,
  reverent_astromancer,
  spymaster,
  undaunted_ageis,
];
