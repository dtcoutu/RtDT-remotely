// Selector value for explicitly keeping a slot's default virtue. An empty value
// means no choice has been made yet.
export const DEFAULT_VIRTUE_CHOICE = "default";

export const ALTERNATE_CHAMPION_VIRTUES = [
  {
    id: "champion-of-highlands",
    name: "Champion of Highlands",
    type: "champion",
    description: "+1 Wild Advantage in hills and mountains",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "champion-of-lowlands",
    name: "Champion of Lowlands",
    type: "champion",
    description: "+1 Wild Advantage in deserts and forests",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "champion-of-outlands",
    name: "Champion of Outlands",
    type: "champion",
    description: "+2 Wild Advantages in the outer ring",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "champion-of-waterways",
    name: "Champion of Waterways",
    type: "champion",
    description: "+1 Wild Advantage adjacent to a river",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "beloved-champion",
    name: "Beloved Champion",
    type: "champion",
    description: "+2 Wild Advantages on or adjacent to a village",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "mercenary-champion",
    name: "Mercenary Champion",
    type: "champion",
    description: "+2 Wild Advantages on or adjacent to a bazaar",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "righteous-champion",
    name: "Righteous Champion",
    type: "champion",
    description: "+2 Wild Advantages on or adjacent to a sanctuary",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "royal-champion",
    name: "Royal Champion",
    type: "champion",
    description: "+2 Wild Advantages on or adjacent to a citadel",
    system: {
      advantage: "Wild",
    },
  },
];

export const ALTERNATE_LOCKED_VIRTUES = [
  {
    id: "ambitious",
    name: "Ambitious",
    type: "virtue",
    description: "After you take your Banner action, you can take another player's Banner action.",
    system: {},
  },
  {
    id: "brash",
    name: "Brash",
    type: "virtue",
    description:
      'Ignore <img src="/icons/bazaar_closed.png" title="bazaar closed" alt="bazaar closed" /> on the haggle die. When you Battle, you man roll the haggle die and gain the result.',
    system: {},
  },
  {
    id: "charismatic",
    name: "Charismatic",
    type: "virtue",
    description:
      'After you Reinforce, gain 4 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" />.',
    system: {},
  },
  {
    id: "charming",
    name: "Charming",
    type: "virtue",
    description: "When you gain warriors from a battle card, dungeon room, or event, gain 8 additional warriors.",
    system: {},
  },
  {
    id: "connected",
    name: "Connected",
    type: "virtue",
    description: "+2 Wild Advantages when you Quest on a or adjacent to a building space",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "ebullient",
    name: "Ebullient",
    type: "virtue",
    description: "At the end of each month, remove up to 4 skulls from the board.",
    system: {
      endOfMonth: true,
    },
  },
  {
    id: "elusive",
    name: "Elusive",
    type: "virtue",
    description: "Foes do not move during strike events on your turn.",
    system: {},
  },
  {
    id: "indomitable",
    name: "Indomitable",
    type: "virtue",
    description:
      'You do not lose <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> or <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> from the strike evenst of Level 2 and 3 foes.',
    system: {},
  },
  {
    id: "ironwilled",
    name: "Ironwilled",
    type: "virtue",
    description:
      'When you lose <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" /> lose 2 less.',
    system: {},
  },
  {
    id: "militant",
    name: "Militant",
    type: "virtue",
    description:
      'After you Battle, gain 6 <img src="/icons/warrior.png" title="warrior" alt="warrior" width="22" height="22" /> and 1 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
    system: {},
  },
  {
    id: "nimble",
    name: "Nimble",
    type: "virtue",
    description: "After you Battle, move your hero up to 5 spaces.",
    system: {},
  },
  {
    id: "prosperous",
    name: "Prosperous",
    type: "virtue",
    description:
      "You can carry 3 additional treasures. When you unlock this virtue, gain the top 2 cards of the treasure deck.",
    system: {},
  },
  {
    id: "resilient",
    name: "Resilient",
    type: "virtue",
    description:
      'When you gain a corruption, gain 4 <img src="/icons/spirit.png" title="spirit" alt="spirit" width="20" height="22" />.',
    system: {},
  },
  {
    id: "untethered",
    name: "Untethered",
    type: "virtue",
    description:
      "If you have not moved this turn, you can Battle a foe anywhere in your current kingdom. (Terrain advantages use the space you are on.)",
    system: {},
  },
  {
    id: "venerated",
    name: "Venerated",
    type: "virtue",
    description: "+2 Wild Advantages on a building space with no skulls",
    system: {
      advantage: "Wild",
    },
  },
  {
    id: "versatile",
    name: "Versatile",
    type: "virtue",
    description: "After you Reinforce to gain the enhanced effect, also gain the free effect.",
    system: {},
  },
];
