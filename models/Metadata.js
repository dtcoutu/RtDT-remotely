import { Storable } from "./Storable.js";

export class Metadata extends Storable {
  static ALLOWED_TYPES = ["BEAST", "HUMANOID", "MAGIC", "MELEE", "STEALTH", "UNDEAD", "Wild"];

  // Gear rules a virtue can grant through its system tags.
  static GEAR_FLAGS = ["upgradeGear", "duplicateUpgradedGear"];

  static #instance = null;

  advantageCounters;
  advantageHighlights;
  endOfTurn = [];
  endOfMonth = [];
  allowedSpells = [];
  // Ids of the gear in this game, set at Start. Empty before then.
  availableGear = [];
  // For each gear flag, the ids of the sources granting it.
  gearFlags = Metadata.#emptyGearFlags();

  constructor() {
    super();

    if (Metadata.#instance) {
      return Metadata.#instance;
    }

    Metadata.#instance = this;

    const data = this.loadStorage();

    this.advantageCounters = data.advantageCounters;
    this.advantageHighlights = data.advantageHighlights;
    this.endOfTurn = data.endOfTurn;
    this.endOfMonth = data.endOfMonth;
    this.allowedSpells = data.allowedSpells;
    this.availableGear = data.availableGear ?? [];
    this.gearFlags = { ...Metadata.#emptyGearFlags(), ...data.gearFlags };

    this.addListener();
  }

  addListener() {
    document.getElementById("advantages").addEventListener("click", (e) => {
      if (e.target.dataset.action === "highlight") {
        const type = e.target.dataset.type;

        if (e.target.classList.contains("highlight")) {
          e.target.classList.remove("highlight");
          this.removeHighlights(type);
        } else {
          e.target.classList.add("highlight");
          this.applyHighlights(type);
        }
      }
    });
  }

  applyHighlights(type) {
    const data = this.#getDataFromType(type);

    data.forEach((item) => {
      const element = document.getElementById(item.type + "-" + item.id);
      element.classList.add("highlight");
    });

    document.querySelectorAll(".enemy-trait-" + type).forEach((element) => {
      element.classList.add("highlight-enemy");
    });
  }

  removeHighlights(type) {
    const data = this.#getDataFromType(type);

    data.forEach((item) => {
      const element = document.getElementById(item.type + "-" + item.id);
      element.classList.remove("highlight");
    });

    document.querySelectorAll(".enemy-trait-" + type).forEach((element) => {
      element.classList.remove("highlight-enemy");
    });
  }

  add(source) {
    const system = source.system;

    if (system === undefined) {
      return;
    }

    for (const { advantage, amount } of this.#advantagesOf(system)) {
      const index = this.advantageHighlights[advantage].findIndex((i) => i.id === source.id);

      // Only process new entries.
      if (index === -1) {
        this.advantageHighlights[advantage].push({
          type: source.type,
          id: source.id,
        });

        if (amount) {
          this.advantageCounters[advantage] += amount;
        }
      }
    }

    if (system.endOfTurn) {
      const index = this.endOfTurn.findIndex((entry) => entry.id === source.id);

      // Only process new entries.
      if (index === -1) {
        this.endOfTurn.push({
          type: source.type,
          id: source.id,
        });
      }
    }

    if (system.endOfMonth) {
      const index = this.endOfMonth.findIndex((entry) => entry.id === source.id);

      // Only procxess new entries.
      if (index === -1) {
        this.endOfMonth.push({
          type: source.type,
          id: source.id,
        });
      }
    }

    if (system.spells) {
      this.allowedSpells.push(system.spells);
    }

    for (const flag of Metadata.GEAR_FLAGS) {
      if (system[flag] && !this.gearFlags[flag].includes(source.id)) {
        this.gearFlags[flag].push(source.id);
      }
    }

    this.updateStorage();
    this.render();
  }

  remove(source) {
    const system = source.system;

    if (system === undefined) {
      return;
    }

    for (const { advantage, amount } of this.#advantagesOf(system)) {
      const specificAdvantageHighlights = this.advantageHighlights[advantage];
      const index = specificAdvantageHighlights.findIndex((i) => i.id === source.id);

      if (index !== -1) {
        specificAdvantageHighlights.splice(index, 1);

        if (amount) {
          this.advantageCounters[advantage] -= amount;
        }
      }
    }

    if (system.endOfTurn) {
      const index = this.endOfTurn.findIndex((entry) => entry.id === source.id);
      this.endOfTurn.splice(index, 1);
    }

    if (system.endOfMonth) {
      const index = this.endOfMonth.findIndex((entry) => entry.id === source.id);
      this.endOfMonth.splice(index, 1);
    }

    if (system.spells) {
      const index = this.allowedSpells.findIndex((entry) => entry === system.spells);
      this.allowedSpells.splice(index, 1);
    }

    for (const flag of Metadata.GEAR_FLAGS) {
      if (system[flag]) {
        this.gearFlags[flag] = this.gearFlags[flag].filter((id) => id !== source.id);
      }
    }

    this.updateStorage();
    this.render();
  }

  spellsAllowed() {
    return this.allowedSpells.length > 0;
  }

  canUpgradeGear() {
    return this.gearFlags.upgradeGear.length > 0;
  }

  // Duplicate gear is allowed as long as all copies but one are upgraded.
  allowsUpgradedDuplicates() {
    return this.gearFlags.duplicateUpgradedGear.length > 0;
  }

  static #emptyGearFlags() {
    return Object.fromEntries(Metadata.GEAR_FLAGS.map((flag) => [flag, []]));
  }

  #advantagesOf(system) {
    if (system.advantages) return system.advantages;
    if (system.advantage) return [{ advantage: system.advantage, amount: system.amount }];
    return [];
  }

  #getDataFromType(type) {
    if (Metadata.ALLOWED_TYPES.includes(type)) {
      return this.advantageHighlights[type];
    } else if (type === "endOfTurn") {
      return this.endOfTurn;
    } else if (type === "endOfMonth") {
      return this.endOfMonth;
    }
  }

  get storageKey() {
    return "metadata";
  }

  toJSON() {
    return {
      advantageCounters: this.advantageCounters,
      advantageHighlights: this.advantageHighlights,
      endOfTurn: this.endOfTurn,
      endOfMonth: this.endOfMonth,
      allowedSpells: this.allowedSpells,
      availableGear: this.availableGear,
      gearFlags: this.gearFlags,
    };
  }

  setAvailableGear(gearIds) {
    this.availableGear = [...gearIds];
    this.updateStorage();
  }

  start() {
    document.getElementById("advantages").classList.remove("hidden");

    if (this.allowedSpells.length > 0) {
      document.getElementById("spell-cards").classList.remove("hidden");
    }
  }

  render() {
    this.start();

    Metadata.ALLOWED_TYPES.forEach((type) => {
      const elementId = type.toLowerCase() + "-counter";
      document.getElementById(elementId).innerHTML = this.advantageCounters[type];
    });
  }

  reset() {
    this.advantageCounters = {};
    this.advantageHighlights = {};
    Metadata.ALLOWED_TYPES.forEach((type) => {
      this.advantageCounters[type] = 0;
      this.advantageHighlights[type] = [];
    });

    this.endOfTurn = [];
    this.endOfMonth = [];
    this.allowedSpells = [];
    this.availableGear = [];
    this.gearFlags = Metadata.#emptyGearFlags();

    this.updateStorage();

    document.getElementById("advantages").classList.add("hidden");
    document.getElementById("spell-cards").classList.add("hidden");
  }
}
